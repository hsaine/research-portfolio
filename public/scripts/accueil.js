(() => {
  const profile = window.portfolioProfile || {};
  const detected = document.documentElement.dataset;
  const frame = document.getElementById("portrait");

  const portraitUrl = profile.portrait || detected.portrait;
  if (portraitUrl) {
    const photo = new Image();
    photo.alt = "Ayoub Hsaine";
    photo.addEventListener("load", () => {
      frame.replaceChildren(photo);
      frame.removeAttribute("aria-hidden");
    }, { once: true });
    photo.src = portraitUrl;
  }

  for (const [id, source] of [
    ["cv-en", profile.cvEn || detected.cvEn],
    ["cv-fr", profile.cvFr || detected.cvFr]
  ]) {
    if (!source) continue;
    const link = document.getElementById(id);
    link.href = source;
    link.setAttribute("download", "");
    link.removeAttribute("aria-disabled");
    link.removeAttribute("role");
    link.removeAttribute("title");
  }

  if (profile.engineering) document.getElementById("engineering").href = profile.engineering;

  const menu = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("sections");

  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    navigation.classList.toggle("is-open", open);
  }

  menu.addEventListener("click", () => {
    setMenu(menu.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".masthead")) setMenu(false);
  });
  window.matchMedia("(min-width: 861px)").addEventListener("change", () => setMenu(false));
})();
