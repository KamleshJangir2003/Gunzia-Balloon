(function () {
  const siteBasePath = location.hostname.endsWith(".github.io") ? "/Gunzia-Balloon" : "";
  const sitePath = (path) => siteBasePath + path;

  function isBrandLogo(image) {
      return (
        /gunzialogo1\.jpeg/i.test(image.getAttribute("src") || "") ||
        /gunzia balloon decor/i.test(image.getAttribute("alt") || "")
      );
  }

  function removeDuplicateLogo(image) {
    const link = image.closest("a");
    if (
      link &&
      link.children.length === 1 &&
      !link.textContent.trim()
    ) {
      link.remove();
      return;
    }
    image.remove();
  }

  function addFooterLogos() {
    document.querySelectorAll("footer").forEach(function (footer) {
      const generatedRows = Array.from(
        footer.querySelectorAll(".site-footer-brand-logo-row"),
      );
      const existingLogos = Array.from(footer.querySelectorAll("img")).filter(
        function (image) {
          return isBrandLogo(image) && !image.closest(".site-footer-brand-logo-row");
        },
      );

      if (existingLogos.length) {
        generatedRows.forEach(function (row) {
          row.remove();
        });
        existingLogos.slice(1).forEach(removeDuplicateLogo);
        return;
      }

      if (generatedRows.length) {
        generatedRows.slice(1).forEach(function (row) {
          row.remove();
        });
        return;
      }

      const logoLink = document.createElement("a");
      logoLink.className = "site-footer-brand-logo";
      logoLink.href = sitePath("/");
      logoLink.setAttribute("aria-label", "Gunzia Balloon Decor home");

      const logo = document.createElement("img");
      logo.src = sitePath("/gunzialogo1.jpeg");
      logo.alt = "Gunzia Balloon Decor";
      logo.loading = "lazy";
      logo.decoding = "async";
      logoLink.appendChild(logo);

      const logoRow = document.createElement("div");
      logoRow.className = "site-footer-brand-logo-row";
      logoRow.appendChild(logoLink);
      footer.prepend(logoRow);
    });
  }

  const style = document.createElement("style");
  style.textContent = `
    .site-footer-brand-logo-row {
      display: flex;
      width: 100%;
      justify-content: center;
      margin: 0 auto 16px;
      grid-column: 1 / -1;
    }
    .site-footer-brand-logo {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      background: #fff;
    }
    .site-footer-brand-logo img {
      display: block;
      width: 150px;
      max-height: 90px;
      object-fit: contain;
    }
  `;
  document.head.appendChild(style);
  addFooterLogos();

  let scheduled = false;
  new MutationObserver(function () {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      addFooterLogos();
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
