// Ilustração axial. A posição 0 corresponde à base e a 12, ao ápice.
// As medidas são proporções do desenho, sem escala clínica.
const widths = [
  0.63, 0.77, 0.88, 0.96, 1, 1.02, 1, 0.96, 0.91, 0.84, 0.74, 0.62, 0.46,
];
const depths = [
  0.58, 0.72, 0.84, 0.93, 0.98, 1, 1, 0.98, 0.94, 0.89, 0.81, 0.72, 0.59,
];
const zones = [
  0.57, 0.72, 0.84, 0.96, 0.97, 0.96, 0.9, 0.81, 0.68, 0.51, 0.32, 0.15, 0,
];
// Uso tangentes monotônicas para passar pelas 13 medidas sem ultrapassar os extremos.
function measure(values, i) {
  const k = Math.min(11, Math.floor(i)),
    u = i - k;
  function slope(j) {
    if (j === 0) return values[1] - values[0];
    if (j === 12) return values[12] - values[11];
    const a = values[j] - values[j - 1],
      b = values[j + 1] - values[j];
    return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
  }
  return (
    mix(values[k], values[k + 1], smooth(u)) +
    u * (1 - u) * ((1 - u) * slope(k) - u * slope(k + 1))
  );
}
const mix = (a, b, u) => a + (b - a) * u;
const smooth = (x) => {
  const u = Math.max(0, Math.min(1, x));
  return u * u * (3 - 2 * u);
};
const blue = "#91d9ff",
  sand = "#ffd699",
  white = "#fffefa";

// Interpolo os mesmos pontos da cápsula nos 13 níveis para manter o sulco posterior.
function section(i) {
  const tip = smooth((i - 5) / 7),
    base = 1 - smooth(i / 6);
  const w = measure(widths, i),
    d = measure(depths, i);
  const outline = [
    [0, -176],
    [82, -166],
    [158, -132],
    [219, -69],
    [247, 8],
    [241, 82],
    [205, 140],
    [144, 167],
    [74, 161],
    [0, 144],
    [-73, 161],
    [-153, 166],
    [-212, 132],
    [-241, 78],
    [-248, 6],
    [-221, -65],
    [-165, -129],
    [-85, -165],
  ];
  const capsule = outline.map(([x, y], k) => [
    (x * (1 + (0.047 * y) / 175) + 4 * Math.sin(0.31 * i + k * 1.7)) * w,
    (y +
      (k === 9 ? tip * 17 - base * 14 : 0) +
      4 * Math.sin(k * 1.27 + 0.23 * i) -
      x * 0.016) *
      d,
  ]);
  const zoneScale = measure(zones, i);
  const uy = 9 * base - 31 * tip - 5;
  const tx = zoneScale,
    ty = zoneScale * 0.94;
  const transition = [
    [0, -110],
    [53, -122],
    [117, -99],
    [150, -62],
    [160, -10],
    [122, 49],
    [73, 69],
    [45, 59],
    [4, 43],
    [-46, 62],
    [-91, 74],
    [-133, 53],
    [-156, -5],
    [-142, -61],
    [-99, -104],
    [-40, -117],
  ].map(([x, y], j) => [
    (x + Math.sin(0.45 * i + j) * 4) * tx,
    uy + (y + Math.sin(0.35 * i - j) * 3) * ty,
  ]);
  return { w, d, capsule, transition, tx, ty, uy, base, tip };
}

function curve(points) {
  const path = new Path2D(),
    n = points.length;
  path.moveTo(...points[0]);
  for (let k = 0; k < n; k++) {
    const a = points[(k + n - 1) % n],
      b = points[k],
      d = points[(k + 1) % n],
      e = points[(k + 2) % n];
    path.bezierCurveTo(
      b[0] + (d[0] - a[0]) / 6,
      b[1] + (d[1] - a[1]) / 6,
      d[0] - (e[0] - b[0]) / 6,
      d[1] - (e[1] - b[1]) / 6,
      ...d,
    );
  }
  path.closePath();
  return path;
}
function edge(c, path, color, width = 1) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke(path);
}
function wash(c, path, color) {
  c.fillStyle = color;
  c.fill(path);
}
function gradient(c, x, y, r, ...colors) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  colors.forEach((color, k) => g.addColorStop(k / (colors.length - 1), color));
  return g;
}
// Linhas de relevo acompanhando o contorno de cada região.
function drawLines(c, points, x, y, count, phase, light) {
  for (let k = 1; k <= count; k++) {
    const u = k / count;
    const pts = points.map(([a, b], j) => {
      const ripple = (1 - u) * u * 14;
      return [
        mix(x, a, u) + ripple * Math.sin(phase + 5 * u + j * 1.4),
        mix(y, b, u) + ripple * Math.cos(phase - 6 * u + j * 1.75),
      ];
    });
    const l = (0.16 + 0.6 * u + 0.24 * Math.sin(15 * u + phase)) * light;
    edge(c, curve(pts), "rgba(240,246,249," + l + ")", 0.82);
  }
}

