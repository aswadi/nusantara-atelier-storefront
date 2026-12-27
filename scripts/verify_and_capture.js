/* ==========================================================================
   End-to-End Headless Chrome CDP Verification, Real Perf Benchmark &
   Multi-Viewport Screenshot Suite for Nusantara Atelier (Zero Dependencies,
   Runs on Node.js 22+ Built-in http + WebSocket + zlib)
   ========================================================================== */

const fs = require("fs");
const http = require("http");
const path = require("path");
const zlib = require("zlib");
const { spawn } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const STORE_DIR = path.join(ROOT, "storefront");
const SHOTS_DIR = path.join(ROOT, "screenshots");
fs.mkdirSync(SHOTS_DIR, { recursive: true });

const CHROME_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];
const CHROME_BIN = CHROME_CANDIDATES.find((p) => fs.existsSync(p));
if (!CHROME_BIN) {
  throw new Error("No Chrome/Edge binary found for headless verification.");
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".wav": "audio/wav",
  ".png": "image/png",
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanPath = decodeURIComponent((req.url || "/").split("?")[0]);
      const rel = cleanPath === "/" ? "/index.html" : cleanPath;
      const full = path.join(STORE_DIR, rel);
      if (!full.startsWith(STORE_DIR) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404);
        res.end("Not found");
        return;
      }
      const ext = path.extname(full).toLowerCase();
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      fs.createReadStream(full).pipe(res);
    });
    server.listen(0, "127.0.0.1", () => {
      resolve({ server, port: server.address().port });
    });
  });
}

function measureBundleSizes() {
  const coreFiles = [
    "index.html",
    "css/styles.css",
    "js/audio-player.js",
    "js/app.js",
    "data/store-config.json",
    "manifest.webmanifest",
    "sw.js",
    "assets/icon.svg",
  ];
  let rawTotal = 0;
  let gzipTotal = 0;
  const breakdown = {};
  for (const rel of coreFiles) {
    const buf = fs.readFileSync(path.join(STORE_DIR, rel));
    const gz = zlib.gzipSync(buf, { level: 9 });
    rawTotal += buf.length;
    gzipTotal += gz.length;
    breakdown[rel] = { rawBytes: buf.length, gzipBytes: gz.length };
  }
  return { rawTotal, gzipTotal, breakdown };
}

class CdpSession {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.consoleErrors = [];
  }

  async connect() {
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.method === "Runtime.exceptionThrown") {
        this.consoleErrors.push(JSON.stringify(msg.params));
      }
      if (msg.method === "Runtime.consoleAPICalled" && msg.params?.type === "error") {
        this.consoleErrors.push(JSON.stringify(msg.params.args));
      }
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(JSON.stringify(msg.error)));
        else resolve(msg.result);
      }
    });
  }

  send(method, params = {}) {
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  async evalJs(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (res.exceptionDetails) {
      throw new Error("JS Eval Exception: " + JSON.stringify(res.exceptionDetails));
    }
    return res.result?.value;
  }

  close() {
    this.ws.close();
  }
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForDebuggerUrl(debugPort) {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      if (res.ok) {
        const pages = await res.json();
        const page = pages.find((p) => p.type === "page" && p.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch (_) {}
    await sleep(150);
  }
  throw new Error("Timed out waiting for Chrome DevTools Protocol endpoint.");
}

async function capturePng(cdp, filename, width, height, mobile = false, scale = 1) {
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: scale,
    mobile,
  });
  await sleep(260);
  const shot = await cdp.send("Page.captureScreenshot", { format: "png" });
  const outPath = path.join(SHOTS_DIR, filename);
  fs.writeFileSync(outPath, Buffer.from(shot.data, "base64"));
  return { filename, bytes: fs.statSync(outPath).size };
}

