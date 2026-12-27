/* ==========================================================================
   Nusantara Atelier — Complete Modern Storefront Engine (MIT License)
   100% Data-Driven from data/store-config.json · Zero External Dependencies
   ========================================================================== */

(() => {
  "use strict";
  const AmbientMusicController = window.AmbientMusicController;

const UI_STRINGS = {
  id: {
    skipToContent: "Langsung ke katalog produk",
    langLabel: "Bahasa",
    themeLight: "Mode Terang",
    themeDark: "Mode Gelap",
    cartBtn: "Keranjang",
    musicDay: "☀️ Siang",
    musicNight: "🌙 Malam",
    musicAutoSuffix: "Otomatis",
    musicPlay: "▶ Putar Musik",
    musicPause: "⏸ Jeda",
    musicNext: "⏭ Lagu Berikut",
    musicPausedPrefix: "Musik Latar Mati · Siap:",
    musicPlayingPrefix: "Sedang Diputar:",
    chimeOn: "🔔 Efek Klik: Aktif",
    chimeOff: "🔕 Efek Klik",
    heroEyebrow: "Katalog Resmi · Pesan Langsung Tanpa Akun",
    ctaExplore: "Jelajahi Katalog",
    ctaFeatured: "Lihat Koleksi Unggulan",
    pillar1Title: "Sangrai & Kriya Segar",
    pillar1Desc: "Dibuat dalam batch kecil langsung dari studio Bandung.",
    pillar2Title: "Checkout WhatsApp Instan",
    pillar2Desc: "Tanpa login, tanpa kata sandi, format pesanan otomatis.",
    pillar3Title: "Transparan & Jujur",
    pillar3Desc: "Harga jelas per varian tanpa ulasan atau angka palsu.",
    shelfTitle: "Rak Pilihan & Promo Pekan Ini",
    shelfSubtitle: "Geser untuk melihat produk unggulan dan penawaran terbatas kami.",
    shelfPrev: "Geser rak ke kiri",
    shelfNext: "Geser rak ke kanan",
    catalogTitle: "Katalog Lengkap",
    searchPlaceholder: "Cari kopi, keramik, teh, asal daerah... (tekan /)",
    searchClear: "Bersihkan pencarian",
    sortLabel: "Urutkan",
    sortFeatured: "Unggulan",
    sortPriceAsc: "Harga: Rendah ke Tinggi",
    sortPriceDesc: "Harga: Tinggi ke Rendah",
    sortNewest: "Terbaru",
    sortNameAsc: "Nama (A–Z)",
    tabAll: "Semua Produk",
    tabPromo: "Sedang Promo",
    showingCount: (shown, total) => `Menampilkan ${shown} dari ${total} produk`,
    badge_new: "Baru",
    badge_bestseller: "Terlaris",
    badge_promo: "Promo",
    viewDetail: "Detail & Varian",
    quickAdd: "+ Keranjang",
    emptyTitle: "Produk tidak ditemukan",
    emptyDesc: "Coba kata kunci lain atau hapus filter kategori yang aktif.",
    emptyReset: "Reset Pencarian & Filter",
    modalClose: "Tutup",
    skuLabel: "Kode SKU",
    addToCartModal: "Tambah ke Keranjang",
    directWaModal: "Pesan Item Ini via WhatsApp",
    addedToast: (name) => `"${name}" ditambahkan ke keranjang`,
    cartTitle: "Keranjang Belanja",
    cartEmptyTitle: "Keranjang Anda masih kosong",
    cartEmptyDesc: "Pilih produk dan varian favorit Anda dari katalog untuk mulai memesan.",
    freeShipProgress: (rem) => `Tambah ${rem} lagi untuk Gratis Ongkir Jawa & Bali!`,
    freeShipUnlocked: "🎉 Selamat! Pesanan Anda mendapat Gratis Ongkir Jawa & Bali.",
    removeItem: "Hapus",
    promoPlaceholder: "Kode promo (mis. ATELIER10)",
    promoApply: "Pakai",
    promoApplied: (code, pct) => `Kode ${code} aktif (-${pct}%)`,
    promoInvalid: "Kode promo tidak ditemukan atau belum memenuhi minimum belanja.",
    buyerNotePlaceholder: "Catatan pesanan / kota tujuan pengiriman (opsional)",
    subtotalLabel: "Subtotal",
    discountLabel: "Potongan Promo",
    totalLabel: "Total Estimasi",
    waCheckoutBtn: "Kirim Pesanan via WhatsApp",
    waCopyBtn: "Salin Teks Pesanan",
    waCopiedToast: "Teks pesanan berhasil disalin ke papan klip!",
    waPreviewLabel: "Pratinjau Pesanan WhatsApp Otomatis:",
    waGreeting: (brand) => `Halo ${brand}, saya ingin memesan:`,
    waTotalLine: "Total Estimasi",
    waNoteLine: "Catatan",
    waFooterLine: "Mohon konfirmasi ketersediaan stok & ongkos kirim. Terima kasih!",
    footerStoryTitle: "Tentang Studio",
    footerContactTitle: "Kontak & Jam Layanan",
    footerGuideTitle: "Kelola Toko Mudah",
    footerGuideDesc: "Seluruh produk, harga, bahasa, musik, dan nomor WhatsApp diatur dari satu file JSON tunggal (`data/store-config.json`).",
    footerGuideBtn: "Panduan Edit Produk (JSON)",
    guideModalTitle: "Panduan Pemilik Toko — Edit `data/store-config.json`",
  },
  en: {
    skipToContent: "Skip to product catalog",
    langLabel: "Language",
    themeLight: "Light Mode",
    themeDark: "Dark Mode",
    cartBtn: "Cart",
    musicDay: "☀️ Day",
    musicNight: "🌙 Night",
    musicAutoSuffix: "Auto",
    musicPlay: "▶ Play Ambience",
    musicPause: "⏸ Pause",
    musicNext: "⏭ Next Track",
    musicPausedPrefix: "Ambience Off · Ready:",
    musicPlayingPrefix: "Now Playing:",
    chimeOn: "🔔 Click Chime: On",
    chimeOff: "🔕 Click Chime",
    heroEyebrow: "Official Storefront · Direct Account-Free Ordering",
    ctaExplore: "Browse Full Catalog",
    ctaFeatured: "View Featured Shelf",
    pillar1Title: "Small-Batch Craft",
    pillar1Desc: "Roasted and wheel-thrown in weekly micro-lots in Bandung.",
    pillar2Title: "Instant WhatsApp Checkout",
    pillar2Desc: "Zero passwords or cookies—your cart formats cleanly in one tap.",
    pillar3Title: "Honest & Transparent",
    pillar3Desc: "Clear variant pricing with zero fabricated ratings or sales counts.",
    shelfTitle: "Curated Shelf & Weekly Offers",
    shelfSubtitle: "Scroll horizontally through highlighted releases and seasonal savings.",
    shelfPrev: "Scroll shelf left",
    shelfNext: "Scroll shelf right",
    catalogTitle: "Complete Collection",
    searchPlaceholder: "Search coffee, ceramics, tea, origin... (press /)",
    searchClear: "Clear search",
    sortLabel: "Sort by",
    sortFeatured: "Featured",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    sortNewest: "Newest Arrivals",
    sortNameAsc: "Name (A–Z)",
    tabAll: "All Items",
    tabPromo: "On Promo",
    showingCount: (shown, total) => `Showing ${shown} of ${total} products`,
    badge_new: "New",
    badge_bestseller: "Best Seller",
    badge_promo: "Promo",
    viewDetail: "Options & Details",
    quickAdd: "+ Add",
    emptyTitle: "No matching products",
    emptyDesc: "Try a different keyword or reset your active category filter.",
    emptyReset: "Reset Search & Filters",
    modalClose: "Close",
    skuLabel: "SKU",
    addToCartModal: "Add to Cart",
    directWaModal: "Order This Item via WhatsApp",
    addedToast: (name) => `Added "${name}" to cart`,
    cartTitle: "Your Order Cart",
    cartEmptyTitle: "Your cart is currently empty",
    cartEmptyDesc: "Explore our catalog and choose your preferred variants to build an order.",
    freeShipProgress: (rem) => `Add ${rem} more to unlock complimentary Java & Bali shipping!`,
    freeShipUnlocked: "🎉 Complimentary Java & Bali shipping unlocked!",
    removeItem: "Remove",
    promoPlaceholder: "Promo code (e.g. ATELIER10)",
    promoApply: "Apply",
    promoApplied: (code, pct) => `Code ${code} applied (-${pct}%)`,
    promoInvalid: "Invalid promo code or minimum subtotal not reached.",
    buyerNotePlaceholder: "Delivery city or brew note (optional)",
    subtotalLabel: "Subtotal",
    discountLabel: "Promo Discount",
    totalLabel: "Estimated Total",
    waCheckoutBtn: "Checkout via WhatsApp",
    waCopyBtn: "Copy Order Text",
    waCopiedToast: "Formatted order copied to clipboard!",
    waPreviewLabel: "Live WhatsApp Order Message Preview:",
    waGreeting: (brand) => `Hello ${brand}, I would like to place an order:`,
    waTotalLine: "Estimated Total",
    waNoteLine: "Note",
    waFooterLine: "Please confirm stock availability and shipping details. Thank you!",
    footerStoryTitle: "About the Atelier",
    footerContactTitle: "Workshop & Contact",
    footerGuideTitle: "Zero-Code Product Management",
    footerGuideDesc: "Every product, variant price, translation, playlist, and WhatsApp contact lives in one clean JSON file (`data/store-config.json`).",
    footerGuideBtn: "How to Edit Products (JSON)",
    guideModalTitle: "Seller Guide — Editing `data/store-config.json`",
  },
  ko: {
    skipToContent: "상품 카탈로그로 바로 이동",
    langLabel: "언어",
    themeLight: "라이트 모드",
    themeDark: "다크 모드",
    cartBtn: "장바구니",
    musicDay: "☀️ 데이",
    musicNight: "🌙 나이트",
    musicAutoSuffix: "자동",
    musicPlay: "▶ 배경음악 재생",
    musicPause: "⏸ 일시정지",
    musicNext: "⏭ 다음 곡",
    musicPausedPrefix: "배경음악 꺼짐 · 대기 곡:",
    musicPlayingPrefix: "재생 중:",
    chimeOn: "🔔 클릭 사운드: 켜짐",
    chimeOff: "🔕 클릭 사운드",
    heroEyebrow: "공식 온라인 스토어 · 회원가입 없는 간편 주문",
    ctaExplore: "전체 상품 보기",
    ctaFeatured: "추천 컬렉션 보기",
    pillar1Title: "소량 로스팅 & 수제 공예",
    pillar1Desc: "반둥 아틀리에에서 매주 소량씩 정성껏 제작합니다.",
    pillar2Title: "WhatsApp 원클릭 주문",
    pillar2Desc: "비밀번호나 쿠키 없이 선택한 옵션이 주문서로 자동 작성됩니다.",
    pillar3Title: "정직한 상품 정보",
    pillar3Desc: "가짜 리뷰나 허위 판매량 없이 정확한 스펙과 가격만 안내합니다.",
    shelfTitle: "이주의 추천 선반 & 프로모션",
    shelfSubtitle: "좌우로 스크롤하여 대표 상품과 시즌 할인 품목을 확인하세요.",
    shelfPrev: "선반 왼쪽으로 이동",
    shelfNext: "선반 오른쪽으로 이동",
    catalogTitle: "전체 카탈로그",
    searchPlaceholder: "원두, 도자기, 티, 산지 검색... (/ 키 입력)",
    searchClear: "검색어 지우기",
    sortLabel: "정렬",
    sortFeatured: "추천순",
    sortPriceAsc: "가격: 낮은순",
    sortPriceDesc: "가격: 높은순",
    sortNewest: "신상품순",
    sortNameAsc: "이름순 (A–Z)",
    tabAll: "전체 보기",
    tabPromo: "할인 상품",
    showingCount: (shown, total) => `총 ${total}개 중 ${shown}개 상품 표시`,
    badge_new: "신상품",
    badge_bestseller: "베스트",
    badge_promo: "할인",
    viewDetail: "옵션 & 상세보기",
    quickAdd: "+ 담기",
    emptyTitle: "일치하는 상품이 없습니다",
    emptyDesc: "다른 검색어를 입력하거나 카테고리 필터를 초기화해 보세요.",
    emptyReset: "검색 및 필터 초기화",
    modalClose: "닫기",
    skuLabel: "상품 코드",
    addToCartModal: "장바구니 담기",
    directWaModal: "이 상품 바로 WhatsApp 주문",
    addedToast: (name) => `"${name}" 상품이 장바구니에 담겼습니다`,
    cartTitle: "장바구니",
    cartEmptyTitle: "장바구니가 비어 있습니다",
    cartEmptyDesc: "카탈로그에서 원하는 상품과 옵션을 선택해 담아보세요.",
    freeShipProgress: (rem) => `${rem} 더 담으시면 자바·발리 무료 배송이 적용됩니다!`,
    freeShipUnlocked: "🎉 자바·발리 무료 배송 혜택이 적용되었습니다!",
    removeItem: "삭제",
    promoPlaceholder: "할인 코드 입력 (예: ATELIER10)",
    promoApply: "적용",
    promoApplied: (code, pct) => `${code} 코드 적용됨 (-${pct}%)`,
    promoInvalid: "유효하지 않은 코드이거나 최소 주문 금액 미만입니다.",
    buyerNotePlaceholder: "배송 지역 또는 요청사항 입력 (선택)",
    subtotalLabel: "상품 합계",
    discountLabel: "할인 금액",
    totalLabel: "예상 결제 총액",
    waCheckoutBtn: "WhatsApp으로 주문서 보내기",
    waCopyBtn: "주문서 텍스트 복사",
    waCopiedToast: "주문서 내용이 클립보드에 복사되었습니다!",
    waPreviewLabel: "WhatsApp 자동 주문서 미리보기:",
    waGreeting: (brand) => `안녕하세요 ${brand}, 아래 상품을 주문하고 싶습니다:`,
    waTotalLine: "예상 합계",
    waNoteLine: "요청사항",
    waFooterLine: "재고 여부와 배송비 안내 부탁드립니다. 감사합니다!",
    footerStoryTitle: "아틀리에 소개",
    footerContactTitle: "공방 위치 & 운영 시간",
    footerGuideTitle: "간편한 JSON 상품 관리",
    footerGuideDesc: "모든 상품, 옵션 가격, 3개 국어 번역, 음악 목록, WhatsApp 번호는 단 하나의 JSON 파일(`data/store-config.json`)에서 관리됩니다.",
    footerGuideBtn: "상품 수정 가이드 (JSON)",
    guideModalTitle: "판매자 가이드 — `data/store-config.json` 편집 방법",
  },
};

const STORAGE_KEYS = {
  lang: "na_store_lang",
  theme: "na_store_theme",
  cart: "na_store_cart_v1",
};

function safeStorageGet(key, fallback = null) {
  try {
    const val = window.localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch (_) {
    return fallback;
  }
}

function safeStorageSet(key, val) {
  try {
    window.localStorage.setItem(key, val);
  } catch (_) {
    // Ignore private-mode quota restrictions
  }
}

const state = {
  config: null,
  lang: "id",
  theme: document.documentElement.getAttribute("data-theme") || "light",
  searchQuery: "",
  activeCategory: "all",
  sortBy: "featured",
  cart: [],
  appliedPromoCode: "",
  promoFeedback: "",
  buyerNote: "",
  modalProduct: null,
  modalSelectedVariants: {},
  modalImageIndex: 0,
  music: null,
};

/* ==========================================================================
   Data Loading (Single Source of Truth: data/store-config.json)
   ========================================================================== */
async function loadStoreConfig() {
  try {
    const res = await fetch("./data/store-config.json", { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (_) {
    if (window.__STORE_CONFIG_FALLBACK__) {
      return window.__STORE_CONFIG_FALLBACK__;
    }
    throw new Error("Unable to load data/store-config.json");
  }
}

function t(fieldObj) {
  if (!fieldObj) return "";
  if (typeof fieldObj === "string") return fieldObj;
  return fieldObj[state.lang] || fieldObj.en || fieldObj.id || "";
}

function ui(key) {
  const dict = UI_STRINGS[state.lang] || UI_STRINGS.en;
  return dict[key] ?? UI_STRINGS.en[key] ?? key;
}

/* ==========================================================================
   Currency & Price Formatting
   ========================================================================== */
function formatIdr(amountIdr) {
  const rounded = Math.round(Number(amountIdr) || 0);
  return "Rp" + rounded.toLocaleString("id-ID");
}

function formatSecondaryCurrency(amountIdr) {
  if (!state.config || state.lang === "id") return "";
  const rates = state.config.store?.currencies?.displayRates || {};
  if (state.lang === "en" && rates.USD) {
    const usd = (Number(amountIdr) * rates.USD.rate).toFixed(rates.USD.decimals);
    return `(~$${usd})`;
  }
  if (state.lang === "ko" && rates.KRW) {
    const krw = Math.round(Number(amountIdr) * rates.KRW.rate).toLocaleString("ko-KR");
    return `(~₩${krw})`;
  }
  return "";
}

function getDefaultVariantsForProduct(product) {
  const map = {};
  for (const group of product.variants || []) {
    if (group.options && group.options.length > 0) {
      map[group.id] = group.options[0].id;
    }
  }
  return map;
}

function computeProductUnitPrice(product, selectedVariantsMap) {
  let price = Number(product.priceIdr) || 0;
  let compareAt = product.compareAtPriceIdr ? Number(product.compareAtPriceIdr) : null;
  for (const group of product.variants || []) {
    const chosenId = selectedVariantsMap?.[group.id];
    const opt = (group.options || []).find((o) => o.id === chosenId) || group.options?.[0];
    if (opt && opt.priceDeltaIdr) {
      price += Number(opt.priceDeltaIdr);
      if (compareAt !== null) compareAt += Number(opt.priceDeltaIdr);
    }
  }
  return { price, compareAt };
}

function describeSelectedVariants(product, selectedVariantsMap, targetLang = state.lang) {
  const parts = [];
  for (const group of product.variants || []) {
    const chosenId = selectedVariantsMap?.[group.id];
    const opt = (group.options || []).find((o) => o.id === chosenId) || group.options?.[0];
    if (opt) {
      const label = opt.label?.[targetLang] || opt.label?.en || opt.label?.id || opt.id;
      parts.push(label);
    }
  }
  return parts.join(" · ");
}

/* ==========================================================================
   View Transition Helper & Tactile Button Ripple
   ========================================================================== */
function withViewTransition(fn) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && typeof document.startViewTransition === "function") {
    const vt = document.startViewTransition(() => fn());
    vt.ready?.catch(() => {});
    vt.finished?.catch(() => {});
  } else {
    fn();
  }
}

function attachButtonRippleDelegation() {
  document.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    if (state.music) state.music.playClickChime();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");
    ripple.className = "btn-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    btn.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
  });
}

/* ==========================================================================
   SEO & Dynamic Structured Data (JSON-LD Store + Product Offers)
   ========================================================================== */
function updateSeoAndJsonLd() {
  const store = state.config.store;
  document.documentElement.lang = state.lang;
  const pageTitle = `${store.brandName} — ${t(store.tagline)}`;
  document.title = pageTitle;

  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute("content", t(store.heroSubtitle));
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute("content", pageTitle);
  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute("content", t(store.heroSubtitle));

  const jsonLdEl = document.getElementById("store-jsonld");
  if (!jsonLdEl) return;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: store.brandName,
    description: t(store.tagline),
    telephone: `+${store.whatsappNumber}`,
    email: store.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: t(store.location),
      addressCountry: "ID",
    },
    openingHours: t(store.hours),
    makesOffer: state.config.products.map((p) => ({
      "@type": "Offer",
      priceCurrency: "IDR",
      price: p.priceIdr,
      availability: p.stockStatus === "in_stock"
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      itemOffered: {
        "@type": "Product",
        name: t(p.name),
        sku: p.sku,
        description: t(p.description),
        image: p.images[0],
        category: p.category,
      },
    })),
  };
  jsonLdEl.textContent = JSON.stringify(structuredData, null, 2);
}

