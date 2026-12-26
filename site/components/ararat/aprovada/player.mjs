import { selectFilm } from "./viewer-film.mjs";
const icons = {
  play: '<path fill="currentColor" d="M6 4.8a1 1 0 0 1 1.5-.87l12 7.2a1 1 0 0 1 0 1.74l-12 7.2A1 1 0 0 1 6 19.2Z"/>',
  pause: '<path stroke-width="4" stroke-linecap="butt" d="M7.5 4v16m9-16v16"/>',
  replay: '<path d="M3 4v6h6M3 10a9 9 0 1 1 2 8"/>',
  back: '<path d="M4 4v5h5M4 9a9 9 0 1 1 1 9M15 9.5h-4l-.3 3.2q5.7-1.7 4.2 2.7-.9 2-4.1 1"/>',
  forward: '<path d="M20 4v5h-5M20 9a9 9 0 1 0-1 9M14 9.5h-4l-.3 3.2q5.7-1.7 4.2 2.7-.9 2-4.1 1"/>',
  mute: '<path d="M3 9h4l5-4v14l-5-4H3ZM16 10l5 5m0-5-5 5"/>',
  sound:
    '<path d="M3 9h4l5-4v14l-5-4H3ZM15.5 8.5a5 5 0 0 1 0 7M18.4 5.5a9 9 0 0 1 0 13"/>',
  pip: '<path d="M20.5 8V6a2 2 0 0 0-2-2h-15a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H8M5 8l4 4M5 12h4V8"/><rect x="12" y="11" width="10" height="8" rx="1"/>',
  full: '<path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6"/>',
  exit: '<path d="M10 4v6H4m16 0h-6V4m0 16v-6h6M4 14h6v6"/>',
  check: '<path d="m4 12 5 5 11-11"/>',
};
const svg = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24">' + icons[k] + "</svg>";
const fmt = (n) =>
  Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
// Keep each film's reading position within the page. A chapter link always
// overrides it, even when the address already ends with that exact fragment.
export function initPlayer(root, locale = "pt", signal) {
  const positions = new Map();
  const route = url => url.pathname.replace(/(?:\.html|\/)$/, "");
  const filmOf = url => url.searchParams.get("demo") === "viewer";
  let current, lifecycle, controller;
  function loadFilm(url, restore, focus = false) {
    if (controller) positions.set(current, controller.snapshot());
    lifecycle?.abort();
    lifecycle = new AbortController();
    current = filmOf(url);
    controller = mountFilm(root, locale, lifecycle.signal, restore ? positions.get(current) : null);
    if (focus) root.querySelector(".ar-player").focus({ preventScroll: true });
  }
  loadFilm(new URL(location.href), false);
  signal.addEventListener("abort", () => lifecycle.abort(), {once: true});
  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    const a = e.target.closest("a[href]");
    if (!a || a.target || a.hasAttribute("download")) return;
    const url = new URL(a.href);
    if (url.origin !== location.origin || route(url) !== route(location) || url.hash !== "#video") return;
    e.preventDefault();
    const tab = !!a.closest(".filmModes");
    if (tab && filmOf(url) === current) return;
    if (url.href !== location.href) history.pushState({ arFilm: true }, "", url.href);
    if (filmOf(url) !== current) loadFilm(url, tab, true);
    else controller.open(Number(url.searchParams.get("cena") || 0));
  }, {signal});
  window.addEventListener("popstate", () => {
    const url = new URL(location.href);
    if (filmOf(url) !== current) loadFilm(url, true);
    else if (url.hash === "#video") controller.frame();
  }, {signal});
  return () => controller.interrupt();
}

