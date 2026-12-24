export function relevo(c: HTMLCanvasElement, duration = Infinity) {
  const ctx = c.getContext("2d")!,
    rm = matchMedia("(prefers-reduced-motion:reduce)"),
    dialog = c.closest("dialog");
  let w = 0,
    h = 0,
    d = 1,
    frame = 0,
    last = 0,
    elapsed = 0,
    visible = false;

  // Calculo o terreno uma vez por tamanho. Cada curva se desloca conforme a profundidade.
  function contour(i: number) {
    const z = i / 77,
      ridge = new Path2D();
    for (let j = -30; j <= 270; j++) {
      const x = j / 240,
        u = x + 0.075 * (z - 0.55);
      const peak = (cx: number, cz: number, a: number, b: number) =>
        Math.exp(-(Math.abs((u - cx) / a) ** 1.65) - ((z - cz) / b) ** 2);
      const elev =
        0.58 * peak(0.565, 0.38, 0.154, 0.38) +
        0.26 * peak(0.283, 0.6, 0.15, 0.43) +
        0.12 * peak(0.823, 0.49, 0.106, 0.43) +
        0.048 * Math.sin(14 * u - 3 * z) +
        0.04 * Math.sin(6 * u + 6 * z);
      const y = h * (0.61 + 0.32 * z - elev);
      if (j === -30) ridge.moveTo(x * w, y);
      else ridge.lineTo(x * w, y);
    }
    const face = new Path2D(ridge);
    face.lineTo(1.125 * w, 1.15 * h);
    face.lineTo(-0.125 * w, 1.15 * h);
    return { z, ridge, face };
  }
  let terrain: ReturnType<typeof contour>[] = [];

  function draw(t: number) {
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#090909";
    ctx.lineWidth = 0.8;
    const angle = (t * Math.PI) / 9000;
    for (const { z, ridge, face } of terrain) {
      const dx = w * (0.095 - 0.135 * z) * Math.sin(angle);
      const dy = h * (0.045 - 0.06 * z) * Math.sin(angle * 2);
      ctx.setTransform(d, 0, 0, d, dx * d, dy * d);
      ctx.fill(face);
      const light = Math.max(0, Math.cos(2 * angle - 6.28 * z)) ** 8;
      ctx.strokeStyle =
        "rgba(235,235,231," +
        (0.21 + 0.42 * Math.sin(z * Math.PI) + 0.34 * light) +
        ")";
      ctx.stroke(ridge);
    }
  }
  function render(now: number) {
    if (last) elapsed += Math.min(now - last, 80);
    last = now;
    draw(elapsed);
    if (elapsed < duration) frame = requestAnimationFrame(render);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (
      !visible ||
      document.hidden ||
      (dialog && !dialog.open) ||
      !c.clientWidth ||
      !c.clientHeight
    )
      return;
    const density = Math.min(devicePixelRatio, 2);
    if (w !== c.clientWidth || h !== c.clientHeight || d !== density) {
      w = c.clientWidth;
      h = c.clientHeight;
      d = density;
      c.width = Math.round(w * d);
      c.height = Math.round(h * d);
      terrain = Array.from({ length: 78 }, (_, i) => contour(i));
    }
    if (rm.matches || elapsed >= duration) draw(rm.matches ? 0 : duration);
    else frame = requestAnimationFrame(render);
  }
  const resize = new ResizeObserver(sync);
  const viewport = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const state = new MutationObserver(sync);
  if (dialog)
    state.observe(dialog, { attributes: true, attributeFilter: ["open"] });
  resize.observe(c);
  viewport.observe(c);
  rm.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    viewport.disconnect();
    state.disconnect();
    rm.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
  };
}
