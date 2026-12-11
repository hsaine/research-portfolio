/* Page Contact : menu mobile et copie des emails, sans dépendance externe. */
(() => {
  "use strict";
  const menu = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("sections");

  if (menu && navigation) {
    const setMenu = (open) => {
      menu.setAttribute("aria-expanded", String(open));
      navigation.classList.toggle("is-open", open);
    };
    menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menu.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".masthead")) setMenu(false);
    });
    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) setMenu(false);
    });
    window.matchMedia("(min-width: 861px)").addEventListener("change", () => setMenu(false));
  }

  const status = document.querySelector(".copy-status");
  const timers = new WeakMap();

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(value);
        return;
      } catch (_) {
        // Repli utile pour l’aperçu local ou un presse-papiers non autorisé.
      }
    }
    const previousFocus = document.activeElement;
    const field = document.createElement("textarea");
    field.value = value;
    field.readOnly = true;
    field.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0;";
    document.body.append(field);
    field.select();
    let copied = false;
    try { copied = document.execCommand("copy"); }
    finally {
      field.remove();
      if (previousFocus && typeof previousFocus.focus === "function") previousFocus.focus();
    }
    if (!copied) throw new Error("Clipboard unavailable");
  }

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.hidden = false;
    const label = button.querySelector("span");
    const originalLabel = label.textContent;
    button.addEventListener("click", async () => {
      try {
        await copyText(button.dataset.copy);
        clearTimeout(timers.get(button));
        button.dataset.copied = "true";
        label.textContent = "Copied";
        if (status) status.textContent = "Email copied: " + button.dataset.copy;
        timers.set(button, setTimeout(() => {
          delete button.dataset.copied;
          label.textContent = originalLabel;
        }, 2400));
      } catch (_) {
        if (status) status.textContent = "Please select the email address and copy it manually.";
      }
    });
  });
})();
