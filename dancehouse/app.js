// The running order moves; anyone can stop it.
(() => {
  const ticker = document.querySelector(".ticker");
  const toggle = document.getElementById("ticker-toggle");
  if (!ticker || !toggle) return;

  const label = toggle.querySelector(".ticker__label");

  toggle.addEventListener("click", () => {
    const paused = ticker.dataset.paused === "true";
    ticker.dataset.paused = String(!paused);
    toggle.setAttribute("aria-pressed", String(!paused));
    if (label) label.textContent = paused ? "Pause" : "Play";
  });
})();
