(function () {
  function addFloatingActions() {
    if (document.querySelector(".site-floating-contact")) return;

    const style = document.createElement("style");
    style.textContent = `
      .site-floating-contact {
        position: fixed;
        top: 50%;
        right: 18px;
        z-index: 1100;
        display: flex;
        flex-direction: column;
        gap: 12px;
        transform: translateY(-50%);
      }
      .site-floating-contact a {
        display: flex;
        width: 54px;
        height: 54px;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        background: #20c968;
        box-shadow: 0 5px 16px #21170d38;
        transition: transform 160ms ease, box-shadow 160ms ease;
      }
      .site-floating-contact a:hover {
        transform: translateX(-3px);
        box-shadow: 0 7px 20px #21170d4a;
      }
      .site-floating-contact a:last-child { background: #9a6200; }
      .site-floating-contact svg { width: 27px; height: 27px; }
      @media (max-width: 600px) {
        .site-floating-contact { right: 10px; gap: 9px; }
        .site-floating-contact a { width: 46px; height: 46px; }
        .site-floating-contact svg { width: 23px; height: 23px; }
      }
    `;
    document.head.appendChild(style);

    const actions = document.createElement("div");
    actions.className = "site-floating-contact";
    actions.setAttribute("role", "group");
    actions.setAttribute("aria-label", "Contact Gunzia Balloon Decor");

    const whatsapp = document.createElement("a");
    whatsapp.href =
      "https://wa.me/918302151144?text=Hi%2C%20I%20am%20on%20your%20website.%20Please%20connect.";
    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";
    whatsapp.setAttribute("aria-label", "Chat with us on WhatsApp");
    whatsapp.title = "Chat with us on WhatsApp";
    whatsapp.innerHTML =
      '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M24.5 14a10.7 10.7 0 0 1-15.8 9.3l-5.2 1.4 1.7-5A10.7 10.7 0 1 1 24.5 14Z" stroke="white" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 9.2c.4-.7.8-.6 1.2-.6.3 0 .5 0 .7.5l.8 1.8c.1.3.1.5-.1.7l-.7.8c-.2.2-.2.4 0 .7.6 1 1.5 1.8 2.5 2.3.3.1.5.1.7-.1l.9-1c.2-.2.4-.2.7-.1l1.8.9c.3.2.4.3.4.6-.1.9-.5 1.6-1.2 2-.8.5-1.8.5-3.1 0-2.7-1-4.9-3-5.8-5.1-.6-1.3-.5-2.5.1-3.4Z" fill="white"/></svg>';

    const call = document.createElement("a");
    call.href = "tel:+918302151144";
    call.setAttribute("aria-label", "Call Gunzia Balloon Decor");
    call.title = "Call Gunzia Balloon Decor";
    call.innerHTML =
      '<svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M8 3.8 5.3 4c-1 .1-1.8 1-1.7 2 .8 10.2 8.2 17.6 18.4 18.4 1 .1 1.9-.7 2-1.7l.2-2.7c.1-.8-.4-1.5-1.2-1.7l-4-1.1c-.6-.2-1.3 0-1.7.5l-1.6 1.6a15.7 15.7 0 0 1-6.7-6.7l1.6-1.6c.5-.4.7-1.1.5-1.7l-1.1-4c-.2-.8-.9-1.3-1.7-1.2Z" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

    actions.append(whatsapp, call);
    document.body.appendChild(actions);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addFloatingActions, { once: true });
  } else {
    addFloatingActions();
  }
})();
