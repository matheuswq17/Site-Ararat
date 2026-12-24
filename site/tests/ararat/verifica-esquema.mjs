/* E14 v2: esquema "onde roda" (Home e Plataforma), o percurso do caso. Toca sozinho uma vez, na ordem de leitura; completo
 * e parado sem JS, com movimento reduzido, pausa, âncora, recarga ou falha. Vale nas duas variantes do build.
 *   node tests/ararat/verifica-esquema.mjs http://127.0.0.1:PORTA */
import { chromium } from "playwright";

const BASE = (process.argv[2] || "http://127.0.0.1:3302").replace(/\/$/, "");
let PUBLICO = true, falhas = 0, total = 0;
const ok = (nome, c, d = "") => { total++; if (!c) falhas++; console.log(`${c ? "ok   " : "FALHA"} ${nome}${d === "" ? "" : " " + JSON.stringify(d)}`); };
// A Home deixou de ter o esquema (repaginação: o fluxo aparece só no hero e na demonstração em capítulos).
const PAGINAS = [["Plataforma PT", "/pt/plataforma"], ["Plataforma EN", "/platform"], ["Plataforma ES", "/es/plataforma"]];
// altura do esquema (px) em cada largura, a mesma de antes da E14 v2: a animação e o desenho novo não podem mudá-la.
// Se um texto do esquema mudar de número de linhas, atualize aqui.
const LARGURAS = [320, 360, 390, 768, 1023, 1024, 1200, 1366, 1440, 1920];
const ALTURAS = {
  "Home PT": [809.52, 751.28, 730.98, 609.2, 609.2, 629.5, 629.5, 629.5, 629.5, 629.5],
  "Home EN": [771.58, 751.28, 710.69, 609.2, 609.2, 649.8, 629.5, 629.5, 629.5, 629.5],
  "Home ES": [829.81, 789.22, 751.28, 609.2, 609.2, 649.8, 629.5, 629.5, 629.5, 629.5],
  "Plataforma PT": [850.02, 791.78, 771.48, 629.45, 629.45, 585.42, 564.41, 564.41, 564.41, 564.41],
  "Plataforma EN": [812.08, 791.78, 751.19, 629.45, 629.45, 585.42, 564.41, 564.41, 564.41, 564.41],
  "Plataforma ES": [870.31, 829.72, 791.78, 629.45, 629.45, 585.42, 585.42, 564.41, 564.41, 564.41],
};
const ROTULOS = { "pt-BR": "máscaras e saídas", en: "masks and outputs", es: "máscaras y salidas" };

