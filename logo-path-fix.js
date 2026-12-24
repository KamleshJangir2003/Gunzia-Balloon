(function () {
  var base = location.hostname.endsWith(".github.io") ? "/Gunzia-Balloon" : "";

  function fixLogoSrc(img) {
    var src = img.getAttribute("src") || "";
    if (/^\/gunzialogo1\.jpeg$/i.test(src)) {
      img.setAttribute("src", base + "/gunzialogo1.jpeg");
    }
  }

  function fixAll() {
    document.querySelectorAll("header img, footer img").forEach(fixLogoSrc);
  }

  fixAll();
  new MutationObserver(fixAll).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src"]
  });
})();
