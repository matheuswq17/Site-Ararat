// O navegador já aplica inércia aos gestos contínuos. Suavizo apenas os
// impulsos discretos da roda, mantendo a posição real da página e das âncoras.
export function rolagem() {
  const preference = matchMedia(
    "(prefers-reduced-motion: no-preference) and (any-pointer: fine)",
  );
  const controller = new AbortController();
  const { signal } = controller;
  let frame = 0,
    position = 0,
    velocity = 0,
    target = 0,
    lastY = 0,
    lastTime = 0,
    nativeUntil = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function step(now: number) {
    frame = 0;
    if (Math.abs(scrollY - lastY) > 1 || !preference.matches) return;
    // Amortecimento crítico. Guardo as frações de pixel e a velocidade entre
    // impulsos para a roda acelerar e desacelerar sem saltos ou rebote.
    const dt = Math.min(40, Math.max(1, now - lastTime)) / 1000;
    lastTime = now;
    const rate = 13;
    const decay = Math.exp(-rate * dt);
    const offset = position - target;
    const slope = velocity + rate * offset;
    position = target + (offset + slope * dt) * decay;
    velocity = (velocity - slope * rate * dt) * decay;
    const done = Math.abs(target - position) < 0.5 && Math.abs(velocity) < 8;
    window.scrollTo({ top: done ? target : position, behavior: "instant" });
    lastY = scrollY;
    if (!done) frame = requestAnimationFrame(step);
  }

  function wheel(e: WheelEvent) {
    const mode = e.deltaMode,
      delta = e.deltaY;
    const now = performance.now();
    if (
      !e.cancelable ||
      e.defaultPrevented ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey ||
      e.deltaX ||
      !delta ||
      mode === 2 ||
      document.querySelector("dialog[open]")
    )
      return stop();

    // Deltas pequenos ou fracionários indicam rolagem de precisão.
    if (
      mode === 0 &&
      (Math.abs(delta) < 24 ||
        (Math.abs(delta) < 80 && !Number.isInteger(delta)))
    ) {
      nativeUntil = now + 180;
    }
    if (mode === 0 && now < nativeUntil) return stop();

    for (const node of e.composedPath()) {
      if (node === document.body) break;
      if (!(node instanceof HTMLElement)) continue;
      if (
        node.matches("input, textarea, select, video, [contenteditable]") ||
        (node.scrollHeight > node.clientHeight &&
          /auto|scroll/.test(getComputedStyle(node).overflowY))
      )
        return stop();
    }
    const max = document.documentElement.scrollHeight - innerHeight;
    const current = scrollY;
    if (
      !frame ||
      Math.abs(current - lastY) > 1 ||
      (target - current) * delta < 0
    ) {
      stop();
      position = target = current;
      velocity = 0;
    }
    target = Math.min(max, Math.max(0, target + delta * (mode === 1 ? 32 : 1)));
    if (target === current || max <= 0) return stop();
    e.preventDefault();
    if (!frame) {
      lastY = current;
      lastTime = now - 8;
      frame = requestAnimationFrame(step);
    }
  }

  function update() {
    stop();
    window.removeEventListener("wheel", wheel);
    if (preference.matches)
      window.addEventListener("wheel", wheel, { passive: false, signal });
  }
  preference.addEventListener("change", update, { signal });
  for (const event of [
    "pointerdown",
    "touchstart",
    "keydown",
    "hashchange",
    "pagehide",
    "blur",
  ])
    window.addEventListener(event, stop, { signal, passive: true });
  update();
  return () => {
    stop();
    controller.abort();
  };
}
