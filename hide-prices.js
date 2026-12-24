(function () {
  var style = document.createElement("style");
  style.textContent = [
    /* price text nodes rendered by the React store engine */
    "[class*='price']",
    "[class*='Price']",
    "[class*='mrp']",
    "[class*='Mrp']",
    "[class*='selling-price']",
    "[class*='sellingPrice']",
    /* generic rupee symbol spans */
    "span:not([class])",
  ].join(",\n") + " { display: none !important; }";

  /* More targeted: hide elements whose text starts with ₹ */
  function hidePriceNodes() {
    document.querySelectorAll(
      "[class*='price'], [class*='Price'], [class*='mrp'], [class*='Mrp']"
    ).forEach(function (el) {
      el.style.setProperty("display", "none", "important");
    });
  }

  /* Inject a targeted CSS rule instead of a broad one */
  var css = document.createElement("style");
  css.id = "hide-prices-style";
  css.textContent =
    "[class*='price'],[class*='Price'],[class*='mrp'],[class*='Mrp']," +
    "[class*='selling-price'],[class*='sellingPrice']," +
    "[class*='discounted'],[class*='Discounted']," +
    "[class*='original-price'],[class*='originalPrice']," +
    "[class*='strike'],[class*='Strike']" +
    "{ display: none !important; }";
  document.head.appendChild(css);

  hidePriceNodes();
  var scheduled = false;
  new MutationObserver(function () {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      hidePriceNodes();
    });
  }).observe(document.body || document.documentElement, {
    childList: true,
    subtree: true
  });
})();
