# Nusantara Atelier — Complete Modern Trilingual Storefront (`TSK-CG3MFSPF`)

**License:** MIT (100% original code, bespoke SVG product illustrations, and procedurally synthesized ambient `.wav` audio)  
**Runtime Dependencies:** **Zero (`0` npm packages, `0` external CDNs, `0` cookies, `0` API keys)**  
**Languages:** Bahasa Indonesia (`id`), English (`en`), Korean (`ko` / 한국어)

**Nusantara Atelier** is a production-ready, mobile-first online storefront designed for small independent sellers and craft studios. Every product, multi-axis variant price, trilingual translation, promo code, Day/Night background music playlist, and WhatsApp checkout contact is managed from **one single human-readable JSON file (`storefront/data/store-config.json`)** without touching HTML, CSS, or JavaScript.

---

## 1. Run the Offline Demo in 10 Seconds

### Option A — Local Static File Server (Recommended: Full `fetch()` + Offline PWA Service Worker)
From the unzipped root folder:

```bash
# Using Python 3 (built into macOS/Linux/Windows Python installs):
python -m http.server 8080 --directory storefront

# Or using Node.js npx (optional):
npx serve storefront -l 8080
```
Then open **`http://localhost:8080`** in any modern browser.

### Option B — Zero-Server Direct Offline Double-Click (`file://`)
Simply open **`storefront/index.html`** directly in Chrome, Edge, Firefox, or Safari. Because browsers block `fetch()` on `file://` URLs, `app.js` automatically falls back to `storefront/data/store-config-fallback.js` (generated directly from `store-config.json`), so every feature—search, filters, variants, cart, trilingual switching, dark/light mode, sequential Day/Night music, and WhatsApp message generation—works completely offline even without a local web server.

---

## 2. Included Screenshots (Captured via Real Headless Google Chrome)

All six screenshots in [`screenshots/`](./screenshots/) were captured directly from the running storefront via Chrome DevTools Protocol (`scripts/verify_and_capture.js`):

| File | Viewport & Mode | What It Demonstrates |
|---|---|---|
| `screenshots/desktop-light.png` | `1440×960` · Light (`EN`) | Editorial hero, Day (Auto) ambient music bar (paused, no autoplay), 2×2 studio SVG showcase, and horizontal featured shelf rail with `BEST SELLER`, `PROMO`, and `NEW` badges. |
| `screenshots/desktop-dark.png` | `1440×960` · Dark (`ID`) | Bahasa Indonesia UI, warm obsidian dark palette, Night ambient playlist selected, and sticky glass header. |
| `screenshots/mobile-light.png` | `390×844` (`@2x`) · Light (`EN`) | Mobile-first single-row touch controls (`≥ 44 px` tap targets), music controls, and responsive hero typography. |
| `screenshots/mobile-dark.png` | `390×844` (`@2x`) · Dark (`EN`) | Mobile product grid, category filter pills, toast notification, and animated **Floating Cart Button (`🛒 1 · Rp125.000`)**. |
| `screenshots/product-detail-korean-dark.png` | `1280×900` · Dark (`KO` 한국어) | Full Korean UI (`수제 스파이럴 60° 세라믹 드리퍼`), 3-angle interactive product gallery, multi-axis variant selection (`옵시디언 매트 블랙 +Rp15.000` & `02 사이즈 +Rp25.000`), live KRW approximate conversion (`~₩20,680`), and direct WhatsApp CTA. |
| `screenshots/cart-whatsapp-checkout-light.png` | `1280×900` · Light (`ID`) | Slide-over cart drawer with free-shipping progress unlocked, multi-variant line items, quantity steppers, applied `ATELIER10` (`-10%`) promo code, delivery note, WhatsApp checkout link, one-click clipboard copy, and live formatted WhatsApp message preview. |

---

## 3. Feature Completeness Matrix (All 12 Required Features)

