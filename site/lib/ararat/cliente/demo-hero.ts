import type { Movimento } from "./movimento";
import { montarCapitulos } from "./demo-capitulos";

const curva = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};

export function montarDemoHero(raiz: HTMLElement, { pref }: { pref: Movimento }): () => void {
  const reduzido = matchMedia("(prefers-reduced-motion: reduce)");
  const botoes = [...raiz.querySelectorAll<HTMLButtonElement>("[data-etapa]")];
  const controles = raiz.querySelector<HTMLElement>(".dh-controles")!;
  const camada = raiz.querySelector<HTMLButtonElement>(".dh-camada")!;
  const estado = raiz.querySelector<HTMLElement>("[data-estado-hero]")!;
  const plano = raiz.querySelector<SVGElement>("[data-plano]")!;
  const glandula = raiz.querySelector<SVGElement>("[data-glandula]")!;
  const traco = raiz.querySelector<SVGElement>("[data-contorno]")!;
  const imagem = raiz.querySelector<SVGElement>("[data-enquadramento]")!;
  const cursor = raiz.querySelector<SVGElement>(".dh-cursor")!;
  const escuta = new AbortController();
  const { signal } = escuta;
  let visivel = false, videoAtivo = false, quadro = 0, anterior = 0, tempo = 0, etapa = -1;

  function desenhar(s: number, mostrar?: boolean) {
    const i = Math.floor(s / 3);
    if (etapa !== i) {
      etapa = i;
      estado.textContent = botoes[i].dataset.etapa!;
      botoes.forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
    }
    // O repouso final coincide com o pôster inicial. Só o plano central recebe o contorno.
    const abertura = curva(s / .55);
    const viewer = 1 - abertura + curva((s - 6) / .6);
    const vizinho = s < .65 || s >= 2.35 ? 0 : s < 1.05 ? -1 : s < 1.45 ? -2 : s < 1.9 ? -1 : 1;
    plano.setAttribute("transform", `translate(0 ${vizinho * 7})`);
    glandula.setAttribute("transform", `translate(160 125) scale(${1 + vizinho * .08} ${1 + vizinho * .12}) translate(-160 -125)`);
    imagem.setAttribute("transform", `translate(${60 - 36 * viewer} 10) translate(160 120) scale(${1.1 - .1 * viewer}) translate(-160 -120)`);
    const ligada = mostrar ?? (s < 9.65 || s >= 10.95);
    const linha = ligada ? 1 - abertura + curva((s - 3) / 1.5) : 0;
    traco.style.strokeDashoffset = String(1 - linha);
    raiz.style.setProperty("--viewer", String(viewer));
    camada.disabled = viewer < 1;
    camada.setAttribute("aria-pressed", String(ligada));
    const gesto = 1 - abertura + curva((s - 9) / .55);
    const clique = Math.max(0, 1 - Math.min(Math.abs(s - 9.65), Math.abs(s - 10.95)) / .16);
    cursor.style.opacity = String(gesto);
    cursor.style.transform = `translate(${(gesto - 1) * 48}px, ${(1 - gesto) * 32}px) scale(${1 - clique * .2})`;
  }

  function animar(agora: number) {
    if (anterior) tempo = (tempo + agora - anterior) % 12000;
    anterior = agora;
    desenhar(tempo / 1000);
    quadro = requestAnimationFrame(animar);
  }

  function sincronizar() {
    const ativo = visivel && !videoAtivo && !document.hidden && !pref.pausado() && !reduzido.matches && document.activeElement !== camada;
    raiz.dataset.loop = ativo ? "ativo" : "pausado";
    if (ativo && !quadro) quadro = requestAnimationFrame(animar);
    if (!ativo) {
      cancelAnimationFrame(quadro);
      anterior = quadro = 0;
    }
  }

  function selecionar(i: number, mostrar?: boolean) {
    if (!reduzido.matches) pref.definir(true);
    tempo = [2450, 5000, 8000, 11500][i];
    desenhar(tempo / 1000, mostrar);
  }

  function configurar() {
    if (reduzido.matches) {
      pref.remover("demo-hero");
      tempo = 0;
      desenhar(11.5);
    } else pref.registrar("demo-hero", sincronizar);
    sincronizar();
  }

  controles.hidden = false;
  botoes.forEach((b, i) => b.addEventListener("click", () => selecionar(i), { signal }));
  camada.addEventListener("click", () => selecionar(3, camada.getAttribute("aria-pressed") !== "true"), { signal });
  camada.addEventListener("focus", sincronizar, { signal });
  camada.addEventListener("blur", sincronizar, { signal });
  reduzido.addEventListener("change", configurar, { signal });
  document.addEventListener("visibilitychange", sincronizar, { signal });
  const observador = new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting;
    sincronizar();
  });
  observador.observe(raiz);
  configurar();
  const demo = document.querySelector<HTMLElement>("[data-capitulos]");
  const desmontar = demo && montarCapitulos(demo, pref, (ativo) => {
    videoAtivo = ativo;
    sincronizar();
  });

  return () => {
    desmontar?.();
    observador.disconnect();
    escuta.abort();
    cancelAnimationFrame(quadro);
    pref.remover("demo-hero");
    delete raiz.dataset.loop;
    desenhar(11.5);
    camada.disabled = controles.hidden = true;
  };
}
