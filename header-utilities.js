(function () {
  const commerceTerms = /\b(?:orders?|wishlist|wish\s*list|cart)\b/i;
  const commerceIconPrefixes = [
    "M11.9773 21.6668",
    "M14.7942 24.5609",
    "M5.7002 1",
    "M23.3332 24.5",
    "M4.55029 7.7",
  ];

  function removeControl(control) {
    const wrapper = control.closest("div.tw-cursor-pointer");
    (wrapper || control).remove();
  }

  function cleanChrome() {
    document.querySelectorAll("header, footer").forEach(function (section) {
      Array.from(section.querySelectorAll("a, button, [role='button']")).forEach(
        function (control) {
          const label = [
            control.textContent,
            control.getAttribute("aria-label"),
            control.getAttribute("title"),
            control.getAttribute("href"),
          ]
            .filter(Boolean)
            .join(" ");
          const hasCommerceIcon = Array.from(
            control.querySelectorAll("svg path[d]"),
          ).some(function (path) {
            const data = path.getAttribute("d");
            return commerceIconPrefixes.some(function (prefix) {
              return data.startsWith(prefix);
            });
          });

          if (commerceTerms.test(label) || hasCommerceIcon) {
            removeControl(control);
          }
        },
      );
    });
  }

  function observeChrome() {
    cleanChrome();
    new MutationObserver(cleanChrome).observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }

  if (document.getElementById("__next")) {
    const runAfterRender = function () {
      window.setTimeout(observeChrome, 300);
    };
    if (document.readyState === "complete") {
      runAfterRender();
    } else {
      window.addEventListener("load", runAfterRender, { once: true });
    }
  } else {
    observeChrome();
  }
})();
