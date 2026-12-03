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
      ? { url: checkout, label: "Get instant access", note: "Secure checkout · One-time payment · Digital delivery", checkout: true }
      : { url: "mailto:business@tekvexloja.com?subject=" + encodeURIComponent("Product inquiry: " + product.name), label: "Ask about this product", note: "Ask about availability, format, or team access.", checkout: false };
  }

  function setMeta(product) {
    const title = product.name + " — TekVex Labs";
    const url = "https://www.tekvexloja.com/product.html?slug=" + encodeURIComponent(product.slug);
    document.getElementById("page-title").textContent = title;
    document.getElementById("meta-description").setAttribute("content", product.shortDescription);
    document.getElementById("canonical-link").setAttribute("href", url);
    document.getElementById("og-title-tag").setAttribute("content", title);
    document.getElementById("og-desc-tag").setAttribute("content", product.shortDescription);
    document.getElementById("og-url-tag").setAttribute("content", url);
    document.getElementById("twitter-title-tag").setAttribute("content", title);
    document.getElementById("twitter-desc-tag").setAttribute("content", product.shortDescription);
    document.getElementById("breadcrumb-current").textContent = product.name;
  }

  function renderProduct(product) {
    const action = actionFor(product);
    const actionLink = (className, label) => '<a class="' + className + '" href="' + escapeHtml(action.url) + '"' +
      (action.checkout ? ' target="_blank" rel="noopener noreferrer" data-checkout-url="' + escapeHtml(action.url) + '"' : '') + '>' +
      escapeHtml(label || action.label) + ' <span aria-hidden="true">→</span></a>';
    const learn = product.learn.map((item, index) => '<article class="detail-module"><span class="module-index">MODULE / ' +
      String(index + 1).padStart(2, "0") + '</span><h3>' + escapeHtml(item.title) + '</h3><p>' + escapeHtml(item.detail) + '</p></article>').join("");
    const included = product.included.map(item => '<li>' + escapeHtml(item) + '</li>').join("");
    const requirements = product.requirements.map(item => '<li>' + escapeHtml(item) + '</li>').join("");
    const faq = product.faq.map(item => '<details><summary>' + escapeHtml(item.q) + '</summary><p>' + escapeHtml(item.a) + '</p></details>').join("");
    const root = document.getElementById("product-root");
    root.innerHTML = '<section class="detail-hero"><div class="detail-hero-copy">' +
      '<span class="mono-label mono-label--accent">TEKVEX / ' + escapeHtml(product.category) + '</span>' +
      '<div class="detail-status"><span class="status-pulse"></span> DIGITAL PRODUCT <span>·</span> ' + escapeHtml(product.level) + '</div>' +
      '<h1>' + escapeHtml(product.name) + '</h1><p class="detail-lede">' + escapeHtml(product.description) + '</p>' +
      '<div class="detail-hero-actions">' + actionLink("btn btn-primary btn-large") + '<a class="btn btn-secondary btn-large" href="#curriculum">Explore the curriculum</a></div>' +
      '<div class="detail-trust"><span>Self-paced learning</span><span>Practical project work</span><span>Clear technical references</span></div></div>' +
      '<aside class="detail-buy-card"><div class="buy-card-top"><span class="mono-label">TEKVEX / DIGITAL ACCESS</span><span class="buy-indicator">' + (action.checkout ? 'SECURE CHECKOUT' : 'AVAILABILITY INQUIRY') + '</span></div>' +
      '<div class="buy-product-mark" aria-hidden="true">' + escapeHtml(product.name.split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase()) + '</div>' +
      '<p class="buy-kicker">' + escapeHtml(product.category) + '</p><h2>' + escapeHtml(product.name) + '</h2><p class="buy-summary">' + escapeHtml(product.shortDescription) + '</p>' +
      '<div class="buy-price"><strong>' + escapeHtml(product.price) + '</strong><span>' + (action.checkout ? 'one-time<br>digital product' : 'contact us<br>for details') + '</span></div>' +
      actionLink("btn btn-primary btn-block btn-large") + '<p class="buy-note">' + escapeHtml(action.note) + '</p></aside></section>' +
      '<section class="detail-outcomes" aria-label="Product highlights"><div><span>01 / FORMAT</span><strong>' + escapeHtml(product.format || "Guided digital lab") + '</strong></div>' +
      '<div><span>02 / LEVEL</span><strong>' + escapeHtml(product.level) + '</strong></div><div><span>03 / FOCUS</span><strong>' + escapeHtml(product.category) + '</strong></div></section>' +
      '<section class="detail-section" id="curriculum"><div class="detail-section-heading"><span class="mono-label mono-label--accent">LEARNING PATH / 01</span><h2>From concepts to working systems.</h2><p>Each module connects a clear technical model to a practical task, so you can apply the idea in your own environment.</p></div>' +
      '<div class="detail-modules">' + learn + '</div></section>' +
      '<section class="detail-section detail-section--split"><div class="detail-info-panel"><span class="mono-label mono-label--accent">IN THE PACKAGE</span><h2>Everything you need to make progress.</h2><ul class="detail-list">' + included + '</ul></div>' +
      '<div class="detail-info-panel detail-info-panel--quiet"><span class="mono-label">SETUP / PREREQUISITES</span><h2>Get ready to begin.</h2><ul class="detail-list">' + requirements + '</ul></div></section>' +
      '<section class="detail-audience"><span class="mono-label mono-label--accent">DESIGNED FOR</span><h2>Built for people who want to understand the whole system.</h2><p>' + escapeHtml(product.audience) + '</p></section>' +
      (faq ? '<section class="detail-section detail-faq"><div class="detail-section-heading"><span class="mono-label">PRODUCT / FAQ</span><h2>Before you start</h2></div><div class="detail-faq-list">' + faq + '</div></section>' : '') +
      '<section class="detail-final-cta"><div><span class="mono-label mono-label--accent">READY TO BUILD?</span><h2>Put the next system within reach.</h2><p>' + escapeHtml(product.name) + ' · ' + escapeHtml(product.price) + (action.checkout ? ' · Self-paced digital access' : ' · Ask about format and availability') + '</p></div>' +
      actionLink("btn btn-primary btn-large") + '</section>';

    root.querySelectorAll("[data-checkout-url]").forEach(button => button.addEventListener("click", () => {
      if (window.TekVexAnalytics) window.TekVexAnalytics.trackEvent("checkout_redirect", { product: product.id });
    }));
  }

  document.addEventListener("DOMContentLoaded", function () {
    const slug = new URLSearchParams(window.location.search).get("slug");
    const product = slug && typeof getProductBySlug === "function" ? getProductBySlug(slug) : null;
    if (!product) {
      document.getElementById("product-root").hidden = true;
      document.getElementById("breadcrumb").hidden = true;
      document.getElementById("not-found").hidden = false;
      document.getElementById("page-title").textContent = "Product not found — TekVex Labs";
      return;
    }
    if (window.TekVexAnalytics) window.TekVexAnalytics.trackEvent("view_product", { id: product.id, source: "product_page" });
    setMeta(product);
    renderProduct(product);
  });
})();
