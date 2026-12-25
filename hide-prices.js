(function () {
  var PRICE_CLASSES =
    "[class*='price'],[class*='Price'],[class*='mrp'],[class*='Mrp']," +
    "[class*='selling-price'],[class*='sellingPrice']," +
    "[class*='discounted'],[class*='Discounted']," +
    "[class*='original-price'],[class*='originalPrice']," +
    "[class*='strike'],[class*='Strike']," +
    "[class*='sale-price'],[class*='offer-price']," +
    "[class*='amount'],[class*='Amount']";

  var style = document.createElement("style");
  style.id = "hide-prices-style";
  style.textContent =
    PRICE_CLASSES +
    "{ display: none !important; visibility: hidden !important; }";
  document.head.appendChild(style);

  function looksLikePrice(el) {
    var text = (el.textContent || "").trim();
    if (!text) return false;
    if (/₹|rs\.?|inr|rupee|\b\d{1,3}(,\d{3})*(\.\d{1,2})?\b/.test(text)) {
      return true;
    }
    return false;
  }

  function hidePriceNodes() {
    document.querySelectorAll(PRICE_CLASSES).forEach(function (el) {
      el.style.setProperty("display", "none", "important");
      el.style.setProperty("visibility", "hidden", "important");
      el.setAttribute("aria-hidden", "true");
    });
    /* Remove stray price text nodes / spans near product images */
    document.querySelectorAll("span, div, p, b, strong, em, small").forEach(function (el) {
      if (el.children.length > 0) return;
      if (looksLikePrice(el)) {
        el.style.setProperty("display", "none", "important");
        el.style.setProperty("visibility", "hidden", "important");
      }
    });
  }

  hidePriceNodes();

  var scheduled = false;
  var observer = new MutationObserver(function () {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      hidePriceNodes();
    });
  });
  observer.observe(document.body || document.documentElement, {
    childList: true,
    subtree: true
  });

  /* Re-scan periodically for React-rendered prices */
  var timer = setInterval(hidePriceNodes, 800);
  setTimeout(function () { clearInterval(timer); }, 30000);
})();
