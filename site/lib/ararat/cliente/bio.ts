import { consumirTravessia } from "./transicao";

/* Empresa — biografia em janela acessível. Sem JS, cada cartão é um link para a página da pessoa (rota própria).
 * Com JS: o link abre o <dialog> modal da pessoa; foco inicial no Fechar, Tab/Shift+Tab presos na janela, Esc ou
 * Fechar fecham, clique fora fecha, e o foco volta ao cartão. A barra do Fechar fica fora da área que rola.
 * Ctrl/⌘/Shift/botão do meio: abre a página da pessoa (nova aba), como um link comum.
 * Histórico (E09): abrir cria UMA entrada na mesma URL, sem a âncora (estado do Next preservado pelo roteador), para o
 * primeiro Voltar só fechar a ficha. Fechar, Esc e clique fora consomem essa entrada na hora com history.back().
 * O popstate que só fecha (ou só consome) a ficha zera o sinal de travessia de transicao.ts: a próxima página entra com
 * a transição normal. Avançar até a entrada da ficha não a reabre.
 * Saída (E15): o histórico é decidido no ato (consumir) e o efeito visual corre depois (sair → encerrar). Até encerrar, o
 * <dialog> segue modal: foco dentro e fundo inerte. Sem transição (movimento reduzido, pausa), encerra na mesma hora. */
export function montarBios(raiz: ParentNode = document): () => void {
  const desfazer: Array<() => void> = [];
  let origem: HTMLElement | null = null;
  let naTela: HTMLDialogElement | null = null; // ficha visível, inclusive durante a saída
  let aberta: HTMLDialogElement | null = null; // ficha com entrada própria no histórico
  let voltando = false, pendente: (() => void) | null = null; // history.back() pedido por nós, ainda sem popstate
  let limite = 0;
  const caminho = location.pathname;

  const consumir = () => {
    pendente = null;
    if (aberta) { aberta = null; voltando = true; history.back(); }
  };
  const encerrar = () => {
    const d = naTela; if (!d) return;
    naTela = null; clearTimeout(limite); limite = 0;
    if (d.open) d.close();
    delete d.dataset.saindo;
    const o = origem; origem = null; if (o?.isConnected) o.focus({ preventScroll: true });
  };
  const sair = () => {
    const d = naTela; if (!d || d.dataset.saindo !== undefined) return;
    d.dataset.saindo = "";
    const efeitos = d.getAnimations();
    if (!efeitos.length) { encerrar(); return; }
    // termina com o efeito, mesmo cancelado; o limite cobre a aba em segundo plano, onde as animações não avançam
    const este = limite = window.setTimeout(encerrar, 300);
    void Promise.allSettled(efeitos.map((x) => x.finished)).then(() => { if (limite === este) encerrar(); });
  };
  const fecharFicha = () => { consumir(); sair(); };

  const onPop = () => {
    voltando = false;
    if (aberta) { aberta = null; sair(); }
    if (location.pathname === caminho) consumirTravessia(); // continua nesta página (ficha): nada a atravessar
    const p = pendente; pendente = null; p?.();
  };
  const onTab = (e: KeyboardEvent) => {
    if (e.key !== "Tab" || !naTela) return;
    const f = [...naTela.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])')];
    const i = f.indexOf(document.activeElement as HTMLElement);
    e.preventDefault();
    f[i < 0 ? 0 : (i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
  };
  addEventListener("popstate", onPop); document.addEventListener("keydown", onTab);
  // só entra na ordem do Tab quando o texto transborda (setas, Page Down e espaço rolam)
  const transborda = new ResizeObserver((es) => es.forEach(({ target: g }) => {
    if (g.scrollHeight > g.clientHeight) g.setAttribute("tabindex", "0"); else g.removeAttribute("tabindex");
  }));
  desfazer.push(() => { removeEventListener("popstate", onPop); document.removeEventListener("keydown", onTab); transborda.disconnect(); });

  raiz.querySelectorAll<HTMLAnchorElement>("[data-bio]").forEach((a) => {
    const dlg = document.querySelector<HTMLDialogElement>(`[data-bio-dlg="${a.dataset.bio}"]`);
    if (!dlg || typeof dlg.showModal !== "function") return;
    const fechar = dlg.querySelector<HTMLButtonElement>("[data-bio-fechar]")!;
    const grade = dlg.querySelector<HTMLElement>(".bio-grade")!;
    a.setAttribute("aria-haspopup", "dialog");
    transborda.observe(grade);
    const onA = (e: MouseEvent) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      encerrar(); // outra ficha ainda saindo: termina já
      origem = a;
      const empurrar = () => {
        // a âncora de leitura (#equipe) sai do endereço antes, como em montarAncoraDeLeitura: entre duas entradas com
        // #âncora o Chromium leva a página de volta à âncora e tira o foco do cartão
        if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
        history.pushState({ araratBio: a.dataset.bio }, ""); aberta = dlg;
      };
      if (voltando) pendente = empurrar; else empurrar();
      naTela = dlg;
      dlg.showModal();
      grade.scrollTo(0, 0);
      fechar.focus();
    };
    // clique real no fundo: apertar e soltar fora (selecionar texto e soltar no fundo não fecha)
    let apertouFora = false;
    const onAperta = (e: PointerEvent) => { apertouFora = e.target === dlg; };
    const onFora = (e: MouseEvent) => { if (e.target === dlg && apertouFora) fecharFicha(); };
    const onCancel = (e: Event) => { e.preventDefault(); fecharFicha(); }; // Esc e gesto de voltar do sistema
    const onClose = () => { if (naTela === dlg && !dlg.open) { consumir(); encerrar(); } }; // o navegador fechou sozinho
    a.addEventListener("click", onA); fechar.addEventListener("click", fecharFicha);
    dlg.addEventListener("pointerdown", onAperta); dlg.addEventListener("click", onFora);
    dlg.addEventListener("cancel", onCancel); dlg.addEventListener("close", onClose);
    desfazer.push(() => {
      a.removeEventListener("click", onA); fechar.removeEventListener("click", fecharFicha);
      dlg.removeEventListener("pointerdown", onAperta); dlg.removeEventListener("click", onFora);
      dlg.removeEventListener("cancel", onCancel); dlg.removeEventListener("close", onClose);
      a.removeAttribute("aria-haspopup");
    });
  });
  // saída da página: fecha sem history.back() e sem devolver o foco a um cartão antigo
  desfazer.push(() => { aberta = null; pendente = null; origem = null; encerrar(); });
  (window as unknown as { __bio: unknown }).__bio = { abertos: () => [...document.querySelectorAll("dialog[open]")].map((d) => d.id) };
  return () => desfazer.splice(0).forEach((f) => f());
}