function mountFilm(root, locale, signal, saved) {
  const t = (pt, en, es) => (locale === "en" ? en : locale === "es" ? es : pt);
  const detailed = selectFilm(root, t, signal, locale);
  const $ = (sel) => root.querySelector(sel),
    video = $("video"),
    box = $(".ar-player");
  const rows = [...root.querySelectorAll(".ar-row")];
  const starts = rows.map((el) => Number(el.dataset.time));
  const duration = detailed ? 114.3 : Number(root.dataset.duration);
  const on = (target, type, fn) =>
    target.addEventListener(type, fn, { signal });
  const label = (el, value) => {
    el.setAttribute("aria-label", value);
    el.title = value;
  };
  const ctrl = (key, icon) =>
    '<button type="button" class="ar-' +
    key +
    '">' +
    (icon ? svg(icon) : "") +
    "</button>";
  const volume = t("Volume", "Volume", "Volumen"),
    seek = t("Posição no vídeo", "Seek", "Posición del vídeo");
  const speed = t("Velocidade", "Playback speed", "Velocidad");
  const rates = [0.5, 0.75, 1, 1.25, 1.5, 2];
  const rateText = (v) =>
    String(v).replace(".", locale === "en" ? "." : ",") + "×";
  const insert = (el, html) => el.insertAdjacentHTML("beforeend", html);
  insert(
    box,
    `<div class="ar-overlay">${ctrl("center", "play")}<span class="ar-error" role="status" hidden></span></div>
 <div class="ar-bar">
 <div class="ar-scrub"><input type="range" min="0" max="${duration}" step=".01" value="0" aria-label="${seek}"><span class="ar-ticks">${starts
   .slice(1)
   .map((s) => '<i style="left:' + (s / duration) * 100 + '%"></i>')
   .join("")}</span><output hidden></output></div>
 <div class="ar-line">${ctrl("toggle", "play")}${ctrl("rewind", "back")}${ctrl("forward","forward")}
 <div class="ar-audio">${ctrl("sound", "mute")}<input aria-label="${volume}" type="range" min="0" max="1" step=".01" value="0"></div>
 <span class="ar-time"><span>0:00</span><i>/</i>${fmt(duration)}</span>
 <span class="ar-space"></span>${detailed?'<button type="button" class="ar-cc" aria-pressed="true">CC</button>':""}
 <div class="ar-rates"><button class="ar-speed" type="button" aria-haspopup="true" aria-expanded="false">1×</button>
 <div class="ar-popup" role="group" aria-label="${speed}" hidden><strong>${speed}</strong>${rates.map((v) => '<button type="button" data-rate="' + v + '">' + rateText(v) + svg("check") + "</button>").join("")}</div></div>
 ${ctrl("pip", "pip")}${ctrl("full", "full")}</div></div>`,
  );
  const play = $(".ar-toggle"),
    center = $(".ar-center"),
    sound = $(".ar-sound"),
    vol = $(".ar-audio input"),
    scrub = $(".ar-scrub input"),
    clock = $(".ar-time span"),
    tip = $("output"),
    pip = $(".ar-pip"),
    full = $(".ar-full"),
    popup = $(".ar-popup"),
    rate = $(".ar-speed"),
    error = $(".ar-error");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false,
    auto = true,
    lastVolume = 1,
    last = -1,
    raf,
    manualSeek = false,
    blocked = false;
  const muted = () => video.muted || video.volume === 0;
  const isFull = () =>
    document.fullscreenElement === box ||
    document.webkitFullscreenElement === box ||
    box.classList.contains("ar-expanded");
  const progress = () => {
    const pos = video.currentTime || 0;
    if (pos>0 && !video.ended) center.hidden = true;
    if (!manualSeek) scrub.value = pos;
    scrub.style.setProperty("--v", (scrub.value / duration) * 100 + "%");
    clock.textContent = fmt(pos);
    scrub.setAttribute("aria-valuetext", fmt(pos));
    const i = starts.reduce((i, s, j) => (s <= pos ? j : i), 0);
    if (last !== i) {
      rows.forEach((el, j) =>
        j === i
          ? el.setAttribute("aria-current", "true")
          : el.removeAttribute("aria-current"),
      );
      last = i;
    }
  };
  function running() {
    progress();
    if (!video.paused && !signal.aborted) raf = requestAnimationFrame(running);
  }
  function state() {
    const stop = video.paused || video.ended;
    const action = video.ended
      ? t("Rever", "Replay", "Volver a ver")
      : stop
        ? t("Reproduzir", "Play", "Reproducir")
        : t("Pausar", "Pause", "Pausar");
    const icon = svg(video.ended ? "replay" : stop ? "play" : "pause");
    for (const b of [play, center]) {
      label(b, action);
      b.innerHTML = icon;
    }
    center.hidden = !stop || !!video.error || (!video.ended && video.currentTime>0);
    root.classList.toggle("ar-running", !stop);
    cancelAnimationFrame(raf);
    running();
  }
  function audioState() {
    const l = muted()
      ? t("Ativar som", "Unmute", "Activar sonido")
      : t("Silenciar", "Mute", "Silenciar");
    label(sound, l);
    sound.innerHTML =
      svg(muted() ? "mute" : "sound") +
      (muted() ? "<span>" + l + "</span>" : "");
    vol.value = muted() ? 0 : video.volume;
    vol.style.setProperty("--v", vol.value * 100 + "%");
    vol.setAttribute("aria-valuetext", Math.round(vol.value * 100) + "%");
    root.classList.toggle("ar-muted", muted());
  }
  // User Timing fica somente nas ferramentas do navegador. Sem envio de eventos.
  const prefix = detailed ? "ararat.viewer." : "ararat.fluxo.";
  let firstPlay = true;
  let waitingSince;
  function sample(name, start) {
    performance.measure(prefix + name, { start, end: performance.now() });
  }
  function firstFrame(name) {
    const start = performance.now();
    if (video.requestVideoFrameCallback) {
      video.requestVideoFrameCallback(() => {
        if (!signal.aborted) sample(name, start);
      });
    } else {
      video.addEventListener("playing", () => sample(name, start), {once: true, signal});
    }
  }
  on(video, "waiting", () => {
    if (!video.paused && !video.seeking && video.currentTime > 0) waitingSince ??= performance.now();
  });
  on(video, "playing", () => {
    if (waitingSince != null) sample("espera", waitingSince);
    waitingSince = undefined;
  });
  for (const event of ["pause", "seeking"]) on(video, event, () => { waitingSince = undefined; });
  const attempt = () => {
    if (firstPlay) {
      firstPlay = false;
      firstFrame(auto ? "inicio-automatico" : "inicio-manual");
    }
    video.play().catch((e) => {
      if (e.name !== "AbortError") {
        blocked = true;
        state();
      }
    });
  };
  const toggle = () => {
    auto = false;
    if (video.paused || video.ended) attempt();
    else video.pause();
  };
  const jump = (n) => {
    video.currentTime = Math.min(duration, Math.max(0, n));
    progress();
  };
  function mute() {
    const was = muted();
    if (was && !video.volume) video.volume = lastVolume;
    video.muted = !was;
    if (was && video.paused && (auto || blocked)) {
      auto = false;
      attempt();
    }
    audioState();
  }
  const panel = (open) => {
    popup.hidden = !open;
    rate.setAttribute("aria-expanded", String(open));
  };
  function speedState() {
    rate.textContent = rateText(video.playbackRate);
    label(rate, speed + " " + rate.textContent);
    for (const b of popup.querySelectorAll("button"))
      b.setAttribute(
        "aria-pressed",
        String(+b.dataset.rate === video.playbackRate),
      );
  }
  function resize() {
    label(
      full,
      isFull()
        ? t(
            "Sair da tela cheia",
            "Exit full screen",
            "Salir de pantalla completa",
          )
        : t("Tela cheia", "Full screen", "Pantalla completa"),
    );
    full.innerHTML = svg(isFull() ? "exit" : "full");
  }
  async function fullscreen() {
    panel(false);
    try {
      if (box.classList.contains("ar-expanded")) box.classList.remove("ar-expanded");
      else if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.webkitFullscreenElement)
        document.webkitExitFullscreen();
      else if (box.requestFullscreen && document.fullscreenEnabled)
        await box.requestFullscreen();
      else if (box.webkitRequestFullscreen) box.webkitRequestFullscreen();
      else if (!detailed && video.webkitEnterFullscreen) video.webkitEnterFullscreen();
      else box.classList.toggle("ar-expanded");
    } catch {
      box.classList.toggle("ar-expanded");
    }
    resize();
  }
  label(
    $(".ar-rewind"),
    t("Voltar 5 segundos", "Back 5 seconds", "Retroceder 5 segundos"),
  );
  on($(".ar-rewind"), "click", () => jump(video.currentTime - 5));
  label($(".ar-forward"), t("Avançar 5 segundos","Forward 5 seconds","Avanzar 5 segundos"));
  on($(".ar-forward"),"click",()=>jump(video.currentTime+5));
  if (detailed) {
    const cc=$(".ar-cc"), sub=$(".viewerSubs");
    label(cc,t("Legendas em português","English subtitles","Subtítulos en español"));
    on(cc,"click",()=>{
      sub.hidden=!sub.hidden;
      cc.setAttribute("aria-pressed", String(!sub.hidden));
    });
  }
  function frame() {
    if (signal.aborted || isFull()) return;
    const compact = matchMedia("(orientation: landscape) and (max-height: 520px)").matches;
    (compact ? box : root).scrollIntoView({block: "start", behavior: "instant"});
    const bounds = box.getBoundingClientRect();
    if (bounds.bottom > innerHeight)
      window.scrollBy({top: Math.min(bounds.top - 75, bounds.bottom - innerHeight + 10), behavior: "instant"});
  }
  function startAt(second) {
    auto = false;
    firstFrame("capitulo-" + starts.indexOf(second));
    jump(second);
    attempt();
    if (!isFull()) {
      frame();
      box.focus({preventScroll:true});
    }
  }
  on($(".filmAll"),"click",()=>startAt(0));
  on(vol, "input", () => {
    video.volume = Number(vol.value);
    if (video.volume) lastVolume = video.volume;
    video.muted = !video.volume;
    audioState();
  });
  on(sound, "click", mute);
  for (const el of [play, center, video]) on(el, "click", toggle);
  for (const ev of ["pause", "play", "playing", "ended", "loadedmetadata"])
    on(video, ev, state);
  on(video, "timeupdate", progress);
  on(video, "volumechange", audioState);
  on(video, "ratechange", speedState);
  on(rate, "click", () => {
    panel(popup.hidden);
    if (!popup.hidden)
      popup.querySelector("[aria-pressed=true]").focus({ preventScroll: true });
  });
  on(popup, "click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    video.playbackRate = +b.dataset.rate;
    panel(false);
    rate.focus({ preventScroll: true });
  });
  for (const ev of ["click", "focusin"])
    on(document, ev, (e) => {
      if (!$(".ar-rates").contains(e.target)) panel(false);
    });
  on(scrub, "input", () => jump(Number(scrub.value)));
  on(scrub, "pointerdown", () => {
    manualSeek = true;
  });
  for (const ev of ["pointerup", "pointercancel", "blur"])
    on(scrub, ev, () => {
      manualSeek = false;
    });
  on(scrub, "pointermove", (e) => {
    if (e.pointerType === "touch") return;
    let r = scrub.getBoundingClientRect(),
      ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    tip.textContent = fmt(ratio * duration);
    tip.style.left = ratio * 100 + "%";
    tip.hidden = false;
  });
  on(scrub, "pointerleave", () => (tip.hidden = true));
  on(full, "click", fullscreen);
  for (const ev of ["fullscreenchange", "webkitfullscreenchange"])
    on(document, ev, resize);
  pip.hidden = !(
    document.pictureInPictureEnabled && video.requestPictureInPicture
  );
  label(
    pip,
    t("Miniatura flutuante", "Picture in picture", "Imagen en imagen"),
  );
  on(pip, "click", async () => {
    try {
      if (document.pictureInPictureElement)
        await document.exitPictureInPicture();
      else await video.requestPictureInPicture();
    } catch {
      pip.hidden = true;
    }
  });
  rows.forEach((row,i)=>on(row,"click",()=>startAt(starts[i])));
  on(scrub,"keydown",e=>{
    if (e.key==="ArrowLeft" || e.key==="ArrowRight"){
      e.preventDefault();
      jump(video.currentTime+(e.key==="ArrowLeft"?-5:5));
    }
  });
  on(video,"seeked",progress);
  on(box, "keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") {
      if (!popup.hidden) {
        panel(false);
        rate.focus();
      } else if (box.classList.contains("ar-expanded")) fullscreen();
      return;
    }
    if (
      e.target.matches("input") ||
      (e.key === " " && e.target.matches("button"))
    )
      return;
    const action = {
      " ": toggle,
      k: toggle,
      m: mute,
      f: fullscreen,
      arrowleft: () => jump(video.currentTime - 5),
      arrowright: () => jump(video.currentTime + 5),
      home: () => jump(0),
      end: () => jump(duration),
    }[e.key.toLowerCase()];
    if (action) {
      e.preventDefault();
      action();
    }
  });
  function visibility() {
    if (
      document.pictureInPictureElement === video ||
      isFull() ||
      video.webkitDisplayingFullscreen
    )
      return;
    if (document.hidden || !visible) {
      if (!video.paused) {
        auto = muted();
        video.pause();
      }
      return;
    }
    if (
      auto &&
      !blocked &&
      !reduced.matches &&
      muted() &&
      !video.ended &&
      video.paused &&
      !document.querySelector("dialog[open]")
    )
      attempt();
  }
  on(video, "ended", () => {
    auto = false;
  });
  const showError = () => {
    error.textContent = t(
      "Não foi possível carregar o vídeo.",
      "Video unavailable.",
      "No se pudo cargar el vídeo.",
    );
    error.hidden = false;
    center.hidden = true;
  };
  on(video, "error", showError);
  on(video, "loadeddata", () => {error.hidden=true;});
  on(document, "visibilitychange", visibility);
  on(video, "leavepictureinpicture", visibility);
  on(reduced, "change", () => {
    if (reduced.matches && auto) video.pause();
    else visibility();
  });
  // A navegação por #video pode entregar os estados anterior e atual no mesmo lote.
  const observer = new IntersectionObserver(
    (entries) => {
      visible = entries[entries.length - 1].intersectionRatio >= 0.45;
      visibility();
    },
    { threshold: [0, 0.45] },
  );
  video.muted = true;
  video.defaultMuted = true;
  audioState();
  speedState();
  state();
  resize();
  if (video.error) showError();
  video.controls = false;
  root.classList.add("ar-enhanced");
  on(root, "click", event => {
    if (event.target.closest(".innerContact")) performance.mark(prefix + "pedido-demo");
  });
  const chapter = new URLSearchParams(location.search).get("cena");
  const targeted = location.hash === "#video";
  if (saved || targeted) {
    auto = saved ? saved.playing : true;
    video.preload = "metadata";
    const position = saved?.position ?? starts[Number(chapter)] ?? 0;
    if (!saved && chapter !== null && starts.includes(position))
      firstFrame("link-" + starts.indexOf(position));
    jump(position);
    if (saved) video.playbackRate = saved.rate;
  }
  observer.observe(video);
  if (targeted) requestAnimationFrame(frame);
  let turnFrame;
  on(window, "orientationchange", () => {
    const bounds = box.getBoundingClientRect();
    if (bounds.bottom < 0 || bounds.top > innerHeight) return;
    clearTimeout(turnFrame);
    turnFrame = setTimeout(frame, 300);
  });
  const contact = document.querySelector("#contact");
  let resumeAfterContact = false;
  if (contact) on(contact, "close", () => {
    if (resumeAfterContact && muted() && !video.ended) {
      auto = true;
      visibility();
    }
    resumeAfterContact = false;
  });
  signal.addEventListener(
    "abort",
    () => {
      root.classList.remove("ar-enhanced", "ar-running", "ar-muted");
      observer.disconnect();
      clearTimeout(turnFrame);
      cancelAnimationFrame(raf);
      video.pause();
      video.controls = true;
      for (const el of root.querySelectorAll(".ar-bar,.ar-overlay"))
        el.remove();
    },
    { once: true },
  );
  return {
    snapshot: () => ({
      position: video.ended ? 0 : video.currentTime,
      playing: !video.paused || (auto && !video.ended),
      rate: video.playbackRate,
    }),
    frame,
    open(index) { startAt(starts[index] ?? 0); },
    interrupt() {
      resumeAfterContact = !video.paused && muted();
      video.pause();
    },
  };
}
