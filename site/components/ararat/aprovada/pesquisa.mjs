// As capas usam o mesmo relógio da ilustração, inclusive ao pausar ou sair da tela.
export function capas({ root, register, draw, on, reduced, signal }) {
  const stage = root.querySelector("#studyDeck");
  const cards = Array.from(stage.querySelectorAll(".deckCard"));
  const current = root.querySelector("[data-current-cover]");
  let front = 0;
  const duration = 3.5;
  const poses = [
    "translate(-7%,0) rotate(-7deg) scale(1)",
    "translate(10%,-1%) rotate(9deg) scale(.955)",
  ];
  function change(next, direction) {
    const transferFocus = cards[front] === document.activeElement;
    if (transferFocus) cards[front].blur();
    for (const [i, card] of cards.entries()) {
      const arriving = i === next;
      const side = (arriving ? 1 : -1) * direction;
      card.setAttribute("aria-hidden", String(!arriving));
      card.tabIndex = arriving ? 0 : -1;
      for (const animation of card.getAnimations()) animation.cancel();
      if (reduced.matches) continue;
      // A troca de profundidade acontece quando as capas estão mais afastadas.
      const middle =
        "translate(" +
        side * 44 +
        "%," +
        (arriving ? -5 : 4) +
        "%) rotate(" +
        side * 13 +
        "deg) scale(.94)";
      card.animate(
        [
          {
            transform: poses[Number(arriving)],
            zIndex: arriving ? 1 : 2,
            filter: arriving ? "brightness(.74)" : "brightness(1)",
          },
          {
            transform: middle,
            zIndex: arriving ? 1 : 2,
            filter: "brightness(.94)",
            offset: 0.49,
          },
          {
            transform: middle,
            zIndex: arriving ? 2 : 1,
            filter: "brightness(.94)",
            offset: 0.51,
          },
          {
            transform: poses[Number(!arriving)],
            zIndex: arriving ? 2 : 1,
            filter: arriving ? "brightness(1)" : "brightness(.74)",
          },
        ],
        { duration: 920, easing: "cubic-bezier(.52,0,.26,1)" },
      );
    }
    front = next;
    current.textContent =
      "0" + (front + 1) + " / 02 · " + cards[front].dataset.caption;
    if (transferFocus) cards[front].focus({ preventScroll: true });
  }
  let direction = 1;
  const player = register(
    "#studyDeck",
    "#stopSculpt",
    duration * 2,
    0,
    (t) => {
      const next = Math.floor(t / duration);
      if (next !== front) change(next, direction);
      direction = 1;
      draw(t, front, t % duration < 1);
    },
    "ilustração",
    0,
  );

  function shift(dir) {
    direction = dir;
    player.t = (1 - front) * duration;
    player.render(player.t);
  }
  for (const button of root.querySelectorAll("[data-shift]")) {
    on(button, "click", () => shift(Number(button.dataset.shift)));
  }
  on(root.querySelector(".researchDeck"), "keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    shift(e.key === "ArrowLeft" ? -1 : 1);
  });
  on(stage, "focusin", (e) => {
    if (e.target.matches(":focus-visible") && !player.paused) player.pause();
  });
  on(stage, "dragstart", (e) => e.preventDefault());
  let start = null,
    swiped = false;
  on(stage, "pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    start = { x: e.clientX, y: e.clientY };
    e.target.setPointerCapture(e.pointerId);
    swiped = false;
  });
  on(stage, "pointercancel", () => {
    start = null;
  });
  on(stage, "pointerup", (e) => {
    if (!start || !e.isPrimary) return;
    const dx = e.clientX - start.x,
      dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 34 && Math.abs(dx) > 1.25 * Math.abs(dy)) {
      swiped = true;
      shift(dx < 0 ? 1 : -1);
    }
  });
  on(stage, "click", (e) => {
    const card = e.target.closest(".deckCard");
    if ((swiped || cards.some((c) => c.getAnimations().length)) && e.detail) {
      e.preventDefault();
      swiped = false;
      return;
    }
    if (card && card !== cards[front]) {
      e.preventDefault();
      shift(1);
    }
  });
  const settle = () =>
    cards.forEach((card) => card.getAnimations().forEach((a) => a.cancel()));
  on(reduced, "change", settle);
  on(player.b, "click", settle);
  signal.addEventListener("abort", settle, { once: true });
}

