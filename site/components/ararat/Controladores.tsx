"use client";

import { useEffect, useLayoutEffect } from "react";
import { conteudo, type Idioma } from "@/lib/ararat/conteudo";
import { PACOTES } from "@/lib/ararat/midia";
import { iniciarMovimento, movimento } from "@/lib/ararat/cliente/movimento";
import { montarAbas, montarAncoraDeLeitura, montarE2, montarIdiomas, montarMenu } from "@/lib/ararat/cliente/comum";
import { montarDemoHero } from "@/lib/ararat/cliente/demo-hero";
import { montarCamadas } from "@/lib/ararat/cliente/camadas";
import { acompanharDensidade, ancoraDaCarga, espiarRestauracao, montarCaso, reposicionarAncora } from "@/lib/ararat/cliente/caso";
import { montarEntradas } from "@/lib/ararat/cliente/entradas";
import { montarEsquema } from "@/lib/ararat/cliente/esquema";
import { montarFluxo } from "@/lib/ararat/cliente/fluxo";
import { montarTrilhas } from "@/lib/ararat/cliente/trilha";
import { montarControleRevisao, montarTextos, prepararEntrada } from "@/lib/ararat/cliente/textos";
import { montarDemo } from "@/lib/ararat/cliente/demo";
import { montarVideo } from "@/lib/ararat/cliente/video";
import { montarFundoVideo } from "@/lib/ararat/cliente/fundo-video";
import { montarNavegacao } from "@/lib/ararat/cliente/navegacao";
import { montarBios } from "@/lib/ararat/cliente/bio";
import { montarContato } from "@/lib/ararat/cliente/contato";
import { parametro } from "@/lib/ararat/cliente/externo";

type Modulo = "abertura" | "prostata" | "caso" | "demo" | "bio" | "e2" | "contato";

/**
 * Liga o comportamento do lado do cliente de UMA página e devolve tudo no desmonte (navegação entre páginas,
 * Fast Refresh, StrictMode): cada controlador tem destroy(), e nenhum observador, ouvinte, timer, rAF ou registro de
 * pausa sobrevive à página. Os módulos do Motion são carregados de public/ sem alteração.
 */
export function Controladores({ idioma, modulos }: { idioma: Idioma; modulos: Modulo[]; revisao: boolean }) {
  const chave = modulos.join(",");
  // títulos por linhas (candidato privado): na navegação no app, segura o h1 antes da 1ª pintura da página nova, como
  // o <head> faz na carga do documento (textos.ts)
  useLayoutEffect(() => { prepararEntrada({ pref: movimento, restaurando: espiarRestauracao() }); }, [idioma, chave]);
  useEffect(() => {
    const x = conteudo(idioma).extra;
    // restauração (voltar/avançar, recarga, travessia no app): lida ANTES de o palco consumir o sinal
    const restaurando = espiarRestauracao();
    // âncora que o navegador já posicionou: a montagem abaixo pode deslocá-la; reposicionada no fim (ver caso.ts)
    const ancora = ancoraDaCarga();
    iniciarMovimento([x.pausar, x.retomar]);
    const desfazer: Array<() => void> = [montarMenu(), montarNavegacao(), montarIdiomas(), acompanharDensidade(), montarAncoraDeLeitura()];
    const tem = (m: Modulo) => chave.split(",").includes(m);

    // revisão privada, só para teste do adaptador: ?camadas=fade usa o caminho com fade da experiência anterior;
    // ?camadas=duplo põe um 2º bloco igual na página (duas instâncias independentes)
    const blocos = [...document.querySelectorAll<HTMLElement>("main [data-saidas]")];
    const modoTeste = parametro("camadas");
    if (blocos.length && (modoTeste === "fade" || modoTeste === "duplo")) {
      blocos.forEach((b) => b.removeAttribute("data-troca-imediata"));
      if (modoTeste === "duplo") {
        const c = blocos[0].cloneNode(true) as HTMLElement;
        c.dataset.clone = "1";
        c.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));
        blocos[0].after(c); blocos.push(c);
        desfazer.push(() => c.remove());
      }
    }

    desfazer.push(montarAbas(document.querySelector("main") ?? document));
    if (tem("prostata") && blocos.length) desfazer.push(montarCamadas(blocos, { pref: movimento, url: PACOTES.saidasCaso }));
    const grade = document.querySelector<HTMLElement>("[data-atlas]");
    if (tem("caso") && grade) desfazer.push(montarCaso(grade));
    const hero = document.querySelector<HTMLElement>("[data-demo-hero]");
    if (tem("abertura") && hero) desfazer.push(montarDemoHero(hero, { pref: movimento }));
    const demo = document.querySelector<HTMLElement>("[data-demo-raiz]");
    if (tem("demo") && demo && demo.querySelector("dialog")) desfazer.push(montarDemo(demo, { pref: movimento }));
    // vídeo "Hub e Viewer em ação": só existe no HTML quando liberado para a variante (videoDisponivel)
    const video = document.querySelector<HTMLElement>("[data-video-demo]");
    if (video) desfazer.push(montarVideo(video, { pref: movimento }));
    const fundo = document.querySelector<HTMLElement>("[data-video-fundo]");
    if (fundo) desfazer.push(montarFundoVideo(fundo, { pref: movimento }));
    if (tem("bio")) desfazer.push(montarBios());
    if (tem("contato")) desfazer.push(montarContato(idioma));
    const esquema = document.querySelector<HTMLElement>(".esquema");
    if (esquema) desfazer.push(montarEsquema(esquema, { pref: movimento, restaurando }));
    const fluxo = document.querySelector<HTMLElement>("[data-fluxo]");
    if (fluxo) desfazer.push(montarFluxo(fluxo, { pref: movimento, restaurando }));
    const trilhas = [...document.querySelectorAll<HTMLElement>("[data-trilha]")];
    if (trilhas.length) desfazer.push(montarTrilhas(trilhas, { pref: movimento }));
    // movimento editorial: atual (padrão) ou candidato da rodada de 16/10 — só na revisão privada
    // (?editorial=atual|candidato, guardado na aba). Na pública parametro() é null e fica o atual.
    let editorial = parametro("editorial");
    try {
      if (editorial === "atual" || editorial === "candidato") sessionStorage.setItem("ararat:editorial-versao", editorial);
      else if (document.documentElement.dataset.revisao === "1") editorial = sessionStorage.getItem("ararat:editorial-versao");
    } catch { /* sem armazenamento */ }
    if (document.documentElement.dataset.texto === "gsap") {
      // títulos por linhas (candidato privado ?texto=gsap): substitui as entradas editoriais e a E2 nos mesmos títulos
      let parar = montarTextos({ pref: movimento, restaurando });
      const repetir = () => {
        parar(); scrollTo({ top: 0, behavior: "instant" });
        document.documentElement.dataset.textoEntrada = "h1";
        requestAnimationFrame(() => { parar = montarTextos({ pref: movimento, restaurando: false, forcar: true }); });
      };
      desfazer.push(() => parar(), montarControleRevisao(repetir));
    } else if (tem("abertura") && editorial === "candidato") desfazer.push(montarEntradas({ pref: movimento, restaurando }));
    else if (tem("e2")) desfazer.push(montarE2()); // E2 e o candidato animam o mesmo título: nunca juntos
    reposicionarAncora(ancora);

    return () => { desfazer.splice(0).reverse().forEach((f) => { try { f(); } catch { /* já desfeito */ } }); };
  }, [idioma, chave]);
  return null;
}
