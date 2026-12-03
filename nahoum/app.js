// Live counter status. The only fact we hold is the closing time on the
// shop's Google listing, so the label never claims more than that.
(() => {
  const el = document.querySelector("[data-status]");
  if (!el) return;

  const ist = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(new Date());

  const hour = Number(ist.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(ist.find((p) => p.type === "minute")?.value ?? 0);
  const closesAt = 20 * 60;
  const now = hour * 60 + minute;
  const open = now < closesAt;

  el.dataset.open = String(open);
  el.textContent = open ? "Open · closes 8 pm IST" : "Closed for the day";
})();
