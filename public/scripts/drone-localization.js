(() => {
  const film = document.getElementById("drone-localization-film");
  const button = document.getElementById("drone-localization-toggle");
  if (!film || !button) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  function showState() {
    const playing = !film.paused && !film.ended;
    button.toggleAttribute("data-playing", playing);
    button.textContent = playing ? "Pause" : "Play";
    button.setAttribute("aria-label", playing ? "Pause animation" : "Play animation");
  }
  function play() {
    film.play().catch(showState);
  }

  film.addEventListener("play", showState);
  film.addEventListener("pause", showState);
  button.addEventListener("click", () => {
    if (film.paused) play();
    else film.pause();
  });
  motion.addEventListener("change", (event) => {
    if (event.matches) film.pause();
  });

  // Sans JavaScript, les contrôles natifs de la vidéo restent disponibles.
  film.controls = false;
  button.hidden = false;
  showState();
  if (!motion.matches) play();
})();