/* ==========================================================================
   Rendering: Header, Hero, Shelf Rail, Filter Tabs, Product Grid & Footer
   ========================================================================== */
function getCategoryName(catId) {
  const cat = (state.config.categories || []).find((c) => c.id === catId);
  return cat ? `${cat.icon} ${t(cat.name)}` : catId;
}

function createProductCardElement(product) {
  const article = document.createElement("article");
  article.className = "product-card";
  article.setAttribute("data-product-id", product.id);

  const badgesHtml = (product.badges || [])
    .map((b) => `<span class="badge badge-${b}">${escapeHtml(ui(`badge_${b}`))}</span>`)
    .join("");

  const fxHint = formatSecondaryCurrency(product.priceIdr);
  const compareHtml = product.compareAtPriceIdr
    ? `<span class="price-compare">${formatIdr(product.compareAtPriceIdr)}</span>`
    : "";

  article.innerHTML = `
    <div class="card-media" role="button" tabindex="0" aria-label="${escapeHtml(t(product.name))}">
      <div class="badge-stack">${badgesHtml}</div>
      <img src="${escapeHtml(product.images[0])}" alt="${escapeHtml(t(product.name))}" loading="lazy" decoding="async" width="600" height="600">
    </div>
    <div class="card-body">
      <div class="card-category">${escapeHtml(getCategoryName(product.category))}</div>
      <h3 class="card-title">
        <button type="button" class="card-title-btn">${escapeHtml(t(product.name))}</button>
      </h3>
      <p class="card-subtitle">${escapeHtml(t(product.subtitle))}</p>
      <div class="card-price-row">
        <span class="price-current">${formatIdr(product.priceIdr)}</span>
        ${compareHtml}
        ${fxHint ? `<span class="price-fx">${escapeHtml(fxHint)}</span>` : ""}
      </div>
      <div class="card-actions">
        <button type="button" class="btn btn-secondary btn-compact js-open-detail">${escapeHtml(ui("viewDetail"))}</button>
        <button type="button" class="btn btn-primary btn-compact js-quick-add" aria-label="${escapeHtml(ui("quickAdd"))} ${escapeHtml(t(product.name))}">${escapeHtml(ui("quickAdd"))}</button>
      </div>
    </div>
  `;

  const openDetail = () => openProductModal(product.id);
  article.querySelector(".card-media").addEventListener("click", openDetail);
  article.querySelector(".card-media").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openDetail();
    }
  });
  article.querySelector(".card-title-btn").addEventListener("click", openDetail);
  article.querySelector(".js-open-detail").addEventListener("click", openDetail);
  article.querySelector(".js-quick-add").addEventListener("click", () => {
    addToCart(product.id, getDefaultVariantsForProduct(product), 1);
  });

  return article;
}