1. **Modern Storefront**: Editorial hero with value pillars, horizontal scroll-snap **Featured & Weekly Offers Shelf Rail** (with keyboard-accessible `←`/`→` buttons), 8 products across 4 categories (`Specialty Coffee`, `Artisan Ceramics`, `Botanical Tea`, `Brewing Gear`), semantic badges (`New`, `Best Seller`, `Promo`), interactive 3-view **Product Detail `<dialog>` Modal**, and a trustworthy workshop footer.
2. **Cart & WhatsApp Checkout**: Add/remove items, `+`/`−` quantity controls, distinct line items per variant combination (e.g., `Bag Weight` + `Grind Profile` or `Glaze Finish` + `Filter Size`), promo code support (`ATELIER10`), free-shipping threshold meter, **animated Floating Cart FAB** that springs into view when items are added, pre-formatted `https://wa.me/<number>?text=...` checkout button, and an offline **Copy & Preview Order Text** box.
3. **Search, Filter & Sort**: Instant search across translated names, descriptions, SKUs, and specs (with `/` keyboard shortcut and `×` clear button), category + `On Promo` filter tabs with live counts, 5 sort modes (`Featured`, `Price: Low → High`, `Price: High → Low`, `Newest`, `Name A–Z`), and a clear empty state with one-click reset.
4. **Multi-Language (`ID` / `EN` / `KO`)**: Instant language switcher updating `<html lang>`, `<title>`, all UI strings, ARIA announcements, WhatsApp order templates, and every product's translated name, subtitle, description, specs, and variant labels from `store-config.json`.
5. **Optional Day/Night Background Music**: Strictly **no autoplay** (starts paused). Detects visitor's local clock (`06:00–17:59` → **Day Playlist**, `18:00–05:59` → **Night Playlist**) with manual Day/Night switcher, sequential track advancement (`ended` event advances `01 → 02 → 03 → 01`), Next Track button, and localized Now-Playing title. Ships with **6 original procedurally synthesized `.wav` ambient tracks** (MIT-licensed).
6. **Premium Button Effects**: Tactile spring press scale (`0.965`), diagonal specular shine sweep on hover, pointer-origin radial light-burst ripple at click `(x, y)`, and an optional subtle Web Audio harmonic click chime (`🔕/🔔` toggle)—automatically disabled under `prefers-reduced-motion: reduce`.
7. **Mobile-First Responsive Design**: Fluid grid scaling from `360 px` phones to `1440 px` desktops with `≥ 44×44 px` touch targets.
8. **Performance**: Zero framework runtime overhead, `loading="lazy"` + `decoding="async"` on catalog SVG artwork, `preload="none"` on audio until user clicks Play, and offline-first PWA caching (`sw.js`).
9. **SEO & Social Sharing**: Semantic HTML5 landmarks, `<meta name="description">`, canonical link, Open Graph + Twitter Card tags, and live **JSON-LD Structured Data (`@type: "Store"` + `Product` `Offer`s)** synced with `store-config.json`.
10. **Accessibility (WCAG 2.1 AA)**: Skip-to-content link, native `<dialog>` focus management & `Esc` close, `:focus-visible` outlines, `aria-live="polite"` status announcements, verified `≥ 4.5:1` contrast in both Light and Dark palettes, and full `prefers-reduced-motion` compliance.
11. **Dark / Light Mode Toggle**: Synchronous `<head>` script prevents flash of wrong theme, respects system `prefers-color-scheme: dark` by default, and uses the native **View Transitions API** (`document.startViewTransition`) for smooth crossfades.
12. **Single-File JSON Product Management**: Zero hard-coded products in HTML or JS—100% driven by `storefront/data/store-config.json`.

