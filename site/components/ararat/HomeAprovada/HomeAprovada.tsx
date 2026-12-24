"use client";

import { useEffect, useRef } from "react";
import type { Idioma } from "@/lib/ararat/conteudo";
import { textosHomeAprovada } from "@/lib/ararat/conteudo/home-aprovada";
import { href, ROTAS } from "@/lib/ararat/rotas";
import { montarHome } from "./montarHome.mjs";
import "./home-aprovada.css";

/** Home aprovada (pacote ARARAT-Home-Aprovada, 24/12/2026), integrada fielmente: mesma marcação, classes, ids e
 *  movimento do HomeAprovadaPT.tsx do pacote. Mudanças: textos e links internos por idioma e um seletor de idioma
 *  discreto no cabeçalho e no rodapé (fora do <nav>, que o movimento lê por âncora). */
const IDIOMAS: Idioma[] = ["en", "pt", "es"];
const EQUIPE = ["matheus", "miguel", "rodrigo", "hartmann", "victor"] as const;
const NOMES: Record<(typeof EQUIPE)[number], string> = {
  matheus: "Matheus Xavier Silva de Toledo", miguel: "Miguel", rodrigo: "Rodrigo Gobbo", hartmann: "Luiz G. Hartmann", victor: "Victor Arthur Ohannesian",
};
const A = "/ararat/home-aprovada/";

function SeletorIdioma({ idioma, rotulo }: { idioma: Idioma; rotulo: string }) {
  return (
    <div className="home-idiomas" role="group" aria-label={rotulo}>
      {IDIOMAS.map((l) => <a key={l} href={ROTAS.home[l]} hrefLang={l} lang={l} aria-current={l === idioma ? "true" : undefined}>{l.toUpperCase()}</a>)}
    </div>
  );
}

