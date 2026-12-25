// O diálogo navega pelo mesmo exemplo, sem iniciar outro relógio.
export function ampliar(dialog, { render, step, layer, listen, wake }) {
  const area = dialog.querySelector(".zoomArea");
  const label = dialog.querySelector(".zoomTitle span");
  const output = dialog.querySelector("output");
  const close = dialog.querySelector("[data-close]");
  const trigger = dialog.previousElementSibling;
  let zoom = 1;
  function resize(delta) {
    zoom = Math.max(1, Math.min(3, zoom + delta * 0.5));
    area.style.setProperty("--zoom", zoom);
    output.textContent = Math.round(zoom * 100) + "%";
    for (const b of dialog.querySelectorAll("[data-scale]"))
      b.disabled = +b.dataset.scale > 0 ? zoom >= 3 : zoom <= 1;
    area.scrollLeft = (area.scrollWidth - area.clientWidth) / 2;
    area.scrollTop = area.querySelector("canvas")
      ? (area.scrollHeight - area.clientHeight) / 2
      : 0;
  }
  const layers = [...dialog.querySelectorAll(".zoomLayers button")];
  function show(delta, keepZoom = false) {
    if (delta) step(delta);
    label.textContent = render(area.firstElementChild);
    layers.forEach((button, i) =>
      button.setAttribute("aria-pressed", String(i === layer())),
    );
    if (!keepZoom) {
      zoom = 1;
      resize(0);
    }
  }
  layers.forEach((button, i) =>
    listen(button, "click", () => {
      layer(i);
      show(0, true);
    }),
  );
  listen(trigger, "click", () => {
    dialog.showModal();
    show(0);
    close.focus({ preventScroll: true });
  });
  listen(close, "click", () => dialog.close());
  listen(dialog, "close", wake);
  for (const b of dialog.querySelectorAll("[data-step]"))
    listen(b, "click", () => show(+b.dataset.step));
  for (const b of dialog.querySelectorAll("[data-scale]"))
    listen(b, "click", () => resize(+b.dataset.scale));
  listen(dialog, "keydown", (e) => {
    if (e.altKey || e.metaKey || e.ctrlKey || zoom > 1) return;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      show(e.key === "ArrowRight" ? 1 : -1);
    }
  });
}