function renderFeaturedShelf() {
  const rail = document.getElementById("featured-rail");
  if (!rail) return;
  rail.innerHTML = "";
  const featured = state.config.products.filter((p) => p.featuredRail);
  for (const prod of featured) {
    rail.appendChild(createProductCardElement(prod));
  }
}

function renderFilterTabs() {
  const wrap = document.getElementById("category-tabs");
  if (!wrap) return;
  wrap.innerHTML = "";

  const totalAll = state.config.products.length;
  const totalPromo = state.config.products.filter((p) => (p.badges || []).includes("promo")).length;

  const tabs = [
    { id: "all", label: `${ui("tabAll")} (${totalAll})` },
    ...state.config.categories.map((c) => {
      const cnt = state.config.products.filter((p) => p.category === c.id).length;
      return { id: c.id, label: `${c.icon} ${t(c.name)} (${cnt})` };
    }),
    { id: "promo", label: `🏷️ ${ui("tabPromo")} (${totalPromo})` },
  ];

  for (const tab of tabs) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.role = "tab";
    const active = state.activeCategory === tab.id;
    btn.className = `filter-tab${active ? " is-active" : ""}`;
    btn.setAttribute("aria-selected", active ? "true" : "false");
    btn.textContent = tab.label;
    btn.addEventListener("click", () => {
      withViewTransition(() => {
        state.activeCategory = tab.id;
        renderFilterTabs();
        renderCatalogGrid();
      });
    });
    wrap.appendChild(btn);
  }
}