const b = await chromium.launch(), tela = await b.newPage();
const abrir = async (url, { antes, ...op } = {}) => {
  const c = await b.newContext({ viewport: { width: 1440, height: 900 }, ...op }), p = await c.newPage(), erros = [];
  p.on("pageerror", (e) => erros.push(e.message));
  if (antes) await p.addInitScript(antes);
  await p.goto(BASE + url, { waitUntil: "networkidle" });
  return { c, p, erros };
};
// rolagem imediata: junta as entradas reais do esquema e entrega "fora" e "dentro" no mesmo lote, como o navegador às vezes faz
const EM_LOTE = () => {
  const O = window.IntersectionObserver; window.lotes = [];
  window.IntersectionObserver = class extends O { constructor(f, o) { let pend = []; super((es, io) => {
    if (!es.every((e) => e.target.matches(".esq"))) return f(es, io);
    pend.push(...es); if (!pend.some((e) => e.isIntersecting)) return;
    const lote = pend; pend = []; window.lotes.push(lote.map((e) => e.isIntersecting)); f(lote, io);
  }, o); } };
};
const armado = (p) => p.waitForFunction(() => document.querySelector(".esquema[data-percurso]"), null, { timeout: 5000 });
const ir = (p) => p.evaluate(() => document.querySelector(".esq").scrollIntoView({ block: "center", behavior: "instant" }));
const pronto = (p) => p.waitForFunction(() => !document.querySelector(".esquema[data-percurso]"), null, { timeout: 12000 });
const limpo = (p) => p.evaluate(() => { const f = document.querySelector(".esquema"); return !f.hasAttribute("style") && !f.hasAttribute("data-percurso") && !f.querySelector(".esq-marca,[data-aceso]"); });
// imagem só do esquema, fixo num ponto inteiro da janela: a página em volta tem outra altura sem JS e com movimento
// reduzido, e a fração de pixel mudaria a suavização das bordas
const foto = async (p) => {
  await p.evaluate(() => { const f = document.querySelector(".esquema"), w = Math.floor(f.getBoundingClientRect().width), e = document.createElement("style"); e.textContent = `header,.texto-revisao{visibility:hidden!important}.esquema{position:fixed!important;z-index:9999;left:0;top:0;margin:0!important;width:${w}px;background:#F2F1EC}`; document.head.append(e); });
  await p.waitForTimeout(150);
  return (await p.locator(".esquema .esq").screenshot()).toString("base64");
};
const diferenca = (x, y) => tela.evaluate(async ([x, y]) => {
  const ler = async (s) => { const i = new Image(); i.src = "data:image/png;base64," + s; await i.decode(); const c = new OffscreenCanvas(i.width, i.height).getContext("2d"); c.drawImage(i, 0, 0); return c.getImageData(0, 0, i.width, i.height); };
  const [a, b] = [await ler(x), await ler(y)]; if (a.width !== b.width || a.height !== b.height) return -1;
  let n = 0; for (let i = 0; i < a.data.length; i += 4) if (Math.max(...[0, 1, 2].map((k) => Math.abs(a.data[i + k] - b.data[i + k]))) > 8) n++; return n;
}, [x, y]);
// grava, quadro a quadro, fios, caixas acesas e marcador
const GRAVAR = () => { window.am = []; const f = document.querySelector(".esquema"); (function q() {
  const m = f.querySelector(".esq-marca"), v = {}; for (const k of ["1", "2", "3", "4", "5", "6", "7", "7b", "8", "9", "10", "11", "11b", "12", "13", "14"]) v[k] = +(f.style.getPropertyValue("--p" + k) || 1);
  window.am.push({ t: performance.now(), v, a: [...f.querySelectorAll("[data-aceso]")].map((n) => n.className.replace("no no-", "")), m: m && { op: +m.style.opacity, xy: m.style.transform.match(/-?[\d.]+/g)?.map(Number) }, vivo: f.hasAttribute("data-percurso") });
  if (window.am.length < 3000) requestAnimationFrame(q); })(); };
