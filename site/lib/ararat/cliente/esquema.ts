/* E14 v2: esquema "onde roda" (Home e Adoção; esquema.css). Um caso percorre origem → pasta → Hub → nuvem → Viewer →
 * relatório, uma vez, em 4,9 s, e cada caixa acende quando a linha chega.
 * O CSS já mostra tudo pronto; aqui só se prepara a espera: sem JS, com falha, pausa ou movimento reduzido, o esquema
 * fica completo e parado. Mesmas regras de entradas.ts: só prepara o que ainda está abaixo da janela; nunca na
 * restauração nem com âncora; uma vez por aba e página. Só se registra na pausa enquanto toca: registrado desde a carga,
 * manteria o botão de pausa no topo da página sem nada se movendo. Até lá, observa data-movimento.
 */
import type { Movimento } from "./movimento";
import { PRAZO_OBSERVADOR } from "./entradas";

type Ponto = [number, number];
type Fio = { k: string; p: Ponto[]; ini: number; comp: number };
type Trecho = { fios: Fio[]; total: number; ini: Ponto; fim: Ponto };
type Percurso = { trechos: Trecho[]; est: Ponto[]; marca: SVGSVGElement };

// tempos em ms, 0..TOTAL
const TOTAL = 4900;
const FIOS = ["1", "2", "3", "4", "5", "6", "7", "7b", "8", "9", "10", "11", "11b", "12", "13", "14"];
const JANELAS = [[200, 750], [900, 1350], [1600, 2400], [2800, 3650], [3900, 4300]];
const ACENDE: [string, number][] = [[".no-pacs", 0], [".no-pasta", 750], [".no-hub", 1350], [".no-nuvem", 2400], [".esq-saidas", 3000], [".no-viewer", 3650], [".no-rel", 4300]];
const SALTO = 120; // o marcador apaga e reaparece quando a linha recomeça do outro lado de um título

const limitar = (x: number) => Math.min(1, Math.max(0, x));
const suave = (x: number) => (x < 0.5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2); // power1.inOut
const dist = (a: Ponto, b: Ponto) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const longe = (a: Ponto, b: Ponto) => dist(a, b) > 2;

