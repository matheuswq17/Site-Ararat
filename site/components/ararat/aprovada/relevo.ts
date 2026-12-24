export function relevo(c: HTMLCanvasElement) {
  const ctx = c.getContext("2d")!,
    rm = matchMedia("(prefers-reduced-motion:reduce)");
  function draw(k: number) {
    const w = c.clientWidth,
      h = c.clientHeight,
      d = Math.min(devicePixelRatio, 2);
    if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) {
      c.width = w * d;
      c.height = h * d;
    }
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 0.72;
    for (let i = 0; i < 78; i++) {
      const z = i / 77;
      ctx.beginPath();
      for (let j = 0; j <= 240; j++) {
        const x = j / 240,
          u = x + 0.075 * (z - 0.55) + 0.04 * k;
        const peak = (cx: number, cz: number, a: number, b: number) =>
          Math.exp(-(Math.abs((u - cx) / a) ** 1.65) - ((z - cz) / b) ** 2);
        const elev =
          0.58 * peak(0.565, 0.38, 0.154, 0.38) +
          0.26 * peak(0.283, 0.6, 0.15, 0.43) +
          0.12 * peak(0.823, 0.49, 0.106, 0.43) +
          0.048 * Math.sin(14 * u - 3 * z) +
          0.04 * Math.sin(6 * u + 6 * z);
        const y = h * (0.61 + 0.32 * z - elev);
        if (!j) ctx.moveTo(0, y);
        else ctx.lineTo(x * w, y);
      }
      ctx.strokeStyle =
        "rgba(235,235,231," + (0.22 + 0.48 * Math.sin(z * Math.PI)) + ")";
      ctx.stroke();
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.fillStyle = "#090909";
      ctx.fill();
    }
  }
  let start = performance.now(),
    last = -100,
    frame = 0;
  function render(t: number) {
    if (t - last > 32 || t - start > 1260) {
      draw(rm.matches ? 0 : Math.pow(Math.max(0, 1 - (t - start) / 1250), 3));
      last = t;
    }
    if (!rm.matches && t - start <= 1260) frame = requestAnimationFrame(render);
  }

  function redraw() {
    cancelAnimationFrame(frame);
    draw(0);
  }
  const resize = new ResizeObserver(() => {
    if (c.clientWidth && performance.now() - start > 1260) redraw();
  });
  resize.observe(c);
  function open() {
    if (!c.clientWidth) return;
    cancelAnimationFrame(frame);
    start = performance.now();
    last = -100;
    render(start);
  }
  const dialog = c.closest("dialog");
  const state = new MutationObserver(() => {
    if (dialog?.open) open();
    else cancelAnimationFrame(frame);
  });
  if (dialog)
    state.observe(dialog, { attributes: true, attributeFilter: ["open"] });
  rm.addEventListener("change", redraw);
  open();
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    state.disconnect();
    rm.removeEventListener("change", redraw);
  };
}
