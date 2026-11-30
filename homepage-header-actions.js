(function () {
  const phoneLink = "tel:+918302151144";
  const phoneNumber = "8302151144";
  const whatsappLink =
    "https://wa.me/918302151144?text=Hi%2C%20I%20am%20on%20your%20website.%20Pls%20connect.";
  const whatsappIcon =
    '<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M24.4991 13.9666C24.4628 11.206 23.341 8.59728 21.3405 6.62107C19.3031 4.60844 16.6138 3.5 13.7678 3.5C11.0205 3.5 8.45041 4.54427 6.5309 6.44038C4.82756 8.12301 3.78253 10.3672 3.58814 12.7595C3.40378 15.0293 3.98871 17.3263 5.23775 19.2576L3.53214 23.8119C3.46056 24.003 3.51083 24.218 3.66013 24.3587C3.75823 24.4512 3.88674 24.5 4.01726 24.5C4.08532 24.5 4.15399 24.4805 4.2191 24.4532L8.66124 22.5859C10.357 23.6285 12.2961 24.1659 14.2872 24.1659C17.034 24.1659 19.6042 23.134 21.5234 21.2381C23.4786 19.3067 24.5354 16.7323 24.4991 13.9666ZM20.792 20.5281C19.068 22.2312 16.7578 23.169 14.2871 23.169C12.4061 23.1689 10.576 22.6251 8.9948 21.5961C8.90905 21.5404 8.80997 21.512 8.71032 21.512C8.6419 21.512 8.57323 21.5253 8.50843 21.5525L4.91765 23.057L6.2984 19.3701C6.35616 19.2158 6.33517 19.0434 6.24203 18.9071C3.70414 15.193 4.1332 10.2538 7.26224 7.16287C8.98637 5.45971 11.2967 4.52169 13.7678 4.52169C16.3375 4.52169 18.7671 5.52382 20.6091 7.34351C22.4179 9.13025 23.4321 11.4871 23.4649 13.9799C23.4976 16.4676 22.5484 18.7932 20.792 20.5281Z" fill="#9a6200"/><path d="M16.5124 15.8314C16.3512 15.8562 16.2481 16.0114 16.0869 16.2535C15.9193 16.5143 15.7259 16.8123 15.3519 16.9116C15.1521 16.9675 14.7781 16.9675 13.8949 16.3591C13.3727 15.999 12.7538 15.4775 12.1993 14.9311C11.3096 14.0557 11.2967 13.8385 11.2967 13.7577C11.2774 13.3977 11.574 13.0997 11.8383 12.8389C11.9995 12.6837 12.1606 12.5223 12.2122 12.3857C12.2316 12.2864 12.0962 11.8393 11.7287 11.2061C11.3612 10.5728 11.0324 10.2252 10.9293 10.1879C10.9164 10.1817 10.8906 10.1817 10.8648 10.1817C10.6778 10.1817 10.2201 10.2872 9.82036 10.6411C9.40775 11.0136 8.99514 11.7338 9.37551 13.0376C10.0782 15.4651 12.2896 17.4269 15.6034 18.5506C16.4802 18.8486 17.2022 18.8486 17.7373 18.5382C18.4852 18.1036 18.7109 17.191 18.7689 16.8185C18.7753 16.7874 18.7624 16.7564 18.7431 16.7316C18.2982 16.2846 16.9186 15.7631 16.5124 15.8314Z" fill="#9a6200"/></svg>';

  function createAction(className, href, label, icon, newTab) {
    const link = document.createElement("a");
    link.className = `${className} tw-flex tw-cursor-pointer tw-items-center tw-justify-center`;
    link.href = href;
    link.setAttribute("aria-label", label);
    link.title = label;
    link.style.width = "36px";
    link.style.height = "36px";
    if (newTab) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    link.innerHTML = icon;
    return link;
  }

  function updateHeaderActions() {
    document.querySelectorAll("header").forEach((header) => {
      const candidates = [...header.querySelectorAll("div")].filter((element) => {
        const children = [...element.children];
        return (
          element.classList.contains("tw-flex") &&
          !element.classList.contains("tw-items-center") &&
          [...element.classList].some((className) => className.startsWith("tw-gap-")) &&
          children.length > 0 &&
          children.every(
            (child) =>
              child.matches(".homepage-header-call") ||
              child.querySelector("button") ||
              child.querySelector(".homepage-header-call")
          )
        );
      });
      const groups = candidates.filter(
        (candidate) =>
          !candidates.some((other) => other !== candidate && candidate.contains(other))
      );

      groups.forEach((group) => {
        [...group.children].forEach((child) => {
          if (
            !child.classList.contains("homepage-header-whatsapp") &&
            !child.classList.contains("homepage-header-call")
          ) {
            child.style.display = "none";
          }
        });

        if (!group.querySelector(".homepage-header-whatsapp")) {
          group.appendChild(
            createAction(
              "homepage-header-whatsapp",
              whatsappLink,
              "WhatsApp",
              whatsappIcon,
              true
            )
          );
        }

        if (!group.querySelector(".homepage-header-call")) {
          const callIcon =
            '<svg width="32" height="32" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M8.2 4.7H5.5c-.9 0-1.6.7-1.5 1.6.8 9.5 8.3 17 17.8 17.8.9.1 1.6-.6 1.6-1.5v-2.7c0-.7-.5-1.3-1.2-1.5l-3.5-.9c-.6-.2-1.2 0-1.6.4l-1.5 1.5a15.2 15.2 0 0 1-6.3-6.3l1.5-1.5c.4-.4.6-1 .4-1.6l-.9-3.5c-.2-.8-.8-1.3-1.6-1.3Z" stroke="#9a6200" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
          group.appendChild(
            createAction("homepage-header-call", phoneLink, `Call ${phoneNumber}`, callIcon)
          );
        }
      });
    });
  }

  function setup() {
    updateHeaderActions();

    let scheduled = false;
    const observer = new MutationObserver((records) => {
      const headers = [...document.querySelectorAll("header")];
      const hasHeaderChanges = records.some((record) => {
        const target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
        return (
          !target ||
          headers.some((header) => target === header || header.contains(target) || target.contains(header))
        );
      });
      if (!hasHeaderChanges) return;
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        updateHeaderActions();
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setup, { once: true });
  } else {
    setup();
  }
})();