export default function HomeAprovada({ idioma }: { idioma: Idioma }) {
  const t = textosHomeAprovada[idioma];
  const raiz = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = raiz.current;
    if (el) return montarHome(el, t.canvas);
  }, [t]);
  const links = [href("platform", idioma, "receber"), href("prostate", idioma), href("platform", idioma, "revisar")];
  return (
    <div data-home-aprovada="" ref={raiz}>

<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style={{ position: "absolute" }} aria-hidden="true"><defs>
<symbol id="arr" viewBox="0 0 24 24"><path d="M3 12h17m-7-7 7 7-7 7"/></symbol>
<symbol id="away" viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></symbol>
<symbol id="plus" viewBox="0 0 24 24"><path d="M3 12h18M12 3v18"/></symbol>
<symbol id="eye" viewBox="0 0 24 24"><path d="M1 12Q12-3 23 12Q12 27 1 12Z"/><circle cx="12" cy="12" r="3.4"/></symbol>
</defs></svg>
<a className="skip" href="#inicio">{t.pular}</a>
<header><div className="nav">
<a href="#inicio" className="brand"><img alt="ARARAT" src={A + "ararat.svg"} /></a>
<nav id="links"><a href="#plataforma">{t.nav.plataforma}</a><a href="#solucoes">{t.nav.solucoes}</a><a href="#evidencias">{t.nav.evidencias}</a><a href="#empresa">{t.nav.empresa}</a></nav>
<SeletorIdioma idioma={idioma} rotulo={t.idiomas} />
<button className="btn contact">{t.faleConosco} <svg><use href="#away"/></svg></button><button className="menu round" aria-label={t.canvas.abrirMenu} aria-expanded="false" aria-controls="links"><i></i><i></i></button>
</div></header>
<main id="inicio">
<section className="first wrap">
<div className="opening">
<div className="intro">
<h1>{t.h1}</h1>
<div className="hair"></div>
<p>{t.intro}</p>
<div className="actions"><a href="#demonstracao" className="btn">{t.verComo} <svg className="down"><use href="#arr"/></svg></a><a className="textlink" href="#solucoes">{t.rmProstata} <svg><use href="#arr"/></svg></a></div>
</div>
<div className="artifact">
<div className="visual"><canvas id="hero" width="800" height="700" role="img" aria-label={t.heroAria}></canvas></div>
<div className="artbar"><div className="caption"><span id="phase">{t.fases[0]}</span><small>{t.esquema}</small></div><div className="timeline" aria-label={t.etapasAria}>{t.fases.map((f) => <button key={f} aria-label={f}></button>)}</div><button id="pauseHero" className="round pause" aria-label={t.pausarAnimacao}></button></div>
</div></div>
<div className="status"><a href="#prostata"><b>{t.rmProstata}</b> <span>{t.validacao}</span></a><a href="#tireoide"><b>{t.tireoide}</b> <span>{t.desenv}</span></a></div>
</section>
<section className="light workstation" id="demonstracao">
<div className="wrap">
<div className="split lift"><div><div className="tag">{t.viewerTag}</div><h2>{t.viewerH2[0]}<br />{t.viewerH2[1]}</h2></div><div className="context"><p>{t.viewerTexto}</p><div className="inrow"><button className="btn black" id="mask" aria-pressed="true"><svg><use href="#eye"/></svg><span>{t.ocultar}</span></button><button id="pauseDesk" className="round pause" aria-label={t.pausarDemo}></button></div></div></div>
<div className="work lift">
<img src={A + "monitor.png"} alt={t.monitorAlt} />
<div className="monitor"><canvas id="desk" width="1080" height="600" role="img" aria-label={t.deskAria}></canvas></div></div>
<div className="below"><span>{t.simulacao}</span><a className="textlink" href={href("platform", idioma, "video")}>{t.gravacao} <svg><use href="#away"/></svg></a></div>
</div></section>
<section id="plataforma" className="wrap space">
<div className="split lift"><div><div className="tag">{t.platTag}</div><h2>{t.platH2}</h2></div><p className="context">{t.platTexto}</p></div>
<div className="chapters lift">
<div className="display"><canvas id="product" role="img" width="980" height="698" aria-label={t.productAria}></canvas><div className="readout"><small>{t.demoIlustrativa}</small><button id="pauseProduct" className="pause round" aria-label={t.pausarSequencia}></button></div></div>
<div className="items">
{t.capitulos.map((c, i) => (
<article key={c.nome} className={i === 2 ? "on" : undefined}><button className="choice" aria-expanded={i === 2} aria-controls={"txt" + i}><small>{"0" + (i + 1)}</small> {c.nome}<svg><use href="#plus"/></svg></button><div className="fold" id={"txt" + i}><div><p>{c.texto}</p><a href={links[i]} className="textlink">{c.link} <svg><use href="#away"/></svg></a></div></div></article>
))}
</div></div></section>
<section className="wrap space sol" id="solucoes">
<div className="tag">{t.solTag}</div><h2 className="lift">{t.solH2}</h2>
<details id="prostata"><summary><canvas width="172" height="132" aria-hidden="true"></canvas><h3>{t.rmProstata}</h3><span>{t.validacao}</span><svg><use href="#plus"/></svg></summary>
<div className="detail"><p>{t.prostataTexto}</p><a className="textlink" href={href("prostate", idioma)}>{t.prostataLink} <svg><use href="#away"/></svg></a></div></details>
<details id="tireoide"><summary><canvas width="172" height="132" aria-hidden="true"></canvas><h3>{t.tireoide}</h3><span>{t.desenv}</span><svg><use href="#plus"/></svg></summary>
<div className="detail"><p>{t.tireoideTexto}</p><a className="textlink" href={href("thyroid", idioma)}>{t.tireoideLink} <svg><use href="#away"/></svg></a></div></details>
</section>
<section id="evidencias" className="light"><div className="wrap space">
<div className="tag">{t.evidTag}</div>
<div className="evid lift"><div><h2>{t.evidH2}</h2><a href={href("evidence", idioma)} className="textlink">{t.evidTodas} <svg><use href="#away"/></svg></a></div>
<div><div className="tag">Clinical Radiology　/　2026</div><h3>{t.estudoTitulo}</h3><p>{t.estudoTexto}</p>
<p><strong>{t.limiteRotulo}</strong><br />{t.limiteTexto}</p>
<a className="textlink" href="https://doi.org/10.1016/j.crad.2026.107417" target="_blank" rel="noopener">{t.lerArtigo} <svg><use href="#away"/></svg></a></div></div>
</div></section>
<section id="empresa" className="light"><div className="wrap space">
<div className="tag">{t.empTag}</div><div className="peopleTop lift"><h2>{t.empH2}</h2><a href={href("company", idioma)} className="textlink">{t.sobre} <svg><use href="#away"/></svg></a></div>
<div className="portraits lift">
{EQUIPE.map((id) => <a key={id} href={href(`pessoa:${id}`, idioma)}><img alt="" src={A + id + ".webp"} /><h4>{NOMES[id]}</h4><p>{t.cargos[id]}</p></a>)}
</div></div></section>
<section className="mount"><canvas id="mountain" aria-hidden="true"></canvas><div className="wrap lift"><h2>{t.conversar}</h2><button className="btn contact">{t.faleArarat} <svg><use href="#away"/></svg></button></div><button className="pause round" id="pauseMount" aria-label={t.pausarMontanha}></button></section>
</main>
<footer className="wrap"><a href="#inicio" className="brand"><img alt="ARARAT" src={A + "ararat.svg"} /></a><div><a href="#plataforma">{t.nav.plataforma}</a><a href="#solucoes">{t.nav.solucoes}</a><a href="#evidencias">{t.nav.evidencias}</a><a href="#empresa">{t.nav.empresa}</a><button className="contact">{t.contato}</button><SeletorIdioma idioma={idioma} rotulo={t.idiomas} /></div><a className="round" href="#inicio" aria-label={t.voltarInicio}><svg className="up"><use href="#arr"/></svg></a></footer>
<dialog id="contact"><button className="close round" aria-label={t.fecharContato}>×</button><iframe loading="lazy" sandbox="allow-scripts allow-forms" title={t.faleArarat} src={A + t.contatoArquivo}></iframe></dialog>
    </div>
  );
}
