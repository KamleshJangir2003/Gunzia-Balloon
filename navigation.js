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
