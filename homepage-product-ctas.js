(function () {
  const widgetIds = [
    "widget-90544c3d16146",
    "widget-36a4bcbafd1fd",
    "widget-2a2170cb1b49e",
    "widget-18f53ec4d37fd5",
    "widget-5a424519bef84",
    "widget-17bf755c5feaa6",
    "widget-fbb8b86a6ef94",
    "widget-c4b7af3ba4d6c"
  ];
  const phoneNumber = "918302151144";
  const footerPhoneNumber = "8302151144";
  const footerPhoneLink = "tel:+918302151144";
  const footerEmail = "gunziaballoondecor@gmail.com";
  const actionsSelector = widgetIds.map((id) => `#${id} .product-contact-actions`).join(", ");
  const actionLinkSelector = widgetIds.map((id) => `#${id} .product-contact-actions a`).join(", ");
  const whatsappSelector = widgetIds.map((id) => `#${id} .product-contact-actions .product-whatsapp`).join(", ");
  const callSelector = widgetIds.map((id) => `#${id} .product-contact-actions .product-call`).join(", ");

  function addStyles() {
    if (document.getElementById("homepage-product-cta-styles")) return;

    const style = document.createElement("style");
    style.id = "homepage-product-cta-styles";
    style.textContent = `
      ${actionsSelector} {
        display: flex;
        width: 100%;
        gap: 8px;
        padding: 10px;
        box-sizing: border-box;
      }

      ${actionLinkSelector} {
        display: flex;
        flex: 1;
        align-items: center;
        justify-content: center;
        min-width: 0;
        min-height: 40px;
        padding: 8px 4px;
        border-radius: 7px;
        color: #fff !important;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.2;
        text-align: center;
        text-decoration: none !important;
        white-space: nowrap;
      }

      ${whatsappSelector} {
        background: #25d366;
      }

      ${callSelector} {
        background: #d00060;
      }
    `;
    document.head.appendChild(style);
  }

  function productTitle(productLink) {
    const lines = productLink.innerText.split(/\r?\n/).map((line) => line.trim());
    return lines.find((line) => line && !line.startsWith("₹")) || "decoration";
  }

  function updateCard(card) {
    const productLink = card.querySelector('a[href*="/product/"]');
    if (!productLink) return;

    let actions = card.querySelector(".product-contact-actions");
    if (!actions) {
      actions = document.createElement("div");
      actions.className = "product-contact-actions";

      const whatsapp = document.createElement("a");
      whatsapp.className = "product-whatsapp";
      whatsapp.target = "_blank";
      whatsapp.rel = "noopener noreferrer";

      const call = document.createElement("a");
      call.className = "product-call";
      call.href = `tel:+${phoneNumber}`;
      call.textContent = "Call";

      actions.append(whatsapp, call);
      actions.addEventListener("click", (event) => event.stopPropagation());
      actions.addEventListener("pointerdown", (event) => event.stopPropagation());
      card.appendChild(actions);
    }

    const title = productTitle(productLink);
    const whatsapp = actions.querySelector(".product-whatsapp");
    const call = actions.querySelector(".product-call");
    const message = `Hi, I am interested in ${title}. Please share details.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    if (whatsapp.href !== whatsappUrl) whatsapp.href = whatsappUrl;
    if (whatsapp.textContent !== "WhatsApp") whatsapp.textContent = "WhatsApp";
    if (call.href !== `tel:+${phoneNumber}`) call.href = `tel:+${phoneNumber}`;
    whatsapp.setAttribute("aria-label", `Ask about ${title} on WhatsApp`);
    call.setAttribute("aria-label", `Call about ${title}`);
  }

  function updateFooterContact() {
    const footer = document.getElementById("footer") || document.querySelector("footer");
    if (!footer) return;

    footer.querySelectorAll('a[href^="tel:"]').forEach((link) => {
      if (link.getAttribute("href") !== footerPhoneLink) link.setAttribute("href", footerPhoneLink);
      if (link.textContent.trim() !== footerPhoneNumber) link.textContent = footerPhoneNumber;
    });

    footer.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
      if (link.getAttribute("href") !== `mailto:${footerEmail}`) {
        link.setAttribute("href", `mailto:${footerEmail}`);
      }
      if (link.textContent.trim() !== footerEmail) link.textContent = footerEmail;
    });
  }

  function setup() {
    addStyles();

    const updateCards = () => {
      widgetIds.forEach((id) => {
        const widget = document.getElementById(id);
        if (widget) widget.querySelectorAll("article").forEach(updateCard);
      });
    };

    updateCards();
    updateFooterContact();

    let scheduled = false;
    const observer = new MutationObserver((records) => {
      const hasTargetChanges = records.some((record) => {
        const target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
        const footer = document.getElementById("footer") || document.querySelector("footer");
        const isFooterChange =
          footer && (!target || target === footer || footer.contains(target) || target.contains(footer));
        return isFooterChange || widgetIds.some((id) => {
          const widget = document.getElementById(id);
          return widget && (!target || target === widget || widget.contains(target) || target.contains(widget));
        });
      });
      if (!hasTargetChanges) return;
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        updateCards();
        updateFooterContact();
      });
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["href"]
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup, { once: true });
  } else {
    setup();
  }
})();