const GRUPOS = [["1", "2", "3"], ["4", "5"], ["6", "7", "7b", "8"], ["9", "10", "11", "11b", "12"], ["13", "14"]];
const CHEGADA = { pasta: 0, hub: 1, nuvem: 2, viewer: 3, rel: 4 };
const ordem = (am) => {
  const usado = (k) => am.some((q) => q.vivo && q.v[k] > 0); // empilhado e lado a lado usam fios diferentes
  const g = (q, i) => GRUPOS[i].filter(usado).map((k) => q.v[k]), cheio = (q, i) => g(q, i).every((x) => x === 1), vazio = (q, i) => g(q, i).every((x) => x === 0), v = am.filter((q) => q.vivo);
  return { acende: v.every((q) => q.a.every((n) => !(n in CHEGADA) || cheio(q, CHEGADA[n]))), fila: v.every((q) => [1, 2, 3, 4].every((i) => vazio(q, i) || cheio(q, i - 1))), avanca: v.every((q, j) => !j || (Object.keys(q.v).every((k) => q.v[k] >= v[j - 1].v[k]) && v[j - 1].a.every((n) => q.a.includes(n)))) };
};
// o trajeto do marcador de Hub → nuvem → Viewer, onde ele está visível, tem de ter linha colorida (cobre ou azul-petróleo) a no máximo 1 px
const vaos = async (am, img, dpr) => {
  const q = am.filter((x) => x.m?.xy && x.a.includes("hub") && x.v["12"] <= 1 && !x.a.includes("viewer")), pts = [];
  q.forEach((x, i) => { const u = q[i - 1]; if (!u || x.m.op < 1 || u.m.op < 1) return; const [a, c] = [u.m.xy, x.m.xy], reto = Math.abs(a[0] - c[0]) < 0.1 || Math.abs(a[1] - c[1]) < 0.1; if (!reto) return; const n = Math.ceil(Math.hypot(c[0] - a[0], c[1] - a[1])); for (let j = 0; j <= n; j++) pts.push([a[0] + (c[0] - a[0]) * j / (n || 1), a[1] + (c[1] - a[1]) * j / (n || 1)]); });
  const cantos = q.filter((x, i) => { const a = q[i - 1]?.m.xy, c = q[i + 1]?.m.xy, m = x.m.xy; return a && c && !(Math.abs(a[0] - c[0]) < 0.1 || Math.abs(a[1] - c[1]) < 0.1) && x.m.op === 1; }).map((x) => x.m.xy).concat([q.findLast((x) => x.m.op === 1).m.xy]);
  const reta = pts.filter((a) => cantos.every((c) => Math.hypot(a[0] - c[0], a[1] - c[1]) > 16));
  return tela.evaluate(async ([s, pts, d]) => {
    const i = new Image(); i.src = "data:image/png;base64," + s; await i.decode(); const c = new OffscreenCanvas(i.width, i.height).getContext("2d"); c.drawImage(i, 0, 0);
    const D = c.getImageData(0, 0, i.width, i.height).data, r = Math.ceil(d), ruins = [];
    for (const [x, y] of pts) { let achou = false; for (let u = -r; u <= r && !achou; u++) for (let v = -r; v <= r; v++) { const k = 4 * (Math.floor(y * d + v) * i.width + Math.floor(x * d + u)); if (Math.abs(D[k] - D[k + 2]) > 40) { achou = true; break; } } if (!achou) ruins.push([Math.round(x), Math.round(y)]); }
    return { pontos: pts.length, ruins: ruins.length, ex: ruins.slice(0, 4) };
  }, [img, reta, dpr]);
};
const emLotes = async (xs, n, f) => { for (let i = 0; i < xs.length; i += n) await Promise.all(xs.slice(i, i + n).map(f)); };

{ const { c, p } = await abrir("/pt"); PUBLICO = await p.evaluate(() => document.documentElement.dataset.revisao !== "1"); await c.close(); } // na privada, capturas ausentes alargam a página
// altura, rolagem lateral, rótulo (texto e posição) e linha única da pasta, nos três idiomas
for (const [nome, url] of PAGINAS) {
  const { c, p } = await abrir(url, { reducedMotion: "reduce" }), ruins = [], aperto = [];
  for (const [i, w] of LARGURAS.entries()) {
    await p.setViewportSize({ width: w, height: 900 }); await p.waitForTimeout(120);
    const r = await p.evaluate(() => { const f = document.querySelector(".esquema"), n = f.querySelector(".no-pasta span"); return { alt: f.getBoundingClientRect().height, rol: f.scrollWidth - f.clientWidth, linhas: n.getClientRects()[0].height / parseFloat(getComputedStyle(n).lineHeight), pagina: document.documentElement.scrollWidth - innerWidth }; });
    if (w >= 360 && !(nome.startsWith("Plat") && w >= 1024)) {
      const q = await p.evaluate(() => { const f = document.querySelector(".esquema"), g = document.createRange(), R = (n) => { g.selectNodeContents(n); return g.getBoundingClientRect(); }, s = R(f.querySelector(".esq-saidas")), t = R(f.querySelector(".nuvem-rot")), n = f.querySelector(".nuvem").getBoundingClientRect(), i = f.querySelector(".no-nuvem").getBoundingClientRect(); return { dentro: s.top > n.top && s.bottom <= i.top && s.right < n.right, folga: Math.round(s.left - t.right) }; });
      if (!q.dentro || q.folga < 12) aperto.push([w, q]);
    }
    if (Math.abs(r.alt - ALTURAS[nome][i]) > 0.5 || r.rol > 0 || (PUBLICO && r.pagina > 0) || (nome.startsWith("Plat") && w >= 1024 && r.linhas > 1.5)) ruins.push([w, r]);
  }
  ok(`[${nome}] altura de sempre em 10 larguras, sem rolagem lateral`, !ruins.length, ruins);
  ok(`[${nome}] rótulo empilhado dentro da moldura da nuvem, a 12 px ou mais do título`, !aperto.length, aperto);
  ok(`[${nome}] rótulo no idioma da página`, await p.evaluate((R) => document.querySelector(".esq-saidas").textContent === R[document.documentElement.lang], ROTULOS));
  await c.close();
}