/** Mede estações e fios como estão na tela (no disparo, com a fonte já pronta) e põe o marcador na origem. */
function medir(fig: HTMLElement): Percurso {
  const $ = (s: string) => fig.querySelector(s) as HTMLElement;
  const esq = $(".esq"), O = esq.getBoundingClientRect(), cs = getComputedStyle(fig);
  const lado = fig.matches(".adocao-esquema") && matchMedia("(min-width:1024px)").matches;
  const T = parseFloat(cs.getPropertyValue("--t")), borda = parseFloat(cs.getPropertyValue("--borda"));
  const R = (s: string) => { const r = $(s).getBoundingClientRect(); return { l: r.left - O.left, r: r.right - O.left, t: r.top - O.top, b: r.bottom - O.top }; };
  const E = (k: string): Ponto => [R(".no-" + k).l + 1 + T + (k === "pacs" ? borda : 0), R(`.no-${k} b`).t + 11];
  const fimTitulo = (k: string) => { const g = document.createRange(); g.selectNodeContents($(`.no-${k} b`).firstChild as Node); return g.getBoundingClientRect().right - O.left + 12; };
  const pacs = E("pacs"), pasta = E("pasta"), hub = E("hub"), nuvem = E("nuvem"), viewer = E("viewer"), rel = E("rel");
  const cHub = R(".no-hub"), cNuvem = R(".nuvem"), cProc = R(".no-nuvem"), cViewer = R(".no-viewer");
  const x = hub[0], b1 = R(".no-pacs").b + 10, b2 = R(".inst-rot").b + 10, tPasta = R(".no-pasta").t, tRel = R(".no-rel").t;
  const junta = R(".inst").b, esq0 = cHub.l - 4.5, dir0 = cHub.r + 4.5, sobe = cNuvem.l + 7;
  const pecas: [string, Ponto[]][][] = [
    [["1", [pacs, [x, b1]]], ["2", [[x, b1], [x, b2]]], ["3", [[x, tPasta], pasta]]],
    [["4", [pasta, [x, cHub.t]]], ["5", [[x, cHub.t], hub]]],
    lado
      ? [["6", [[fimTitulo("hub"), hub[1]], [cHub.r, hub[1]]]], ["7", [[cHub.r, hub[1]], [sobe, hub[1]]]], ["7b", [[sobe, hub[1]], [sobe, nuvem[1]]]], ["8", [[sobe, nuvem[1]], nuvem]]]
      : [["6", [hub, [esq0, hub[1]], [esq0, junta]]], ["7", [[esq0, junta], [esq0, nuvem[1]], nuvem]]],
    lado
      ? [["10", [nuvem, [nuvem[0], cNuvem.b]]], ["11", [[nuvem[0], cNuvem.b], [nuvem[0], viewer[1]]]], ["11b", [[nuvem[0], viewer[1]], [cViewer.r, viewer[1]]]], ["12", [[cViewer.r, viewer[1]], [fimTitulo("viewer"), viewer[1]]]]]
      : [["9", [[fimTitulo("nuvem"), nuvem[1]], [cProc.r, nuvem[1]]]], ["10", [[cProc.r, nuvem[1]], [dir0, nuvem[1]], [dir0, junta]]], ["11", [[dir0, junta], [dir0, viewer[1]], [cViewer.r, viewer[1]]]], ["12", [[cViewer.r, viewer[1]], [fimTitulo("viewer"), viewer[1]]]]],
    [["13", [viewer, [x, tRel]]], ["14", [[x, tRel], rel]]],
  ];
  const trechos = pecas.map((ps) => {
    let total = 0;
    const fios = ps.map(([k, p]) => { const f = { k, p, ini: total, comp: p.slice(1).reduce((a, q, i) => a + dist(q, p[i]), 0) }; total += f.comp; return f; });
    return { fios, total, ini: fios[0].p[0], fim: fios[fios.length - 1].p[fios[fios.length - 1].p.length - 1] };
  });
  const marca = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  marca.setAttribute("class", "esq-marca"); marca.setAttribute("viewBox", "0 0 14 16"); marca.setAttribute("aria-hidden", "true");
  marca.innerHTML = '<rect x="1" y="1" width="12" height="14" rx="2"/><path d="M4 5.5h6M4 8h6M4 10.5h6"/>';
  esq.append(marca);
  return { trechos, est: [pacs, pasta, hub, nuvem, viewer, rel], marca };
}

/** Desenha o instante t. Acender é por atributo, com transição por tempo: nenhum texto fica em meio-tom. */
function desenhar(fig: HTMLElement, { trechos, est, marca }: Percurso, t: number) {
  let pos = est[0], op = limitar(t / 160);
  trechos.forEach((tr, i) => {
    const [a, b] = JANELAS[i], d = suave(limitar((t - a) / (b - a))) * tr.total;
    tr.fios.forEach((f) => fig.style.setProperty("--p" + f.k, String(+limitar((d - f.ini) / f.comp).toFixed(4))));
    if (t < a) {
      if (i > 0 && t >= a - SALTO && longe(est[i], tr.ini)) op = (a - t) / SALTO;
      return;
    }
    const f = tr.fios.find((q) => d <= q.ini + q.comp + 0.01) ?? tr.fios[tr.fios.length - 1];
    let resto = d - f.ini;
    pos = f.p[f.p.length - 1];
    for (let j = 1; j < f.p.length; j++) {
      const q = f.p[j - 1], w = f.p[j], c = dist(q, w);
      if (resto <= c) { const r = c ? resto / c : 1; pos = [q[0] + (w[0] - q[0]) * r, q[1] + (w[1] - q[1]) * r]; break; }
      resto -= c;
    }
    op = longe(est[i], tr.ini) ? limitar((t - a) / SALTO) : 1;
    if (t >= b) {
      const z = (t - b) / SALTO;
      if (longe(est[i + 1], tr.fim)) { if (z < 1) op = 1 - z; else { pos = est[i + 1]; op = limitar(z - 1); } } else pos = est[i + 1];
    }
  });
  if (t > 4560) op = limitar(1 - (t - 4560) / 240);
  marca.style.transform = `translate(${pos[0].toFixed(2)}px,${pos[1].toFixed(2)}px)`;
  marca.style.opacity = String(op);
  for (const [s, q] of ACENDE) if (t >= q) (fig.querySelector(s) as HTMLElement | null)?.setAttribute("data-aceso", "");
}