function getFilteredAndSortedProducts() {
  const q = state.searchQuery.trim().toLowerCase();
  let list = state.config.products.filter((p) => {
    if (state.activeCategory === "promo") {
      if (!(p.badges || []).includes("promo")) return false;
    } else if (state.activeCategory !== "all" && p.category !== state.activeCategory) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      t(p.name),
      t(p.subtitle),
      t(p.description),
      p.sku,
      ...(p.specs?.[state.lang] || p.specs?.en || []),
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(q);
  });

  list = [...list];
  if (state.sortBy === "price-asc") {
    list.sort((a, b) => a.priceIdr - b.priceIdr);
  } else if (state.sortBy === "price-desc") {
    list.sort((a, b) => b.priceIdr - a.priceIdr);
  } else if (state.sortBy === "newest") {
    list.sort((a, b) => (b.createdOrder || 0) - (a.createdOrder || 0));
  } else if (state.sortBy === "name-asc") {
    list.sort((a, b) => t(a.name).localeCompare(t(b.name), state.lang));
  }
  return list;
}

function renderCatalogGrid() {
  const grid = document.getElementById("product-grid");
  const emptyBox = document.getElementById("catalog-empty");
  const countEl = document.getElementById("catalog-count");
  if (!grid || !emptyBox) return;

  const filtered = getFilteredAndSortedProducts();
  const total = state.config.products.length;
  if (countEl) countEl.textContent = ui("showingCount")(filtered.length, total);

  grid.innerHTML = "";
  if (filtered.length === 0) {
    grid.hidden = true;
    emptyBox.hidden = false;
    announcePolite(ui("emptyTitle"));
    return;
  }

  grid.hidden = false;
  emptyBox.hidden = true;
  for (const prod of filtered) {
    grid.appendChild(createProductCardElement(prod));
  }
}

