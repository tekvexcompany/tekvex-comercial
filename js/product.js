/** TekVex Labs — product detail experience. Product copy is trusted local data. */
(function () {
  "use strict";

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function checkoutFor(product) {
    return window.TekVexSite ? window.TekVexSite.getSafeCheckoutUrl(product.checkoutUrl) : "";
  }

  function actionFor(product) {
    const checkout = checkoutFor(product);
    return checkout
      ? { url: checkout, label: "Continue to Payhip", note: "Secure Payhip checkout · One-time payment · Delivery details shown at checkout", checkout: true }
      : { url: "", label: "Purchase link coming soon", note: "This product’s individual Payhip checkout link will be added here when available.", checkout: false };
  }

  const PRODUCT_PATHS = {
    "qubes-starter": { upsell: "linux-security", downsell: "secure-home-network" },
    "linux-security": { upsell: "docker-container-security", downsell: "cybersecurity-foundations" },
    "cybersecurity-foundations": { upsell: "threat-modeling", downsell: "secure-home-network" },
    "c-lowlevel": { upsell: "memory-binary-analysis", downsell: "networking-fundamentals" },
    "networking-fundamentals": { upsell: "linux-networking-firewall", downsell: "secure-home-network" },
    "web-application-security": { upsell: "threat-modeling", downsell: "cybersecurity-foundations" },
    "docker-container-security": { upsell: "distributed-systems-lab", downsell: "linux-security" },
    "git-secure-workflow": { upsell: "python-security-automation", downsell: "cybersecurity-foundations" },
    "linux-networking-firewall": { upsell: "docker-container-security", downsell: "networking-fundamentals" },
    "python-security-automation": { upsell: "ai-agents-engineering-course", downsell: "git-secure-workflow" },
    "digital-forensics-fundamentals": { upsell: "memory-binary-analysis", downsell: "cybersecurity-foundations" },
    "threat-modeling": { upsell: "distributed-architecture-course", downsell: "cybersecurity-foundations" },
    "secure-home-network": { upsell: "networking-fundamentals", downsell: "cybersecurity-foundations" },
    "memory-binary-analysis": { upsell: "c-lowlevel", downsell: "cybersecurity-foundations" },
    "ai-agents-engineering-course": { upsell: "ai-agent-starter-kit", downsell: "python-security-automation" },
    "distributed-systems-lab": { upsell: "distributed-architecture-course", downsell: "networking-fundamentals" },
    "ai-agent-starter-kit": { upsell: "ai-agents-engineering-course", downsell: "python-security-automation" },
    "distributed-architecture-course": { upsell: "distributed-systems-lab", downsell: "networking-fundamentals" }
  };

  function relatedCard(product, kind) {
    if (!product) return "";
    const isUpsell = kind === "upsell";
    return '<article class="path-card path-card--' + kind + '"><span class="mono-label mono-label--accent">' +
      (isUpsell ? 'NEXT LEVEL / UPSELL' : 'START SMALLER / DOWNSELL') + '</span><h3>' + escapeHtml(product.name) +
      '</h3><p>' + escapeHtml(product.shortDescription) + '</p><div class="path-card-bottom"><strong>' + escapeHtml(product.price) +
      '</strong><a class="btn btn-secondary" href="product.html?slug=' + encodeURIComponent(product.slug) + '">Explore offer <span aria-hidden="true">→</span></a></div></article>';
  }

  function setMeta(product, view) {
    const title = product.name + " — Technical Course & Lab | TekVex Labs";
    const url = "https://www.tekvexloja.com/product.html?slug=" + encodeURIComponent(product.slug);
    document.getElementById("page-title").textContent = title;
    document.getElementById("meta-description").setAttribute("content", product.shortDescription);
    document.getElementById("canonical-link").setAttribute("href", url);
    document.getElementById("og-title-tag").setAttribute("content", title);
    document.getElementById("og-desc-tag").setAttribute("content", product.shortDescription);
    document.getElementById("og-url-tag").setAttribute("content", url);
    document.getElementById("twitter-title-tag").setAttribute("content", title);
    document.getElementById("twitter-desc-tag").setAttribute("content", product.shortDescription);
    const productImage = "https://www.tekvexloja.com/digital-products/previews/" + encodeURIComponent(product.slug) + ".jpg";
    document.getElementById("og-image-tag").setAttribute("content", productImage);
    document.getElementById("twitter-image-tag").setAttribute("content", productImage);
    document.getElementById("breadcrumb-current").textContent = product.name;
    document.getElementById("og-type-tag").setAttribute("content", "product");
    const structuredData = document.createElement("script");
    structuredData.type = "application/ld+json";
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Course",
      name: product.name,
      description: product.description,
      educationalLevel: product.level,
      provider: { "@type": "Organization", name: "TekVex Labs", url: "https://www.tekvexloja.com/" },
      url: url
    });
    document.head.appendChild(structuredData);
  }

  function renderProduct(product, view) {
    const action = actionFor(product);
    const actionLink = (className, label) => '<a class="' + className + (action.checkout ? '' : ' is-disabled') + '" href="' + (action.checkout ? escapeHtml(action.url) : '#') + '"' +
      (action.checkout ? ' target="_blank" rel="noopener noreferrer" data-checkout-url="' + escapeHtml(action.url) + '"' : ' aria-disabled="true" title="Purchase link coming soon" data-purchase-disabled="true"') + '>' +
      escapeHtml(label || action.label) + ' <span aria-hidden="true">→</span></a>';
    const learn = product.learn.map((item, index) => '<article class="detail-module"><span class="module-index">MODULE / ' +
      String(index + 1).padStart(2, "0") + '</span><h3>' + escapeHtml(item.title) + '</h3><p>' + escapeHtml(item.detail) + '</p></article>').join("");
    const included = product.included.map(item => '<li>' + escapeHtml(item) + '</li>').join("");
    const requirements = product.requirements.map(item => '<li>' + escapeHtml(item) + '</li>').join("");
    const faq = product.faq.map(item => '<details><summary>' + escapeHtml(item.q) + '</summary><p>' + escapeHtml(item.a) + '</p></details>').join("");
    const root = document.getElementById("product-root");
    const nav = '<nav class="product-subnav" aria-label="Product pages">' +
      [['overview','Overview'],['curriculum','Curriculum'],['resources','What you get'],['faq','FAQ']].map(([key,label]) =>
        '<a href="product.html?slug=' + encodeURIComponent(product.slug) + '&view=' + key + '"' + (view === key ? ' aria-current="page"' : '') + '>' + label + '</a>').join('') + '</nav>';
    const hero = '<section class="detail-hero"><div class="detail-hero-copy">' +
      '<span class="mono-label mono-label--accent">TEKVEX / ' + escapeHtml(product.category) + '</span>' +
      '<div class="detail-status"><span class="status-pulse"></span> DIGITAL PRODUCT <span>·</span> ' + escapeHtml(product.level) + '</div>' +
      '<h1>' + escapeHtml(product.name) + '</h1><p class="detail-lede">' + escapeHtml(product.description) + '</p>' +
      '<div class="detail-hero-actions">' + actionLink("btn btn-primary btn-large") + '<a class="btn btn-secondary btn-large" href="product.html?slug=' + encodeURIComponent(product.slug) + '&view=curriculum">Explore the curriculum</a></div>' +
      '<div class="detail-trust"><span>Self-paced learning</span><span>Practical project work</span><span>Clear technical references</span></div></div>' +
      '<aside class="detail-buy-card"><div class="buy-card-top"><span class="mono-label">TEKVEX / DIGITAL ACCESS</span><span class="buy-indicator">' + (action.checkout ? 'SECURE CHECKOUT' : 'PURCHASE LINK COMING SOON') + '</span></div>' +
      '<div class="buy-product-mark" aria-hidden="true">' + escapeHtml(product.name.split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase()) + '</div>' +
      '<p class="buy-kicker">' + escapeHtml(product.category) + '</p><h2>' + escapeHtml(product.name) + '</h2><p class="buy-summary">' + escapeHtml(product.shortDescription) + '</p>' +
      '<div class="buy-price"><strong>' + escapeHtml(product.price) + '</strong><span>' + 'one-time<br>digital product' + '</span></div>' +
      actionLink("btn btn-primary btn-block btn-large") + '<p class="buy-note">' + escapeHtml(action.note) + '</p></aside></section>';
    const outcomes = '<section class="detail-outcomes" aria-label="Product highlights"><div><span>01 / FORMAT</span><strong>' + escapeHtml(product.format || "Guided digital lab") + '</strong></div>' +
      '<div><span>02 / LEVEL</span><strong>' + escapeHtml(product.level) + '</strong></div><div><span>03 / FOCUS</span><strong>' + escapeHtml(product.category) + '</strong></div></section>';
    const preview = '<section class="detail-film" aria-labelledby="film-title"><div class="detail-film-copy"><span class="mono-label mono-label--accent">PRODUCT FILM / 00:10</span><h2 id="film-title">See the system behind the subject.</h2><p>A short, silent motion preview tracing three technical themes from this guide.</p><div class="film-track" aria-hidden="true"><span></span><span></span><span></span></div><div class="film-topics">' + product.learn.slice(0, 3).map((item, index) => '<div><span>0' + (index + 1) + '</span><strong>' + escapeHtml(item.title) + '</strong></div>').join('') + '</div></div><div class="detail-film-frame"><video controls preload="none" playsinline poster="digital-products/previews/' + encodeURIComponent(product.slug) + '.jpg" aria-label="Silent motion preview for ' + escapeHtml(product.name) + '"><source src="digital-products/previews/' + encodeURIComponent(product.slug) + '.mp4" type="video/mp4">Your browser does not support embedded video. <a href="digital-products/previews/' + encodeURIComponent(product.slug) + '.mp4">Open the preview video</a>.</video><span class="film-caption">TEKVEX / TECHNICAL FIELD GUIDE</span></div></section>';
    const premiumKit = product.premiumKit ? '<section class="premium-kit" aria-labelledby="premium-kit-title"><div class="premium-kit-heading"><span class="mono-label mono-label--accent">PREMIUM RESOURCE PACK / VERSION 1.0.0</span><h2 id="premium-kit-title">' + escapeHtml(product.premiumKit.title) + '</h2><p>' + escapeHtml(product.premiumKit.description) + '</p></div><div class="premium-kit-grid">' + product.premiumKit.items.map((item, index) => '<article><span>RESOURCE / ' + String(index + 1).padStart(2, '0') + '</span><p>' + escapeHtml(item) + '</p></article>').join('') + '</div></section>' : '';
    const curriculum = '<section class="detail-section" id="curriculum"><div class="detail-section-heading"><span class="mono-label mono-label--accent">LEARNING PATH / 01</span><h2>From concepts to working systems.</h2><p>Each module connects a clear technical model to a practical task, so you can apply the idea in your own environment.</p></div><div class="detail-modules">' + learn + '</div></section>';
    const resources = '<section class="detail-section detail-section--split"><div class="detail-info-panel"><span class="mono-label mono-label--accent">IN THE PACKAGE</span><h2>Everything you need to make progress.</h2><ul class="detail-list">' + included + '</ul></div>' +
      '<div class="detail-info-panel detail-info-panel--quiet"><span class="mono-label">SETUP / PREREQUISITES</span><h2>Get ready to begin.</h2><ul class="detail-list">' + requirements + '</ul></div></section>' +
      '<section class="detail-audience"><span class="mono-label mono-label--accent">DESIGNED FOR</span><h2>Built for people who want to understand the whole system.</h2><p>' + escapeHtml(product.audience) + '</p></section>';
    const relatedMap = PRODUCT_PATHS[product.id] || {};
    const upsell = TEKVEX_PRODUCTS.find(item => item.id === relatedMap.upsell);
    const downsell = TEKVEX_PRODUCTS.find(item => item.id === relatedMap.downsell);
    const related = '<section class="detail-section related-offers"><div class="detail-section-heading"><span class="mono-label mono-label--accent">THE NEXT MOVE</span><h2>Choose the right depth for your goal.</h2><p>Go deeper with a complementary product, or start with a narrower foundation and build from there.</p></div><div class="path-grid">' + relatedCard(upsell, 'upsell') + relatedCard(downsell, 'downsell') + '</div></section>';
    const faqSection = '<section class="detail-section detail-faq"><div class="detail-section-heading"><span class="mono-label">PRODUCT / FAQ</span><h2>Before you start</h2></div><div class="detail-faq-list">' + faq + '</div></section>';
    const finalCta = '<section class="detail-final-cta"><div><span class="mono-label mono-label--accent">READY TO BUILD?</span><h2>Put the next system within reach.</h2><p>' + escapeHtml(product.name) + ' · ' + escapeHtml(product.price) + ' · Self-paced digital product' + '</p></div>' + actionLink("btn btn-primary btn-large") + '</section>';
    const body = { overview: hero + outcomes + preview + premiumKit + '<section class="detail-audience"><span class="mono-label mono-label--accent">DESIGNED FOR</span><h2>Built for people who want to understand the whole system.</h2><p>' + escapeHtml(product.audience) + '</p></section>' + related,
      curriculum, resources: premiumKit + resources, faq: faqSection + related }[view] || '';
    root.innerHTML = nav + body + finalCta;

    root.querySelectorAll("[data-purchase-disabled]").forEach(button => button.addEventListener("click", event => event.preventDefault()));

    root.querySelectorAll("[data-checkout-url]").forEach(button => button.addEventListener("click", () => {
      if (window.TekVexAnalytics) window.TekVexAnalytics.trackEvent("checkout_redirect", { product: product.id });
    }));
  }

  document.addEventListener("DOMContentLoaded", function () {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const allowedViews = ["overview", "curriculum", "resources", "faq"];
    const view = allowedViews.includes(params.get("view")) ? params.get("view") : "overview";
    const product = slug && typeof getProductBySlug === "function" ? getProductBySlug(slug) : null;
    if (!product) {
      document.getElementById("product-root").hidden = true;
      document.getElementById("breadcrumb").hidden = true;
      document.getElementById("not-found").hidden = false;
      document.getElementById("page-title").textContent = "Product not found — TekVex Labs";
      return;
    }
    if (window.TekVexAnalytics) window.TekVexAnalytics.trackEvent("view_product", { id: product.id, source: "product_page" });
    setMeta(product, view);
    renderProduct(product, view);
  });
})();

