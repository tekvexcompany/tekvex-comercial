/**
 * TekVex Labs — catalog rendering
 * ---------------------------------------------------------------------------
 * DOM-based catalog rendering for the home and products pages.
 * Product data is treated as data, not HTML, so catalog content cannot become
 * executable markup through accidental characters in products.js.
 */
(function () {
  "use strict";

  function addClass(el, className) {
    className.split(" ").forEach(function (name) {
      if (name) el.classList.add(name);
    });
  }

  function createCorner(className) {
    const corner = document.createElement("span");
    addClass(corner, "corner " + className);
    corner.setAttribute("aria-hidden", "true");
    return corner;
  }

  function createProductCard(product) {
    const article = document.createElement("article");
    addClass(article, "bracket-frame product-card");
    ["tl", "tr", "bl", "br"].forEach(function (corner) {
      article.appendChild(createCorner(corner));
    });

    const cover = document.createElement("img");
    cover.className = "product-card-cover";
    cover.src = "digital-products/previews/" + encodeURIComponent(product.slug) + ".jpg";
    cover.alt = "";
    cover.loading = "lazy";
    cover.decoding = "async";
    article.appendChild(cover);

    const top = document.createElement("div");
    top.className = "product-card-top";
    const category = document.createElement("span");
    addClass(category, "mono-label mono-label--accent");
    category.textContent = product.category;
    top.appendChild(category);
    const code = document.createElement("span");
    code.className = "product-card-code";
    code.textContent = product.id.toUpperCase().replace(/-/g, " / ");
    top.appendChild(code);
    article.appendChild(top);

    const title = document.createElement("h3");
    title.textContent = product.name;
    article.appendChild(title);

    const description = document.createElement("p");
    description.textContent = product.shortDescription;
    article.appendChild(description);

    const meta = document.createElement("div");
    meta.className = "product-card-meta";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = product.price;
    meta.appendChild(price);

    const level = document.createElement("span");
    level.className = "product-level";
    level.textContent = product.level;
    meta.appendChild(level);
    article.appendChild(meta);

    const actions = document.createElement("div");
    actions.className = "product-card-actions";
    actions.appendChild(createCheckoutLink(product, "btn btn-primary", "Buy now"));

    const link = document.createElement("a");
    addClass(link, "btn btn-secondary");
    link.href = "product.html?slug=" + encodeURIComponent(product.slug);
    link.textContent = "Product details";
    link.dataset.trackView = product.id;
    link.addEventListener("click", function () {
      if (window.TekVexAnalytics) {
        window.TekVexAnalytics.trackEvent("view_product", { id: product.id });
      }
    });
    actions.appendChild(link);
    article.appendChild(actions);

    return article;
  }

  function renderGrid(gridId, products) {
    const grid = document.getElementById(gridId);
    if (!grid || typeof TEKVEX_PRODUCTS === "undefined") return;

    const fragment = document.createDocumentFragment();
    products.forEach(function (product) {
      fragment.appendChild(createProductCard(product));
    });

    grid.replaceChildren(fragment);
  }

  function initCatalogFilters() {
    const grid = document.getElementById("product-grid-full");
    const search = document.querySelector("[data-catalog-search]");
    const filters = document.querySelector("[data-category-filters]");
    const levelFilters = document.querySelector("[data-level-filters]");
    const sort = document.querySelector("[data-catalog-sort]");
    const resultCount = document.querySelector("[data-catalog-count]");
    const emptyState = document.querySelector("[data-catalog-empty]");
    if (!grid || !search || !filters) return;

    let selectedCategory = "All products";
    let selectedLevel = "All levels";
    const categories = ["All products"].concat(Array.from(new Set(TEKVEX_PRODUCTS.map(function (product) {
      return product.category;
    }))));

    categories.forEach(function (category) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "catalog-filter";
      button.textContent = category;
      button.setAttribute("aria-pressed", category === selectedCategory ? "true" : "false");
      button.addEventListener("click", function () {
        selectedCategory = category;
        filters.querySelectorAll("button").forEach(function (item) {
          item.setAttribute("aria-pressed", item.textContent === selectedCategory ? "true" : "false");
        });
        update();
      });
      filters.appendChild(button);
    });

    if (levelFilters) {
      ["All levels"].concat(Array.from(new Set(TEKVEX_PRODUCTS.map(function (product) { return product.level; })))).forEach(function (level) {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "catalog-filter";
        button.textContent = level;
        button.setAttribute("aria-pressed", level === selectedLevel ? "true" : "false");
        button.addEventListener("click", function () {
          selectedLevel = level;
          levelFilters.querySelectorAll("button").forEach(function (item) {
            item.setAttribute("aria-pressed", item.textContent === selectedLevel ? "true" : "false");
          });
          update();
        });
        levelFilters.appendChild(button);
      });
    }

    function update() {
      const term = search.value.trim().toLowerCase();
      const visibleProducts = TEKVEX_PRODUCTS.filter(function (product) {
        const searchable = [product.name, product.category, product.level, product.shortDescription].join(" ").toLowerCase();
        return (selectedCategory === "All products" || product.category === selectedCategory) &&
          (selectedLevel === "All levels" || product.level === selectedLevel) && searchable.includes(term);
      });
      const sortMode = sort ? sort.value : "featured";
      visibleProducts.sort(function (left, right) {
        if (sortMode === "price-low") return left.priceValue - right.priceValue;
        if (sortMode === "price-high") return right.priceValue - left.priceValue;
        if (sortMode === "name") return left.name.localeCompare(right.name);
        return Number(right.featured) - Number(left.featured) || TEKVEX_PRODUCTS.indexOf(left) - TEKVEX_PRODUCTS.indexOf(right);
      });
      renderGrid("product-grid-full", visibleProducts);
      if (resultCount) resultCount.textContent = visibleProducts.length + (visibleProducts.length === 1 ? " product" : " products");
      if (emptyState) emptyState.hidden = visibleProducts.length > 0;
      grid.hidden = visibleProducts.length === 0;
    }

    search.addEventListener("input", update);
    if (sort) sort.addEventListener("change", update);
    update();
  }

  function createCheckoutLink(product, className, label) {
    const link = document.createElement("a");
    addClass(link, className);
    link.textContent = label;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const checkoutUrl = window.TekVexSite
      ? window.TekVexSite.getSafeCheckoutUrl(product.checkoutUrl)
      : "";

    if (!checkoutUrl) {
      link.href = "#";
      link.setAttribute("aria-disabled", "true");
      link.title = "Purchase link coming soon";
      link.textContent = "Purchase link coming soon";
      link.classList.add("is-disabled");
      link.addEventListener("click", function (event) {
        event.preventDefault();
      });
      return link;
    }

    link.href = checkoutUrl;
    link.dataset.checkoutUrl = checkoutUrl;
    link.addEventListener("click", function () {
      if (window.TekVexAnalytics) {
        window.TekVexAnalytics.trackEvent("checkout_redirect", { product: product.id });
      }
    });
    return link;
  }

  function renderFeaturedProduct() {
    const panel = document.getElementById("featured-product");
    if (!panel || typeof getFeaturedProduct !== "function") return;

    const product = getFeaturedProduct();
    panel.replaceChildren();
    ["tl", "tr", "bl", "br"].forEach(function (corner) {
      panel.appendChild(createCorner(corner));
    });

    const copy = document.createElement("div");
    copy.className = "featured-copy";

    const category = document.createElement("span");
    addClass(category, "mono-label mono-label--accent");
    category.textContent = product.category;
    copy.appendChild(category);

    const title = document.createElement("h3");
    title.textContent = product.name;
    copy.appendChild(title);

    const description = document.createElement("p");
    description.textContent = product.description;
    copy.appendChild(description);

    const list = document.createElement("ul");
    list.className = "featured-list";
    product.included.slice(0, 4).forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    copy.appendChild(list);

    const priceRow = document.createElement("div");
    priceRow.className = "featured-price-row";

    const price = document.createElement("span");
    price.className = "product-price";
    price.textContent = product.price;
    priceRow.appendChild(price);
    priceRow.appendChild(createCheckoutLink(product, "btn btn-primary", "Get Access"));

    const details = document.createElement("a");
    details.className = "btn btn-ghost";
    details.href = "product.html?slug=" + encodeURIComponent(product.slug);
    details.textContent = "View Details";
    priceRow.appendChild(details);
    copy.appendChild(priceRow);
    panel.appendChild(copy);

    const visual = document.createElement("div");
    visual.className = "featured-visual";
    visual.setAttribute("aria-hidden", "true");
    const mark = document.createElement("span");
    mark.className = "featured-visual-mark";
    mark.textContent = product.slug;
    visual.appendChild(mark);
    panel.appendChild(visual);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const homeProducts = TEKVEX_PRODUCTS.filter(function (product) { return product.featured; }).slice(0, 4);
    renderGrid("product-grid", homeProducts.length ? homeProducts : TEKVEX_PRODUCTS.slice(0, 4));
    renderGrid("product-grid-full", TEKVEX_PRODUCTS);
    initCatalogFilters();
    renderFeaturedProduct();
  });
})();

