(function () {
  const siteBasePath = location.hostname.endsWith(".github.io") ? "/Gunzia-Balloon" : "";
  const sitePath = (path) => siteBasePath + path;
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
  const cities = [
    {
      name: "Faridabad",
      slug: "balloon-decoration-faridabad",
      areas: [
        ["Ballabgarh", "balloon-decoration-ballabgarh"],
        ["NIT Faridabad", "balloon-decoration-nit-faridabad"],
        ["Old Faridabad", "balloon-decoration-old-faridabad"],
        ["Sector 15, Faridabad", "balloon-decoration-sector-15-faridabad"],
        ["Sector 16, Faridabad", "balloon-decoration-sector-16-faridabad"],
        ["Sector 21, Faridabad", "balloon-decoration-sector-21-faridabad"],
        ["Sector 28, Faridabad", "balloon-decoration-sector-28-faridabad"],
        ["Sector 37, Faridabad", "balloon-decoration-sector-37-faridabad"],
        ["Greater Faridabad", "balloon-decoration-greater-faridabad"],
        ["Neharpar", "balloon-decoration-neharpar"],
        ["Surajkund", "balloon-decoration-surajkund"],
        ["Greenfield Colony", "balloon-decoration-greenfield-colony"],
      ],
    },
    {
      name: "Gurgaon",
      slug: "balloon-decoration-gurgaon",
      areas: [
        ["DLF Phase 1", "balloon-decoration-dlf-phase-1"],
        ["DLF Phase 2", "balloon-decoration-dlf-phase-2"],
        ["DLF Phase 3", "balloon-decoration-dlf-phase-3"],
        ["DLF Phase 4", "balloon-decoration-dlf-phase-4"],
        ["DLF Phase 5", "balloon-decoration-dlf-phase-5"],
        ["Golf Course Road", "balloon-decoration-golf-course-road"],
        ["Sohna Road", "balloon-decoration-sohna-road"],
        ["Sector 49, Gurgaon", "balloon-decoration-sector-49-gurgaon"],
        ["Sector 50, Gurgaon", "balloon-decoration-sector-50-gurgaon"],
        ["Sector 56, Gurgaon", "balloon-decoration-sector-56-gurgaon"],
        ["Sector 57, Gurgaon", "balloon-decoration-sector-57-gurgaon"],
        ["Palam Vihar", "balloon-decoration-palam-vihar"],
        ["Manesar", "balloon-decoration-manesar"],
      ],
    },
    {
      name: "Chandigarh",
      slug: "balloon-decoration-chandigarh",
      areas: [
        ["Manimajra", "balloon-decoration-manimajra"],
        ["Panchkula", "balloon-decoration-panchkula"],
        ["Sector 8, Chandigarh", "balloon-decoration-sector-8-chandigarh"],
        ["Sector 9, Chandigarh", "balloon-decoration-sector-9-chandigarh"],
        ["Sector 15, Chandigarh", "balloon-decoration-sector-15-chandigarh"],
        ["Sector 17, Chandigarh", "balloon-decoration-sector-17-chandigarh"],
        ["Sector 21, Chandigarh", "balloon-decoration-sector-21-chandigarh"],
        ["Sector 22, Chandigarh", "balloon-decoration-sector-22-chandigarh"],
        ["Sector 34, Chandigarh", "balloon-decoration-sector-34-chandigarh"],
        ["Sector 35, Chandigarh", "balloon-decoration-sector-35-chandigarh"],
        ["Sector 43, Chandigarh", "balloon-decoration-sector-43-chandigarh"],
        ["Zirakpur", "balloon-decoration-zirakpur"],
      ],
    },
  ];

  function attachMenuBehaviour(header) {
    var menu = header.querySelector(".mmf-home-menu");
    var backdrop = header.querySelector(".mmf-home-menu-backdrop");
    var toggle = header.querySelector(".mmf-home-menu-toggle");
    if (!menu || !backdrop || !toggle || toggle.dataset.mmfMenuBound === "true") {
      return;
    }
    toggle.dataset.mmfMenuBound = "true";
    var closeTimer = 0;
    var bodyOverflow = document.body.style.overflow;
    var isOpen = false;

    function finishClose() {
      if (isOpen) return;
      menu.hidden = true;
      backdrop.hidden = true;
      document.body.style.overflow = bodyOverflow;
    }

    function setMenuOpen(open) {
      if (isOpen === open) return;
      isOpen = open;
      window.clearTimeout(closeTimer);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.setAttribute("aria-hidden", String(!open));
      if (open) {
        menu.hidden = false;
        backdrop.hidden = false;
        document.body.style.overflow = "hidden";
        window.requestAnimationFrame(function () {
          if (!isOpen) return;
          menu.classList.add("is-open");
          backdrop.classList.add("is-open");
          var closeBtn = menu.querySelector(".mmf-home-menu-close");
          if (closeBtn) closeBtn.focus();
        });
        return;
      }

      menu.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      if (document.activeElement && menu.contains(document.activeElement)) {
        toggle.focus();
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finishClose();
      } else {
        closeTimer = window.setTimeout(finishClose, 240);
      }
    }
    menu.addEventListener("transitionend", function (event) {
      if (event.target === menu && event.propertyName === "transform") finishClose();
    });
    toggle.addEventListener("click", function () { setMenuOpen(!isOpen); });
    var closeBtn = menu.querySelector(".mmf-home-menu-close");
    if (closeBtn) closeBtn.addEventListener("click", function () { setMenuOpen(false); });
    backdrop.addEventListener("click", function () { setMenuOpen(false); });
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenuOpen(false);
    });
    header.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen) setMenuOpen(false);
    });
  }

  function addAreaLinks(container, city) {
    city.areas.forEach(function (area) {
      const link = document.createElement("a");
      link.href = sitePath("/" + city.slug + "/" + area[1] + "/");
      link.textContent = area[0];
      container.appendChild(link);
    });
  }

  function addMobileCityLinks(menu) {
    if (menu.querySelector(".mmf-home-menu-cities")) return;
    const section = document.createElement("section");
    section.className = "mmf-home-menu-cities";
    const heading = document.createElement("h2");
    heading.textContent = "Cities";
    section.appendChild(heading);

    cities.forEach(function (city) {
      const group = document.createElement("details");
      group.className = "mmf-home-menu-city";
      const summary = document.createElement("summary");
      summary.textContent = city.name;
      group.appendChild(summary);

      const cityLink = document.createElement("a");
      cityLink.href = sitePath("/" + city.slug + "/");
      cityLink.textContent = "All " + city.name;
      group.appendChild(cityLink);

      const areas = document.createElement("div");
      areas.className = "mmf-home-menu-city-areas";
      addAreaLinks(areas, city);
      group.appendChild(areas);
      section.appendChild(group);
    });

    menu.appendChild(section);
  }

  function createMobileMenu(header) {
    let menu = header.querySelector(".mmf-home-menu");
    if (menu) {
      addMobileCityLinks(menu);
      return menu;
    }

    header.classList.add("mmf-injected-menu-header");
    const toggle = document.createElement("button");
    toggle.className = "mmf-home-menu-toggle mmf-injected-menu-toggle";
    toggle.type = "button";
    toggle.setAttribute("aria-label", "Open menu");
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
    header.appendChild(toggle);

    menu = document.createElement("nav");
    menu.className = "mmf-home-menu";
    menu.setAttribute("aria-label", "Main navigation");
    menu.hidden = true;
    menu.innerHTML =
      '<button class="mmf-home-menu-close" type="button" aria-label="Close menu">×</button>' +
      '<a class="mmf-home-menu-home" href="' + sitePath("/") + '">Home</a>' +
      '<h2>Explore Decor Options</h2>';
    const serviceLinks = document.createElement("div");
    serviceLinks.className = "mmf-home-menu-services";
    Object.keys(services).forEach(function (name) {
      const service = services[name];
      const link = document.createElement("a");
      link.href = sitePath("/shop/" + service.slug + ".html?cid=" + service.cid);
      link.textContent = name;
      serviceLinks.appendChild(link);
    });
    menu.appendChild(serviceLinks);

    const pages = document.createElement("div");
    pages.className = "mmf-home-menu-pages";
    const plannerLink = document.createElement("a");
    plannerLink.href = sitePath("/p/partyplanner.html");
    plannerLink.textContent = "Party Planning";
    pages.appendChild(plannerLink);
    Object.keys(customPages).forEach(function (name) {
      if (name === "Blogs") return;
      const link = document.createElement("a");
      link.href = sitePath(customPages[name]);
      link.textContent = name;
      pages.appendChild(link);
    });
    menu.appendChild(pages);
    addMobileCityLinks(menu);

    const backdrop = document.createElement("button");
    backdrop.className = "mmf-home-menu-backdrop";
    backdrop.type = "button";
    backdrop.setAttribute("aria-label", "Close menu");
    backdrop.hidden = true;
    header.appendChild(menu);
    header.appendChild(backdrop);
    return menu;
  }

  function buildFooterAndContactBar() {
    var oldFooter =
      document.querySelector("footer.site-footer") || document.querySelector("body > footer");
    if (oldFooter) {
      const footer = document.createElement("footer");
      footer.className = "mmf-home-footer";
      footer.innerHTML = `
        <div class="mmf-home-footer-inner">
          <div class="mmf-home-footer-columns">
            <div class="mmf-home-footer-brand">
              <a href="${sitePath("/")}" aria-label="Gunzia Balloon Decor home"><img src="${sitePath("/gunzialogo1.jpeg")}" alt="Gunzia Balloon Decor"></a>
              <p>Gunzia Balloon Decor creates customized decoration for birthdays, anniversaries, baby showers, proposals and festive events.</p>
            </div>
            <div><h2>Shop</h2><a href="${sitePath("/shop/AdultBirthday.html?cid=5926762")}">Adult Birthday</a><a href="${sitePath("/shop/KidsBirthday.html?cid=5926781")}">Kids Birthday</a><a href="${sitePath("/shop/AnniversaryDecor.html?cid=5926792")}">Anniversary Decor</a><a href="${sitePath("/shop/BabyShower.html?cid=5926794")}">Baby Shower</a><a href="${sitePath("/shop/RoomDecorations.html?cid=5926766")}">Room Decorations</a></div>
            <div><h2>Contact us</h2><a href="tel:+918302151144">+91 83021 51144</a><a href="mailto:gunziaballoondecor@gmail.com">gunziaballoondecor@gmail.com</a><a href="https://wa.me/918302151144">WhatsApp</a></div>
            <div><h2>Location</h2><p>318, Bajhera Rd, Sector 105,<br>Near Dwarka Expressway,<br>Gurgaon, Haryana 122006</p></div>
            <div><h2>Important Links</h2><a href="${sitePath("/")}">Home</a><a href="${sitePath("/faq.html")}">FAQs</a><a href="${sitePath("/refund.html")}">Cancellation and Refund</a><a href="${sitePath("/p/aboutus.html")}">About Us</a><a href="${sitePath("/blog.html")}">Blogs</a></div>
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
        link.href = sitePath("/shop/" + service.slug + ".html?cid=" + service.cid);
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
    if (navLinks) {
      navLinks.querySelectorAll(":scope > details").forEach(function (item) {
        const summary = item.querySelector(":scope > summary");
        if (!summary) return;
        const label = summary.textContent.trim();
        if (label === "Explore Decor Options") {
          item.classList.add("mmf-explore-menu");
        } else if (label === "More") {
          item.classList.add("mmf-more-menu");
        }
        if (!item.dataset.mmfDropdownBound) {
          item.dataset.mmfDropdownBound = "true";
          item.addEventListener("toggle", function () {
            if (!item.open) return;
            navLinks.querySelectorAll(":scope > details").forEach(function (other) {
              if (other !== item) other.open = false;
            });
          });
        }
      });
    }
    const homeHeaderRow = header.querySelector(".mmf-home-header-row");
    const headerRow =
      homeHeaderRow ||
      (header.firstElementChild && header.firstElementChild.firstElementChild);
    const headerStart =
      (homeHeaderRow && homeHeaderRow.querySelector(".mmf-home-header-start")) ||
      (headerRow && headerRow.firstElementChild);
    const existingCityMenu = header.querySelector(".mmf-city-menu");
    createMobileMenu(header);
    attachMenuBehaviour(header);

    function placeCityMenu(cityMenu) {
      if (window.matchMedia("(max-width: 800px)").matches) {
        cityMenu.remove();
        return;
      }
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

    const cityStylesheetUrl = new URL(sitePath("/city-landing.css"), location.href).href;
    if (![...document.querySelectorAll('link[rel="stylesheet"]')].some(function (link) {
      return link.href === cityStylesheetUrl;
    })) {
      const stylesheet = document.createElement("link");
      stylesheet.rel = "stylesheet";
      stylesheet.href = cityStylesheetUrl;
      document.head.appendChild(stylesheet);
    }

    if (!navLinks && !headerStart) {
      return;
    }

    const cityMenu = document.createElement("details");
    cityMenu.className = "mmf-city-menu";
    const label = document.createElement("summary");
    label.textContent = "Cities";
    cityMenu.appendChild(label);

    const cityLinks = document.createElement("nav");
    cityLinks.className = "mmf-city-menu-list";
    cityLinks.setAttribute("aria-label", "City pages");
    cities.forEach(function (city) {
      const link = document.createElement("a");
      link.href = sitePath("/" + city.slug + "/");
      link.textContent = city.name;
      cityLinks.appendChild(link);
      const areas = document.createElement("details");
      areas.className = "mmf-city-menu-areas";
      const areaSummary = document.createElement("summary");
      areaSummary.textContent = city.name + " Areas";
      areas.appendChild(areaSummary);
      const areaLinks = document.createElement("div");
      areaLinks.className = "mmf-city-menu-area-links";
      addAreaLinks(areaLinks, city);
      areas.appendChild(areaLinks);
      cityLinks.appendChild(areas);
    });
    cityMenu.appendChild(cityLinks);
    placeCityMenu(cityMenu);
  }

  function loadSiteSeoInternalLinks() {
    if (document.querySelector('script[data-site-seo-links="true"]')) {
      return;
    }

    const script = document.createElement("script");
    script.src = sitePath("/seo-internal-links.js");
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
    return sitePath("/shop/" + slug + ".html" + query);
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
        const pathWithoutBase = siteBasePath && url.pathname.startsWith(siteBasePath)
          ? url.pathname.slice(siteBasePath.length) || "/"
          : url.pathname;
        const pagePath = pathWithoutBase.replace(/\/+$/, "") || "/";
        if (pagePath === "/faq" || pagePath === "/refund") {
          event.preventDefault();
          event.stopImmediatePropagation();
          const localPage = pagePath === "/faq" ? "/faq.html" : "/refund.html";
          location.assign(sitePath(localPage) + url.search + url.hash);
          return;
        }

        if (pagePath === "/blog") {
          event.preventDefault();
          event.stopImmediatePropagation();
          location.assign(sitePath("/blog.html") + url.search + url.hash);
          return;
        }

        if (pagePath === "/blog/balloon-decoration-ideas-for-birthday-parties-gurgaon") {
          event.preventDefault();
          event.stopImmediatePropagation();
          location.assign(
            sitePath("/blog/balloon-decoration-ideas-for-birthday-parties-gurgaon.html") +
              url.search +
              url.hash,
          );
          return;
        }

        if (pagePath === "/p/partyplanner" || pagePath === "/kidspartyplanner") {
          event.preventDefault();
          event.stopImmediatePropagation();
          location.assign(sitePath("/p/partyplanner.html") + url.search + url.hash);
          return;
        }

        if (pagePath === "/p/aboutus") {
          event.preventDefault();
          event.stopImmediatePropagation();
          location.assign(sitePath("/p/aboutus.html") + url.search + url.hash);
          return;
        }

        if (pagePath.startsWith("/product/")) {
          event.preventDefault();
          event.stopImmediatePropagation();
          location.assign(new URL(pagePath + url.search + url.hash, sourceSite).href);
          return;
        }

        const category = pagePath.match(/\/shop\/([^/]+)\/?$/);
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
        location.assign(sitePath("/blog/balloon-decoration-ideas-for-birthday-parties-gurgaon.html"));
        return;
      }

      const localPage = service && customPages[service.textContent.trim()];
      if (localPage) {
        event.preventDefault();
        event.stopImmediatePropagation();
        location.assign(sitePath(localPage));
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
