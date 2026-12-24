/* Home: revelação breve, uma vez, do fluxo Receber → Documentar (rascunho Figma "melhorias visuais", 23/12/2026).
 * O CSS mostra tudo pronto; aqui só se esconde o fluxo enquanto ele está abaixo da janela. Sem JS, com movimento
 * reduzido, pausa, âncora, restauração, falha ou atraso do observador, o fluxo fica completo e parado. Uma vez por aba. */
import type { Movimento } from "./movimento";
import { PRAZO_OBSERVADOR } from "./entradas";

export function montarFluxo(ol: HTMLElement, { pref, restaurando }: { pref: Movimento; restaurando: boolean }): () => void {
  const red = matchMedia("(prefers-reduced-motion: reduce)"), chave = "ararat:fluxo-visto:" + location.pathname;
  let visto = false; try { visto = sessionStorage.getItem(chave) === "1"; } catch { /* sem armazenamento */ }
  if (visto || red.matches || pref.pausado() || restaurando || location.hash || typeof IntersectionObserver !== "function"
    || ol.getBoundingClientRect().top <= innerHeight) return () => {};

  let fim = false, prazo = 0, saida = 0;
  const concluir = () => {
    if (fim) return; fim = true;
    clearTimeout(prazo); clearTimeout(saida); io.disconnect(); mo.disconnect();
    red.removeEventListener("change", concluir); removeEventListener("pagehide", concluir);
    ol.removeAttribute("data-revela");
  };
  const io = new IntersectionObserver((entradas) => {
    clearTimeout(prazo); // houve resposta: o observador funciona
    if (!entradas[entradas.length - 1]?.isIntersecting) return;
    io.disconnect();
    try { sessionStorage.setItem(chave, "1"); } catch { /* sem armazenamento */ }
    ol.dataset.revela = "ok";
    saida = window.setTimeout(concluir, 1200); // 4 passos × 110 ms + 360 ms, com folga
  }, { threshold: 0.6 });
  const mo = new MutationObserver(() => { if (pref.pausado()) concluir(); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-movimento"] });
  red.addEventListener("change", concluir); addEventListener("pagehide", concluir);
  ol.dataset.revela = "";
  io.observe(ol);
  prazo = window.setTimeout(concluir, PRAZO_OBSERVADOR);
  return concluir;
}