// Reaproveito as linhas de cada tecido. Os limites e as máscaras continuam vetoriais.
const textures = new WeakMap();
function relief(c, key, points, x, y, sx, sy, count, phase, light) {
  if (!textures.has(c)) textures.set(c, new Map());
  const cache = textures.get(c);
  if (!cache.has(key)) {
    const surface = document.createElement("canvas");
    const rx =
      Math.ceil(Math.max(...points.map(([a]) => Math.abs(a - x))) / sx) + 10;
    const ry =
      Math.ceil(Math.max(...points.map(([, b]) => Math.abs(b - y))) / sy) + 10;
    surface.width = 4 * rx;
    surface.height = 4 * ry;
    const ctx = surface.getContext("2d");
    ctx.scale(2, 2);
    ctx.translate(rx, ry);
    drawLines(
      ctx,
      points.map(([a, b]) => [(a - x) / sx, (b - y) / sy]),
      0,
      0,
      count,
      phase,
      light,
    );
    cache.set(key, surface);
  }
  const image = cache.get(key);
  const width = (image.width * sx) / 2,
    height = (image.height * sy) / 2;
  c.drawImage(image, x - width / 2, y - height / 2, width, height);
}

let levels;
function locator(c, i, rim) {
  levels ??= widths.map((_, k) => curve(section(k).capsule));
  c.save();
  c.translate(136, 480);
  c.rotate(-0.19);
  function plane(path, k, selected) {
    c.save();
    c.translate(0, (k - 6) * 6.6);
    c.scale(0.225, 0.078);
    wash(c, path, selected ? "#f5f7ffad" : "#10101121");
    edge(c, path, selected ? white : "#bbbbbb88", selected ? 11 : 5);
    c.restore();
  }
  levels.forEach((path, k) => plane(path, k, false));
  plane(rim, i, true);
  c.restore();
}
function label(c, point, upper, title, color) {
  const x = upper ? 91 : 769,
    y = upper ? 158 : 540,
    elbow = upper ? 256 : 598;
  c.save();

  c.lineJoin = "round";
  const line = new Path2D();
  line.moveTo(...point);
  line.lineTo(elbow, y);
  line.lineTo(x, y);
  edge(c, line, "#080808bb", 4);
  edge(c, line, color, 1.6);
  c.beginPath();
  c.arc(...point, 5, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
  c.strokeStyle = "#151515";
  c.lineWidth = 1.5;
  c.stroke();
  c.font = "600 24px Source, sans-serif";
  c.fillStyle = color;
  c.textAlign = upper ? "left" : "right";
  c.fillText(title, x, y - 10, 206);
  c.restore();
}

export function axial(c, i, mode, tr) {
  const { w, d, capsule, transition, tx, ty, uy, base, tip } = section(i);
  const rim = curve(capsule),
    tz = curve(transition);
  const zones = mode === 2;
  c.save();
  c.translate(430, 311);
  // O relevo acompanha a superfície na direção do próximo corte.
  for (let k = 11; k > 0; k--) {
    c.save();
    c.translate(0, 1.65 * k);
    c.scale(1 - k * 0.004, 1 - k * 0.005);
    if (k === 11) wash(c, rim, "#141618");
    edge(c, rim, "rgba(206,214,219," + (0.32 - 0.024 * k) + ")", 1);
    c.restore();
  }
  wash(
    c,
    rim,
    gradient(
      c,
      -94 * w,
      -10 * d,
      368 * w,
      "#dbdeda",
      "#969b9c",
      "#565d62",
      "#292c30",
    ),
  );
  c.save();
  c.clip(rim);
  relief(c, "peripheral", capsule, 0, 0, w, d, 64, 0.9, 0.58);
  // A zona periférica envolve as faces posterior e laterais.
  const pz = new Path2D();
  const h = (75 + base * 57 - tip * 73) * d,
    side = (180 + base * 18 - tip * 75) * w;
  pz.moveTo(-295, -113 * d);
  pz.bezierCurveTo(-side, -142 * d, -side, -39 * d, -side * 0.94, 2 * d);
  pz.bezierCurveTo(-side * 0.78, h * 1.23, -side * 0.49, h * 1.09, 0, h);
  pz.bezierCurveTo(
    side * 0.58,
    h * 1.14,
    side * 0.88,
    h * 1.07,
    side * 0.94,
    -4 * d,
  );
  pz.bezierCurveTo(side, -67 * d, side, -125 * d, 295, -128 * d);
  pz.lineTo(300, 230);
  pz.lineTo(-300, 230);
  pz.closePath();
  // Estroma anterior e região central. A cunha central diminui em direção ao ápice.
  c.save();
  const anterior = new Path2D();
  anterior.rect(-330, -260, 660, 520);
  anterior.addPath(pz);
  c.clip(anterior, "evenodd");
  wash(
    c,
    rim,
    gradient(c, 14, -30 * d, 204 * w, "#64676b", "#313538", "#17191b"),
  );
  relief(c, "anterior", capsule, 0, 0, w, d, 53, 0.78, 0.42);
  if (i < 6) {
    const wedge = [
      [-143 * w, -24 * d],
      [-53 * w, uy - 15],
      [0, uy],
      [69 * w, uy - 18],
      [143 * w, -15 * d],
      [95 * w, h],
      [0, h * 0.96],
      [-91 * w, h],
    ];
    const cz = curve(wedge);
    c.globalAlpha = smooth(6 - i);
    c.clip(cz);
    wash(c, cz, "#35373a");
    relief(c, "central", wedge, 0, uy, w, h / 80, 28, 0.75, 0.32);
  }
  c.restore();
  c.save();
  c.clip(pz);
  for (let j = 0; j < 13; j++) {
    const a = -0.18 + j * 0.295 + 0.06 * Math.sin(j * 3.7 + i * 0.1),
      co = Math.cos(a) * w,
      si = Math.sin(a) * d;
    const septum = new Path2D();
    septum.moveTo(42 * co, 16 * si);
    septum.quadraticCurveTo(
      152 * co + 19 * Math.sin(i * 0.24 + j),
      79 * si,
      260 * co,
      183 * si,
    );
    edge(c, septum, "#15181c28", 3);
    edge(c, septum, "#17191a30", 1);
  }
  if (zones) {
    wash(c, rim, "#239fe375");
    edge(c, pz, blue, 4.5);
    edge(c, rim, blue, 6);
  }
  c.restore();
  // Dois lóbulos ao redor da uretra, destacados como uma única zona.
  if (tx > 0) {
    c.save();
    c.clip(tz);
    wash(c, tz, "#181b1f");
    for (const sign of [-1, 1]) {
      const lobe = [
        [-3, -82],
        [36, -124],
        [106, -124],
        [163, -80],
        [172, 0],
        [135, 72],
        [79, 84],
        [30, 52],
        [6, 9],
      ].map(([x, y], k) => [
        sign * (x + 6 * Math.sin(k + 0.24 * i + sign)) * tx,
        uy + y * ty,
      ]);
      const center = sign * 77 * tx,
        level = uy - 23 * ty;
      const path = curve(lobe);
      wash(
        c,
        path,
        gradient(
          c,
          center - 12 * tx,
          level - 28 * ty,
          121 * tx,
          "#8c9094",
          "#4a4f54",
          "#282b2f",
          "#121416",
        ),
      );
      c.save();
      c.clip(path);
      relief(c, sign, lobe, center, level, tx, ty, 31, 0.78 + sign, 0.42);
      c.restore();
      for (let j = 0; j < 6; j++) {
        const a = j * 1.7 + 0.28 * i + sign,
          r = (13 + j * 3) * tx;
        const cx = center + Math.cos(a) * 36 * tx,
          cy = level + Math.sin(a) * 43 * ty;
        const l = new Path2D();
        l.ellipse(
          cx,
          cy,
          r * (0.71 + 0.24 * Math.sin(j * 2 + sign)),
          r,
          a,
          0,
          Math.PI * 2,
        );
        wash(
          c,
          l,
          gradient(
            c,
            cx - r * 0.3,
            cy - r * 0.4,
            r * 1.35,
            "#16191d55",
            "#fcfcf911",
            "#0a0c1060",
          ),
        );
        edge(c, l, "#b0b8c026", 0.9);
      }
    }
    if (zones) wash(c, tz, "#edaa4877");
    c.restore();
    edge(c, tz, zones ? sand : "#a8aaac99", zones ? 2.6 : 1.4);
  }
  if (base > 0) {
    c.save();
    c.globalAlpha = smooth(base / 0.08);
    for (const s of [-1, 1]) {
      const duct = new Path2D();
      duct.ellipse(
        s * (6 + base * 21),
        uy + base * 32 + 26,
        4 + 2 * base,
        5 + 3 * base,
        0,
        0,
        Math.PI * 2,
      );
      wash(c, duct, "#161819");
      edge(c, duct, "#aaaaaa", 1);
    }
    c.restore();
  }
  const urethra = curve([
    [-10, uy - 5],
    [-2, uy - 7],
    [11, uy - 5],
    [6, uy + 1],
    [1, uy + 10],
    [-5, uy + 3],
  ]);
  wash(c, urethra, "#0b0d0f");
  edge(c, urethra, "#dbdada", 1.5);
  c.restore();
  if (mode === 1) {
    wash(c, rim, "#ebf5ff12");
    edge(c, rim, "#d1edff38", 8);
  }
  edge(c, rim, mode === 1 ? white : "#cccfd0", mode === 1 ? 3.6 : 1.5);
  c.restore();
  locator(c, i, rim);
  if (mode === 1)
    label(
      c,
      [430 + capsule[6][0], 311 + capsule[6][1]],
      false,
      tr("Glândula inteira"),
      white,
    );
  if (zones) {
    if (tx > 0) {
      c.save();
      c.globalAlpha = smooth(tx / 0.14);
      label(
        c,
        [430 - 75 * tx, 311 + uy - 41 * ty],
        true,
        tr("Zona de transição"),
        sand,
      );
      c.restore();
    }
    label(
      c,
      [430 + 130 * w, 311 + 0.52 * (h + 164 * d)],
      false,
      tr("Zona periférica"),
      blue,
    );
  }
}

const cycle = 12,
  tau = 2 * Math.PI,
  depth = 0.14,
  phase = 0.28,
  extent = 0.76;
const hit = Math.asin(depth / extent);
const passes = [hit, Math.PI - hit].map(
  (angle) => ((angle + phase) * cycle) / tau,
);
// O plano cruza a mesma profundidade duas vezes. Calculo a idade do sinal pelo
// relógio da animação para que a pausa também congele o realce.
export function scan(t) {
  const a = (t * tau) / cycle - phase;
  const elapsed = t % cycle;
  const previous =
    elapsed < passes[0]
      ? passes[1] - cycle
      : elapsed < passes[1]
        ? passes[0]
        : passes[1];
  const following =
    elapsed < passes[0]
      ? passes[0]
      : elapsed < passes[1]
        ? passes[1]
        : passes[0] + cycle;
  const age = elapsed - previous;
  const until = following - elapsed;
  return {
    plane: extent * Math.sin(a),
    age,
    // Abro espaço para o Model na animação da plataforma antes do cruzamento.
    viewerOpacity: smooth((until - 0.2) / 0.58) * smooth((age - 1.6) / 0.58),
    opacity: age >= 1.5 ? 0 : smooth((1.5 - age) / 0.28),
  };
}
export function drawScanLesion(c, state, cr, sr, ca, sa) {
  if (!state.opacity) return;
  const x = 116,
    y = 91;
  c.save();
  c.translate(
    x * cr - y * sr + depth * 34,
    (x * sr + y * cr) * sa + depth * 210 * ca,
  );
  c.rotate(0.3 + sr * 0.8);
  c.globalAlpha *= state.opacity;
  const halo = gradient(c, 0, 0, 72, "#ff9d41c9", "#ff7f244d", "#ff761200");
  c.fillStyle = halo;
  c.fillRect(-72, -72, 144, 144);
  const lump = curve([
    [-32, -4],
    [-26, -18],
    [-7, -23],
    [17, -19],
    [32, -5],
    [25, 12],
    [8, 21],
    [-13, 19],
    [-26, 11],
  ]);
  wash(
    c,
    lump,
    gradient(c, -8, -7, 39, "#ffe6a2", "#ffb553", "#ff7926", "#bf4008"),
  );
  edge(c, lump, "#ffd6a0", 2.5);
  c.clip(lump);
  for (let j = -4; j <= 4; j++) {
    const band = new Path2D();
    band.ellipse(0, j * 5, 32, 7, 0, 0, Math.PI);
    edge(c, band, "#9130007d", 1.3);
  }
  c.restore();
}