(async () => {
  const sizes = measureBundleSizes();
  const { server, port } = await startStaticServer();
  const debugPort = 19222 + Math.floor(Math.random() * 400);
  const os = require("os");
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), "na-chrome-cdp-"));

  const chrome = spawn(
    CHROME_BIN,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      `--remote-debugging-port=${debugPort}`,
      `--user-data-dir=${profileDir}`,
      "--window-size=1440,960",
      `http://127.0.0.1:${port}/index.html?lang=en&theme=light`,
    ],
    { stdio: "ignore" }
  );

  try {
    const wsUrl = await waitForDebuggerUrl(debugPort);
    const cdp = new CdpSession(wsUrl);
    await cdp.connect();
    await cdp.send("Page.enable");
    await cdp.send("Runtime.enable");
    await cdp.send("Page.navigate", { url: `http://127.0.0.1:${port}/index.html?lang=en&theme=light` });

    // Poll until storefront has hydrated #product-grid from data/store-config.json
    for (let attempt = 0; attempt < 40; attempt++) {
      const count = await cdp.evalJs(`document.querySelectorAll('#product-grid .product-card').length`);
      if (count >= 8) break;
      await sleep(120);
    }
    await cdp.evalJs(`(() => {
      document.querySelectorAll('img').forEach(i => i.loading = 'eager');
      window.scrollTo(0, document.body.scrollHeight);
      window.scrollTo(0, 0);
    })()`);
    await sleep(350);
    if (cdp.consoleErrors.length > 0) {
      throw new Error("Early console errors: " + cdp.consoleErrors.join(" | "));
    }

    // 1. Measure REAL paint & navigation performance
    const perf = await cdp.evalJs(`(() => {
      const nav = performance.getEntriesByType('navigation')[0];
      const paints = Object.fromEntries(performance.getEntriesByType('paint').map(p => [p.name, Math.round(p.startTime * 10) / 10]));
      return {
        domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd * 10) / 10,
        loadCompleteMs: Math.round(nav.loadEventEnd * 10) / 10,
        firstPaintMs: paints['first-paint'] ?? null,
        firstContentfulPaintMs: paints['first-contentful-paint'] ?? null,
        cookieLength: document.cookie.length,
        renderedCards: document.querySelectorAll('#product-grid .product-card').length,
        shelfCards: document.querySelectorAll('#featured-rail .product-card').length,
        jsonLdOffers: JSON.parse(document.getElementById('store-jsonld').textContent).makesOffer.length,
        musicAutoplayPressed: document.getElementById('music-play-btn').getAttribute('aria-pressed'),
        brokenImages: Array.from(document.querySelectorAll('img')).filter(img => {
          img.loading = 'eager';
          return !img.complete || img.naturalWidth === 0;
        }).map(img => img.getAttribute('src')),
      };
    })()`);

    if (perf.brokenImages.length > 0) {
      throw new Error("Broken images detected: " + perf.brokenImages.join(", "));
    }

    if (perf.renderedCards !== 8) throw new Error(`Expected 8 products, got ${perf.renderedCards}`);
    if (perf.jsonLdOffers !== 8) throw new Error(`Expected 8 JSON-LD offers, got ${perf.jsonLdOffers}`);
    if (perf.cookieLength !== 0) throw new Error("Hard constraint violated: document.cookie must be empty!");
    if (perf.musicAutoplayPressed !== "false") throw new Error("Music must NOT autoplay!");

    // Screenshot 1: Desktop Light (English)
    const s1 = await capturePng(cdp, "desktop-light.png", 1440, 960, false, 1);

    // 2. Test Search, Empty State, Sort, and Switch to Indonesian Dark Mode -> Screenshot 2
    const filterCheck = await cdp.evalJs(`(() => {
      const s = document.getElementById('search-input');
      s.value = 'zzzz-no-such-item';
      s.dispatchEvent(new Event('input'));
      const emptyVisible = !document.getElementById('catalog-empty').hidden;
      document.getElementById('empty-reset-btn').click();
      const restoredCount = document.querySelectorAll('#product-grid .product-card').length;

      const sort = document.getElementById('sort-select');
      sort.value = 'price-asc';
      sort.dispatchEvent(new Event('change'));
      const firstPrice = document.querySelector('#product-grid .product-card .price-current').textContent;
      sort.value = 'featured';
      sort.dispatchEvent(new Event('change'));
      return { emptyVisible, restoredCount, firstPrice };
    })()`);
    if (!filterCheck.emptyVisible || filterCheck.restoredCount !== 8) {
      throw new Error("Search empty-state & reset check failed: " + JSON.stringify(filterCheck));
    }

    await cdp.evalJs(`(() => {
      const ls = document.getElementById('lang-switcher');
      ls.value = 'id';
      ls.dispatchEvent(new Event('change'));
      document.getElementById('theme-toggle').click();
      document.getElementById('music-mode-btn').click();
      window.scrollTo(0, 0);
    })()`);
    await sleep(300);
    const s2 = await capturePng(cdp, "desktop-dark.png", 1440, 960, false, 1);

    // 3. Screenshot 3: Mobile Light (English, 390x844 @ 2x DPR)
    await cdp.evalJs(`(() => {
      const ls = document.getElementById('lang-switcher');
      ls.value = 'en';
      ls.dispatchEvent(new Event('change'));
      document.getElementById('theme-toggle').click(); // back to light
      window.scrollTo(0, 0);
    })()`);
    await sleep(250);
    const s3 = await capturePng(cdp, "mobile-light.png", 390, 844, true, 2);

    // 4. Screenshot 4: Mobile Dark with items added & Floating Cart FAB visible
    await cdp.evalJs(`(() => {
      document.getElementById('theme-toggle').click(); // dark
      document.querySelector('#product-grid .product-card .js-quick-add').click();
      document.getElementById('catalog-section').scrollIntoView({ behavior: 'instant' });
    })()`);
    await sleep(300);
    const s4 = await capturePng(cdp, "mobile-dark.png", 390, 844, true, 2);

    // 5. Screenshot 5: Korean (한국어) Dark Mode — Product Detail Modal with Variants & Gallery
    await cdp.evalJs(`(() => {
      const ls = document.getElementById('lang-switcher');
      ls.value = 'ko';
      ls.dispatchEvent(new Event('change'));
      window.scrollTo(0, 0);
      document.querySelector('[data-product-id="celadon-ribbed-dripper"] .js-open-detail').click();
      // Select Obsidian Matte (+Rp15.000) & Size 02 (+Rp25.000)
      const optObsidian = document.querySelector('#product-modal [data-group="glaze"][data-opt="obsidian"]');
      const optSize02 = document.querySelector('#product-modal [data-group="size"][data-opt="02"]');
      if (optObsidian) optObsidian.click();
      if (optSize02) optSize02.click();
    })()`);
    await sleep(300);
    const s5 = await capturePng(cdp, "product-detail-korean-dark.png", 1280, 900, false, 1);

    // Add that customized ceramic dripper to cart, switch to Indonesian Light Mode, open Cart Drawer, apply ATELIER10 promo -> Screenshot 6
    const waAudit = await cdp.evalJs(`(() => {
      document.getElementById('modal-add-cart').click();
      const ls = document.getElementById('lang-switcher');
      ls.value = 'id';
      ls.dispatchEvent(new Event('change'));
      document.getElementById('theme-toggle').click(); // light
      document.getElementById('header-cart-btn').click();
      const promoIn = document.getElementById('promo-code-input');
      promoIn.value = 'ATELIER10';
      document.getElementById('promo-apply-btn').click();
      const noteIn = document.getElementById('buyer-note-input');
      noteIn.value = 'Kirim ke Jakarta Selatan (packing kayu untuk keramik)';
      noteIn.dispatchEvent(new Event('input'));
      return {
        fabVisible: document.getElementById('floating-cart-fab').classList.contains('is-visible'),
        waHref: document.getElementById('wa-checkout-link').href,
        waPreview: document.getElementById('wa-message-preview').textContent,
      };
    })()`);

    if (!waAudit.fabVisible || !waAudit.waHref.startsWith("https://wa.me/6281288994510?text=")) {
      throw new Error("WhatsApp checkout URL validation failed: " + JSON.stringify(waAudit));
    }
    await sleep(300);
    const s6 = await capturePng(cdp, "cart-whatsapp-checkout-light.png", 1280, 900, false, 1);

    if (cdp.consoleErrors.length > 0) {
      throw new Error("Console/Runtime errors detected: " + cdp.consoleErrors.join(" | "));
    }

    const report = {
      ok: true,
      browserUsed: CHROME_BIN,
      bundleSizes: sizes,
      measuredPerformance: perf,
      filterCheck,
      whatsappCheckoutSample: {
        urlPrefix: waAudit.waHref.slice(0, 95) + "...",
        messagePreview: waAudit.waPreview,
      },
      screenshots: [s1, s2, s3, s4, s5, s6],
      consoleErrorCount: cdp.consoleErrors.length,
    };

    fs.writeFileSync(path.join(ROOT, "verification-report.json"), JSON.stringify(report, null, 2), "utf8");
    console.log(JSON.stringify(report, null, 2));
    cdp.close();
  } finally {
    chrome.kill();
    server.close();
    await sleep(600);
    try {
      fs.rmSync(profileDir, { recursive: true, force: true });
    } catch (_) {}
  }
})();
