// Stage tabs redraw the same cup mid-throw. One figure, three states.
(() => {
  const tabs = [...document.querySelectorAll(".stage-btn")];
  const stages = [...document.querySelectorAll(".stage")];
  const desc = document.getElementById("drawing-desc");
  if (!tabs.length || !stages.length) return;

  const copy = [
    "Stage one: the clay is centred on the wheel. A dome, no opening yet.",
    "Stage two: the dome is opened and the walls are drawn out. The floor is set.",
    "Stage three: the walls are pulled up and the rim is refined. Ready to cut off and trim.",
  ];

  const select = (index) => {
    tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === index)));
    stages.forEach((stage, i) => stage.classList.toggle("is-on", i === index));
    if (desc) desc.textContent = copy[index];
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => select(index));
    tab.addEventListener("keydown", (event) => {
      const dir = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!dir) return;
      event.preventDefault();
      const next = (index + dir + tabs.length) % tabs.length;
      tabs[next].focus();
      select(next);
    });
  });
})();
