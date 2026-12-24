/* Fluxogramas das páginas internas (propostas do Figma "ARARAT — Home | Rascunho", 23/12/2026): um sinal dourado
 * percorre os nós [data-tr-no] na ordem do fluxo, uma vez, quando o esquema entra na janela; cada etapa
 * [data-tr-etapa] ganha uma ênfase breve. Nos cortes de RM ([data-corte]), os planos acendem em sequência, sem
 * simular imagem nem saída clínica. O CSS mostra a composição estática completa: aqui nada se esconde nem muda de
 * lugar. Sem JS, com movimento reduzido, pausa, sem IntersectionObserver ou sem Web Animations: só a composição. */
import type { Movimento } from "./movimento";

const PASSO = 620, PAUSA = 260, INICIO = 180;
const EASE = "cubic-bezier(.4,0,.2,1)";

function tocar(raiz: HTMLElement): Animation[] {
  const anims: Animation[] = [];
  const caixa = raiz.getBoundingClientRect();
  const realce = getComputedStyle(raiz).getPropertyValue("--tr-realce").trim() || "rgba(213,183,123,.10)";
  const nos = [...raiz.querySelectorAll<HTMLElement>("[data-tr-no]")];
  if (nos.length > 1) {
    const pts = nos.map((n) => { const r = n.getBoundingClientRect(); return [r.left + r.width / 2 - caixa.left, r.top + r.height / 2 - caixa.top]; });
    const total = INICIO + nos.length * PAUSA + (nos.length - 1) * PASSO + 320;
    const kf: Keyframe[] = [{ transform: `translate(${pts[0][0]}px,${pts[0][1]}px)`, opacity: 0, offset: 0 }];
    let t = INICIO;
    pts.forEach(([x, y], i) => {
      if (i > 0) t += PASSO;
      kf.push({ transform: `translate(${x}px,${y}px)`, opacity: 1, offset: t / total, easing: EASE });
      const chegada = t;
      anims.push(nos[i].animate([{ transform: "scale(1)" }, { transform: "scale(1.55)", offset: 0.35 }, { transform: "scale(1)" }], { duration: 640, delay: chegada, easing: "ease-out" }));
      const etapa = nos[i].closest<HTMLElement>("[data-tr-etapa]") ?? raiz.querySelectorAll<HTMLElement>("[data-tr-etapa]")[i];
      if (etapa) anims.push(etapa.animate([{ backgroundColor: "transparent" }, { backgroundColor: realce, offset: 0.3 }, { backgroundColor: "transparent" }], { duration: 900, delay: chegada, easing: "ease-out" }));
      t += PAUSA; kf.push({ transform: `translate(${x}px,${y}px)`, opacity: 1, offset: t / total });
    });
    kf.push({ transform: `translate(${pts[pts.length - 1][0]}px,${pts[pts.length - 1][1]}px)`, opacity: 0, offset: 1 });
    const sinal = document.createElement("span");
    sinal.className = "tr-sinal"; sinal.setAttribute("aria-hidden", "true");
    raiz.append(sinal);
    const a = sinal.animate(kf, { duration: total, fill: "both" });
    a.finished.then(() => sinal.remove(), () => sinal.remove());
    anims.push(a);
  }
  // cortes: do plano de trás para o da frente, um realce de contorno por vez
  [...raiz.querySelectorAll<SVGElement>("[data-corte]")].forEach((c, i) => {
    anims.push(c.animate([{ stroke: "var(--tr-linha)" }, { stroke: "var(--ouro)", offset: 0.4 }, { stroke: "var(--tr-linha)" }], { duration: 900, delay: INICIO + i * 520, easing: EASE }));
  });
  const alvo = raiz.querySelector<SVGElement>("[data-corte-alvo]");
  if (alvo) anims.push(alvo.animate([{ opacity: 0.25 }, { opacity: 1 }], { duration: 700, delay: INICIO + 2 * 520 + 200, easing: EASE, fill: "backwards" }));
  return anims;
}

export function montarTrilhas(raizes: HTMLElement[], { pref }: { pref: Movimento }): () => void {
  const red = matchMedia("(prefers-reduced-motion: reduce)");
  if (!raizes.length || red.matches || pref.pausado() || typeof IntersectionObserver !== "function" || typeof Element.prototype.animate !== "function") return () => {};
  let anims: Animation[] = [], fim = false;
  const parar = () => {
    if (fim) return; fim = true;
    io.disconnect(); mo.disconnect(); red.removeEventListener("change", parar); removeEventListener("pagehide", parar);
    anims.forEach((a) => a.cancel()); anims = [];
    raizes.forEach((r) => r.querySelectorAll(".tr-sinal").forEach((s) => s.remove()));
  };
  const io = new IntersectionObserver((es) => {
    for (const e of es) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      anims.push(...tocar(e.target as HTMLElement));
    }
  }, { threshold: 0.55 });
  const mo = new MutationObserver(() => { if (pref.pausado()) parar(); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-movimento"] });
  red.addEventListener("change", parar); addEventListener("pagehide", parar);
  raizes.forEach((r) => io.observe(r));
  return parar;
}
