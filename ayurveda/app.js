// Prakriti check: score six answers, draw three bars, say something useful.
// It is a reflection, not a diagnosis, and the copy says so.
(() => {
  const form = document.getElementById("quiz");
  if (!form) return;

  const status = document.getElementById("result-status");
  const text = document.getElementById("result-text");
  const bars = new Map(
    [...document.querySelectorAll(".bar")].map((el) => [el.dataset.dosha, el])
  );
  const total = 6;

  const names = { v: "Vata", p: "Pitta", k: "Kapha" };

  const reading = (key, second) => {
    if (second) {
      return `${names[key]} and ${names[second]} are close. Most people are a mix of two; a practitioner reads which one is currently aggravated, which a form cannot see.`;
    }
    if (key === "v") {
      return "Vata leads. A light frame, irregular appetite and a mind that runs ahead of the body. Warmth, oil and a fixed meal time do most of the work.";
    }
    if (key === "p") {
      return "Pitta leads. Strong digestion, sharp focus, and a short fuse when a meal is late. Cooling food and fewer competing deadlines help.";
    }
    return "Kapha leads. Steady and solid, slow to start and slow to tire. Movement before food and a lighter dinner are the usual first changes.";
  };

  const render = () => {
    const answers = [...form.querySelectorAll('input[type="radio"]:checked')].map((i) => i.value);
    const counts = { v: 0, p: 0, k: 0 };
    answers.forEach((a) => { counts[a] += 1; });

    const answered = answers.length;
    const base = answered || 1;

    Object.entries(counts).forEach(([key, count]) => {
      const bar = bars.get(key);
      if (!bar) return;
      const pct = Math.round((count / base) * 100);
      bar.querySelector(".bar__fill").style.width = `${pct}%`;
      bar.querySelector(".bar__num").textContent = String(count);
      bar.classList.remove("bar--lead");
    });

    if (!answered) {
      status.textContent = "Nothing answered yet.";
      text.textContent = "Answer all six and the bars fill in. The shape matters more than the highest number.";
      return;
    }

    if (answered < total) {
      status.textContent = `${answered} of ${total} answered.`;
    } else {
      status.textContent = "All six answered.";
    }

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const [first, second] = sorted;

    if (answered < total) {
      text.textContent = "Keep going. A partial reading is a guess with better typography.";
      const top = bars.get(first[0]);
      if (top) top.classList.add("bar--lead");
      return;
    }

    const tie = first[1] - second[1] <= 1;
    const lead = bars.get(first[0]);
    if (lead) lead.classList.add("bar--lead");

    text.textContent = reading(first[0], tie ? second[0] : null);
  };

  form.addEventListener("change", render);
  form.addEventListener("reset", () => window.setTimeout(render, 0));
  render();
})();
