(function () {
  var HOST = location.hostname;
  function isExternal(url) {
    try {
      var u = new URL(url, location.href);
      return u.hostname !== HOST && u.hostname !== "www." + HOST && u.hostname !== HOST.replace("www.", "");
    } catch (e) {
      return false;
    }
  }
  function shouldNeutralize(href) {
    if (!href) return false;
    if (href.indexOf("memoriesmakingfactory.com") !== -1) return true;
    if (href.indexOf("/product/") !== -1) return true; /* navigation.js redirects these to .com */
    try {
      var u = new URL(href, location.href);
      if (u.hostname !== HOST && u.hostname !== "www." + HOST && u.hostname !== HOST.replace("www.", "")) return true;
    } catch (e) {}
    return false;
  }
  function neutralize() {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var href = a.getAttribute("href");
      if (!shouldNeutralize(href)) return;
      a.setAttribute("data-external-href", href);
      a.removeAttribute("href");
      a.style.cursor = "default";
      a.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }, true);
    });
    /* also neutralize .tw-cursor-pointer elements (navigation.js intercepts these) */
    document.querySelectorAll(".tw-cursor-pointer").forEach(function (el) {
      if (el.dataset.externalNeutralized) return;
      el.dataset.externalNeutralized = "true";
      el.addEventListener("click", function (e) {
        /* if it resolves to a product/external link, block */
        e.stopImmediatePropagation();
      }, true);
    });
  }
  neutralize();
  var scheduled = false;
  var obs = new MutationObserver(function () {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      neutralize();
    });
  });
  if (document.body) {
    obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
  }
})();