function renderStaticCopy() {
  const store = state.config.store;

  setText("skip-link", ui("skipToContent"));
  setText("announcement-bar", t(store.announcement));
  setText("brand-name", store.brandName);
  setText("brand-tagline-short", `${store.foundedYear} · Bandung`);

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    const isDark = state.theme === "dark";
    themeBtn.textContent = isDark ? `☀️ ${ui("themeLight")}` : `🌙 ${ui("themeDark")}`;
    themeBtn.setAttribute("aria-label", isDark ? ui("themeLight") : ui("themeDark"));
  }

  setText("cart-btn-label", ui("cartBtn"));

  setText("hero-eyebrow", ui("heroEyebrow"));
  setText("hero-title", t(store.heroTitle));
  setText("hero-subtitle", t(store.heroSubtitle));
  setText("cta-explore", ui("ctaExplore"));
  setText("cta-featured", ui("ctaFeatured"));
  setText("pillar-1-title", ui("pillar1Title"));
  setText("pillar-1-desc", ui("pillar1Desc"));
  setText("pillar-2-title", ui("pillar2Title"));
  setText("pillar-2-desc", ui("pillar2Desc"));
  setText("pillar-3-title", ui("pillar3Title"));
  setText("pillar-3-desc", ui("pillar3Desc"));

  setText("shelf-title", ui("shelfTitle"));
  setText("shelf-subtitle", ui("shelfSubtitle"));
  const prevBtn = document.getElementById("shelf-prev");
  const nextBtn = document.getElementById("shelf-next");
  if (prevBtn) prevBtn.setAttribute("aria-label", ui("shelfPrev"));
  if (nextBtn) nextBtn.setAttribute("aria-label", ui("shelfNext"));

  setText("catalog-title", ui("catalogTitle"));
  const searchInput = document.getElementById("search-input");
  if (searchInput) searchInput.setAttribute("placeholder", ui("searchPlaceholder"));
  const searchClear = document.getElementById("search-clear");
  if (searchClear) searchClear.setAttribute("aria-label", ui("searchClear"));

  setText("sort-label", ui("sortLabel"));
  setText("opt-featured", ui("sortFeatured"));
  setText("opt-price-asc", ui("sortPriceAsc"));
  setText("opt-price-desc", ui("sortPriceDesc"));
  setText("opt-newest", ui("sortNewest"));
  setText("opt-name-asc", ui("sortNameAsc"));

  setText("empty-title", ui("emptyTitle"));
  setText("empty-desc", ui("emptyDesc"));
  setText("empty-reset-btn", ui("emptyReset"));

  // Footer
  setText("footer-story-title", ui("footerStoryTitle"));
  setText("footer-story-text", t(store.tagline));
  setText("footer-contact-title", ui("footerContactTitle"));
  setText("footer-address", t(store.location));
  setText("footer-hours", t(store.hours));
  const waFooter = document.getElementById("footer-wa-link");
  if (waFooter) {
    waFooter.href = `https://wa.me/${store.whatsappNumber}`;
    waFooter.textContent = `WhatsApp: +${store.whatsappNumber}`;
  }
  const emailFooter = document.getElementById("footer-email-link");
  if (emailFooter) {
    emailFooter.href = `mailto:${store.email}`;
    emailFooter.textContent = store.email;
  }
  setText("footer-ig", `Instagram: ${store.instagramHandle}`);
  setText("footer-guide-title", ui("footerGuideTitle"));
  setText("footer-guide-desc", ui("footerGuideDesc"));
  setText("footer-guide-btn", ui("footerGuideBtn"));
  setText("guide-modal-title", ui("guideModalTitle"));

  if (state.music) state.music.emitState();
}

/* ==========================================================================
   Product Detail Modal (<dialog>)
   ========================================================================== */
function openProductModal(productId) {
  const product = state.config.products.find((p) => p.id === productId);
  if (!product) return;

  state.modalProduct = product;
  state.modalSelectedVariants = getDefaultVariantsForProduct(product);
  state.modalImageIndex = 0;

  renderProductModalContent();
  const dlg = document.getElementById("product-modal");
  if (dlg && !dlg.open) {
    dlg.showModal();
  }
}

function renderProductModalContent() {
  const p = state.modalProduct;
  if (!p) return;
  const container = document.getElementById("product-modal-body");
  setText("product-modal-close-text", ui("modalClose"));

  const { price, compareAt } = computeProductUnitPrice(p, state.modalSelectedVariants);
  const fx = formatSecondaryCurrency(price);
  const activeImg = p.images[state.modalImageIndex] || p.images[0];

  const thumbsHtml = p.images
    .map(
      (img, idx) => `
      <button type="button" class="thumb-btn" data-idx="${idx}" aria-current="${idx === state.modalImageIndex ? "true" : "false"}" aria-label="View ${idx + 1}">
        <img src="${escapeHtml(img)}" alt="${escapeHtml(t(p.name))} (${idx + 1})" width="180" height="180">
      </button>`
    )
    .join("");

  const specs = p.specs?.[state.lang] || p.specs?.en || [];
  const specsHtml = specs.map((s) => `<li class="spec-chip">${escapeHtml(s)}</li>`).join("");

  const variantsHtml = (p.variants || [])
    .map((group) => {
      const chosen = state.modalSelectedVariants[group.id];
      const optsHtml = (group.options || [])
        .map((opt) => {
          const deltaTxt = opt.priceDeltaIdr
            ? ` (${opt.priceDeltaIdr > 0 ? "+" : ""}${formatIdr(opt.priceDeltaIdr)})`
            : "";
          return `<button type="button" class="variant-pill" data-group="${escapeHtml(group.id)}" data-opt="${escapeHtml(opt.id)}" aria-pressed="${chosen === opt.id ? "true" : "false"}">${escapeHtml(t(opt.label))}${escapeHtml(deltaTxt)}</button>`;
        })
        .join("");
      return `
        <div class="variant-group">
          <span class="variant-label">${escapeHtml(t(group.name))}</span>
          <div class="variant-options">${optsHtml}</div>
        </div>
      `;
    })
    .join("");

  container.innerHTML = `
    <div class="detail-grid">
      <div>
        <div class="gallery-main">
          <img src="${escapeHtml(activeImg)}" alt="${escapeHtml(t(p.name))}" width="600" height="600">
        </div>
        <div class="gallery-thumbs">${thumbsHtml}</div>
      </div>
      <div>
        <div class="card-category">${escapeHtml(getCategoryName(p.category))} · ${escapeHtml(ui("skuLabel"))}: ${escapeHtml(p.sku)}</div>
        <h2 class="section-title" style="margin-top:4px">${escapeHtml(t(p.name))}</h2>
        <p class="section-subtitle" style="margin-bottom:14px">${escapeHtml(t(p.subtitle))}</p>
        <div class="card-price-row">
          <span class="price-current" style="font-size:1.45rem">${formatIdr(price)}</span>
          ${compareAt ? `<span class="price-compare">${formatIdr(compareAt)}</span>` : ""}
          ${fx ? `<span class="price-fx">${escapeHtml(fx)}</span>` : ""}
        </div>
        <p style="font-size:0.94rem;color:var(--text-secondary)">${escapeHtml(t(p.description))}</p>
        <ul class="spec-list">${specsHtml}</ul>
        ${variantsHtml}
        <div style="display:grid;gap:10px;margin-top:20px">
          <button type="button" class="btn btn-primary" id="modal-add-cart">${escapeHtml(ui("addToCartModal"))} — ${formatIdr(price)}</button>
          <a class="btn btn-whatsapp" id="modal-direct-wa" target="_blank" rel="noopener noreferrer">💬 ${escapeHtml(ui("directWaModal"))}</a>
        </div>
      </div>
    </div>
  `;

  const singleItemWaText = buildSingleItemWhatsAppMessage(p, state.modalSelectedVariants, price);
  const directWa = container.querySelector("#modal-direct-wa");
  directWa.href = `https://wa.me/${state.config.store.whatsappNumber}?text=${encodeURIComponent(singleItemWaText)}`;

  container.querySelectorAll(".thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.modalImageIndex = Number(btn.dataset.idx) || 0;
      renderProductModalContent();
    });
  });

  container.querySelectorAll(".variant-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.modalSelectedVariants[pill.dataset.group] = pill.dataset.opt;
      renderProductModalContent();
    });
  });

  container.querySelector("#modal-add-cart").addEventListener("click", () => {
    addToCart(p.id, { ...state.modalSelectedVariants }, 1);
    document.getElementById("product-modal").close();
  });
}