export function montarEsquema(fig: HTMLElement, { pref, restaurando }: { pref: Movimento; restaurando: boolean }): () => void {
  const red = matchMedia("(prefers-reduced-motion: reduce)");
  const esq = fig.querySelector<HTMLElement>(".esq"), chave = "ararat:esquema-visto:" + location.pathname;
  let visto = false; try { visto = sessionStorage.getItem(chave) === "1"; } catch { /* sem armazenamento */ }
  if (!esq || visto || red.matches || pref.pausado() || restaurando || location.hash || typeof IntersectionObserver !== "function") return () => {};

  let fim = false, prazo = 0, largura = innerWidth, P: Percurso | null = null, io: IntersectionObserver | null = null, tween: { kill(): void } | null = null;
  const concluir = () => {
    if (fim) return; fim = true;
    clearTimeout(prazo); io?.disconnect(); mo.disconnect(); tween?.kill();
    P?.marca.remove();
    FIOS.forEach((k) => fig.style.removeProperty("--p" + k));
    if (!fig.style.length) fig.removeAttribute("style");
    fig.querySelectorAll("[data-aceso]").forEach((n) => n.removeAttribute("data-aceso"));
    fig.removeAttribute("data-percurso");
    red.removeEventListener("change", concluir); removeEventListener("pagehide", concluir); removeEventListener("resize", aoMedir);
    pref.remover("esquema");
  };
  const mo = new MutationObserver(() => { if (pref.pausado()) concluir(); });
  let observar = () => {};
  // outra largura com os pontos já medidos: completa; ainda à espera: o limiar do disparo depende da janela
  function aoMedir() { if (P && innerWidth !== largura) concluir(); else if (!P) { largura = innerWidth; observar(); } }
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-movimento"] });
  red.addEventListener("change", concluir); addEventListener("pagehide", concluir); addEventListener("resize", aoMedir);

  // toca uma vez, quando o esquema está quase todo na tela
  import("gsap").then(({ gsap }) => {
    if (fim) return;
    if (fig.getBoundingClientRect().top <= innerHeight) { concluir(); return; } // já à vista: nada some
    fig.dataset.percurso = ""; FIOS.forEach((k) => fig.style.setProperty("--p" + k, "0"));
    observar = () => {
      io?.disconnect();
      io = new IntersectionObserver((entradas) => {
        clearTimeout(prazo); // houve resposta: o observador funciona
        if (!entradas[entradas.length - 1]?.isIntersecting) return;
        io?.disconnect();
        const p = (P = medir(fig)), q = { t: 0 };
        try { sessionStorage.setItem(chave, "1"); } catch { /* sem armazenamento */ }
        pref.registrar("esquema", (pausado) => { if (pausado) concluir(); });
        tween = gsap.to(q, { t: TOTAL, duration: TOTAL / 1000, ease: "none", onUpdate: () => desenhar(fig, p, q.t), onComplete: concluir });
        desenhar(fig, p, 0);
      }, { threshold: Math.min(0.75, (0.8 * innerHeight) / esq.offsetHeight) });
      io.observe(esq);
    };
    observar();
    prazo = window.setTimeout(concluir, PRAZO_OBSERVADOR);
  }).catch(concluir);
  return concluir;
}