### Compliance with Hard Constraints
- **Zero credentials / cookies / trackers**: `document.cookie` is completely empty (`0` bytes); no login forms, session tokens, or API keys exist anywhere.
- **Zero copyrighted assets**: All 24 product illustrations, 2 brand SVGs, and 6 `.wav` audio tracks are 100% original procedural works generated by `scripts/generate_assets.py` and licensed under MIT. System font stacks are used so zero external Google Fonts requests are made.
- **Zero fake social proof**: No fabricated star ratings, fake customer reviews, or fake "1,000+ sold" counters appear anywhere in the UI or JSON data.

---

## 4. Technology Choices & Dependency Justification

| Layer | Technology Chosen | Why It Fits Better Than Heavy Alternatives |
|---|---|---|
| UI Architecture | Modern Vanilla ES2023 (`js/app.js`, `js/audio-player.js`) | Zero build step required for non-programmer store owners, zero hydration delay, and `~16.8 KB` total gzipped JS vs `50–140 KB` for React/Next.js bundles. |
| Styling & Motion | Modern CSS Custom Properties + native **View Transitions API** + CSS `scroll-snap` | Theme switching, shelf carousels, and tactile button ripples run at 60/120 fps on mobile GPUs without external animation libraries. |
| Modals & Drawers | Native HTML `<dialog>` (`showModal()`) | Built-in top-layer backdrop, keyboard `Esc` handling, and accessibility semantics without third-party modal dependencies. |
| Offline / PWA | `sw.js` Service Worker + `manifest.webmanifest` | Network-first caching for `store-config.json` (so price updates appear immediately online) with full offline cache fallback. |
| Asset & Test Scripts *(dev-only, optional)* | Python 3 (`numpy` for `.wav` synthesis) & Node.js 22 built-in `http`/`WebSocket`/`zlib` (`scripts/verify_and_capture.js`) | Used only to deterministically regenerate procedural `.wav`/`.svg` assets and run automated Chrome DevTools Protocol verification. **The storefront itself has `0` dependencies.** |

---

## 5. Measured Performance Metrics (Real Chrome Headless Benchmark)

Measured directly on `storefront/` via `node scripts/verify_and_capture.js` using Google Chrome Headless (`Navigation Timing Level 2` + `Paint Timing API` + `zlib` gzip level 9; raw report saved in `verification-report.json`):

| Asset / Metric | Raw Size | Gzipped Size | Notes |
|---|---:|---:|---|
| `index.html` | `17,110 B` (`16.7 KB`) | `5,433 B` (`5.3 KB`) | Semantic HTML5 shell + inline flash-free theme init |
| `css/styles.css` | `26,919 B` (`26.3 KB`) | `5,742 B` (`5.6 KB`) | Complete Light/Dark design system + responsive grid + button effects |
| `js/app.js` | `53,571 B` (`52.3 KB`) | `15,293 B` (`14.9 KB`) | Trilingual i18n, search/filter/sort, cart, variants, WhatsApp & JSON-LD |
| `js/audio-player.js` | `5,019 B` (`4.9 KB`) | `1,515 B` (`1.5 KB`) | Day/Night sequential playlist player + optional Web Audio click chime |
| `data/store-config.json` | `31,049 B` (`30.3 KB`) | `10,690 B` (`10.4 KB`) | Full trilingual (`ID`/`EN`/`KO`) catalog of 8 multi-variant products |
| `sw.js` + `manifest` + `icon.svg` | `3,434 B` (`3.4 KB`) | `1,551 B` (`1.5 KB`) | Offline PWA manifest, Service Worker & vector crest |
| **Total Initial Core Payload** | **`137,102 B` (`133.9 KB`)** | **`40,224 B` (`39.3 KB`)** | Audio tracks use `preload="none"` (`0 B` until visitor clicks Play) |

- **Measured `DOMContentLoaded`**: **`710.9 ms`** (cold headless browser startup + full JSON hydration)
- **Measured `loadEventEnd`**: **`725.9 ms`**
- **Measured `First Contentful Paint (FCP)`**: **`768.0 ms`**
- **Console / Runtime Errors**: **`0`** · **Broken Images**: **`0`** · **Cookies Set**: **`0`**

