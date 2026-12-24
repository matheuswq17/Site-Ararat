import type { Movimento } from "./movimento";

export function montarCapitulos(raiz: HTMLElement, pref: Movimento, ocupar: (ativo: boolean) => void) {
  const elemento = raiz.querySelector("video");
  if (!elemento) return;
  const video = elemento;
  const tela = raiz.querySelector<HTMLElement>(".inicio-tela")!;
  const barra = raiz.querySelector<HTMLElement>(".inicio-progresso")!;
  const comando = raiz.querySelector<HTMLButtonElement>("[data-sequencia]")!;
  const pausaTrecho = raiz.querySelector<HTMLButtonElement>("[data-pausar-trecho]")!;
  const erro = raiz.querySelector<HTMLElement>('[role="status"]')!;
  const capitulos = [...raiz.querySelectorAll<HTMLElement>("article")].map((el) => ({
    el, botao: el.querySelector("button")!, texto: el.querySelector("div")!,
    inicio: Number(el.dataset.inicio), duracao: Number(el.dataset.duracao),
  }));
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)");
  const escuta = new AbortController();
  const { signal } = escuta;
  const ancora = () => capitulos.findIndex(({ el }) => "#" + el.id === location.hash);
  let atual = ancora() >= 0 ? ancora() : 2;
  let manual = ancora() >= 0, parado = reduzido.matches, fim = false;
  let visivel = false, carregado = false, falhou = false, quadro = 0, pedido = 0;

  function rotulo() {
    pausaTrecho.hidden = falhou || !manual || reduzido.matches;
    pausaTrecho.textContent = parado || pref.pausado() ? comando.dataset.tocar! : pausaTrecho.dataset.pausar!;
    comando.textContent = reduzido.matches
      ? (parado || pref.pausado() ? comando.dataset.tocar! : comando.dataset.pausar!)
      : (manual || parado || pref.pausado() ? comando.dataset.retomar! : comando.dataset.pausar!);
  }

  function apresentar() {
    capitulos.forEach(({ botao, texto }, i) => {
      botao.hidden = false;
      botao.setAttribute("aria-expanded", String(i === atual));
      texto.hidden = i !== atual;
    });
    rotulo();
  }

  function progredir() {
    const { inicio, duracao } = capitulos[atual];
    const fracao = Math.min(1, Math.max(0, (video.currentTime - inicio) / duracao));
    barra.style.transform = `scaleX(${fracao})`;
    if (fracao === 1) {
      if (manual || reduzido.matches) {
        parado = fim = true;
        sincronizar();
      } else selecionar((atual + 1) % capitulos.length, false);
    } else quadro = requestAnimationFrame(progredir);
  }

  function sincronizar() {
    const id = ++pedido;
    cancelAnimationFrame(quadro);
    rotulo();
    const tocar = carregado && !falhou && !parado && !pref.pausado() && visivel && !document.hidden;
    ocupar(tocar);
    if (!tocar) {
      video.pause();
      return;
    }
    video.muted = true;
    video.play().then(() => {
      if (id === pedido) quadro = requestAnimationFrame(progredir);
    }).catch(() => {
      if (id !== pedido) return;
      parado = true;
      sincronizar();
    });
  }

  function posicionar() {
    barra.style.transform = "scaleX(0)";
    if (carregado && !falhou) video.currentTime = capitulos[atual].inicio;
  }

  function selecionar(i: number, escolha: boolean) {
    atual = i;
    manual = escolha;
    fim = false;
    if (escolha) parado = reduzido.matches;
    apresentar();
    posicionar();
    sincronizar();
  }

  function carregar() {
    if (carregado || falhou) return;
    carregado = true;
    video.muted = true;
    video.src = video.dataset.src!;
    posicionar();
    sincronizar();
  }

  function preferencia() {
    parado = reduzido.matches;
    if (reduzido.matches) {
      pref.remover("capitulos-home");
      posicionar();
    } else pref.registrar("capitulos-home", atualizar);
    sincronizar();
  }

  function atualizar() {
    if (!pref.pausado() && visivel) carregar();
    sincronizar();
  }

  capitulos.forEach(({ botao, texto }, i) => {
    botao.addEventListener("click", () => {
      carregar();
      selecionar(i, true);
    }, { signal });
    // Nunca recolher automaticamente o painel que contém o foco.
    texto.addEventListener("focusin", () => { manual = true; rotulo(); }, { signal });
  });
  pausaTrecho.addEventListener("click", () => {
    parado = !(parado || pref.pausado());
    if (fim) posicionar();
    fim = false;
    if (pref.pausado()) pref.definir(false);
    sincronizar();
  }, { signal });
  comando.addEventListener("click", () => {
    carregar();
    if (pref.pausado() || parado || (manual && !reduzido.matches)) {
      if (fim) posicionar();
      fim = parado = false;
      manual = reduzido.matches;
      if (pref.pausado()) pref.definir(false);
    } else parado = true;
    sincronizar();
  }, { signal });
  video.addEventListener("seeked", () => { tela.dataset.pronto = ""; }, { signal });
  video.addEventListener("error", () => {
    falhou = true;
    delete tela.dataset.pronto;
    erro.hidden = false;
    comando.hidden = true;
    sincronizar();
  }, { signal });
  window.addEventListener("hashchange", () => {
    const i = ancora();
    if (i >= 0) selecionar(i, true);
  }, { signal });
  reduzido.addEventListener("change", preferencia, { signal });
  document.addEventListener("visibilitychange", sincronizar, { signal });
  const proximidade = new IntersectionObserver(([entrada]) => {
    if (!entrada.isIntersecting) return;
    proximidade.disconnect();
    if ((!reduzido.matches && !pref.pausado()) || manual) carregar();
  });
  const observador = new IntersectionObserver(([entrada]) => {
    visivel = entrada.intersectionRatio >= .55;
    if (visivel && !reduzido.matches && !pref.pausado()) carregar();
    sincronizar();
  }, { threshold: [0, .55] });
  proximidade.observe(tela);
  observador.observe(tela);
  preferencia();
  raiz.dataset.interativo = "";
  comando.hidden = false;
  apresentar();

  return () => {
    pedido++;
    escuta.abort();
    proximidade.disconnect();
    observador.disconnect();
    cancelAnimationFrame(quadro);
    pref.remover("capitulos-home");
    video.pause();
    video.removeAttribute("src");
    video.load();
    delete tela.dataset.pronto;
    delete raiz.dataset.interativo;
    capitulos.forEach(({ botao, texto }) => { botao.hidden = true; texto.hidden = false; });
    pausaTrecho.hidden = comando.hidden = true;
  };
}