// percurso inteiro: duração, ordem e ligação contínua
const casos = PAGINAS.flatMap(([n, u]) => [[320, 800, 1], [390, 844, 2], [1024, 768, 1], [1440, 900, 1], [1440, 900, 2]].map(([w, h, d]) => [n, u, w, h, d]));
await emLotes(casos, 5, async ([nome, url, w, h, d]) => {
  const T = `[${nome} ${w} ${d}x]`, { c, p, erros } = await abrir(url, { viewport: { width: w, height: h }, deviceScaleFactor: d });
  await armado(p); await p.evaluate(GRAVAR); await ir(p); await pronto(p); const am = await p.evaluate("am"), o = ordem(am), com = am.filter((x) => x.m), dur = com.at(-1).t - com[0].t;
  ok(`${T} 4,9 s, em ordem, sem voltar atrás`, Math.abs(dur - 4900) <= 200 && o.acende && o.fila && o.avanca, { dur: Math.round(dur), ...o });
  const v = await vaos(am, await foto(p), d);
  ok(`${T} ligação Hub → nuvem → Viewer contínua`, v.pontos > 200 && !v.ruins, v);
  ok(`${T} termina limpo e sem erro`, (await limpo(p)) && !erros.length, erros);
  await c.close();
});

for (const [nome, url, ancora] of [["Plataforma", "/pt/plataforma", "#adocao"]]) for (const [w, h] of [[1440, 900], [390, 844]]) {
  const T = `[${nome} ${w}]`, op = { viewport: { width: w, height: h } }, fotos = {};
  const alt = (p) => p.evaluate(() => document.querySelector(".esquema").getBoundingClientRect().height);
  const meio = async (p) => { await armado(p); await ir(p); await p.waitForTimeout(2300); return !(await limpo(p)); };
  { // percurso normal
    const { c, p, erros } = await abrir(url, op); await armado(p); await p.waitForTimeout(400);
    ok(`${T} à espera: sem marcador, sem fio e sem nada aceso`, await p.evaluate(() => { const f = document.querySelector(".esquema"); return !f.querySelector(".esq-marca,[data-aceso]") && ["1", "6", "10", "14"].every((k) => f.style.getPropertyValue("--p" + k) === "0"); }));
    const h0 = await alt(p), baixo = await p.evaluate(() => {
      const rgb = (s) => s.match(/[\d.]+/g).map(Number), L = (c) => { const [r, g, b] = c.slice(0, 3).map((x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
      const fundo = (n) => { for (; n; n = n.parentElement) { const c = rgb(getComputedStyle(n).backgroundColor); if (c.length < 4 || c[3] === 1) return c; } return [255, 255, 255]; };
      return [...document.querySelectorAll(".esquema :is(b,span):not(.ponto)")].filter((n) => getComputedStyle(n).opacity !== "0").map((n) => { const a = L(rgb(getComputedStyle(n).color)), b = L(fundo(n)); return [n.textContent.slice(0, 20), +((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)).toFixed(2)]; }).filter((x) => x[1] < 4.5);
    });
    ok(`${T} à espera: todo texto legível (contraste ≥ 4,5:1)`, !baixo.length, baixo);
    await ir(p); await p.waitForTimeout(300); ok(`${T} botão de pausa disponível durante o percurso`, (await p.locator("[data-pausa]:not([hidden])").count()) > 0); await pronto(p);
    ok(`${T} termina limpo, com a mesma altura e sem erro`, (await limpo(p)) && (await alt(p)) === h0 && !erros.length, erros);
    await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(200); await ir(p); await p.waitForTimeout(300); ok(`${T} não repete ao voltar`, await limpo(p));
    fotos.fim = await foto(p);
    await p.reload({ waitUntil: "networkidle" }); await p.waitForTimeout(500); ok(`${T} recarga: completo`, await limpo(p));
    await p.goto(BASE + url, { waitUntil: "networkidle" }); await p.waitForTimeout(500); ok(`${T} segunda visita na aba: completo`, await limpo(p));
    await c.close();
  }
  { const { c, p } = await abrir(url, op); const m = await meio(p); await p.evaluate(() => ARARAT_MOVIMENTO.definir(true)); const na = await limpo(p); fotos.pausa = await foto(p); await p.evaluate(() => ARARAT_MOVIMENTO.definir(false)); await p.waitForTimeout(400); ok(`${T} pausa no meio: completo na hora; retomar não repete`, m && na && await limpo(p)); await c.close(); }
  { const { c, p } = await abrir(url, op); await armado(p); await p.locator("[data-pausa]:visible").first().click(); await p.waitForTimeout(60); ok(`${T} botão de pausa antes de chegar: completo`, await limpo(p)); await c.close(); }
  { const { c, p } = await abrir(url, op); await armado(p); await p.emulateMedia({ reducedMotion: "reduce" }); await p.waitForTimeout(100); ok(`${T} movimento reduzido ligado antes de chegar: completo`, await limpo(p)); await c.close(); }
  { const { c, p } = await abrir(url, op); const m = await meio(p); await p.emulateMedia({ reducedMotion: "reduce" }); await p.waitForTimeout(60); ok(`${T} movimento reduzido ligado no meio: completo`, m && await limpo(p)); fotos.reduzidoNoMeio = await foto(p); await c.close(); }
  { const { c, p } = await abrir(url, op); const m = await meio(p); await p.setViewportSize({ width: w - 20, height: h }); await p.waitForTimeout(150); ok(`${T} largura muda no meio: completo`, m && await limpo(p)); await c.close(); }
  { const { c, p } = await abrir(url, { ...op, reducedMotion: "reduce" }); await p.waitForTimeout(400); const a = await limpo(p); await ir(p); await p.waitForTimeout(300); ok(`${T} movimento reduzido: completo e parado`, a && await limpo(p)); fotos.reduzido = await foto(p); await c.close(); }
  { const { c, p } = await abrir(url + ancora, op); await p.waitForTimeout(600); ok(`${T} âncora: completo`, await limpo(p)); fotos.ancora = await foto(p); await c.close(); }
  { const { c, p } = await abrir(url, { ...op, javaScriptEnabled: false }); fotos.semJS = await foto(p); await c.close(); }
  { const { c, p } = await abrir(url, { ...op, antes: () => { delete window.IntersectionObserver; } }); await p.waitForTimeout(400); ok(`${T} sem IntersectionObserver: completo`, await limpo(p)); await c.close(); }
  { const { c, p } = await abrir(url, { ...op, antes: () => { const O = window.IntersectionObserver; window.IntersectionObserver = class extends O { constructor(f, o) { super((e, i) => { if (!e.every((x) => x.target.matches(".esq"))) f(e, i); }, o); } }; } }); await p.waitForFunction(() => !document.querySelector(".esquema[data-percurso]"), null, { timeout: 6000 }).catch(() => {}); ok(`${T} observador que não responde: completo pelo prazo`, await limpo(p)); await c.close(); }
  { const { c, p } = await abrir(url, { ...op, antes: EM_LOTE }); await armado(p); await ir(p); await p.waitForTimeout(5600); const l = await p.evaluate("JSON.stringify(lotes)"); ok(`${T} rolagem imediata, "fora" e "dentro" no mesmo lote: completa sem rolar de novo`, l === "[[false,true]]" && await limpo(p), l); await c.close(); }
  const dif = {}; for (const k of Object.keys(fotos)) dif[k] = await diferenca(fotos.fim, fotos[k]);
  ok(`${T} um só estado final: fim, pausa, reduzido, âncora e sem JS (px diferentes)`, Object.keys(dif).length === 6 && Object.values(dif).every((n) => n === 0), dif);
}
for (const [nome, url, ancora] of [["Plataforma", "/pt/plataforma", "#adocao"]]) for (const w of [320, 1023, 1024]) {
  const viewport = { width: w, height: 768 }, f = {};
  for (const [modo, u, op] of [["reduzido", url, { reducedMotion: "reduce" }], ["ancora", url + ancora, {}], ["semJS", url, { javaScriptEnabled: false }]]) { const { c, p } = await abrir(u, { viewport, ...op }); await p.waitForTimeout(500); f[modo] = (await limpo(p)) ? await foto(p) : null; await c.close(); }
  const d = f.reduzido && f.ancora && f.semJS ? [await diferenca(f.reduzido, f.ancora), await diferenca(f.reduzido, f.semJS)] : null;
  ok(`[${nome} ${w}] reduzido, âncora e sem JS: completos e iguais`, !!d && d.every((n) => n === 0), d);
}
{ // troca de idioma no meio e navegação no app
  const { c, p, erros } = await abrir("/pt/plataforma"); await armado(p); await ir(p); await p.waitForTimeout(1500);
  const clicar = (cam) => p.evaluate((x) => [...document.querySelectorAll("a[href]")].find((a) => a.pathname === x).click(), cam);
  await clicar("/es/plataforma"); await p.waitForURL("**/es/plataforma**"); await p.waitForLoadState("networkidle"); await p.waitForTimeout(600);
  const r = await p.evaluate(() => ({ lang: document.documentElement.lang, rot: document.querySelector(".esq-saidas").textContent, marcas: document.querySelectorAll(".esq-marca").length, armado: !!document.querySelector(".esquema[data-percurso]") }));
  if (r.armado) { await ir(p); await pronto(p); }
  ok("troca de idioma no meio: rótulo em ES e esquema completo no fim", r.lang === "es" && r.rot === ROTULOS.es && r.marcas <= 1 && await limpo(p), r);
  await clicar("/es/empresa"); await p.waitForURL("**/es/empresa"); await p.waitForTimeout(500);
  await clicar("/es/plataforma"); await p.waitForURL("**/es/plataforma"); await p.waitForTimeout(600); if (await p.evaluate(() => !!document.querySelector(".esquema[data-percurso]"))) { await ir(p); await pronto(p); } // já desenhado na sessão: volta completo
  ok("navegação no app: a Plataforma desenha e termina limpa", (await limpo(p)) && !erros.length, erros); await c.close();
}
{ // janela baixa durante a espera: o limiar acompanha
  const { c, p } = await abrir("/pt/plataforma"); await armado(p); await p.setViewportSize({ width: 844, height: 390 }); await p.waitForTimeout(300); await ir(p); await p.waitForTimeout(500);
  ok("janela baixa: o disparo continua alcançável", await p.evaluate(() => !!document.querySelector(".esq-marca"))); await c.close();
}
await b.close();
console.log(`${total} verificações, ${falhas} falhas`);
process.exit(falhas ? 1 : 0);