---

## 6. How Non-Programmers Edit Products & Store Settings

Open **`storefront/data/store-config.json`** in any plain-text editor (Notepad, TextEdit, VS Code):

1. **Change Store Name, WhatsApp Number & Free-Shipping Threshold**:
   Edit `"brandName"`, `"whatsappNumber"` (digits only with country code, e.g. `"6281288994510"`), and `"freeShippingThresholdIdr"` inside `"store"`.
2. **Add, Edit, or Remove a Product**:
   Copy any object inside `"products": [ ... ]` and update:
   - `"id"` and `"sku"`: Unique product slug and SKU code.
   - `"category"`: Must match one of the `"id"` values in `"categories"` (or add a new category!).
   - `"priceIdr"` and optional `"compareAtPriceIdr"` (strikethrough original price).
   - `"badges"`: Any combination of `["new", "bestseller", "promo"]` (or `[]`).
   - `"images"`: Array of 1–4 image paths inside `assets/products/` (`.svg`, `.webp`, `.jpg`, or `.png`).
   - `"name"`, `"subtitle"`, `"description"`, `"specs"`: Trilingual text under `"id"`, `"en"`, and `"ko"`.
   - `"variants"`: Add or remove option groups (size, color, weight, grind); `"priceDeltaIdr"` automatically adjusts the price when chosen.
3. **Replace Background Music Tracks**:
   Drop your own licensed `.mp3`, `.ogg`, or `.wav` files into `storefront/assets/audio/` and update the `"src"` and `"title"` entries under `"playlists.day"` and `"playlists.night"`.
4. *(Optional, only if opening via `file://` without a web server)*: Run `python scripts/generate_assets.py` (or copy the JSON into `storefront/data/store-config-fallback.js`) so direct `file://` double-clicking reflects your edits too. On any web host (`https://`), `store-config.json` is fetched directly—no script run needed!

---

## 7. How to Deploy Free in Under 2 Minutes

Because `storefront/` is 100% static HTML, CSS, JS, JSON, SVG, and WAV with zero backend or build step:

- **Cloudflare Pages / Netlify Drop**: Drag and drop the **`storefront/`** folder directly into [Netlify Drop](https://app.netlify.com/drop) or Cloudflare Pages Direct Upload. Done!
- **GitHub Pages**: Push the contents of **`storefront/`** to a repository branch, enable **Settings → Pages → Deploy from branch**, and your HTTPS store + offline PWA Service Worker is live immediately.
- **Any Shared Hosting / VPS / Nginx / Apache**: Upload the contents of **`storefront/`** into `public_html/`.

---

## 8. Honest Limitations

1. **WhatsApp Order Handoff vs Automated Payment Gateway**: Checkout generates an itemized, URL-encoded WhatsApp order (`wa.me`) rather than charging credit cards/QRIS directly or locking database stock in real time. A seller still confirms final shipping fees and payment inside WhatsApp.
2. **Static Display Exchange Rates**: When a visitor switches to English or Korean, approximate `~$USD` or `~₩KRW` equivalents are shown alongside `Rp` using seller-configured rates in `store-config.json` (`currencies.displayRates`) rather than polling a paid/rate-limited live FX API.
3. **Compact Procedural Default Audio Loops**: To keep the downloadable repository compact (`~2.6 MB` audio total) and 100% free of copyright risk, the 6 included `.wav` ambient tracks are 12-second synthesized electric-piano/celesta progressions that advance sequentially. For longer acoustic sessions, sellers can drop full-length licensed `.mp3`/`.ogg` tracks into `assets/audio/` and point `store-config.json` at them.
4. **Browser `file://` Restrictions**: When opened via `file://` instead of `http(s)://`, browsers disable Service Worker registration (`sw.js`) and `navigator.clipboard` in some contexts, though the storefront UI, `store-config-fallback.js`, and WhatsApp checkout links continue to function.