/* ==========================================================================
   Cart & Pre-Formatted WhatsApp Checkout
   ========================================================================== */
function loadSavedCart() {
  const raw = safeStorageGet(STORAGE_KEYS.cart);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function persistCart() {
  safeStorageSet(STORAGE_KEYS.cart, JSON.stringify(state.cart));
}

function makeCartKey(productId, variantsMap) {
  const sorted = Object.keys(variantsMap || {})
    .sort()
    .map((k) => `${k}:${variantsMap[k]}`)
    .join("|");
  return `${productId}__${sorted}`;
}

function addToCart(productId, variantsMap, qty = 1) {
  const product = state.config.products.find((p) => p.id === productId);
  if (!product) return;

  const key = makeCartKey(productId, variantsMap);
  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      productId,
      variants: { ...variantsMap },
      qty,
    });
  }

  persistCart();
  updateCartBadgesAndFab(true);
  renderCartDrawer();
  showToast(ui("addedToast")(t(product.name)));
}

function updateItemQty(key, delta) {
  const idx = state.cart.findIndex((i) => i.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  persistCart();
  updateCartBadgesAndFab(false);
  renderCartDrawer();
}

function removeCartItem(key) {
  state.cart = state.cart.filter((i) => i.key !== key);
  persistCart();
  updateCartBadgesAndFab(false);
  renderCartDrawer();
}

function calculateCartTotals() {
  let subtotal = 0;
  let itemCount = 0;
  const enriched = [];

  for (const item of state.cart) {
    const product = state.config.products.find((p) => p.id === item.productId);
    if (!product) continue;
    const { price } = computeProductUnitPrice(product, item.variants);
    const lineTotal = price * item.qty;
    subtotal += lineTotal;
    itemCount += item.qty;
    enriched.push({
      ...item,
      product,
      unitPrice: price,
      lineTotal,
      variantSummary: describeSelectedVariants(product, item.variants),
    });
  }

  let discount = 0;
  let activePromo = null;
  if (state.appliedPromoCode) {
    const found = (state.config.store.promoCodes || []).find(
      (c) => c.code.toUpperCase() === state.appliedPromoCode.toUpperCase()
    );
    if (found && subtotal >= (found.minSubtotalIdr || 0)) {
      activePromo = found;
      discount = Math.round((subtotal * found.discountPercent) / 100);
    }
  }

  const total = Math.max(0, subtotal - discount);
  return { enriched, itemCount, subtotal, discount, total, activePromo };
}

function buildSingleItemWhatsAppMessage(product, variantsMap, unitPrice) {
  const brand = state.config.store.brandName;
  const vText = describeSelectedVariants(product, variantsMap);
  return [
    ui("waGreeting")(brand),
    "",
    `1. ${t(product.name)} (${product.sku})`,
    vText ? `   • ${vText}` : null,
    `   • 1 × ${formatIdr(unitPrice)} = ${formatIdr(unitPrice)}`,
    "",
    `${ui("waTotalLine")}: ${formatIdr(unitPrice)}`,
    ui("waFooterLine"),
  ]
    .filter(Boolean)
    .join("\n");
}

function buildCartWhatsAppMessage(totals) {
  const brand = state.config.store.brandName;
  const lines = [ui("waGreeting")(brand), ""];

  totals.enriched.forEach((item, idx) => {
    lines.push(`${idx + 1}. ${t(item.product.name)} [${item.product.sku}]`);
    if (item.variantSummary) {
      lines.push(`   • ${item.variantSummary}`);
    }
    lines.push(`   • ${item.qty} × ${formatIdr(item.unitPrice)} = ${formatIdr(item.lineTotal)}`);
  });

  lines.push("");
  if (totals.discount > 0 && totals.activePromo) {
    lines.push(`${ui("subtotalLabel")}: ${formatIdr(totals.subtotal)}`);
    lines.push(`${ui("discountLabel")} (${totals.activePromo.code}): -${formatIdr(totals.discount)}`);
  }
  lines.push(`*${ui("waTotalLine")}: ${formatIdr(totals.total)}*`);

  if (state.buyerNote.trim()) {
    lines.push(`${ui("waNoteLine")}: ${state.buyerNote.trim()}`);
  }
  lines.push("");
  lines.push(ui("waFooterLine"));
  return lines.join("\n");
}

function updateCartBadgesAndFab(animateBump = false) {
  const totals = calculateCartTotals();
  setText("header-cart-count", String(totals.itemCount));

  const fab = document.getElementById("floating-cart-fab");
  if (!fab) return;

  setText("fab-cart-count", String(totals.itemCount));
  setText("fab-cart-total", formatIdr(totals.total));

  if (totals.itemCount > 0) {
    fab.classList.add("is-visible");
    if (animateBump) {
      fab.classList.remove("is-bumping");
      void fab.offsetWidth;
      fab.classList.add("is-bumping");
    }
  } else {
    fab.classList.remove("is-visible", "is-bumping");
  }
}

function renderCartDrawer() {
  setText("cart-drawer-title", ui("cartTitle"));
  setText("cart-close-text", ui("modalClose"));

  const totals = calculateCartTotals();
  const meter = document.getElementById("cart-shipping-meter");
  const threshold = Number(state.config.store.freeShippingThresholdIdr || 350000);
  if (meter) {
    if (totals.subtotal >= threshold && totals.itemCount > 0) {
      meter.textContent = ui("freeShipUnlocked");
    } else {
      meter.textContent = ui("freeShipProgress")(formatIdr(Math.max(0, threshold - totals.subtotal)));
    }
  }

  const itemsWrap = document.getElementById("cart-items-list");
  const footerWrap = document.getElementById("cart-footer-panel");
  if (!itemsWrap || !footerWrap) return;

  if (totals.enriched.length === 0) {
    itemsWrap.innerHTML = `
      <div class="empty-state" style="margin-top:24px">
        <h3>${escapeHtml(ui("cartEmptyTitle"))}</h3>
        <p>${escapeHtml(ui("cartEmptyDesc"))}</p>
      </div>
    `;
    footerWrap.hidden = true;
    return;
  }

  footerWrap.hidden = false;
  itemsWrap.innerHTML = totals.enriched
    .map(
      (item) => `
      <div class="cart-item" data-key="${escapeHtml(item.key)}">
        <img class="cart-item-img" src="${escapeHtml(item.product.images[0])}" alt="${escapeHtml(t(item.product.name))}" width="64" height="64">
        <div>
          <div style="display:flex;justify-content:space-between;gap:8px">
            <strong style="font-size:0.93rem">${escapeHtml(t(item.product.name))}</strong>
            <strong style="font-size:0.93rem">${formatIdr(item.lineTotal)}</strong>
          </div>
          ${item.variantSummary ? `<div style="font-size:0.8rem;color:var(--text-secondary)">${escapeHtml(item.variantSummary)}</div>` : ""}
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:4px">
            <div class="qty-controls">
              <button type="button" class="qty-btn js-qty-dec" aria-label="Decrease quantity">−</button>
              <span style="min-width:24px;text-align:center;font-weight:700">${item.qty}</span>
              <button type="button" class="qty-btn js-qty-inc" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="btn btn-secondary btn-compact js-remove-item" style="min-height:32px;padding:4px 10px;font-size:0.78rem">${escapeHtml(ui("removeItem"))}</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  itemsWrap.querySelectorAll(".cart-item").forEach((row) => {
    const key = row.dataset.key;
    row.querySelector(".js-qty-dec").addEventListener("click", () => updateItemQty(key, -1));
    row.querySelector(".js-qty-inc").addEventListener("click", () => updateItemQty(key, 1));
    row.querySelector(".js-remove-item").addEventListener("click", () => removeCartItem(key));
  });

  const waMessage = buildCartWhatsAppMessage(totals);
  const waUrl = `https://wa.me/${state.config.store.whatsappNumber}?text=${encodeURIComponent(waMessage)}`;
  const fxGrand = formatSecondaryCurrency(totals.total);
  const dynamicPromoFeedback = state.appliedPromoCode
    ? (totals.activePromo
        ? ui("promoApplied")(totals.activePromo.code, totals.activePromo.discountPercent)
        : ui("promoInvalid"))
    : "";

  footerWrap.innerHTML = `
    <div class="promo-row">
      <input type="text" id="promo-code-input" class="promo-input" value="${escapeHtml(state.appliedPromoCode)}" placeholder="${escapeHtml(ui("promoPlaceholder"))}" aria-label="${escapeHtml(ui("promoPlaceholder"))}">
      <button type="button" id="promo-apply-btn" class="btn btn-secondary btn-compact">${escapeHtml(ui("promoApply"))}</button>
    </div>
    ${dynamicPromoFeedback ? `<div style="font-size:0.8rem;color:var(--accent);font-weight:600;margin-bottom:8px">${escapeHtml(dynamicPromoFeedback)}</div>` : ""}
    <input type="text" id="buyer-note-input" class="note-input" value="${escapeHtml(state.buyerNote)}" placeholder="${escapeHtml(ui("buyerNotePlaceholder"))}" aria-label="${escapeHtml(ui("buyerNotePlaceholder"))}">
    <div class="totals-block">
      <div class="totals-line">
        <span>${escapeHtml(ui("subtotalLabel"))}</span>
        <span>${formatIdr(totals.subtotal)}</span>
      </div>
      ${totals.discount > 0 ? `<div class="totals-line" style="color:var(--whatsapp)"><span>${escapeHtml(ui("discountLabel"))}</span><span>−${formatIdr(totals.discount)}</span></div>` : ""}
      <div class="totals-line totals-grand">
        <span>${escapeHtml(ui("totalLabel"))}</span>
        <span>${formatIdr(totals.total)} ${fxGrand ? `<small style="font-weight:500;color:var(--text-muted)">${escapeHtml(fxGrand)}</small>` : ""}</span>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr auto;gap:8px">
      <a id="wa-checkout-link" class="btn btn-whatsapp" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">💬 ${escapeHtml(ui("waCheckoutBtn"))}</a>
      <button type="button" id="wa-copy-btn" class="btn btn-secondary" title="${escapeHtml(ui("waCopyBtn"))}">📋 ${escapeHtml(ui("waCopyBtn"))}</button>
    </div>
    <div style="margin-top:10px;font-size:0.78rem;font-weight:700;color:var(--text-secondary)">${escapeHtml(ui("waPreviewLabel"))}</div>
    <pre class="wa-preview-box" id="wa-message-preview">${escapeHtml(waMessage)}</pre>
  `;

  footerWrap.querySelector("#promo-apply-btn").addEventListener("click", () => {
    const code = footerWrap.querySelector("#promo-code-input").value.trim();
    state.appliedPromoCode = code;
    const check = calculateCartTotals();
    if (code && check.activePromo) {
      state.promoFeedback = ui("promoApplied")(check.activePromo.code, check.activePromo.discountPercent);
    } else if (code) {
      state.promoFeedback = ui("promoInvalid");
    } else {
      state.promoFeedback = "";
    }
    updateCartBadgesAndFab(false);
    renderCartDrawer();
  });

  footerWrap.querySelector("#buyer-note-input").addEventListener("input", (e) => {
    state.buyerNote = e.target.value;
    const updatedMsg = buildCartWhatsAppMessage(calculateCartTotals());
    const prevEl = document.getElementById("wa-message-preview");
    const linkEl = document.getElementById("wa-checkout-link");
    if (prevEl) prevEl.textContent = updatedMsg;
    if (linkEl) {
      linkEl.href = `https://wa.me/${state.config.store.whatsappNumber}?text=${encodeURIComponent(updatedMsg)}`;
    }
  });

  footerWrap.querySelector("#wa-copy-btn").addEventListener("click", async () => {
    const msg = buildCartWhatsAppMessage(calculateCartTotals());
    try {
      await navigator.clipboard.writeText(msg);
    } catch (_) {
      // Fallback copy
    }
    showToast(ui("waCopiedToast"));
  });
}

/* ==========================================================================
   Music Bar UI Binding
   ========================================================================== */
function updateMusicBarUi(mState) {
  const modePill = document.getElementById("music-mode-btn");
  const titleEl = document.getElementById("music-now-playing");
  const playBtn = document.getElementById("music-play-btn");
  const nextBtn = document.getElementById("music-next-btn");
  const chimeBtn = document.getElementById("music-chime-btn");

  if (modePill) {
    const label = mState.mode === "day" ? ui("musicDay") : ui("musicNight");
    modePill.textContent = mState.isAutoMode ? `${label} (${ui("musicAutoSuffix")})` : label;
  }
  if (titleEl) {
    const prefix = mState.isPlaying ? ui("musicPlayingPrefix") : ui("musicPausedPrefix");
    titleEl.textContent = `${prefix} ${mState.trackTitle}`;
  }
  if (playBtn) {
    playBtn.textContent = mState.isPlaying ? ui("musicPause") : ui("musicPlay");
    playBtn.setAttribute("aria-pressed", mState.isPlaying ? "true" : "false");
  }
  if (nextBtn) {
    nextBtn.textContent = ui("musicNext");
  }
  if (chimeBtn) {
    chimeBtn.textContent = mState.uiSoundEnabled ? ui("chimeOn") : ui("chimeOff");
    chimeBtn.setAttribute("aria-pressed", mState.uiSoundEnabled ? "true" : "false");
  }
}

/* ==========================================================================
   Utilities & Initialization
   ========================================================================== */
function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let toastTimer = null;
function showToast(message) {
  const banner = document.getElementById("toast-banner");
  if (!banner) return;
  banner.textContent = message;
  banner.classList.add("is-shown");
  announcePolite(message);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => banner.classList.remove("is-shown"), 2400);
}

function announcePolite(message) {
  const live = document.getElementById("aria-live-region");
  if (live) live.textContent = message;
}

function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", state.theme);
  safeStorageSet(STORAGE_KEYS.theme, state.theme);
  renderStaticCopy();
}

