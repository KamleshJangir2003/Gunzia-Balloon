(function () {
  const sourceSite = "https://www.memoriesmakingfactory.com";
  const services = {
    "Adult Birthday": { slug: "AdultBirthday", cid: "5926762" },
    "Room Decorations": { slug: "RoomDecorations", cid: "5926766" },
    "Kids Birthday": { slug: "KidsBirthday", cid: "5926781" },
    "Premium Setup": { slug: "PremiumSetup", cid: "5926789" },
    "Venue Decorations": { slug: "VenueDecorations", cid: "5926790" },
    "Anniversary Decor": { slug: "AnniversaryDecor", cid: "5926792" },
    "Baby Shower": { slug: "BabyShower", cid: "5926794" },
    "Baby Welcome": { slug: "BabyWelcome", cid: "5926795" },
    "Baby Functions": { slug: "BabyFunctions", cid: "5926798" },
    "Bachelorette Party": { slug: "BacheloretteParty", cid: "5926799" },
    "Canopy Decoration": { slug: "CanopyDecoration", cid: "5926800" },
    "Terrace Decoration": { slug: "TerraceDecoration", cid: "5926802" },
    "Proposal Setup": { slug: "ProposalSetup", cid: "5926803" },
    "Haldi Mehndi": { slug: "HaldiMehndi", cid: "5926805" },
    "Guruji Satsang": { slug: "GurujiSatsang", cid: "5926806" },
    "Ganpati Decor": { slug: "GanpatiDecor", cid: "5926815" },
    "Kids Activities": { slug: "KidsActivities", cid: "5927182" },
    "Car Boot Decor": { slug: "CarBootDecor", cid: "5928889" },
    "Halloween Decor": { slug: "HalloweenDecor", cid: "6294526" },
    "Tavrea Art": { slug: "TavreaArt", cid: "6295206" },
  };
  const customPages = {
    "FAQ's": "/faq.html",
    "Cancellation and Refund": "/refund.html",
    "About Us": "/p/aboutus.html",
    Blog: "/blog.html",
    Blogs: "/blog.html",
  };

  function replaceCustomChrome() {
    const oldHeader = document.querySelector("header.site-header");
    if (!oldHeader) {
      return;
    }

    const header = document.createElement("header");
    header.className = "mmf-home-header";
    header.innerHTML = `
      <div class="mmf-home-header-row">
        <div class="mmf-home-header-start">
          <button class="mmf-home-menu-toggle" type="button" aria-label="Open menu" aria-expanded="false">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
          </button>
        </div>
        <a class="mmf-home-brand" href="/" aria-label="Gunzia Balloon Decor home">
          <img src="/gunzialogo1.jpeg" alt="Gunzia Balloon Decor">
        </a>
        <nav class="nav-links mmf-home-nav-links" aria-label="Main navigation">
          <a class="mmf-home-nav-link" href="/">Home</a>
          <details class="mmf-home-more">
            <summary class="mmf-home-nav-link">More</summary>
            <div class="mmf-home-more-dropdown">
              <a href="/shop/AdultBirthday.html?cid=5926762">Explore Decor Options</a>
              <a href="/p/partyplanner.html">Party Planning</a>
              <a href="/faq.html">FAQ's</a>
              <a href="/refund.html">Cancellation and Refund</a>
              <a href="/p/aboutus.html">About Us</a>
              <a href="/blog.html">Blogs</a>
            </div>
          </details>
        </nav>
        <div class="mmf-home-header-actions">
          <a href="https://wa.me/918302151144?text=Hi%2C%20I%20am%20on%20your%20website.%20Pls%20connect." aria-label="WhatsApp Gunzia Balloon Decor">
            <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M24.5 14a10.7 10.7 0 0 1-15.8 9.3l-5.2 1.4 1.7-5A10.7 10.7 0 1 1 24.5 14Z"/><path d="M10 9.2c.4-.7.8-.6 1.2-.6.3 0 .5 0 .7.5l.8 1.8c.1.3.1.5-.1.7l-.7.8c-.2.2-.2.4 0 .7.6 1 1.5 1.8 2.5 2.3.3.1.5.1.7-.1l.9-1c.2-.2.4-.2.7-.1l1.8.9c.3.2.4.3.4.6-.1.9-.5 1.6-1.2 2-.8.5-1.8.5-3.1 0-2.7-1-4.9-3-5.8-5.1-.6-1.3-.5-2.5.1-3.4Z"/></svg>
          </a>
          <a href="tel:+918302151144" aria-label="Call Gunzia Balloon Decor">
            <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M8 3.8 5.3 4c-1 .1-1.8 1-1.7 2 .8 10.2 8.2 17.6 18.4 18.4 1 .1 1.9-.7 2-1.7l.2-2.7c.1-.8-.4-1.5-1.2-1.7l-4-1.1c-.6-.2-1.3 0-1.7.5l-1.6 1.6a15.7 15.7 0 0 1-6.7-6.7l1.6-1.6c.5-.4.7-1.1.5-1.7l-1.1-4c-.2-.8-.9-1.3-1.7-1.2Z"/></svg>
          </a>
        </div>
      </div>
    `;

    const menu = document.createElement("nav");
    menu.className = "mmf-home-menu";
    menu.setAttribute("aria-label", "Main navigation");
    menu.hidden = true;
    menu.innerHTML = `
      <button class="mmf-home-menu-close" type="button" aria-label="Close menu">×</button>
      <a class="mmf-home-menu-home" href="/">Home</a>
      <h2>Explore Decor Options</h2>
      <div class="mmf-home-menu-services"></div>
      <div class="mmf-home-menu-pages">
        <a href="/faq.html">FAQs</a>
        <a href="/blog.html">Blogs</a>
        <a href="/p/aboutus.html">About Us</a>
        <a href="/refund.html">Cancellation and Refund</a>
      </div>
    `;
    Object.keys(services).forEach(function (name) {
      const service = services[name];
      const link = document.createElement("a");
      link.href = "/shop/" + service.slug + ".html?cid=" + service.cid;
      link.textContent = name;
      menu.querySelector(".mmf-home-menu-services").appendChild(link);
    });

    const backdrop = document.createElement("button");
    backdrop.className = "mmf-home-menu-backdrop";
    backdrop.type = "button";
    backdrop.setAttribute("aria-label", "Close menu");
    backdrop.hidden = true;

    header.appendChild(menu);
    header.appendChild(backdrop);
    oldHeader.replaceWith(header);

    const toggle = header.querySelector(".mmf-home-menu-toggle");
    function setMenuOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.hidden = !open;
      backdrop.hidden = !open;
    }
    toggle.addEventListener("click", function () {
      setMenuOpen(menu.hidden);
    });
    menu.querySelector(".mmf-home-menu-close").addEventListener("click", function () {
      setMenuOpen(false);
    });
    backdrop.addEventListener("click", function () {
      setMenuOpen(false);
    });
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setMenuOpen(false);
      }
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });

    const oldFooter =
      document.querySelector("footer.site-footer") || document.querySelector("body > footer");
    if (oldFooter) {
      const footer = document.createElement("footer");
      footer.className = "mmf-home-footer";
      footer.innerHTML = `
        <div class="mmf-home-footer-inner">
          <div class="mmf-home-footer-columns">
            <div class="mmf-home-footer-brand">
              <a href="/" aria-label="Gunzia Balloon Decor home"><img src="/gunzialogo1.jpeg" alt="Gunzia Balloon Decor"></a>
              <p>Gunzia Balloon Decor creates customized decoration for birthdays, anniversaries, baby showers, proposals and festive events.</p>
            </div>
            <div><h2>Shop</h2><a href="/shop/AdultBirthday.html?cid=5926762">Adult Birthday</a><a href="/shop/KidsBirthday.html?cid=5926781">Kids Birthday</a><a href="/shop/AnniversaryDecor.html?cid=5926792">Anniversary Decor</a><a href="/shop/BabyShower.html?cid=5926794">Baby Shower</a><a href="/shop/RoomDecorations.html?cid=5926766">Room Decorations</a></div>
            <div><h2>Contact us</h2><a href="tel:+918302151144">+91 83021 51144</a><a href="mailto:gunziaballoondecor@gmail.com">gunziaballoondecor@gmail.com</a><a href="https://wa.me/918302151144">WhatsApp</a></div>
            <div><h2>Location</h2><p>318, Bajhera Rd, Sector 105,<br>Near Dwarka Expressway,<br>Gurgaon, Haryana 122006</p></div>
            <div><h2>Important Links</h2><a href="/">Home</a><a href="/faq.html">FAQs</a><a href="/refund.html">Cancellation and Refund</a><a href="/p/aboutus.html">About Us</a><a href="/blog.html">Blogs</a></div>
          </div>
          <section class="mmf-home-footer-about">
            <h2>Professional Balloon Decoration Services – Gunzia Balloon Decor</h2>
            <p>We create customized balloon décor for birthdays, anniversaries, baby showers, newborn welcomes, proposals and festive celebrations. From a simple home celebration to a venue event, our team helps plan a setup around your occasion and space.</p>
            <h3>Why Choose Gunzia Balloon Decor?</h3>
            <p>Our in-house decoration team focuses on quality and timely setups. Choose from a wide range of themes and discuss the occasion, location and budget with us before booking.</p>
          </section>
          <div class="mmf-home-footer-services"><h2>Explore Our Services</h2><div class="mmf-home-footer-service-links"></div></div>
          <p class="mmf-home-footer-copyright">© 2026 Gunzia Balloon Decor. All Rights Reserved.</p>
        </div>
      `;
      Object.keys(services).forEach(function (name) {
        const service = services[name];
        const link = document.createElement("a");
        link.href = "/shop/" + service.slug + ".html?cid=" + service.cid;
        link.textContent = name;
        footer.querySelector(".mmf-home-footer-service-links").appendChild(link);
      });
      oldFooter.replaceWith(footer);
    }

    document.querySelectorAll(".whatsapp-float").forEach(function (element) {
      element.remove();
    });
    const contactBar = document.createElement("div");
    contactBar.className = "mmf-home-contact-bar";
    contactBar.innerHTML = `
      <a class="mmf-home-call-button" href="tel:+918302151144"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5 4.8 3.7c-.8.1-1.4.8-1.3 1.6.7 8.4 6.8 14.5 15.2 15.2.8.1 1.5-.5 1.6-1.3l.2-2.2c.1-.7-.3-1.2-1-1.4l-3.3-.9c-.5-.1-1 .1-1.4.4l-1.3 1.3a13 13 0 0 1-5.5-5.5l1.3-1.3c.4-.4.5-.9.4-1.4l-.9-3.3c-.2-.6-.8-1-1.5-.9Z"/></svg>Call Now</a>
      <a class="mmf-home-whatsapp-button" href="https://wa.me/918302151144?text=Hi%2C%20I%20am%20on%20your%20website.%20Pls%20connect."><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.6a8.8 8.8 0 0 1-13 7.6L3 20.5l1.4-4.3a8.8 8.8 0 1 1 16.1-4.6Z"/><path d="M8.2 7.8c.3-.5.6-.5 1-.5.2 0 .4 0 .6.4l.7 1.5c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .6.5.8 1.3 1.5 2.1 1.9.3.1.5.1.6-.1l.8-.8c.2-.2.4-.2.6-.1l1.5.8c.3.1.4.3.3.5-.1.8-.4 1.3-1 1.7-.7.4-1.5.4-2.6 0-2.2-.8-4-2.5-4.8-4.2-.5-1.1-.4-2.1.1-2.9Z"/></svg>WhatsApp</a>
    `;
    document.body.appendChild(contactBar);
    return true;
  }

  function addCityNavigation() {
    const header = document.querySelector("header");
    if (!header) {
      return;
    }

    const navLinks = header.querySelector(".nav-links");
    const homeHeaderRow = header.querySelector(".mmf-home-header-row");
    const headerRow =
      homeHeaderRow ||
      (header.firstElementChild && header.firstElementChild.firstElementChild);
    const headerStart =
      (homeHeaderRow && homeHeaderRow.querySelector(".mmf-home-header-start")) ||
      (headerRow && headerRow.firstElementChild);
    const existingCityMenu = header.querySelector(".mmf-city-menu");

    function placeCityMenu(cityMenu) {
      if (navLinks && window.matchMedia("(min-width: 801px)").matches) {
        cityMenu.classList.add("mmf-city-menu-nav");
        const moreItem = Array.from(navLinks.children).find(function (item) {
          const label = item.querySelector("summary, .mmf-home-nav-more-label, a");
          return (
            item.textContent.trim() === "More" ||
            (label && label.textContent.trim() === "More")
          );
        });
        if (
          cityMenu.parentElement === navLinks &&
          moreItem &&
          cityMenu.previousElementSibling === moreItem
        ) {
          return;
        }
        if (moreItem && moreItem.nextElementSibling) {
          navLinks.insertBefore(cityMenu, moreItem.nextElementSibling);
        } else {
          navLinks.appendChild(cityMenu);
        }
        return;
      }

      if (!headerStart || !headerRow) {
        return;
      }

      cityMenu.classList.remove("mmf-city-menu-nav");
      headerRow.classList.add("mmf-city-header-row");
      headerStart.classList.add("mmf-city-header-start");
      if (headerStart.firstElementChild) {
        headerStart.firstElementChild.classList.add("mmf-city-header-more");
      }
      if (!homeHeaderRow) {
        if (headerRow.children[1]) {
          headerRow.children[1].classList.add("mmf-city-header-brand");
        }
        if (headerRow.children[2]) {
          headerRow.children[2].classList.add("mmf-city-header-actions");
        }
        if (headerStart.children[1]) {
          headerStart.children[1].classList.add("mmf-city-header-search");
        }
      }

      const nextHeaderItem = homeHeaderRow ? null : headerStart.children[1];
      if (
        cityMenu.parentElement === headerStart &&
        (nextHeaderItem
          ? cityMenu.nextElementSibling === nextHeaderItem
          : cityMenu === headerStart.lastElementChild)
      ) {
        return;
      }
      if (nextHeaderItem) {
        headerStart.insertBefore(cityMenu, nextHeaderItem);
      } else {
        headerStart.appendChild(cityMenu);
      }
    }

    if (existingCityMenu) {
      placeCityMenu(existingCityMenu);
      return;
    }

    if (!document.querySelector('link[href="/city-landing.css"]')) {
      const stylesheet = document.createElement("link");
      stylesheet.rel = "stylesheet";
      stylesheet.href = "/city-landing.css";
      document.head.appendChild(stylesheet);
    }

    if (!navLinks && !headerStart) {
      return;
    }

    const cityMenu = document.createElement("details");
    cityMenu.className = "mmf-city-menu";
    const label = document.createElement("summary");
    label.textContent = "City";
    cityMenu.appendChild(label);

    const cityLinks = document.createElement("nav");
    cityLinks.className = "mmf-city-menu-list";
    cityLinks.setAttribute("aria-label", "City pages");
    [
      ["Faridabad", "/balloon-decoration-faridabad/"],
      ["Gurgaon", "/balloon-decoration-gurgaon/"],
      ["Chandigarh", "/balloon-decoration-chandigarh/"],
    ].forEach(function (city) {
      const link = document.createElement("a");
      link.href = city[1];
      link.textContent = city[0];
      cityLinks.appendChild(link);
    });
    cityMenu.appendChild(cityLinks);
    placeCityMenu(cityMenu);
  }

  replaceCustomChrome();
  function loadSiteSeoInternalLinks() {
    if (document.querySelector('script[data-site-seo-links="true"]')) {
      return;
    }

    const script = document.createElement("script");
    script.src = "/seo-internal-links.js";
    script.dataset.siteSeoLinks = "true";
    document.head.appendChild(script);
  }

  function installCityNavigation() {
    addCityNavigation();
    loadSiteSeoInternalLinks();
    window.addEventListener("resize", addCityNavigation);
    new MutationObserver(addCityNavigation).observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }

  if (document.getElementById("__next")) {
    const installAfterRender = function () {
      window.setTimeout(installCityNavigation, 300);
    };
    if (document.readyState === "complete") {
      installAfterRender();
    } else {
      window.addEventListener("load", installAfterRender, { once: true });
    }
  } else {
    installCityNavigation();
  }

  if (location.hostname === "www.memoriesmakingfactory.com") {
    return;
  }

  function destinationFor(slug, search) {
    const service = Object.values(services).find((item) => item.slug === slug);
    if (!service) {
      return null;
    }

    const query = search || "?cid=" + service.cid;
    return "/shop/" + slug + ".html" + query;
  }

  document.addEventListener(
    "click",
    function (event) {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const link = target.closest("a[href]");
      if (link) {
        const url = new URL(link.href, location.href);
        const pagePath = url.pathname.replace(/\/+$/, "");
        if (pagePath === "/faq" || pagePath === "/refund") {
          event.preventDefault();
          event.stopImmediatePropagation();
          const localPage = pagePath === "/faq" ? "/faq.html" : "/refund.html";
          location.assign(localPage + url.search + url.hash);
          return;
        }

        if (pagePath === "/blog") {
          event.preventDefault();
          event.stopImmediatePropagation();
          location.assign("/blog.html" + url.search + url.hash);
          return;
        }

        if (pagePath === "/blog/balloon-decoration-ideas-for-birthday-parties-gurgaon") {
          event.preventDefault();
          event.stopImmediatePropagation();
          location.assign(
            "/blog/balloon-decoration-ideas-for-birthday-parties-gurgaon.html" +
              url.search +
              url.hash,
          );
          return;
        }

        if (pagePath === "/p/partyplanner" || pagePath === "/kidspartyplanner") {
          event.preventDefault();
          event.stopImmediatePropagation();
          location.assign("/p/partyplanner.html" + url.search + url.hash);
          return;
        }

        if (pagePath === "/p/aboutus") {
          event.preventDefault();
          event.stopImmediatePropagation();
          location.assign("/p/aboutus.html" + url.search + url.hash);
          return;
        }

        if (url.pathname.startsWith("/product/")) {
          event.preventDefault();
          event.stopImmediatePropagation();
          location.assign(new URL(url.pathname + url.search + url.hash, sourceSite).href);
          return;
        }

        const category = url.pathname.match(/\/shop\/([^/]+)\/?$/);
        const destination = category && destinationFor(category[1], url.search);
        if (destination) {
          event.preventDefault();
          event.stopImmediatePropagation();
          location.assign(destination);
          return;
        }
      }

      const service = target.closest(".tw-cursor-pointer");
      const blogCard = target.closest(".blog-card-main-wrapper");
      if (blogCard) {
        event.preventDefault();
        event.stopImmediatePropagation();
        location.assign("/blog/balloon-decoration-ideas-for-birthday-parties-gurgaon.html");
        return;
      }

      const localPage = service && customPages[service.textContent.trim()];
      if (localPage) {
        event.preventDefault();
        event.stopImmediatePropagation();
        location.assign(localPage);
        return;
      }

      const serviceInfo = service && services[service.textContent.trim()];
      const destination =
        serviceInfo && destinationFor(serviceInfo.slug, "?cid=" + serviceInfo.cid);
      if (destination) {
        event.preventDefault();
        event.stopImmediatePropagation();
        location.assign(destination);
      }
    },
    true,
  );
})();