// Mantenho os números finais no HTML para leitores de tela, impressão e navegação sem JS.
export function graficos({ root, reduced, signal, on }) {
  const running = new Map();
  const visible = new Set();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const block = entry.target;
        if (!entry.isIntersecting) {
          running.get(block)?.();
          visible.delete(block);
        } else if (entry.intersectionRatio >= 0.16 && !visible.has(block)) {
          visible.add(block);
          reveal(block);
        }
      }
    },
    { threshold: [0, 0.16] },
  );
  function update() {
    stop();
    if (reduced.matches) return;
    for (const block of root.querySelectorAll(
      ".gradeBars,.intervalPlot,.studyMetrics,.segStats,.overlapPlot",
    ))
      observer.observe(block);
  }
  function reveal(block) {
    const animations = [];
    const counters = [];
    const bars = block.querySelectorAll(
      ".barColumn,.intervalTrack i,.overlapRow i",
    );
    const stagger = block.matches(".segStats") ? 0 : 80;
    for (const [idx, bar] of bars.entries()) {
      const timing = {
        duration: 1180,
        delay: idx * stagger,
        easing: "cubic-bezier(.23,.67,.3,1)",
        fill: "backwards",
      };
      if (bar.matches(".barColumn")) {
        animations.push(
          bar.animate([{ height: "0%" }, { height: bar.style.height }], timing),
        );
      } else {
        const interval = bar.parentElement.classList.contains("intervalTrack");
        if (interval) {
          const point = bar.nextElementSibling;
          const x =
            (parseFloat(point.style.left) - parseFloat(bar.style.left)) /
            parseFloat(bar.style.width);
          bar.style.transformOrigin = x * 100 + "% center";
          animations.push(
            point.animate([{ opacity: 0 }, { opacity: 1 }], {
              ...timing,
              duration: 400,
            }),
          );
        }
        animations.push(
          bar.animate([{ scale: "0 1" }, { scale: "1 1" }], timing),
        );
      }
    }
    for (const [idx, node] of block
      .querySelectorAll("[data-count]")
      .entries()) {
      const value = node.textContent.trim();
      const parts = value.match(/^(\d+)(?:([,.])(\d+))?(%?)$/);
      if (!parts) continue;
      const [, units, separator, decimal = "", suffix] = parts;
      const maximum = Number(units + decimal);
      const final = document.createElement("span");
      final.textContent = value;
      final.style.opacity = "0";
      const visible = document.createElement("span");
      visible.setAttribute("aria-hidden", "true");
      const slot = document.createElement("span");
      slot.className = "counterSlot";
      slot.append(final, visible);
      node.replaceChildren(slot);
      counters.push({
        node,
        value,
        update(elapsed) {
          const p = Math.min(1, Math.max(0, (elapsed - stagger * idx) / 1350));
          const digits = String(
            Math.floor(maximum * (1 - (1 - p) ** 3)),
          ).padStart(decimal.length + 1, "0");
          const text =
            (decimal
              ? digits.slice(0, -decimal.length) +
                separator +
                digits.slice(-decimal.length)
              : digits) + suffix;
          if (visible.dataset.value !== text) visible.dataset.value = text;
        },
      });
    }
    let frame;
    const finish = () => {
      cancelAnimationFrame(frame);
      for (const c of counters) c.node.textContent = c.value;
      animations.forEach((a) => a.cancel());
      running.delete(block);
    };
    running.set(block, finish);
    const start = performance.now();
    function step(now) {
      for (const c of counters) c.update(now - start);
      if (now - start >= 1350 + stagger * (counters.length - 1)) finish();
      else frame = requestAnimationFrame(step);
    }
    step(start);
  }
  function stop() {
    observer.disconnect();
    for (const finish of running.values()) finish();
    visible.clear();
  }
  update();
  on(reduced, "change", update);
  signal.addEventListener("abort", stop, { once: true });
}
