// Ask-for-a-book: validate, then hand the message to WhatsApp.
// No network request leaves this page except the one the reader chooses.
(() => {
  const form = document.getElementById("ask-form");
  if (!form) return;

  const status = document.getElementById("form-status");
  const shopNumber = "919847124217";

  const fieldOf = (input) => ({
    input,
    err: document.getElementById(input.getAttribute("aria-describedby")),
  });

  const required = [fieldOf(document.getElementById("title")), fieldOf(document.getElementById("name"))];

  const showError = ({ input, err }, show) => {
    input.setAttribute("aria-invalid", String(show));
    if (err) err.hidden = !show;
  };

  required.forEach((f) => {
    f.input.addEventListener("input", () => {
      if (f.input.value.trim()) showError(f, false);
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const firstBad = required.find((f) => !f.input.value.trim());
    required.forEach((f) => showError(f, f === firstBad));

    if (firstBad) {
      firstBad.input.focus();
      status.textContent = "Two fields are still empty.";
      return;
    }

    const title = document.getElementById("title").value.trim();
    const author = document.getElementById("author").value.trim();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();

    const lines = [
      `Book enquiry: ${title}${author ? ` — ${author}` : ""}`,
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : null,
      "Sent from the Surya Book House site.",
    ].filter(Boolean);

    const url = `https://wa.me/${shopNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    status.textContent = "Opening WhatsApp with your message…";
    window.open(url, "_blank", "noopener");
    form.reset();
  });
})();
