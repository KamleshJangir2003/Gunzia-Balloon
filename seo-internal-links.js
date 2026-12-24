(function () {
  const siteBasePath = location.hostname.endsWith(".github.io") ? "/Gunzia-Balloon" : "";
  const sitePath = (path) => (path.startsWith("/") ? siteBasePath + path : path);
  const cities = [
    {
      key: "faridabad",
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
      key: "gurgaon",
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
      key: "chandigarh",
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

  const services = [
    ["AdultBirthday", "Adult birthday decoration", "/shop/AdultBirthday.html?cid=5926762"],
    ["AnniversaryDecor", "Anniversary decoration", "/shop/AnniversaryDecor.html?cid=5926792"],
    ["BabyFunctions", "Baby functions and naming ceremony decor", "/shop/BabyFunctions.html?cid=5926798"],
    ["BabyShower", "Baby shower decoration", "/shop/BabyShower.html?cid=5926794"],
    ["BabyWelcome", "Welcome baby decoration", "/shop/BabyWelcome.html?cid=5926795"],
    ["BacheloretteParty", "Bachelorette party decoration", "/shop/BacheloretteParty.html?cid=5926799"],
    ["CanopyDecoration", "Canopy decoration", "/shop/CanopyDecoration.html?cid=5926800"],
    ["CarBootDecor", "Car boot decoration", "/shop/CarBootDecor.html?cid=5928889"],
    ["GanpatiDecor", "Ganpati decoration", "/shop/GanpatiDecor.html?cid=5926815"],
    ["GurujiSatsang", "Guruji Satsang decoration", "/shop/GurujiSatsang.html?cid=5926806"],
    ["HaldiMehndi", "Haldi and Mehndi decoration", "/shop/HaldiMehndi.html?cid=5926805"],
    ["HalloweenDecor", "Halloween decoration", "/shop/HalloweenDecor.html?cid=6294526"],
    ["KidsActivities", "Kids activities", "/shop/KidsActivities.html?cid=5927182"],
    ["KidsBirthday", "Kids' birthday decoration", "/shop/KidsBirthday.html?cid=5926781"],
    ["NewYearDecor", "New Year decoration", "/shop/NewYearDecor.html"],
    ["PremiumSetup", "Premium party setup", "/shop/PremiumSetup.html?cid=5926789"],
    ["ProposalSetup", "Proposal decoration", "/shop/ProposalSetup.html?cid=5926803"],
    ["RoomDecorations", "Room decoration", "/shop/RoomDecorations.html?cid=5926766"],
    ["TavreaArt", "Tavrea art", "/shop/TavreaArt.html?cid=6295206"],
    ["TerraceDecoration", "Terrace decoration", "/shop/TerraceDecoration.html?cid=5926802"],
    ["VenueDecorations", "Venue decoration", "/shop/VenueDecorations.html?cid=5926790"],
  ].map(function (item) {
    return { key: item[0], label: item[1], href: item[2] };
  });

  const relatedServices = {
    AdultBirthday: ["KidsBirthday", "AnniversaryDecor", "PremiumSetup", "RoomDecorations"],
    AnniversaryDecor: ["ProposalSetup", "RoomDecorations", "AdultBirthday"],
    BabyFunctions: ["BabyShower", "BabyWelcome", "KidsActivities"],
    BabyShower: ["BabyWelcome", "BabyFunctions", "KidsBirthday"],
    BabyWelcome: ["BabyShower", "BabyFunctions", "RoomDecorations"],
    BacheloretteParty: ["AdultBirthday", "AnniversaryDecor", "ProposalSetup"],
    CanopyDecoration: ["VenueDecorations", "HaldiMehndi", "PremiumSetup"],
    CarBootDecor: ["ProposalSetup", "AnniversaryDecor", "PremiumSetup"],
    GanpatiDecor: ["HaldiMehndi", "VenueDecorations", "CanopyDecoration"],
    GurujiSatsang: ["HaldiMehndi", "VenueDecorations", "CanopyDecoration"],
    HaldiMehndi: ["VenueDecorations", "GanpatiDecor", "CanopyDecoration"],
    HalloweenDecor: ["KidsBirthday", "AdultBirthday", "PremiumSetup"],
    KidsActivities: ["KidsBirthday", "BabyFunctions", "AdultBirthday"],
    KidsBirthday: ["AdultBirthday", "KidsActivities", "PremiumSetup"],
    NewYearDecor: ["PremiumSetup", "VenueDecorations", "TerraceDecoration"],
    PremiumSetup: ["VenueDecorations", "RoomDecorations", "AdultBirthday"],
    ProposalSetup: ["AnniversaryDecor", "RoomDecorations", "PremiumSetup"],
    RoomDecorations: ["ProposalSetup", "AnniversaryDecor", "BabyWelcome"],
    TavreaArt: ["RoomDecorations", "PremiumSetup", "AdultBirthday"],
    TerraceDecoration: ["VenueDecorations", "NewYearDecor", "PremiumSetup"],
    VenueDecorations: ["PremiumSetup", "CanopyDecoration", "HaldiMehndi"],
  };

  const articles = [
    {
      slug: "anniversary-balloon-decoration-faridabad",
      label: "Anniversary balloon decoration ideas in Faridabad",
      city: "faridabad",
      areas: ["balloon-decoration-sector-15-faridabad", "balloon-decoration-greenfield-colony"],
      services: ["AnniversaryDecor", "ProposalSetup", "RoomDecorations"],
    },
    {
      slug: "anniversary-proposal-balloon-decoration-gurgaon",
      label: "Anniversary and proposal decor ideas in Gurgaon",
      city: "gurgaon",
      areas: ["balloon-decoration-dlf-phase-1", "balloon-decoration-golf-course-road"],
      services: ["AnniversaryDecor", "ProposalSetup", "RoomDecorations"],
    },
    {
      slug: "balloon-decoration-ideas-for-birthday-parties-gurgaon",
      label: "Birthday party decoration ideas in Gurgaon",
      city: "gurgaon",
      areas: ["balloon-decoration-dlf-phase-2", "balloon-decoration-sector-49-gurgaon"],
      services: ["AdultBirthday", "KidsBirthday", "KidsActivities"],
    },
    {
      slug: "birthday-balloon-decoration-ideas-chandigarh",
      label: "Birthday balloon decoration ideas in Chandigarh",
      city: "chandigarh",
      areas: ["balloon-decoration-sector-17-chandigarh", "balloon-decoration-manimajra"],
      services: ["AdultBirthday", "KidsBirthday", "KidsActivities"],
    },
    {
      slug: "birthday-balloon-decoration-ideas-faridabad",
      label: "Birthday balloon decoration ideas in Faridabad",
      city: "faridabad",
      areas: ["balloon-decoration-ballabgarh", "balloon-decoration-nit-faridabad"],
      services: ["AdultBirthday", "KidsBirthday", "KidsActivities"],
    },
  ];

  const serviceByKey = new Map(services.map(function (service) {
    return [service.key, service];
  }));
  const cityByKey = new Map(cities.map(function (city) {
    return [city.key, city];
  }));
  const areaBySlug = new Map();
  cities.forEach(function (city) {
    city.areas.forEach(function (area) {
      areaBySlug.set(area[1], {
        label: area[0],
        href: "/" + city.slug + "/" + area[1] + "/",
        city: city.key,
      });
    });
  });

  function cityLink(city) {
    return { label: "Balloon decoration in " + city.name, href: "/" + city.slug + "/" };
  }

  function serviceLinks(keys) {
    return keys.map(function (key) {
      return serviceByKey.get(key);
    }).filter(Boolean);
  }

  function articleLinks(items) {
    return items.map(function (article) {
      return { label: article.label, href: "/blog/" + article.slug + ".html" };
    });
  }

  function cityAreaLinks(cityKeys, limit) {
    const result = [];
    cityKeys.forEach(function (cityKey) {
      const city = cityByKey.get(cityKey);
      if (!city) {
        return;
      }
      city.areas.slice(0, limit).forEach(function (area) {
        const link = areaBySlug.get(area[1]);
        if (link) {
          result.push({
            label: "Balloon decoration in " + link.label + ", " + city.name,
            href: link.href,
          });
        }
      });
    });
    return result;
  }

  function areaLinksForArticle(article) {
    return article.areas.map(function (slug) {
      const area = areaBySlug.get(slug);
      const city = area && cityByKey.get(area.city);
      return area && city
        ? { label: "Balloon decoration in " + area.label + ", " + city.name, href: area.href }
        : null;
    }).filter(Boolean);
  }

  function currentServiceLinks() {
    return Array.from(document.querySelectorAll(".service-card a[href*='/shop/']"))
      .filter(function (link) {
        return link.textContent.trim() && link.closest("h3");
      })
      .map(function (link) {
        return { label: link.textContent.trim(), href: link.getAttribute("href") };
      })
      .slice(0, 4);
  }

  function createRelatedLinks() {
    if (!document.body || document.querySelector(".seo-related-links")) {
      return;
    }

    const pathname = siteBasePath && location.pathname.startsWith(siteBasePath)
      ? location.pathname.slice(siteBasePath.length) || "/"
      : location.pathname;
    const path = pathname.replace(/\/index\.html?$/i, "").replace(/\/+$/, "") || "/";
    const groups = [];
    const currentPath = path.toLowerCase();
    const isCurrentLink = function (href) {
      return new URL(sitePath(href), location.href).pathname.replace(/\/+$/, "").toLowerCase() === currentPath;
    };
    function addGroup(title, links) {
      const unique = [];
      const seen = new Set();
      links.forEach(function (link) {
        if (!link || !link.href || isCurrentLink(link.href)) {
          return;
        }
        const key = link.href.toLowerCase();
        if (!seen.has(key)) {
          seen.add(key);
          unique.push(link);
        }
      });
      if (unique.length) {
        groups.push({ title: title, links: unique });
      }
    }

    const localMatch = path.match(/^\/(balloon-decoration-(faridabad|gurgaon|chandigarh))(?:\/([^/]+))?$/i);
    const shopMatch = path.match(/^\/shop\/([^/]+?)(?:\.html)?$/i);
    const blogMatch = path.match(/^\/blog\/([^/]+?)(?:\.html)?$/i);
    const city = localMatch && cityByKey.get(localMatch[2].toLowerCase());
    const areaSlug = localMatch && localMatch[3];

    if (city && !areaSlug) {
      addGroup(
        "Explore balloon decoration in other cities",
        cities.filter(function (item) { return item.key !== city.key; }).map(cityLink),
      );
      addGroup(
        "Local celebration guides",
        articleLinks(articles.filter(function (article) { return article.city === city.key; })),
      );
    } else if (city && areaSlug) {
      const currentIndex = city.areas.findIndex(function (area) { return area[1] === areaSlug; });
      const nearby = currentIndex < 0
        ? []
        : [1, 2, 3].map(function (offset) {
            const area = city.areas[(currentIndex + offset) % city.areas.length];
            return areaBySlug.get(area[1]);
          });
      addGroup(
        "More balloon decoration areas in " + city.name,
        nearby.map(function (area) {
          return area && {
            label: "Balloon decoration in " + area.label + ", " + city.name,
            href: area.href,
          };
        }),
      );
      addGroup(
        "Explore other city service areas",
        cities.filter(function (item) { return item.key !== city.key; }).map(cityLink),
      );
      addGroup("Related services", currentServiceLinks());
      addGroup(
        "Local celebration guides",
        articleLinks(articles.filter(function (article) { return article.city === city.key; })),
      );
    } else if (shopMatch) {
      const serviceKey = shopMatch[1];
      const service = serviceByKey.get(serviceKey);
      addGroup(
        "Related decoration services",
        serviceLinks((relatedServices[serviceKey] || []).slice(0, 4)),
      );
      addGroup(
        "Explore balloon decoration service areas",
        cities.map(cityLink).concat(cityAreaLinks(cities.map(function (item) { return item.key; }), 2)),
      );
      addGroup(
        "Related celebration guides",
        articleLinks(articles.filter(function (article) {
          return service && article.services.indexOf(service.key) !== -1;
        })),
      );
    } else if (blogMatch) {
      const article = articles.find(function (item) {
        return item.slug.toLowerCase() === blogMatch[1].toLowerCase();
      });
      if (article) {
        const articleCity = cityByKey.get(article.city);
        addGroup("Explore " + articleCity.name + " service areas", [
          cityLink(articleCity),
        ].concat(areaLinksForArticle(article)));
        addGroup("Related decoration services", serviceLinks(article.services));
        addGroup(
          "More celebration guides",
          articleLinks(articles.filter(function (item) {
            return item.city === article.city && item.slug !== article.slug;
          })),
        );
      }
    } else if (path === "/blog" || path === "/blog.html") {
      addGroup("Read celebration guides", articleLinks(articles));
      addGroup("Explore local service areas", cities.map(cityLink));
    } else {
      const isFaq = /\/faq(?:\.html)?$/i.test(path);
      const isRefund = /\/refund(?:\.html)?$/i.test(path);
      const isPlanner = /\/(?:partyplanner|kidspartyplanner)(?:\.html)?$/i.test(path);
      const isNewYear = /\/shop\/NewYearDecor(?:\.html)?$/i.test(path);
      const commonServices = isPlanner
        ? ["KidsBirthday", "KidsActivities", "AdultBirthday", "PremiumSetup"]
        : isFaq
          ? ["AdultBirthday", "KidsBirthday", "AnniversaryDecor", "BabyShower"]
          : isRefund
            ? ["AdultBirthday", "KidsBirthday", "AnniversaryDecor"]
            : isNewYear
              ? ["NewYearDecor", "PremiumSetup", "VenueDecorations", "TerraceDecoration"]
              : ["AdultBirthday", "KidsBirthday", "AnniversaryDecor", "BabyShower", "RoomDecorations"];
      addGroup("Explore related decoration services", serviceLinks(commonServices));
      addGroup(
        "Explore balloon decoration by city",
        cities.map(cityLink).concat(cityAreaLinks(cities.map(function (item) { return item.key; }), 1)),
      );
      if (isFaq || isRefund) {
        addGroup("Helpful planning information", [
          { label: "Frequently asked questions", href: "/faq.html" },
          { label: "Party planning services", href: "/p/partyplanner.html" },
        ]);
      }
      if (path === "/" || /\/index\.htm$/i.test(location.pathname) || /\/index\.html$/i.test(location.pathname)) {
        addGroup("Celebration guides", articleLinks(articles));
      }
    }

    if (!groups.length) {
      addGroup("Explore our services and locations", serviceLinks(["AdultBirthday", "KidsBirthday"])
        .concat(cities.map(cityLink)));
    }

    const stylesheet = document.createElement("link");
    stylesheet.rel = "stylesheet";
    stylesheet.href = sitePath("/seo-internal-links.css");
    document.head.appendChild(stylesheet);

    const section = document.createElement("section");
    section.className = "seo-related-links";
    section.setAttribute("aria-labelledby", "seo-related-links-title");
    const inner = document.createElement("div");
    inner.className = "seo-related-links__inner";
    const heading = document.createElement("h2");
    heading.id = "seo-related-links-title";
    heading.textContent = "Explore related services and local areas";
    inner.appendChild(heading);
    const groupContainer = document.createElement("div");
    groupContainer.className = "seo-related-links__groups";
    groups.forEach(function (group) {
      const groupElement = document.createElement("div");
      groupElement.className = "seo-related-links__group";
      const groupHeading = document.createElement("h3");
      groupHeading.textContent = group.title;
      groupElement.appendChild(groupHeading);
      const list = document.createElement("ul");
      group.links.forEach(function (link) {
        const item = document.createElement("li");
        const anchor = document.createElement("a");
        anchor.href = sitePath(link.href);
        anchor.textContent = link.label;
        item.appendChild(anchor);
        list.appendChild(item);
      });
      groupElement.appendChild(list);
      groupContainer.appendChild(groupElement);
    });
    inner.appendChild(groupContainer);
    section.appendChild(inner);

    const contactBar = document.querySelector(".mmf-home-contact-bar");
    const siteFooter = document.querySelector("body > footer.mmf-home-footer, body > footer.site-footer");
    if (contactBar) {
      section.classList.add("seo-related-links--with-contact-bar");
      document.body.insertBefore(section, contactBar);
    } else if (siteFooter && !document.getElementById("__next")) {
      document.body.insertBefore(section, siteFooter);
    } else {
      document.body.appendChild(section);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (
      canonical &&
      (canonical.getAttribute("href") === "index.htm" ||
        canonical.getAttribute("href") === "index.html")
    ) {
      canonical.href = "https://www.memoriesmakingfactory.com/";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createRelatedLinks, { once: true });
  } else {
    createRelatedLinks();
  }
})();
