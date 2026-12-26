import { ampliar } from "./ampliar.mjs";
import { initPlayer } from "./player.mjs";
import { capas, graficos } from "./pesquisa.mjs";
import { axial, scan, drawScanLesion } from "./prostata.mjs";
const labelsCanvas = {
  "Próstata em 3D": ["Prostate in 3D", "Próstata en 3D"],
  Aceitar: ["Accept", "Aceptar"],
  Aceita: ["Accepted", "Aceptada"],
  Recusar: ["Reject", "Rechazar"],
  Recusada: ["Rejected", "Rechazada"],
  Adicionar: ["Add", "Añadir"],
  Adicionada: ["Added", "Añadida"],
  "ultrassom de tireoide": ["thyroid ultrasound", "ecografía de tiroides"],
  "ilustrações das soluções": ["solution illustrations", "ilustraciones de soluciones"],
  "Glândula inteira": ["Whole gland", "Glándula completa"],
  Base: ["Base", "Base"],
  "Terço médio": ["Midgland", "Tercio medio"],
  Ápice: ["Apex", "Ápice"],
  "Vista axial": ["Axial view", "Vista axial"],
  "Zona de transição": ["Transition zone", "Zona de transición"],
  "Zona periférica": ["Peripheral zone", "Zona periférica"],
  "Zonas da próstata": ["Prostate zones", "Zonas de la próstata"],
  "Lesão 01": ["Lesion 01", "Lesión 01"],
  "Exemplo fictício": ["Fictional example", "Ejemplo ficticio"],
  "Segmentação ilustrativa": [
    "Illustrative segmentation",
    "Segmentación ilustrativa",
  ],
  "modelos de IA": ["AI models", "modelos de IA"],
  Contornos: ["Contours", "Contornos"],
  Contorno: ["Outline", "Contorno"],
  Corte: ["Slice", "Corte"],
  Camadas: ["Layers", "Capas"],
  "Imagem original": ["Original image", "Imagen original"],
  Séries: ["Series", "Series"],
  "RM de próstata": ["Prostate MRI", "RM de próstata"],
  "Revisão pelo radiologista": ["Radiologist review", "Revisión del radiólogo"],
  "Fila de revisão": ["Review queue", "Cola de revisión"],
  Exame: ["Exam", "Examen"],
  Preparo: ["Preparation", "Preparación"],
  "Para revisão": ["For review", "Para revisión"],
  "Na fila": ["Queued", "En cola"],
  "Exemplo ilustrativo": ["Illustrative example", "Ejemplo ilustrativo"],
  "Classificação ISUP": ["ISUP classification", "Clasificación ISUP"],
  "Radiômica em T2": ["T2 radiomics", "Radiómica en T2"],
  Documentação: ["Documentation", "Documentación"],
  "Imagens-chave": ["Key images", "Imágenes clave"],
  Medidas: ["Measurements", "Medidas"],
  "Revisão humana": ["Human review", "Revisión humana"],
  "Prévia ilustrativa": ["Illustrative preview", "Vista ilustrativa"],
  "varredura da próstata": ["prostate scan", "exploración de la próstata"],
  "Ocultar contorno": ["Hide outline", "Ocultar contorno"],
  "Exibir contorno": ["Show outline", "Mostrar contorno"],
  "Fechar menu": ["Close menu", "Cerrar menú"],
  "Abrir menu": ["Open menu", "Abrir menú"],
  Reproduzir: ["Play", "Reproducir"],
  Pausar: ["Pause", "Pausar"],
  animação: ["animation", "animación"],
  demonstração: ["demo", "demostración"],
  sequência: ["sequence", "secuencia"],
  montanha: ["mountain", "montaña"],
  ilustração: ["illustration", "ilustración"],
  "sequência de cortes": ["slice sequence", "secuencia de cortes"],
  laudo: ["report", "informe"],
  fluxo: ["workflow", "flujo"],
  tarefa: ["task", "tarea"],
  tarefas: ["tasks", "tareas"],
};
export function montar(raiz, route, lang) {
  const tr = (s) =>
    lang === "pt" ? s : (labelsCanvas[s]?.[lang === "en" ? 0 : 1] ?? s);
  const fim = new AbortController();
  const ouvir = (alvo, tipo, fn, opts = {}) =>
    alvo.addEventListener(tipo, fn, { ...opts, signal: fim.signal });
  const $ = (s) => raiz.querySelector(s),
    $$ = (s) => Array.from(raiz.querySelectorAll(s)),
    pi = Math.PI,
    tau = 2 * pi,
    clamp = (v) => Math.max(0, Math.min(1, v)),
    mix = (a, b, t) => a + (b - a) * t;
  function ease(t) {
    t = clamp(t);
    return t * t * (3 - 2 * t);
  }
  function cue(t, start, end) {
    return ease((t - start) / (end - start));
  }
  const rm = matchMedia("(prefers-reduced-motion:reduce)"),
    dialog = $("#contact"),
    menu = $(".menu"),
    head = $("header");
  const ctx = (id) => $(id)?.getContext("2d");
  function line(c, x1, y1, x2, y2, col = "#aaa", w = 1) {
    c.beginPath();
    c.strokeStyle = col;
    c.lineWidth = w;
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
  }
  function text(
    c,
    s,
    x,
    y,
    size = 20,
    col = "#eee",
    weight = 400,
    align = "left",
  ) {
    c.fillStyle = col;
    c.textAlign = align;
    c.font = weight + " " + size + "px Source, sans-serif";
    c.fillText(tr(s), x, y);
  }
  function rect(c, x, y, w, h, r, fill, stroke) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.lineWidth = 1;
      c.strokeStyle = stroke;
      c.stroke();
    }
  }
  function pt(c, x, y, r, col) {
    c.fillStyle = col;
    c.beginPath();
    c.arc(x, y, r, 0, tau);
    c.fill();
  }
  function cursor(c, x, y, scale) {
    c.save();
    c.translate(x, y);
    c.scale(scale, scale);
    c.fillStyle = "#fff";
    c.strokeStyle = "#111";
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(0, 0);
    for (let [a, b] of [
      [4, 28],
      [10, 21],
      [17, 34],
      [22, 31],
      [15, 19],
      [25, 18],
    ])
      c.lineTo(a, b);
    c.closePath();
    c.fill();
    c.stroke();
    c.restore();
  }
  function ring(j = 0, k = 1, variant = 0) {
    const p = new Path2D();
    for (let i = 0; i <= 128; i++) {
      const a = (tau * i) / 128,
        v = Math.sin(a),
        u = Math.cos(a),
        l =
          1 -
          0.058 * Math.cos(4 * a) +
          0.02 * Math.cos(7 * a + 2 * j) +
          0.026 * Math.sin(3 * a + j);
      let x = 177 * u * (1 + 0.18 * v + 0.06 * j) * l,
        y =
          139 * v * l +
          19 * Math.sin(a * 3 + j * 0.8) -
          22 * Math.cos(2 * a) +
          15 * j;
      x += 12 * Math.sin(a * 2 - j) * Math.sin(a * 3 + j * 0.4);
      y -= 17 * Math.pow(Math.max(0, v), 8);
      if (variant) {
        x = 68 * u * (1 + 0.23 * v) + 10 * v + 9 * Math.cos(2 * a + j);
        y = 82 * v + 10 * Math.sin(2 * a + j);
      }
      x = x * k + 8 * Math.sin(9 * k + a * 3) * (1 - k);
      y = y * k + 9 * Math.sin(5 * k - 3 * a) * (1 - k);
      if (i === 0) p.moveTo(x, y);
      else p.lineTo(x, y);
    }
    p.closePath();
    return p;
  }
  const border = ring(),
    sliceBank = [];
  function makeSlices() {
    for (let n = -6; n <= 6; n++) {
      const j = n / 6,
        s = document.createElement("canvas");
      s.width = 900;
      s.height = 760;
      let c = s.getContext("2d");
      c.translate(450, 380);
      c.scale(2.25, 2.25);
      let scale = Math.sqrt(1 - 0.83 * j * j);
      c.scale(scale, scale);
      let b = ring(j),
        g = c.createRadialGradient(-22, -4, 10, 0, 0, 180);
      g.addColorStop(0, "#171717");
      g.addColorStop(0.45, "#404040");
      g.addColorStop(0.84, "#151515");
      g.addColorStop(1, "#7e7e7e");
      c.fillStyle = g;
      c.fill(b);
      c.strokeStyle = "#ecece9";
      c.lineWidth = 1.1;
      c.stroke(b);
      let seed = 3487 + n * 4,
        rand = () =>
          (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
      c.save();
      c.clip(b);
      for (let i = 0; i < 14500; i++) {
        let x = rand() * 380 - 190,
          y = rand() * 320 - 150;
        c.fillStyle = "rgba(250,250,245," + 0.24 * rand() + ")";
        c.fillRect(x, y, 0.6, 0.6);
      }
      for (let i = 0; i < 65; i++) {
        const k = 0.2 + i / 80;
        c.lineWidth = 0.45;
        c.strokeStyle = "rgba(248,248,242," + (0.11 + 0.41 * k * k) + ")";
        c.stroke(ring(j, k));
      }
      for (let sign of [-1, 1]) {
        c.save();
        c.scale(sign, 1);
        c.translate(57, 1);
        c.rotate(0.28);
        let mask = ring(j, 1, 1);
        c.fillStyle = "#111d";
        c.fill(mask);
        for (let i = 0; i < 38; i++) {
          c.strokeStyle = "rgba(246,246,241," + (0.16 + (0.4 * i) / 38) + ")";
          c.lineWidth = 0.46;
          c.stroke(ring(j, 0.1 + i / 43, 1));
        }
        c.restore();
      }
      c.restore();
      sliceBank.push(s);
    }
  }
  function tissue(c, n = 6) {
    c.drawImage(sliceBank[n], -200, -169, 400, 338);
  }
  function corners(c, x, y, w, h, d, col) {
    for (const a of [0, 1])
      for (const b of [0, 1]) {
        const u = x + w * a,
          v = y + h * b;
        line(c, u, v, u + (a ? -d : d), v, col, 1.5);
        line(c, u, v, u, v + (b ? -d : d), col, 1.5);
      }
  }
  function overlay(c, t) {
    if (t <= 0) return;
    c.save();
    c.globalAlpha *= clamp(t * 4);
    c.lineWidth = 3.4;
    c.strokeStyle = "#fff";
    c.shadowColor = "#fff";
    c.shadowBlur = 7;
    c.setLineDash([1150 * clamp(t), 1400]);
    c.stroke(border);
    c.setLineDash([]);
    c.shadowBlur = 0;
    if (t > 0.72) {
      c.globalAlpha *= cue(t, 0.72, 1);
      c.fillStyle = "#ffffff35";
      c.fill(border);
      for (let z of [0, 1, 2, 3]) {
        const p = border;
        let a = (z / 4) * tau;
        let x = 177 * Math.cos(a) * (0.942 + 0.02 * Math.cos(7 * a)),
          y =
            139 * Math.sin(a) * (0.942 + 0.02 * Math.cos(7 * a)) +
            19 * Math.sin(3 * a) -
            22 * Math.cos(2 * a) -
            17 * Math.pow(Math.max(0, Math.sin(a)), 8);
        if (z % 2 === 0) {
          pt(c, x, y, 5, "white");
          pt(c, x, y, 2, "#111");
        }
      }
    }
    c.restore();
  }
  // Contornos ilustrativos. A classificação é fictícia e não vem do modelo.
  const tissueFrames = [],
    amber = "#ff994c",
    ice = "#b8d6e3";
  // Coordenadas do recorte T2 em ordem superior para inferior.
  const profiles = [
    [4, -1, 40, 23, 29, 19, 0],
    [3, -3, 58, 44, 45, 34, 0],
    [4, -5, 73, 59, 55, 46, 0],
    [1, -7, 84, 65, 65, 54, 0],
    [1, -5, 91, 66, 71, 53, 0],
    [1, -1, 91, 63, 69, 51, 0.37],
    [0, 2, 88, 59, 68, 48, 0.76],
    [-1, 4, 84, 55, 64, 45, 1],
    [-3, 5, 78, 53, 60, 43, 0.88],
    [-1, 5, 69, 48, 52, 39, 0.51],
    [2, 3, 57, 44, 39, 34, 0],
    [3, 2, 40, 37, 27, 28, 0],
    [3, 0, 29, 25, 17, 18, 0],
  ];
  const rim = [
    [0.02, -1],
    [0.36, -0.93],
    [0.68, -0.71],
    [0.9, -0.34],
    [1, 0.1],
    [0.99, 0.51],
    [0.87, 0.87],
    [0.6, 0.95],
    [0.28, 0.87],
    [0.05, 0.86],
    [-0.34, 0.93],
    [-0.67, 1],
    [-0.89, 0.89],
    [-1, 0.52],
    [-0.97, 0.06],
    [-0.84, -0.39],
    [-0.61, -0.74],
    [-0.3, -0.94],
  ];
  const central = [
    [0, -1],
    [0.46, -0.89],
    [0.82, -0.61],
    [0.98, -0.22],
    [1, 0.28],
    [0.89, 0.65],
    [0.63, 0.87],
    [0.28, 0.93],
    [0.03, 0.79],
    [-0.19, 0.9],
    [-0.47, 0.98],
    [-0.78, 0.9],
    [-0.99, 0.62],
    [-0.99, 0.22],
    [-0.89, -0.27],
    [-0.56, -0.74],
    [-0.25, -0.92],
  ];
  const lesion = [
    [-1, -0.21],
    [-0.79, -0.67],
    [-0.35, -0.84],
    [0.12, -0.85],
    [0.6, -0.61],
    [0.88, -0.46],
    [1, 0.03],
    [0.83, 0.64],
    [0.45, 0.81],
    [0.11, 0.92],
    [-0.31, 0.74],
    [-0.66, 0.41],
    [-0.92, 0.32],
  ];
  function spline(pts) {
    const path = new Path2D();
    path.moveTo(...pts[0]);
    let length = 0;
    pts.forEach(([x, y], i) => {
      let p = pts[(i + pts.length - 1) % pts.length],
        q = pts[(i + 1) % pts.length],
        r = pts[(i + 2) % pts.length];
      length += Math.hypot(x - q[0], y - q[1]);
      path.bezierCurveTo(
        x + (q[0] - p[0]) / 6,
        y + (q[1] - p[1]) / 6,
        q[0] - (r[0] - x) / 6,
        q[1] - (r[1] - y) / 6,
        ...q,
      );
    });
    path.closePath();
    return { path, length: length * 1.03 };
  }
  const contours = profiles.map(([x, y, w, h, tw, th, r], i) => {
    const fit = (p, a, b, dy) =>
      spline(
        p.map(([u, v], k) => [
          x + a * (u + 0.023 * Math.sin(i * 0.64 + k * 1.43) + v * 0.028),
          y + dy + b * (v + 0.026 * Math.sin(i * 0.81 + k * 1.27) - 0.038 * u),
        ]),
      );
    const outer = fit(rim, w, h, 0),
      inner = fit(central, tw, th, -(h - th) * 0.5);
    const shell = new Path2D();
    shell.addPath(outer.path);
    shell.addPath(inner.path);
    const lx = x + w * 0.626,
      ly = y + h * 0.598,
      mark = r
        ? spline(
            lesion.map(([u, v]) => [
              lx + (u * 15.5 - v * 3.5) * r,
              ly + (u * 3.3 + v * 10.2) * r,
            ]),
          )
        : null;
    return { outer, inner, shell, mark, lx, ly };
  });
  function drawT2(c, i = 7, mag = 1) {
    c.save();
    c.beginPath();
    c.roundRect(-200, -169, 400, 338, 4);
    c.clip();
    if (!tissueFrames.length && !sliceBank.length) makeSlices();
    if (tissueFrames[i])
      c.drawImage(
        tissueFrames[i],
        -200 * mag,
        -170 * mag,
        400 * mag,
        340 * mag,
      );
    else tissue(c, i);
    c.restore();
  }
  function trace(c, geom, amount, color, width, shine = 0) {
    if (amount <= 0) return;
    c.save();
    c.lineCap = c.lineJoin = "round";
    if (amount < 1) c.setLineDash([amount * geom.length, geom.length + 5]);
    c.lineWidth = width + 1.1;
    c.strokeStyle = "rgba(0,0,0,.53)";
    c.stroke(geom.path);
    c.lineWidth = width;
    c.strokeStyle = color;
    c.shadowColor = color;
    c.shadowBlur = shine;
    c.stroke(geom.path);
    c.restore();
  }
  function anatomy(c, i, p, q, l, mag = 1, glow = 0) {
    if (p <= 0 && q <= 0 && l <= 0) return;
    c.save();
    c.scale(mag, mag);
    const { outer, inner, shell, mark, lx, ly } = contours[i];
    if (q > 0) {
      c.save();
      c.globalAlpha *= ease(q);
      c.fillStyle = "rgba(151,196,222,.19)";
      c.fill(shell, "evenodd");
      c.fillStyle = "#ffffff0d";
      c.fill(inner.path);
      c.restore();
    }
    trace(c, outer, p, "#fafaf7", 1.35, 2);
    trace(c, inner, q, ice, 1.12, 1);
    if (mark && l > 0) {
      c.save();
      c.globalAlpha *= ease(l);
      if (glow > 0) {
        const g = c.createRadialGradient(lx, ly, 1, lx, ly, 24);
        g.addColorStop(0, "rgba(254,138,46," + 0.34 * glow + ")");
        g.addColorStop(1, "#f7812800");
        c.fillStyle = g;
        c.fillRect(lx - 24, ly - 24, 48, 48);
      }
      c.fillStyle = "#ff8d394a";
      c.fill(mark.path);
      c.restore();
      trace(c, mark, l, amber, 1.78, 4);
    }
    c.restore();
  }
  function guide(c, x, y, elbow, ty, tx, alpha, label, color) {
    if (alpha < 0.001) return;
    c.save();
    c.globalAlpha *= alpha;
    const side = tx > x ? 1 : -1;
    c.lineWidth = 1.4;
    c.strokeStyle = color;
    c.shadowColor = "#000";
    c.shadowBlur = 5;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(mix(x, elbow, alpha), mix(y, ty, alpha));
    c.lineTo(mix(x, tx, alpha), mix(y, ty, alpha));
    c.stroke();
    pt(c, x, y, 3.4, color);
    if (label) {
      c.globalAlpha *= cue(alpha, 0.4, 1);
      const bx = tx - 5;
      let g = c.createLinearGradient(bx - 14, ty, bx + 207, ty);
      g.addColorStop(0, "#080808f2");
      g.addColorStop(0.7, "#090909de");
      g.addColorStop(1, "#07070700");
      c.fillStyle = g;
      c.fillRect(bx - 14, ty - 38, 221, 36);
      text(c, label, tx, ty - 11, 21.5, "#f8f8f5", 400);
    }
    c.restore();
  }
  const hero = ctx("#hero"),
    phase = $("#phase"),
    segments = $$(".timeline button");
  const times = [0, 3.7, 7.2, 11.1, 15];
  function renderHero(t) {
    const c = hero,
      focus = cue(t, 1.88, 3.79) - cue(t, 13.47, 15),
      zoom = cue(t, 9.95, 11.18) - cue(t, 13.32, 14.53),
      hide = 1 - cue(t, 12.66, 13.04);
    const p = cue(t, 3.54, 5.11) * hide,
      q = cue(t, 4.66, 6.06) * hide,
      l = cue(t, 7.15, 8.01) * hide;
    const tilt = 0.61 * (1 - focus),
      angle = (-0.63 + 0.14 * Math.sin((t * tau) / 15)) * (1 - focus),
      drift = Math.sin((t * tau) / 15) * 9;
    c.clearRect(0, 0, 800, 700);
    c.save();
    c.translate(400, 348 + drift);
    c.scale(0.954 + 0.046 * focus, 0.954 + 0.046 * focus);
    const glow = c.createRadialGradient(0, 0, 36, 0, 0, 353);
    glow.addColorStop(0, "#ffffff16");
    glow.addColorStop(1, "#ffffff00");
    c.fillStyle = glow;
    c.fillRect(-390, -345, 780, 690);
    const cs = Math.cos(angle),
      sn = Math.sin(angle),
      ca = Math.cos(tilt),
      sa = Math.sin(tilt);
    const sel =
      t < 2
        ? 3 - 2 * cue(t, 0.24, 1.78)
        : t > 14
          ? 1 + 2 * cue(t, 13.88, 14.94)
          : 1;
    let front;
    function card(i, selected) {
      let opacity = selected ? 1 : 1 - cue(focus, 0.06, 0.96);
      if (opacity < 0.004) return;
      const z = (i - focus) * 28 * (1 + focus * 1.55),
        dist = 1 + z * 0.00043,
        s = dist * mix(1.035, 1.42 - zoom * 0.25, focus),
        active = 1 - clamp(Math.abs(sel - i)),
        index = i + 6;
      const mag = 1.18 + focus * 0.31;
      if (selected) front = s * mag;
      c.save();
      c.globalAlpha = opacity;
      c.rotate(-0.16 * (1 - focus));
      c.translate(sn * z, -sa * cs * z);
      c.transform(cs * s, sa * sn * s, 0, ca * s, 0, 0);
      let g = c.createLinearGradient(-226, -171, 214, 181);
      g.addColorStop(0, "rgba(210,210,210," + (0.13 + 0.14 * active) + ")");
      g.addColorStop(0.22, "rgba(35,35,35,.11)");
      g.addColorStop(0.5, "rgba(12,12,12," + (0.044 + 0.48 * active) + ")");
      g.addColorStop(0.85, "rgba(33,33,33,.12)");
      g.addColorStop(1, "rgba(250,250,250," + (0.14 + 0.06 * active) + ")");
      rect(
        c,
        -214,
        -183,
        428,
        366,
        9,
        g,
        "rgba(247,247,247," + (0.33 + 0.65 * active) + ")",
      );
      c.globalAlpha = opacity * (0.028 + 0.972 * active);

      drawT2(c, index, mag);
      c.globalCompositeOperation = "source-over";
      if (selected && focus > 0.97)
        anatomy(c, index, p, q, l, mag, Math.sin(pi * cue(t, 7.32, 8.78)));
      else if (focus < 0.97) {
        c.globalAlpha =
          opacity * (0.032 + 0.88 * active) * (1 - cue(focus, 0.06, 0.68));
        anatomy(c, index, 1, 1, 1, mag);
      }
      c.globalAlpha = opacity * (0.021 + 0.979 * active);
      corners(c, -201, -170, 402, 340, 10, "#eee");
      c.shadowColor = "black";
      c.shadowBlur = 6;
      text(c, "T2", -188, -145, 14, "white", 500);
      text(
        c,
        sliceLabel(index),
        186,
        155,
        13,
        "#fafafa",
        400,
        "right",
      );
      c.restore();
    }
    for (let i = -6; i <= 6; i++) card(i, i === 1);
    const labelIn = cue(t, 5.18, 5.87) - cue(t, 7.45, 8.3);
    guide(
      c,
      -24 * front,
      -21 * front,
      -167,
      -108,
      -353,
      labelIn,
      "Zona de transição",
      "#f6f6f3",
    );
    guide(
      c,
      -49 * front,
      48 * front,
      -162,
      149,
      -353,
      cue(t, 5.72, 6.37) - cue(t, 7.55, 8.46),
      "Zona periférica",
      ice,
    );
    let info = cue(t, 7.89, 8.64) - cue(t, 10.07, 10.86);
    if (info > 0) {
      const { lx, ly } = contours[7];
      guide(
        c,
        (lx + 10) * front,
        (ly - 5) * front,
        198,
        -21,
        226,
        info,
        null,
        amber,
      );
      c.save();
      c.globalAlpha = info;
      c.translate(220 + 10 * (1 - info), -78);
      rect(c, 0, 0, 160, 102, 9, "#151515", "#555");
      pt(c, 17, 21, 4, amber);
      text(c, "Lesão 01", 30, 27, 19, "#f6f6f4", 400);
      c.save();
      c.beginPath();
      c.rect(6, 35, 150 * cue(t, 8.45, 8.97), 65);
      c.clip();
      text(c, "PI-RADS 4", 13, 62, 29, "#fff", 600);
      text(c, "Exemplo fictício", 14, 87, 17.5, "#d2d2cf");
      c.restore();
      c.restore();
    }
    if (zoom > 0) {
      c.save();
      c.globalAlpha = zoom;
      c.translate(0, 8 * (1 - zoom));
      rect(c, -251, 224, 502, 62, 9, "#1b1b1b", "#444");
      text(c, "Viewer", -230, 263, 22);
      text(c, "Contornos", 66, 263, 21, "#dedede");
      const k = 1 - cue(t, 12.63, 12.93);
      rect(c, 176, 242, 51, 26, 13, k > 0.5 ? "#eee" : "#555");
      pt(c, 189 + 25 * k, 255, 9, k > 0.5 ? "#111" : "#f1f1ef");
      let click = cue(t, 11.16, 12.6);
      c.globalAlpha *= cue(t, 10.96, 11.34);
      cursor(
        c,
        86 + 124 * click,
        166 + 89 * click,
        1.09 - 0.21 * Math.sin(pi * cue(t, 12.49, 12.83)),
      );
      c.restore();
    }
    c.restore();
    let i = times.findIndex((a) => t < a) - 1;
    if (i < 0) i = 0;
    if (phase.dataset.i != i) {
      phase.dataset.i = i;
      phase.textContent = segments[i].getAttribute("aria-label");
      segments.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    }
    segments.forEach((b, j) =>
      b.style.setProperty(
        "--p",
        clamp((t - times[j]) / (times[j + 1] - times[j])),
      ),
    );
  }

  function viewerIndex(t) {
    return Math.round(
      4 + 3 * cue(t, 0.1, 2.18) + 2 * cue(t, 4.25, 5.85) - 5 * cue(t, 6.64, 8),
    );
  }
  function drawViewer(c, t, layer, custom = null, lesion = 0) {
    const home = page === "inicio";
    const n =
      custom ??
      (home
        ? viewerIndex(t)
        : Math.round(4 + 2 * cue(t, 0, 2) - 2 * cue(t, 7, 8)));
    const start = Math.max(0, Math.min(8, n - 2));
    c.save();
    c.fillStyle = "#080808";
    c.fillRect(0, 0, 1080, 600);
    rect(c, 0, 0, 1080, 50, 0, "#191919");
    text(c, "ARARAT", 20, 33, 24, "#eee", 600);
    text(c, "Viewer", 119, 33, 22, "#aaa");
    text(c, "Exemplo ilustrativo", 1054, 32, 18, "#bbb", 400, "right");
    for (let i = 0; i < 5; i++) {
      let y = 76 + i * 98;
      rect(
        c,
        12,
        y,
        108,
        87,
        4,
        "#0f0f0f",
        (home ? i + start === n : i === 2) ? "#eee" : "#313131",
      );
      c.save();
      c.translate(65, y + 43);
      if (home) {
        c.scale(0.238, 0.232);
        drawT2(c, start + i, 1.18);
      } else {
        c.scale(0.27, 0.27);
        tissue(c, 2 + i * 2);
      }
      c.restore();
    }
    line(c, 133, 50, 133, 560, "#333");
    line(c, 799, 50, 799, 560, "#333");

    text(c, "T2  /  Axial", 157, 87, 17, "#ddd");
    text(
      c,
      tr("Corte") + " " + sliceLabel(n),
      771,
      87,
      17,
      "#ccc",
      400,
      "right",
    );
    c.save();
    c.translate(462, 300);
    const scale = home ? 1.23 : 1.34 + 0.14 * Math.sin((t * pi) / 8);
    c.scale(scale, scale);
    if (home) {
      drawT2(c, n, 1.48);
      anatomy(
        c,
        n,
        cue(layer, 0, 0.52),
        cue(layer, 0.23, 0.79),
        lesion,
        1.48,
        lesion,
      );
    } else {
      tissue(c, n);
      if (n === 6) overlay(c, layer);
    }
    c.restore();
    text(c, "Camadas", 828, 101, 24, "white", 500);
    line(c, 828, 122, 1054, 122, "#383838");
    text(c, "Imagem original", 828, 171, 20, "white");
    pt(c, 1038, 164, 5, "#ddd");
    rect(c, 817, 196, 248, 54, 5, "#202020");
    text(c, home ? "Contornos" : "Contorno", 830, 230, 20, "#eee");
    rect(c, 999, 211, 49, 24, 12, layer > 0.5 ? "#ddd" : "#555");
    pt(c, 1011 + 25 * layer, 223, 9, layer > 0.5 ? "#111" : "#fafafa");
    line(c, 828, 281, 1050, 281, "#393939");
    text(c, "Séries", 828, 330, 19, "#aaa");
    ["T2", "ADC", "DWI"].forEach((s, i) => {
      rect(c, 828 + i * 76, 351, 67, 41, 6, i ? "#202020" : "#e7e7e7");
      text(c, s, 862 + i * 76, 378, 17, i ? "#eee" : "#111", 500, "center");
    });
    if (home && layer > 0.15) {
      c.save();
      c.globalAlpha = cue(layer, 0.15, 0.9);
      line(c, 828, 418, 1050, 418, "#393939");
      if (lesion > 0 && contours[n].mark) {
        pt(c, 834, 458, 5, amber);
        text(c, "Lesão 01", 851, 465, 21, "#fff");
        text(c, "PI-RADS 4", 828, 505, 28, "white", 500);
        text(c, "Exemplo fictício", 828, 531, 17, "#ccc");
      } else {
        text(c, "Zonas da próstata", 828, 462, 21, "#eee");
        text(c, "Segmentação ilustrativa", 828, 497, 17, "#ccc");
      }
      c.restore();
    }
    rect(c, 0, 560, 1080, 40, 0, "#191919");
    text(c, "RM de próstata", 20, 587, 17, "#ddd");
    text(c, "Revisão pelo radiologista", 1050, 587, 17, "#ddd", 400, "right");
    if (custom === null && t > 1.5 && t < 7) {
      let v = cue(t, 1.5, 3) - cue(t, 6, 7);
      c.globalAlpha = v;
      cursor(c, 789 + 244 * v, 390 - 167 * v, 1.1);
    }
    c.restore();
  }
  const sliceLabel = (index) => pad(index + 1) + " / " + profiles.length;
  const strip = $("#slice");
  const frames = $$("#slice button");
  const deskModes = [$("#sliceOriginal"), $("#mask"), $("#sliceTarget")];
  const layerTime = 3, scanTime = 5.2;
  let current = -1, selectedSlice = 7, currentMode = -1;
  let lastMask = -1, lastLesion = -1;
  const compactDesk = matchMedia("(max-width:850px)");
  function axialDetail(canvas, index, mask, lesion) {
    const c = canvas.getContext("2d");
    c.save();
    c.setTransform(canvas.width / 400, 0, 0, canvas.height / 340, canvas.width / 2, canvas.height / 2);
    c.clearRect(-200, -170, 400, 340);
    drawT2(c, index, 1.18);
    anatomy(c, index, cue(mask, 0, 0.52), cue(mask, 0.23, 0.79), lesion, 1.18, lesion);
    c.restore();
  }
  function renderDesk(t) {
    // Compara as três camadas no mesmo corte antes de percorrer a série.
    const scan = t - 3 * layerTime;
    const mode = scan < 0 ? Math.floor(t / layerTime) : 0;
    if (scan >= 0 || mode === 2) selectedSlice = 7;
    const index = scan < 0 ? selectedSlice :
      (7 + Math.round(scan * frames.length / scanTime)) % frames.length;
    const elapsed = t % layerTime;
    const mask = mode === 0 ? 0 : mode === 2 ? 1 : cue(elapsed, 0, 0.55);
    const lesion = mode === 2 ? cue(elapsed, 0, 0.48) : 0;
    if (current === index && currentMode === mode && lastMask === mask && lastLesion === lesion) return;
    lastMask = mask;
    lastLesion = lesion;
    const selectionChanged = current !== index || currentMode !== mode;
    if (current !== index) {
      current = index;
      strip.style.setProperty("--selected", index);
      frames.forEach((button, i) => {
        button.setAttribute("aria-checked", i === index);
        button.tabIndex = i === index ? 0 : -1;
      });
      $("#number").textContent = sliceLabel(index);
    }
    if (selectionChanged) $("#desk").setAttribute("aria-label", tr("Corte") + " " + sliceLabel(index) + " · " + deskModes[mode].textContent);
    if (currentMode !== mode) {
      currentMode = mode;
      deskModes.forEach((button, i) => button.setAttribute("aria-pressed", i === mode));
    }
    const canvas = $("#desk");
    $("#sliceGrade").hidden = mode !== 2;
    if (compactDesk.matches) axialDetail(canvas, index, mask, lesion);
    else drawViewer(ctx("#desk"), t, mask, index, lesion);
  }
  function queue(c, t) {
    text(c, "ARARAT   /   Hub", 70, 92, 24, "#bdbdbd");
    text(c, "Fila de revisão", 70, 170, 54, "#f8f8f6", 400);
    const progress = cue(t, 0.15, 2.25);
    rect(c, 73, 220, 834, 325, 12, "#171717", "#444");
    text(c, "Exame", 105, 268, 22, "#bbb");
    text(c, "Séries", 430, 268, 22, "#bbb");
    text(c, "Preparo", 656, 268, 22, "#bbb");
    for (let i = 0; i < 3; i++) {
      let y = 294 + 67 * i;
      line(c, 97, y, 883, y, "#393939");
      if (page === "plataforma" && i === 0) {
        rect(c, 97, y + 4, 786, 59, 6, "#252525");
        text(c, "01   /   " + tr("RM de próstata"), 105, y + 42, 24);
      } else text(c, "RM de próstata", 105, y + 42, 24);
      text(
        c,
        ["T2 · ADC · DWI", "T2 · ADC", "T2 · DWI"][i],
        430,
        y + 42,
        22,
        "#bbb",
      );
      if (i === 0 || (i === 1 && progress > 0.99))
        text(c, "Para revisão", 656, y + 42, 22);
      else if (i === 1) {
        rect(c, 656, y + 32, 200, 4, 2, "#444");
        rect(c, 656, y + 32, Math.max(1, progress * 200), 4, 2, "#eee");
      } else text(c, "Na fila", 656, y + 42, 22, "#aaa");
    }
  }
  // Uso os mesmos 13 perfis do Viewer para ligar o corte selecionado ao volume.
  function volume(c, angle, depth, small = false) {
    c.save();
    const tilt = 0.54 + 0.16 * Math.sin(angle);
    const turn = Math.cos(angle) * 0.52;
    for (let i = 12; i >= 0; i--) {
      const y = (i - 6) * depth;
      c.save();
      c.translate(y * Math.sin(turn) * 0.27, y);
      c.scale(1, tilt);
      c.rotate(turn);
      const hot = i === 7;
      const { outer, inner, shell } = contours[i];
      c.fillStyle = hot ? "#84c7e84d" : "#10101050";
      c.fill(shell, "evenodd");
      c.strokeStyle = hot ? "#fff" : ink(0.48 + 0.32 * Math.cos(i * 0.5 + angle));
      c.lineWidth = small ? 2.65 : hot ? 2.2 : 1.45;
      c.stroke(outer.path);
      if (hot) {
        c.strokeStyle = ice;
        c.stroke(inner.path);
      }
      c.restore();
    }
    c.restore();
  }
  function imagePanel(c, name) {
    text(c, "ARARAT   /   " + name, 52, 66, 25, "#ddd");
    text(c, "T2     ·     08 / 13", 925, 66, 25, "#bbb", 400, "right");
    c.save();
    c.translate(312, 341);
    c.scale(1.3, 1.3);
    drawT2(c, 7, 1.83);
    corners(c, -193, -162, 386, 324, 12, "#fff");
    c.restore();
  }
  function drawModel(c, t) {
    imagePanel(c, "Model");
    const p = cue(t, 0.15, 1.65), q = cue(t, 1.25, 2.8);
    c.save();
    c.translate(312, 341);
    c.scale(1.3, 1.3);
    anatomy(c, 7, p, q, 0, 1.83);
    c.restore();

    c.save();
    c.translate(757, 236);
    c.scale(1.43, 1.43);
    volume(c, t * 0.87, 8 + 4 * cue(t, 0, 2));
    c.restore();
    text(c, "Próstata em 3D", 757, 395, 27, "#eee", 400, "center");

    const labels = [
      ["Zona de transição", 357, 328, 460, "#fff"],
      ["Zona periférica", 421, 456, 533, ice],
    ];
    labels.forEach(([label, x, y, end, color], i) => {
      const alpha = cue(t, 2.2 + i * 0.7, 3.1 + i * 0.7);
      guide(c, x, y, 545, end, 608, alpha, null, color);
      pt(c, 618, end, 5, color);
      text(c, label, 639, end + 9, 28, color);
    });
  }

  // As sugestões e o contorno manual são fictícios, apenas para a demonstração.
  const rejected = spline(lesion.map(([x,y]) => [-44 + x * 14, 19 + y * 10 - x * 4]));
  const manualX = -15, manualY = -26;
  function drawReview(c, t) {
    imagePanel(c, "Viewer");
    const accept = cue(t, 1.35, 1.65);
    const reject = cue(t, 3.65, 4.03);
    const draw = cue(t, 6.45, 7.92);
    const mag = 1.3 * 1.83;
    const { lx, ly, mark } = contours[7];
    const manualAngle = tau * draw;
    const point = (a) => [manualX + 14 * Math.cos(a), manualY + 9 * Math.sin(a) + 3 * Math.cos(a)];
    const marks = [
      [mark, 1, accept],
      [rejected, 1 - reject, 0],
    ];
    c.save();
    c.translate(312, 341);
    c.scale(mag, mag);
    trace(c, contours[7].outer, 1, "#ffffffba", 0.9);
    for (const [shape, alpha, done] of marks) {
      c.save();
      c.globalAlpha = alpha;
      c.fillStyle = done ? "#ff974566" : "#ff97452b";
      c.fill(shape.path);
      c.strokeStyle = amber;
      c.lineWidth = 1.7;
      if (!done) c.setLineDash([3.6, 2.1]);
      c.stroke(shape.path);
      c.restore();
    }
    if (draw > 0) {
      c.beginPath();
      for (let i = 0; i <= 64; i++) c.lineTo(...point(i * manualAngle / 64));
      c.lineWidth = 1.8;
      c.strokeStyle = ice;
      c.stroke();
      if (draw === 1) {
        c.fillStyle = "#a8dfff40";
        c.fill();
      }
    }
    c.restore();
    text(c, "Revisão humana", 612, 171, 33, "#fafafa");
    const actions = [
      ["Aceitar", "Aceita", accept, amber],
      ["Recusar", "Recusada", reject, amber],
      ["Adicionar", "Adicionada", draw === 1, ice],
    ];
    const currentStep = reject ? 2 : accept ? 1 : 0;
    actions.forEach(([label, result, done, color], i) => {
      const y = 245 + 119 * i;
      const active = currentStep === i && !done;
      rect(c, 610, y - 43, 316, 86, 10, active ? "#f6f6f4" : "#181818", "#3a3a3a");
      const fg = active ? "#111" : done ? color : "#bbb";
      text(c, ["✓", "×", "+"][i], 647, y + 11, 35, fg, 400, "center");
      text(c, done ? result : label, 685, y + 10, 30, fg);
    });
    // Associo cada ação à sua marcação antes de mover o cursor para o comando.
    const start = [312 + mag * lx, 341 + mag * ly];
    const target = [312 - mag * 44, 341 + mag * 19];
    const manualPoint = point(manualAngle).map((v,i) => (i ? 341 : 312) + v * mag);
    let [x,y] = start;
    function move(a,b,px,py) {
      const k = cue(t,a,b);
      x = mix(x,px,k);
      y = mix(y,py,k);
    }
    move(0.48,1.34,841,247);
    move(1.93,2.63,...target);
    move(2.99,3.64,841,364);
    move(4.33,5.44,841,483);
    move(5.77,6.44,...manualPoint);
    const press = [1.35,3.65,5.45].some(at => t >= at && t < at + 0.17);
    c.save();
    c.globalAlpha = 1 - cue(t, 8.03, 8.42);
    cursor(c, x, y, press ? 0.85 : 1.12);
    c.restore();
  }
  const chapterStarts = [0, 3, 9, 18, 24];
  function chapterAt(t) {
    const index = chapterStarts.findIndex((start) => start > t) - 1;
    const seconds = t - chapterStarts[index];
    return { index, seconds, progress: seconds / (chapterStarts[index + 1] - chapterStarts[index]) };
  }
  function selectChapter(player, i) {
    const start = chapterStarts[i];
    player.seek(start + (player.paused ? [1.6, 4, 8.5, 4][i] : 0));
  }

  function slideIn(elements, direction) {
    if (rm.matches) return;
    for (const el of elements) {
      el.getAnimations().forEach((animation) => animation.cancel());
      el.animate(
        [
          { opacity: 0, transform: 'translateX(' + direction * 38 + 'px)' },
          { opacity: 1, transform: "translateX(0)" },
        ],
        { duration: 540, easing: "cubic-bezier(.22,.7,.16,1)" },
      );
    }
  }
  function landscape(t) {
    const c = ctx("#mountain"),
      w = c.canvas.clientWidth,
      h = c.canvas.clientHeight,
      d = Math.min(1.6, devicePixelRatio || 1);
    if (
      c.canvas.width !== Math.round(w * d) ||
      c.canvas.height !== Math.round(h * d)
    ) {
      c.canvas.width = w * d;
      c.canvas.height = h * d;
    }
    c.setTransform(d, 0, 0, d, 0, 0);
    c.clearRect(0, 0, w, h);
    const small = w < 810,
      y0 = small ? 0.85 : 0.74,
      a = small ? 0.36 : 0.55;
    const shift = 0.027 * Math.sin((t * pi) / 7);
    for (let j = 0; j < 82; j++) {
      let z = j / 81;
      c.beginPath();
      for (let i = 0; i <= 194; i++) {
        let x = i / 194,
          f = x + z * 0.13 + shift;
        const ridge = (u, v, p, r) =>
          Math.exp(-(Math.abs((f - u) / p) ** 1.61) - ((z - v) / r) ** 2);
        let p =
          ridge(0.8, 0.4, 0.135, 0.44) +
          0.41 * ridge(0.539, 0.56, 0.13, 0.42) +
          0.32 * ridge(1.01, 0.52, 0.124, 0.51) +
          0.084 * Math.sin(13 * f + z * 2) +
          0.06 * Math.sin(22 * f - z * 5);
        let y = h * (y0 + 0.26 * z - a * p);
        if (i) c.lineTo(w * x, y);
        else c.moveTo(0, y);
      }
      c.strokeStyle =
        "rgba(255,255,252," + (0.1 + 0.58 * Math.sin(z * pi)) + ")";
      c.lineWidth = 0.84;
      c.stroke();
      c.lineTo(w, h);
      c.lineTo(0, h);
      c.fillStyle = "#090909";
      c.fill();
    }
  }
  const tracks = [];
  function track(
    selector,
    pauseName,
    seconds,
    initial,
    render,
    shortName,
    stillTime,
  ) {
    let el = $(selector),
      b = $(pauseName);
    const o = {
      el,
      b,
      region: el,
      holdUntil: 0,
      length: seconds,
      t: rm.matches ? stillTime : initial,
      render,
      visible: false,
      paused: rm.matches,
      last: 0,
      stillTime,
      sync() {
        this.b.classList.toggle("still", this.paused);
        this.b.setAttribute(
          "aria-label",
          tr(this.paused ? "Reproduzir" : "Pausar") + " " + tr(shortName),
        );
        this.b.title = this.b.getAttribute("aria-label");
      },
      seek(time) {
        this.t = time;
        this.last = performance.now();
        this.render(time);
        if (!this.paused) wake();
      },
      pause(time = this.t) {
        this.paused = true;
        this.sync();
        this.seek(time);
      },
      resume() {
        this.paused = false;
        this.last = performance.now();
        this.sync();
        wake();
      },
    };
    tracks.push(o);
    o.sync();
    render(o.t);
    b.onclick = () => (o.paused ? o.resume() : o.pause());
    return o;
  }
  let animation = null,
    lastTick = 0,
    lastScroll = -Infinity,
    deferCanvas = false;
  function tick(now) {
    animation = null;
    if (document.hidden || $("dialog[open]")) return;
    // Uma animação visível não bloqueia as outras ao dividir a tela com elas.
    const playing = tracks.filter(o => o.visible && !o.paused && !o.reading?.());
    if (!playing.length) return;
    // Se o desenho já estiver perdendo quadros, priorizo a rolagem até
    // a página parar. O relógio da demonstração continua do mesmo ponto.
    if (now - lastScroll > 85) deferCanvas = false;
    else if (lastTick && now - lastTick > 40) deferCanvas = true;
    lastTick = now;
    if (deferCanvas) {
      for (const o of playing) o.last = now;
      wake();
      return;
    }
    for (const o of playing) {
      if (now < o.holdUntil ||
          (o.el.id === "modelCanvas" && document.activeElement?.closest(".modelDetail"))) {
        o.last = now;
        continue;
      }
      if (now - o.last <= (o.mini ? 48 : o.el.id === "sliceCanvas" ? 0 : 32)) continue;
      let dt = (now - o.last) * 0.001;
      const nextTime = o.t + (dt > 0.9 ? 0 : Math.min(0.25, dt));
      o.t = nextTime % o.length;
      o.last = now;
      o.render(o.t);
    }
    wake();
  }
  function wake() {
    if (fim.signal.aborted) return;
    if (!animation && !document.hidden && !$("dialog[open]"))
      animation = requestAnimationFrame(tick);
  }
  function menuState(show) {
    head.classList.toggle("open", show);
    menu.setAttribute("aria-expanded", show);
    menu.setAttribute("aria-label", tr(show ? "Fechar menu" : "Abrir menu"));
  }
  const links = $("#links");
  menu.onclick = () => {
    const open = !head.classList.contains("open");
    menuState(open);
    if (open) links.querySelector("a").focus({ preventScroll: true });
  };
  ouvir(document, "focusin", (e) => {
    if (!head.contains(e.target)) menuState(false);
  });
  ouvir(matchMedia("(max-width:850px)"), "change", () => menuState(false));
  ouvir(document, "keydown", (e) => {
    if (!head.classList.contains("open")) return;
    if (e.key === "Tab") {
      const first = links.querySelector("a");
      if (e.target === menu && !e.shiftKey) {
        e.preventDefault();
        first.focus();
      } else if (e.target === first && e.shiftKey) {
        e.preventDefault();
        menu.focus();
      }
    }
    if (e.key === "Escape") {
      menuState(false);
      menu.focus();
    }
  });
  ouvir(document, "click", (e) => {
    if (!menu.contains(e.target)) menuState(false);
  });

  const film = $("#video");
  const printButton = $("#printInstitution");
  if (printButton) {
    let closed = [];
    ouvir(window,"beforeprint", () => {
      closed = $$(".techSheet details:not([open])");
      closed.forEach(el=>el.open=true);
    });
    ouvir(window,"afterprint", () => closed.forEach(el=>el.open=false));
    ouvir(printButton, "click", () => window.print());
  }
  for(const link of $$(".langList a")) {
    ouvir(link,"click",()=>{
      const dest = new URL(link.href);
      if (location.hash && document.getElementById(location.hash.slice(1))) dest.hash = location.hash;
      const bounds = film?.getBoundingClientRect();
      if (bounds && (dest.hash === "#video" || (bounds.top < innerHeight/2 && bounds.bottom > innerHeight/2))) {
        dest.hash = "video";
        if (film.querySelector(".filmDetail")) dest.searchParams.set("demo","viewer");
        const position = film.querySelector("video").currentTime;
        const chapter = $$(".ar-row").findLastIndex(row=>Number(row.dataset.time) <= position);
        dest.searchParams.set("cena", String(Math.max(0,chapter)));
      }
      link.href = dest.href;
    });
  }
  function scrollUpdate(event) {
    if (event?.type === "scroll") lastScroll = performance.now();
    head.classList.toggle("compact", scrollY > 30);
    wake();
  }
  function openDetail(hash) {
    const el = document.getElementById(hash.slice(1));
    if (el instanceof HTMLDetailsElement) el.open = true;
  }
  ouvir(window, "hashchange", () => openDetail(location.hash));
  openDetail(location.hash);
  if (location.hash) {
    const target = document.getElementById(location.hash.slice(1));
    if (target instanceof HTMLDetailsElement)
      target.scrollIntoView({ behavior: "instant", block: "start" });
  }
  ouvir(raiz, "click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a) openDetail(a.hash);
    const button = e.target.closest(".contact,.innerContact");
    if (button) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      const select = dialog.querySelector("#why");
      interruptFilm?.();
      if (!select.disabled) select.selectedIndex = Number(button.dataset.why || 0);
      select.dispatchEvent(new Event("input", { bubbles: true }));
      dialog.showModal();
      dialog.scrollTop = 0;
      $(".close").focus();
    }
  });
  ouvir($(".close"), "click", () => dialog.close());
  ouvir(dialog, "close", wake);

  const reportButtons = $$(".reportNav button");
  const interruptFilm = film?.classList.contains("ar-film")
    ? initPlayer(film, lang, fim.signal) : null;
  if (location.hash === "#contato" || location.hash === "#contact")
    $(".nav .contact").click();
  const showItems = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.classList.add("seen");
          showItems.unobserve(e.target);
        }
    },
    { rootMargin: "0px 0px -5% 0px" },
  );
  raiz.classList.add("js");
  $$(".lift").forEach((el) => showItems.observe(el));
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        const o = tracks.find((track) => track.region === e.target);
        // Conta apenas a imagem. Em orientação horizontal, limita o alvo à janela útil.
        const box = e.boundingClientRect;
        const available = Math.min(box.height, Math.max(1, innerHeight - 72));
        const seen = Math.min(innerHeight, box.bottom) - Math.max(72, box.top);
        const visible = e.isIntersecting && seen >= available * (o.visible ? 0.14 : 0.5);
        if (o.visible === visible) return;
        o.visible = visible;
        if (visible) {
          o.last = performance.now();
          o.render(o.t);
        }
      });
      wake();
    },
    { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
  );

  const page =
    {
      solutions: "solucoes",
      platform: "plataforma",
      home: "inicio",
      prostate: "prostata",
      thyroid: "tireoide",
      company: "empresa",
      evidence: "evidencias",
    }[route] || "equipe";
  const pad = (i) => String(i).padStart(2, "0"),
    ctxIn = ctx;
  const ink = (a) => "rgba(250,250,249," + clamp(a) + ")";
  const rad = (t, l = 12) => (t / l) * tau;
  function halo(c, x, y, r, power = 0.15) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, ink(power));
    g.addColorStop(1, ink(0));
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function glass(c, x, y, w, h, shine = 0.3) {
    let g = c.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, ink(shine));
    g.addColorStop(0.18, "#3131318c");
    g.addColorStop(0.53, "#1616168c");
    g.addColorStop(0.95, "#3a3a3a59");
    g.addColorStop(1, ink(0.21));
    rect(c, x, y, w, h, 11, g, ink(0.43));
  }
  function axis(c, x, y, l = 10) {
    line(c, x - l, y, x + l, y, "#8b8b8b");
    line(c, x, y - l, x, y + l, "#8b8b8b");
  }
  function loop(c, w, h, step, fn) {
    c.save();
    c.clearRect(0, 0, c.canvas.width, c.canvas.height);
    c.scale(c.canvas.width / w, c.canvas.height / h);
    fn(c, step);
    c.restore();
  }
  function drawShell(c, t, shape = 0, small = false) {
    const a = rad(t),
      n = small ? 72 : 140,
      pts = small ? 60 : 110;
    c.save();
    c.rotate(-0.21 + 0.09 * Math.sin(a));
    halo(c, 0, 0, 310, 0.11);
    // Closed surface of the stylized volume, sampled as stacked, independent sections.
    const ca = Math.cos(0.46 + 0.27 * Math.sin(a)),
      sa = Math.sin(0.46 + 0.27 * Math.sin(a));
    const state = scan(t),
      slide = state.plane;
    const cr = Math.cos(Math.cos(a) * 0.33),
      sr = Math.sin(Math.cos(a) * 0.33);
    for (let m = 0; m < n; m++) {
      let z = (m / (n - 1)) * 2 - 1,
        r = Math.sqrt(Math.max(0, 1 - z * z));
      const hit = 1 - clamp(Math.abs(z - slide) * 15);
      const k = 1 + 0.07 * Math.sin(a * 2 + z * 3);
      c.beginPath();
      for (let j = 0; j <= pts; j++) {
        let p = (tau * j) / pts,
          cs = Math.cos(p),
          sn = Math.sin(p);
        let v =
          1 -
          0.067 * Math.cos(4 * p) +
          0.068 * Math.sin(3 * p + z * 0.8) -
          0.14 * Math.pow(Math.abs(sn), 12) * (1 - z * z);
        let x = 268 * cs * v * r * (1 + 0.105 * sn - 0.12 * z) * k,
          y = 199 * sn * r * v + 23 * r * Math.sin(3 * p) + 15 * z;
        let X = x * cr - y * sr,
          Y = x * sr + y * cr;
        let u = X + z * 34,
          w = Y * sa + z * 210 * ca;
        if (j) c.lineTo(u, w);
        else c.moveTo(u, w);
      }
      c.closePath();
      c.fillStyle = "rgba(7,7,7,.044)";
      c.fill();
      c.strokeStyle = ink(
        0.24 + 0.28 * r + 0.21 * Math.cos(z * 7 - a) + hit * 0.72,
      );
      c.lineWidth = 0.83 + 1.15 * hit;
      c.stroke();
      if (m === Math.round(((slide + 1) / 2) * (n - 1)) && shape === 1) {
        c.save();
        c.translate(34 * slide, slide * 210 * ca);
        c.transform(1, 0, 0, sa, 0, 0);
        c.rotate(Math.cos(a) * 0.33);
        glass(c, -326, -254, 652, 508, 0.19);
        corners(c, -310, -238, 620, 476, 22, ink(0.7));
        c.restore();
      }
    }
    drawScanLesion(c, state, cr, sr, ca, sa);
    c.restore();
  }
  function beam(c, t, small = false) {
    const a = rad(t),
      n = small ? 55 : 108;
    c.save();
    c.rotate(0.2 * Math.cos(a));
    c.translate(0, -263);
    const ph = (Math.sin(a) + 1) * 0.5;
    halo(c, 0, 322, 302, 0.12);
    for (let i = 0; i < n; i++) {
      let d = i / n,
        r = 65 + 480 * d,
        b = 0.5 + 0.22 * d;
      const luminance =
        0.22 +
        0.2 * (1 + Math.sin(22 * d - 2 * a)) +
        0.53 * Math.exp(-90 * (d - ph) ** 2);
      c.beginPath();
      for (let j = 0; j <= 84; j++) {
        let theta = b * ((2 * j) / 84 - 1),
          rr =
            r +
            Math.sin(theta * 6 + 3 * d - a) * 26 * Math.sin(pi * d) +
            23 * Math.cos(theta * 9 - 6 * d + a) * d;
        let x = rr * Math.sin(theta),
          y = rr * Math.cos(theta) + 21 * Math.sin(theta * 5 + a) * d;
        if (!j) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.strokeStyle = ink(luminance);
      c.lineWidth = small ? 1.55 : 0.85;
      c.stroke();
    }
    for (let j = -6; j <= 6; j++) {
      const ang = j * 0.12;
      line(
        c,
        68 * Math.sin(ang * 0.7),
        68 * Math.cos(ang * 0.7),
        564 * Math.sin(ang),
        564 * Math.cos(ang),
        ink(0.12),
      );
    }
    const theta = 0.66 * Math.sin(a - 0.6);
    line(c, 0, 0, 571 * Math.sin(theta), 571 * Math.cos(theta), ink(0.89), small ? 2.5 : 1.4);
    pt(c, 0, 0, 5, "#eee");
    pt(c, 571 * Math.sin(theta), 571 * Math.cos(theta), 5, "#eee");
    c.restore();
  }
  function ribbon(c, t) {
    const a = rad(t);
    halo(c, 0, 0, 335, 0.13);
    c.save();
    c.rotate(-0.45 + 0.18 * Math.sin(a));
    c.scale(1.07, 1.07);
    // Two families of white contour lines on a twisting ring.
    for (let layer = 0; layer < 2; layer++) {
      const n = layer ? 64 : 138;
      for (let i = 0; i < n; i++) {
        const fixed = (tau * i) / n,
          N = layer ? 50 : 144;
        c.beginPath();
        for (let j = 0; j <= N; j++) {
          const v = layer ? fixed : (tau * j) / N,
            u = layer ? (tau * j) / N : fixed;
          const twist = v * 1.5 + a,
            twistAngle = u + twist;
          const width = 84 + 26 * Math.cos(2 * v - a),
            rr = 196 + width * Math.cos(twistAngle) + 27 * Math.sin(3 * v + a);
          const x = rr * Math.cos(v),
            y = rr * Math.sin(v),
            z = width * Math.sin(twistAngle) + 83 * Math.sin(2 * v + a);
          const ang = 0.82 + 0.16 * Math.cos(a),
            px = x + 0.17 * z,
            py = y * Math.cos(ang) + z * Math.sin(ang);
          if (j === 0) c.moveTo(px, py);
          else c.lineTo(px, py);
        }
        c.strokeStyle = ink(
          layer ? 0.21 : 0.23 + 0.46 * (0.5 + 0.5 * Math.sin(2 * fixed + a)),
        );
        c.lineWidth = layer ? 0.65 : 1.07;
        c.stroke();
      }
    }
    c.restore();
  }
  function displayHub(c, t) {
    c.save();
    c.fillStyle = "#101010";
    c.fillRect(0, 0, 980, 560);
    queue(c, t);
    c.restore();
  }
  let viewerPanel;
  function scenePlatform(c, t) {
    const a = rad(t),
      sep = (1 - Math.cos(a)) * 0.5;
    c.save();
    c.translate(455, 353);
    halo(c, 9, -20, 390, 0.15);
    for (let i = 0; i < 3; i++) {
      c.save();
      let d = i - 1;
      c.translate(-d * (69 + 26 * sep), d * (66 + 16 * sep));
      c.transform(0.575, 0.062 - 0.044 * sep, -0.05, 0.6, 0, 0);
      c.translate(-491, -278);
      if (i === 2) {
        const { viewerOpacity } = scan(t);
        if (viewerOpacity > 0) {
          if (!viewerPanel) {
            viewerPanel = document.createElement("canvas");
            viewerPanel.width = 1008;
            viewerPanel.height = 582;
          }
          const v = viewerPanel.getContext("2d");
          v.clearRect(0, 0, 1008, 582);
          v.save();
          v.translate(12, 12);
          rect(v, -11, -11, 1006, 580, 16, "#181818", "#8e8e8e");
          v.scale(0.91, 0.925);
          drawViewer(v, 2.4 + sep * 3.5, 0.5 + 0.5 * Math.cos(2 * a));
          v.restore();
          c.globalAlpha = viewerOpacity;
          c.drawImage(viewerPanel, -12, -12 + 36 * (1 - viewerOpacity));
        }
        c.restore();
        continue;
      }
      rect(c, -11, -11, 1006, 580, 16, "#181818", "#8e8e8e");
      if (i === 0) displayHub(c, 1 + sep * 5);
      if (i === 1) {
        glass(c, 0, 0, 980, 555);
        text(c, "ARARAT   /   Model", 30, 44, 23);
        c.save();
        c.translate(493, 290);
        c.scale(0.82, 0.82);
        drawShell(c, t, 0, true);
        c.restore();
      }
      c.restore();
    }
    c.restore();
  }
  function clinicalArt(c, t) {
    c.translate(344, 258);
    drawShell(c, t, 0, true);
  }
  function academicArt(c, t) {
    const fill = c.createRadialGradient(335, 252, 30, 335, 252, 445);
    fill.addColorStop(0, "#104d70");
    fill.addColorStop(1, "#031220");
    c.fillStyle = fill;
    c.fillRect(0, 0, 688, 516);
    corners(c, 27, 27, 634, 462, 25, "#a3daf58f");
    c.translate(344, 255);
    c.scale(0.91, 0.91);
    drawShell(c, t, 1, true);
  }
  function researchArt(t, front, exchanging) {
    // Durante a troca, as duas capas ficam visíveis.
    if (!front || exchanging) loop(ctxIn("#sculpt"), 688, 516, t, clinicalArt);
    if (front || exchanging) loop(ctxIn("#segArt"), 688, 516, t, academicArt);
  }
  function motif(c, t, name) {
    loop(c, 900, 700, t, (c, t) => {
      if (name === "plataforma") return scenePlatform(c, t);
      c.translate(450, 346);
      if (name === "solucoes") ribbon(c, t);
      if (name === "prostata") {
        c.scale(0.965, 0.965);
        drawShell(c, t, 1);
      }
      if (name === "tireoide") beam(c, t);
    });
  }
  const mountainPeriod = 8;
  function mountainScene(c, t) {
    loop(c, 900, 700, t, (c, t) => {
      const a = rad(t, mountainPeriod),
        turn = Math.sin(a),
        drift = 72 - 26 * turn,
        lift = 9 * Math.sin(2 * a);
      c.translate(450, 350);
      halo(c, 0, 0, 350, 0.115);
      for (let i = 0; i <= 120; i++) {
        const v = i / 120,
          z = 2 * v - 1;
        c.beginPath();
        for (let j = 0; j <= 164; j++) {
          const x = j / 82 - 1,
            f = x + 0.08 * z + 0.078 * turn;
          const peak = (a, b, w, h) =>
            Math.exp(-(Math.abs((f - a) / w) ** 1.45) - ((z - b) / h) ** 2);
          const H =
            360 * peak(0.11, -0.04, 0.29, 0.56) +
            153 * peak(-0.38, 0.2, 0.25, 0.55) +
            80 * peak(0.52, -0.24, 0.15, 0.6) +
            13 * Math.cos(18 * f - 4 * z) * Math.sin(pi * v) +
            7 * Math.sin(22 * f + 4 * z + a);
          const X = x * 335 - z * drift,
            Y = 130 + z * 136 - H + 29 * x + lift * (1 - x * x);
          if (j === 0) c.moveTo(X, Y);
          else c.lineTo(X, Y);
        }
        c.lineTo(335 - z * drift, 130 + z * 136 + 29);
        c.lineTo(335 - z * drift, 141 + z * 136 + 29);
        c.strokeStyle = ink(0.13 + 0.62 * Math.sin(v * pi));
        c.lineWidth = 1;
        c.stroke();
        c.lineTo(335 - z * drift, 430);
        c.lineTo(-335 - z * drift, 430);
        c.fillStyle = "#090909";
        c.fill();
      }
    });
  }
  function reportScene(c, t) {
    c.save();
    c.fillStyle = "#101010";
    c.fillRect(0, 0, 980, 580);
    text(c, "ARARAT   /   Viewer", 50, 65, 23);
    text(c, "Documentação", 49, 138, 41, "#fff", 400);
    text(c, "Imagens-chave", 49, 246, 25);
    text(c, "Medidas", 49, 301, 25);
    text(c, "Revisão humana", 49, 356, 25);
    const p = cue(t, 0.3, 4.4);
    [0, 1, 2].forEach((i) => {
      pt(c, 326, 237 + 55 * i, 5, i <= p * 3 ? "#eee" : "#444");
    });
    c.translate(454, 42);
    rect(c, 0, 0, 396, 470, 4, "#eee");
    text(c, "Prévia ilustrativa", 30, 51, 24, "#111");
    for (let i = 0; i < 2; i++) {
      c.save();
      c.translate(105 + 184 * i, 169);
      rect(c, -77, -68, 154, 136, 2, "#111");
      c.scale(0.39, 0.39);
      tissue(c, i ? 8 : 6);
      c.restore();
    }
    for (let i = 0; i < 6; i++)
      line(
        c,
        32,
        283 + 24 * i,
        32 + (i === 5 ? 172 : 328) * cue(p, i * 0.12, i * 0.12 + 0.22),
        283 + 24 * i,
        "#888",
        2,
      );
    c.restore();
  }
  function workflow(c, v) {
    loop(c, 980, 680, v, (c, v) => {
      const { index, seconds } = chapterAt(v);
      c.translate(14, 29);
      c.scale(0.97, 0.97);
      [displayHub, drawModel, drawReview, reportScene][index](c, seconds);
    });
  }
  function crossSection(c, position, mode) {
    const n = Math.round(position);
    loop(c, 860, 660, n, () => {
      corners(c, 59, 50, 742, 525, 17, "#777");
      const level = n < 4 ? "Base" : n < 9 ? "Terço médio" : "Ápice";
      text(c, tr("Vista axial") + "   /   " + tr(level), 88, 99, 23);
      text(c, pad(n + 1) + "  /  13", 772, 99, 23, "#ddd", 400, "right");
      axial(c, position, mode, tr);
    });
  }
  function register(selector, id, len, first, draw, label, staticPos) {
    const o = track(selector, id, len, first, draw, label, staticPos);
    observer.observe(o.region);
    return o;
  }
  function extras() {
    if (page === "equipe") return;
    if (page === "evidencias") {
      graficos(researchControls);
      loop(ctxIn("#studyCover"), 688, 516, 1.6, clinicalArt);
      loop(ctxIn("#segStudyCover"), 688, 516, 7.3, academicArt);
      return;
    }
    const c = ctxIn("#sculpt");
    const still = {
      plataforma: 4,
      solucoes: 1,
      empresa: 3,
      prostata: 6,
      tireoide: 5,
    }[page];
    register(
      "#sculpt",
      "#stopSculpt",
      page === "empresa" ? mountainPeriod : 12,
      0,
      (t) => (page === "empresa" ? mountainScene(c, t) : motif(c, t, page)),
      "ilustração",
      still,
    );
    if (page === "solucoes") {
      ["#tiny0", "#tiny1"].forEach((selector, i) => {
        const canvas = ctxIn(selector);
        const mini = register(
          selector, i ? "#stopBeam" : "#stopMini", 12, 0,
          (t) => loop(canvas, 420, 336, t, (c) => {
            c.translate(210, i ? 156 : 168);
            c.scale(0.54, 0.54);
            if (i) beam(c, t, true);
            else drawShell(c, t, 1, true);
          }),
          i ? "ultrassom de tireoide" : "varredura da próstata", 4,
        );
        mini.mini = true;
      });
    }
    if (page === "plataforma") {
      const panel = $("#explain"),
        flow = ctxIn("#flowCanvas"),
        buttons = $$(".stageTab");
      let active = -1;
      function renderTimeline(t) {
        const { index: i, progress } = chapterAt(t);
        if (active !== i) {
          active = i;
          Array.from(panel.children).forEach((el, k) => {
            el.hidden = i !== k;
          });
          slideIn([panel, flow.canvas], 1);
        }
        buttons.forEach((b, k) => {
          b.setAttribute("aria-pressed", k === i);
          b.style.setProperty("--progress", k === i ? progress : 0);
        });
        workflow(flow, t);
      }
      const player = register(
        "#flowCanvas",
        "#stopFlow",
        chapterStarts[4],
        0.05,
        renderTimeline,
        "fluxo",
        1.6,
      );
      buttons.forEach((b, i) => {
        b.onclick = () => selectChapter(player, i);
        b.onkeydown = (e) => {
          if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
            e.preventDefault();
            let target = buttons[(i + (e.key === "ArrowLeft" ? 3 : 1)) % 4];
            target.focus();
            target.click();
          }
        };
      });
      ouvir(panel, "focusin", (e) => {
        if (e.target.matches("a:focus-visible")) player.pause();
      });
    }
    if (page === "prostata") {
      const canvas = ctxIn("#sliceCanvas"),
        range = $("#sliceRange"),
        labels = $$("[data-layer]");
      const count = $("#sliceCount"),
        less = $("#less"),
        more = $("#more"),
        description = $("#layerText");
      let position = 6,
        mode = 1,
        phase = 0,
        layerStart = 0,
        firstLayer = 1;
      let lastIndex = -1,
        lastMode = -1,
        pending = null;
      function sizeCanvas() {
        const el = canvas.canvas;
        // Mantenho a proporção 43:33 sem desenhar a 1720 px em telas pequenas.
        const units = Math.min(
          24,
          Math.max(14, Math.ceil((el.clientWidth * devicePixelRatio) / 43)),
        );
        if (el.width !== units * 43) {
          el.width = units * 43;
          el.height = units * 33;
        }
      }
      sizeCanvas();
      function paint() {
        crossSection(canvas, position, mode);
        range.value = position + 1;
        const index = Math.round(position);
        if (index === lastIndex && mode === lastMode) return;
        const value = pad(index + 1) + " / 13";
        if (index !== lastIndex) {
          count.value = value;
          range.setAttribute("aria-valuetext", value);
          less.disabled = index === 0;
          more.disabled = index === 12;
        }
        if (lastMode !== mode)
          labels.forEach((b, i) => b.setAttribute("aria-pressed", i === mode));
        const info =
          mode === 2 && index === 12
            ? labels[mode].dataset.apex
            : labels[mode].dataset.info;
        if (description.textContent !== info) description.textContent = info;
        canvas.canvas.setAttribute(
          "aria-label",
          tr("Corte") + " " + value + " · " + info,
        );
        lastMode = mode;
        lastIndex = index;
      }
      const player = register(
        "#sliceCanvas",
        "#stopSlice",
        12,
        0,
        (t) => {
          position = 6 + 6 * Math.sin(rad(t) + phase);
          const elapsed = (t - layerStart + 12) % 12;
          mode = (firstLayer + Math.floor(elapsed / 4)) % 3;
          paint();
        },
        "sequência de cortes",
        0,
      );
      function select(next, layer = mode) {
        player.last = performance.now();
        player.holdUntil = player.last + 2000;
        // Avança a partir do corte escolhido e preserva a pausa explícita.
        if (next !== position) {
          const angle = Math.asin((next - 6) / 6);
          phase = (next > position ? angle : pi - angle) - rad(player.t);
          position = next;
        }
        firstLayer = mode = layer;
        layerStart = player.t;
        if (pending === null)
          pending = requestAnimationFrame(() => {
            pending = null;
            paint();
          });
      }
      fim.signal.addEventListener("abort", () => {
        if (pending !== null) cancelAnimationFrame(pending);
      });
      labels.forEach((b, i) => (b.onclick = () => select(position, i)));
      const step = (delta) =>
        select(Math.max(0, Math.min(12, Math.round(position) + delta)));
      range.oninput = () => select(+range.value - 1);
      range.onkeydown = (e) => {
        const delta = {
          ArrowRight: 1,
          ArrowUp: 1,
          ArrowLeft: -1,
          ArrowDown: -1,
          PageUp: 3,
          PageDown: -3,
          Home: -12,
          End: 12,
        }[e.key];
        if (!delta) return;
        e.preventDefault();
        step(delta);
      };
      less.onclick = () => step(-1);
      more.onclick = () => step(1);
      ouvir(window, "resize", () => {
        sizeCanvas();
        paint();
      });
    }

  }

  const researchControls = { root: raiz, on: ouvir, reduced: rm, signal: fim.signal };
  if (page === "plataforma") {
    makeSlices();
    const slice = new Image();
    slice.src = "/ararat/home-aprovada/prostatex/t2-10.webp";
    slice.decode().then(() => {
      if (fim.signal.aborted) return;
      tissueFrames[7] = slice;
      const flow = tracks.find(o => o.el.id === "flowCanvas");
      flow?.render(flow.t);
    }).catch(() => { /* Mantenho a ilustração se a imagem não carregar. */ });
  }
  if (page === "inicio") {
    // The demonstration and the explorer share the same sample geometry.
    const layerButtons = $$("[data-model]");
    const original = $("#originalAI");
    const ai = ctx("#modelCanvas");
    const stageTime = 5.5;
    const legends = $$("[data-legend]");
    const panels = layerButtons.map((_, i) => $("#info-" + i));
    let activeLayer = -1, raw = false, progress = 0, comparing = false;
    function paintModel(progress = 1) {
      ai.setTransform(2.5, 0, 0, 2.5, 500, 425);
      ai.clearRect(-200, -170, 400, 340);
      drawT2(ai, 7);
      if (!raw) anatomy(ai, 7, activeLayer ? 1 : progress,
        activeLayer === 1 ? progress : activeLayer > 1 ? 1 : 0,
        activeLayer === 2 ? progress : activeLayer === 3 ? 1 : 0, 1, 1);
    }
    function renderModel(t) {
      const i = Math.floor(t / stageTime);
      const elapsed = t % stageTime;
      if (i !== activeLayer || elapsed >= 2.4) comparing = false;
      const changed = i !== activeLayer || raw !== comparing;
      if (changed) {
        activeLayer = i;
        raw = comparing;
        layerButtons.forEach((button, index) => {
          button.setAttribute("aria-pressed", String(index === i));
          panels[index].hidden = index !== i;
        });
        legends.forEach(label => label.hidden = label.dataset.legend !== (raw ? "original" : String(i)));
        original.setAttribute("aria-pressed", String(raw));
        original.textContent = raw ?
          ({pt:"Ver marcações", en:"Show overlays", es:"Ver marcas"})[lang] :
          ({pt:"Ver original", en:"View original", es:"Ver original"})[lang];
        $("#modelGrade").hidden = raw || i !== 3;
        ai.canvas.setAttribute("aria-label", legends.find(label => !label.hidden).textContent);
      }
      layerButtons[i].style.setProperty("--elapsed", elapsed / stageTime);
      const next = raw || rm.matches ? 1 : clamp(elapsed / 0.6);
      if (changed || progress !== next) {
        progress = next;
        paintModel(ease(progress));
      }
    }
    const modelPlayer = track("#modelCanvas", "#pauseModel", stageTime * layerButtons.length,
      0, renderModel, "modelos de IA", 0.7);
    const resume = $("#resumeModels");
    let pinned = false;
    ouvir(rm, "change", () => {
      if (rm.matches) pin(false);
    });
    // Completa o traçado e a comparação inicial antes de segurar a leitura.
    modelPlayer.reading = () => pinned && !comparing && progress >= 1;
    function pin(value) {
      pinned = value;
      resume.hidden = !value;
      modelPlayer.sync();
      if (value) {
        modelPlayer.b.classList.add("still");
        modelPlayer.b.title = resume.textContent.trim();
        modelPlayer.b.setAttribute("aria-label", modelPlayer.b.title);
      }
    }
    function restart() {
      pin(false);
      modelPlayer.seek(activeLayer * stageTime + 0.7);
      modelPlayer.resume();
    }
    ouvir(resume, "click", () => {
      modelPlayer.b.focus({ preventScroll: true });
      restart();
      ai.canvas.scrollIntoView({ block: "center", behavior: rm.matches ? "instant" : "smooth" });
    });
    modelPlayer.b.onclick = () => {
      if (pinned) restart();
      else if (modelPlayer.paused) modelPlayer.resume();
      else modelPlayer.pause();
    };
    layerButtons.forEach((button,i) => ouvir(button, "click", () => {
      comparing = false;
      if (!modelPlayer.paused) pin(true);
      modelPlayer.seek(i * stageTime + (modelPlayer.paused ? 0.7 : 0));
    }));
    ouvir(original,"click", () => {
      if (!modelPlayer.paused) pin(true);
      comparing = !raw;
      modelPlayer.seek(activeLayer * stageTime + (comparing ? 0 : 0.7));
    });
    // Limita o custo dos 13 cortes sobrepostos em telas pequenas.
    function sizeHero() {
      const canvas = hero.canvas;
      const scale = Math.max(1, Math.min(2, Math.ceil(canvas.clientWidth * devicePixelRatio / 200) / 4));
      if (canvas.width !== 800 * scale) {
        canvas.width = 800 * scale;
        canvas.height = 700 * scale;
      }
      hero.setTransform(scale, 0, 0, scale, 0, 0);
    }
    sizeHero();
    // Mantenho o esquema até carregar todos os cortes para evitar quadros em branco.
    Promise.all(
      frames.map(async (button) => {
        const image = button.querySelector("img");
        await image.decode();
        return image;
      }),
    )
      .then((images) => {
        if (fim.signal.aborted) return;
        tissueFrames.push(...images);
        lastMask = progress = -1;
        sliceBank.length = 0;
        for (const track of tracks) track.render(track.t);
      })
      .catch(() => {
        if (!fim.signal.aborted)
          console.warn("PROSTATEx: using schematic fallback");
      });
    let heroPlayer = track(
        "#hero",
        "#pauseHero",
        15,
        0,
        renderHero,
        "animação",
        9.36,
      ),
      deskPlayer = track(
        "#desk",
        "#pauseDesk",
        layerTime * 3 + scanTime,
        0,
        renderDesk,
        "demonstração",
        7,
      ),
      mountPlayer = track(
        "#mountain",
        "#pauseMount",
        14,
        0,
        landscape,
        "montanha",
        0,
      );
    tracks.forEach((o) => observer.observe(o.region));
    segments.forEach((button, i) => {
      button.onclick = () => heroPlayer.seek(
        heroPlayer.paused ? [0.1, 6.73, 9.36, 13.17][i] : times[i]
      );
    });
    function selectSlice(index, mode = currentMode) {
      selectedSlice = (index + frames.length) % frames.length;
      // Ao navegar para outro corte, sai do destaque da lesão sem voltar ao 8.
      if (mode === 2 && selectedSlice !== 7) mode = 1;
      deskPlayer.seek(mode * layerTime + (mode ? 0.6 : 0));
    }
    frames.forEach((button, i) => {
      button.onclick = () => selectSlice(i);
      button.onkeydown = (event) => {
        const next = {
          ArrowRight: i + 1, ArrowDown: i + 1,
          ArrowLeft: i - 1, ArrowUp: i - 1,
          Home: 0, End: frames.length - 1,
        }[event.key];
        if (typeof next !== "number") return;
        event.preventDefault();
        selectSlice(next);
        frames[current].focus({ preventScroll: true });
      };
    });
    $("#sliceNext").onclick = () => selectSlice(current + 1);
    $("#slicePrev").onclick = () => selectSlice(current - 1);
    deskModes.forEach((button, mode) => {
      button.onclick = () => selectSlice(mode === 2 ? 7 : current, mode);
    });
    function fitDesk() {
      const canvas = $("#desk");
      canvas.width = compactDesk.matches ? 1000 : 1080;
      canvas.height = compactDesk.matches ? 850 : 600;
      lastMask = -1;
      deskPlayer.render(deskPlayer.t);
    }
    fitDesk();
    ouvir(compactDesk, "change", fitDesk);
    ampliar($("#fullSlice"), {
      listen: ouvir, wake,
      step: delta => selectSlice(current + delta),
      layer: mode => {
        if (mode !== undefined) selectSlice(mode === 2 ? 7 : current, mode);
        return currentMode;
      },
      render: canvas => {
        axialDetail(canvas, current, currentMode ? 1 : 0, currentMode === 2 ? 1 : 0);
        const name = $("#desk").getAttribute("aria-label");
        canvas.setAttribute("aria-label", name);
        return name + (currentMode === 2 ? " · PI-RADS 4" : "");
      },
    });
    ouvir(window, "resize", () => {
      sizeHero();
      heroPlayer.render(heroPlayer.t);
      landscape(mountPlayer.t);
    });
  } else {
    extras();
    if (!rm.matches)
      $("#internas").animate(
        [
          { opacity: 0.16, transform: "translateY(7px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 370, easing: "ease-out" },
      );
  }
  if (reportButtons.length) {
    const paper = $(".reportPaper");
    const seconds = 7;
    let active = -1;
    function showPage(t) {
      const i = Math.floor(t / seconds);
      if (active !== i) {
        const previous = active;
        active = i;
        $("#reportCount").textContent = pad(i + 1) + " / " + pad(reportButtons.length);
        for (const [index, button] of reportButtons.entries()) {
          button.setAttribute("aria-pressed", index === i);
          $("#report" + index).hidden = index !== i;
          button.style.setProperty("--progress", 0);
        }
        if (previous >= 0) slideIn([$("#report" + i)], i < previous ? -1 : 1);
      }
      reportButtons[i].style.setProperty("--progress", (t % seconds) / seconds);
    }
    const report = register(".reportPaper", "#stopReport", seconds * reportButtons.length, 0, showPage, "laudo", 0);
    ampliar($("#fullReport"), {
      listen: ouvir, wake,
      step: delta => report.seek(((active + delta + reportButtons.length) % reportButtons.length) * seconds),
      render: container => {
        const source = $("#report" + active);
        const copy = source.cloneNode(true);
        copy.removeAttribute("id");
        copy.removeAttribute("style");
        copy.querySelectorAll("img").forEach(image => image.loading = "eager");
        container.replaceChildren(copy);
        return source.querySelector("h3").textContent + " · " + $("#reportCount").textContent;
      },
    });
    reportButtons.forEach((button, index) => {
      ouvir(button, "click", () => report.seek(index * seconds));
      ouvir(button, "keydown", (event) => {
        if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) return;
        event.preventDefault();
        const dir = ["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1;
        const next = reportButtons[(index + dir + reportButtons.length) % reportButtons.length];
        next.focus();
        next.click();
      });
    });
    let start;
    ouvir(paper, "touchstart", (e) => { start = e.touches[0]; }, { passive: true });
    ouvir(paper, "touchend", (e) => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.5))
        reportButtons[(active + (dx < 0 ? 1 : -1) + reportButtons.length) % reportButtons.length].click();
    }, { passive: true });
  }
  if (page === "empresa") {
    const profile = location.hash.startsWith("#perfil-") && document.getElementById(location.hash.slice(1));
    if (profile) {
      profile.scrollIntoView({ block: "center", behavior: "instant" });
      profile.focus({ preventScroll: true });
    }
  }
  if ($(".studyLinks")) {
    const shortcuts = $$(".studyLinks a");
    const sections = shortcuts.map(link => $(link.hash));
    let previous = -1;
    const update = () => {
      const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= 245);
      if (current === previous) return;
      previous = current;
      shortcuts.forEach((link, i) => {
        if (i === current) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    ouvir(window, "scroll", update, {passive: true});
    update();
  }
  if ($("#studyDeck")) {
    capas({ ...researchControls, register, draw: researchArt });
  }
  ouvir(rm, "change", () => {
    if (rm.matches) tracks.forEach((o) => o.pause(o.stillTime));
  });
  ouvir(document, "visibilitychange", wake);
  ouvir(window, "scroll", scrollUpdate, { passive: true });
  ouvir(window, "resize", scrollUpdate);
  scrollUpdate();
  document.fonts.ready.then(() => {
    if (!fim.signal.aborted) tracks.forEach((o) => o.render(o.t));
  });

  return () => {
    fim.abort();
    if (animation !== null) cancelAnimationFrame(animation);
    observer.disconnect();
    showItems.disconnect();
    for (const el of raiz.querySelectorAll("button,input,dialog")) {
      el.oninput = null;
      el.onclick = null;
      el.onkeydown = null;
      el.onclose = null;
    }
    if (dialog.open) dialog.close();
    raiz.classList.remove("js");
  };
}