function refreshAllViews() {
  updateSeoAndJsonLd();
  renderStaticCopy();
  renderFeaturedShelf();
  renderFilterTabs();
  renderCatalogGrid();
  updateCartBadgesAndFab(false);
  renderCartDrawer();
  if (state.modalProduct && document.getElementById("product-modal")?.open) {
    renderProductModalContent();
  }
}

async function initStorefront() {
  attachButtonRippleDelegation();
  state.config = await loadStoreConfig();

  const savedLang = safeStorageGet(STORAGE_KEYS.lang);
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang && UI_STRINGS[urlLang]) {
    state.lang = urlLang;
  } else if (savedLang && UI_STRINGS[savedLang]) {
    state.lang = savedLang;
  } else {
    state.lang = state.config.store?.defaultLanguage || "id";
  }

  const urlTheme = new URLSearchParams(window.location.search).get("theme");
  if (urlTheme === "dark" || urlTheme === "light") {
    applyTheme(urlTheme);
  }

  state.cart = loadSavedCart();

  // Language switcher
  const langSelect = document.getElementById("lang-switcher");
  if (langSelect) {
    langSelect.value = state.lang;
    langSelect.addEventListener("change", (e) => {
      withViewTransition(() => {
        state.lang = e.target.value;
        safeStorageSet(STORAGE_KEYS.lang, state.lang);
        refreshAllViews();
      });
    });
  }

  // Theme toggle
  document.getElementById("theme-toggle")?.addEventListener("click", () => {
    withViewTransition(() => {
      applyTheme(state.theme === "dark" ? "light" : "dark");
    });
  });

  // Ambient Day/Night music player (strictly no autoplay)
  state.music = new AmbientMusicController(
    state.config.playlists,
    () => state.lang,
    (mState) => updateMusicBarUi(mState)
  );
  state.music.emitState();

  document.getElementById("music-play-btn")?.addEventListener("click", () => state.music.togglePlay());
  document.getElementById("music-next-btn")?.addEventListener("click", () => state.music.nextTrack(true));
  document.getElementById("music-mode-btn")?.addEventListener("click", () => state.music.toggleDayNightMode());
  document.getElementById("music-chime-btn")?.addEventListener("click", () => state.music.toggleUiSound());

  // Shelf carousel arrows
  const rail = document.getElementById("featured-rail");
  document.getElementById("shelf-prev")?.addEventListener("click", () => {
    rail?.scrollBy({ left: -310, behavior: "smooth" });
  });
  document.getElementById("shelf-next")?.addEventListener("click", () => {
    rail?.scrollBy({ left: 310, behavior: "smooth" });
  });

  // Search, Clear, Sort & `/` Shortcut
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  searchInput?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    if (searchClear) searchClear.hidden = !state.searchQuery;
    renderCatalogGrid();
  });
  searchClear?.addEventListener("click", () => {
    state.searchQuery = "";
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    searchClear.hidden = true;
    renderCatalogGrid();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement !== searchInput && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      searchInput?.focus();
    }
  });

  document.getElementById("sort-select")?.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderCatalogGrid();
  });

  document.getElementById("empty-reset-btn")?.addEventListener("click", () => {
    state.searchQuery = "";
    state.activeCategory = "all";
    state.sortBy = "featured";
    if (searchInput) searchInput.value = "";
    if (searchClear) searchClear.hidden = true;
    const sortEl = document.getElementById("sort-select");
    if (sortEl) sortEl.value = "featured";
    renderFilterTabs();
    renderCatalogGrid();
  });

  // Modals & Drawers (close on backdrop click or close button)
  const prodModal = document.getElementById("product-modal");
  document.getElementById("product-modal-close")?.addEventListener("click", () => prodModal?.close());
  prodModal?.addEventListener("click", (e) => {
    if (e.target === prodModal) prodModal.close();
  });

  const cartDrawer = document.getElementById("cart-drawer");
  const openCart = () => {
    renderCartDrawer();
    if (cartDrawer && !cartDrawer.open) cartDrawer.showModal();
  };
  document.getElementById("header-cart-btn")?.addEventListener("click", openCart);
  document.getElementById("floating-cart-fab")?.addEventListener("click", openCart);
  document.getElementById("cart-drawer-close")?.addEventListener("click", () => cartDrawer?.close());
  cartDrawer?.addEventListener("click", (e) => {
    if (e.target === cartDrawer) cartDrawer.close();
  });

  const guideModal = document.getElementById("guide-modal");
  document.getElementById("footer-guide-btn")?.addEventListener("click", () => guideModal?.showModal());
  document.getElementById("guide-modal-close")?.addEventListener("click", () => guideModal?.close());
  guideModal?.addEventListener("click", (e) => {
    if (e.target === guideModal) guideModal.close();
  });

  refreshAllViews();

  // Register offline-first PWA Service Worker when served over HTTP(S)
  if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

initStorefront();
})();
