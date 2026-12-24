import { MARCA_HORIZONTAL } from "@/lib/ararat/marca";
import type { ReactNode } from "react";
import { conteudo, IDIOMAS, type Idioma } from "@/lib/ararat/conteudo";
import { contato } from "@/lib/ararat/conteudo/contato";
import { href, secaoDaPagina, type Pagina } from "@/lib/ararat/rotas";
import { REVISAO_PRIVADA, SITE_URL, TRANSICOES } from "@/lib/ararat/ambiente";
import { alternativos } from "@/lib/ararat/metadados";
import { CAPTURAS, exibivel, type ArquivoCaptura } from "@/lib/ararat/midia";

// alguma captura PROSTATEx pode aparecer nesta variante? (todas pendentes hoje: só na revisão privada)
const mostraImagens = () => (Object.keys(CAPTURAS) as ArquivoCaptura[]).some(exibivel);
import { BotaoPausa, Lk } from "./base";
import { Controladores } from "./Controladores";
import { EntradaPagina } from "./EntradaPagina";
import { gruposNavegacao, type GrupoNavegacao } from "@/lib/ararat/navegacao";

type ChavePagina = Pagina | `pessoa:${string}`;
const MARCA = MARCA_HORIZONTAL;

function Idiomas({ idioma, pagina }: { idioma: Idioma; pagina: ChavePagina }) {
  const c = conteudo(idioma);
  return (
    <div className="idiomas" role="group" aria-label={c.idioma}>
      {IDIOMAS.map((l) => (
        <a key={l} href={href(pagina, l)} hrefLang={l === "pt" ? "pt-BR" : l} lang={l === "pt" ? "pt-BR" : l} data-idioma={l}
          aria-current={l === idioma ? "true" : undefined}>{l.toUpperCase()}</a>
      ))}
    </div>
  );
}

function ItemNavegacao({ item, idioma, pagina, movel }: { item: GrupoNavegacao; idioma: Idioma; pagina: ChavePagina; movel?: boolean }) {
  const id = `nav-${movel ? 'movel' : 'desktop'}-${item.chave}`;
  const real = href(pagina, idioma);
  // Soluções reúne Próstata e Tireoide: ali vale a página real, não a seção
  const atual = item.chave === 'solutions' ? item.href === real : item.chave === secaoDaPagina(pagina);
  return (
    <li className="nav-grupo" data-nav-grupo="">
      <Lk className="nav-principal" href={item.href} aria-current={atual ? 'page' : undefined}>{item.rotulo}</Lk>
      <details className="nav-expansor">
        <summary className="nav-expande" aria-label={`${conteudo(idioma).navSecoes} ${item.categoria}`} aria-controls={id}>
          <svg viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
        </summary>
        <div className="nav-painel" id={id}>
          <p className="nav-painel-titulo" aria-hidden="true">{item.categoria}</p>
          <ul>{item.atalhos.map(a => <li key={a.href}><Lk href={a.href} aria-current={!atual && pagina !== "contact" && a.href === real ? 'page' : undefined}><span>{a.rotulo}</span><span aria-hidden="true">→</span></Lk></li>)}</ul>
        </div>
      </details>
    </li>
  );
}

function Cabecalho({ idioma, pagina }: { idioma: Idioma; pagina: ChavePagina }) {
  const c = conteudo(idioma);
  const itens = gruposNavegacao(idioma);
  const acao = (
    <Lk className="cab-contato" href={href("contact", idioma)} aria-current={pagina === "contact" ? "page" : undefined}>
      {contato[idioma].acao}
    </Lk>
  );
  return (
    <>
      <a className="pular" href="#conteudo">{c.pular}</a>
      {/* lugar reservado do cabeçalho fixo (ver .cab-lugar em site.css) */}
      <div className="cab-lugar">
      <header className="cab">
        <div className="w">
          <Lk className="marca" href={href("home", idioma)} aria-label={`ARARAT — ${c.extra.inicio}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MARCA} alt="ARARAT" width={132.016} height={40} />
          </Lk>
          <nav className="nav" aria-label={c.extra.principal}>
            <ul className="nav-lista">{itens.map(i => <ItemNavegacao key={i.chave} item={i} idioma={idioma} pagina={pagina} />)}</ul>
          </nav>
          <Idiomas idioma={idioma} pagina={pagina} />
          {acao}
          {pagina === "home" ? <BotaoPausa idioma={idioma} className="pausa pausa-cab" /> : null}
          <details className="menu-d" data-menu="">
            <summary className="menu-btn">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5h12M2 11h12" stroke="currentColor" strokeWidth="1.6" /></svg>
              <span className="menu-rot">{c.menu}</span>
            </summary>
            <div className="painel-menu" id="painel-menu">
              <nav aria-label={c.extra.menuPrincipal}>
                <ul>
                  {itens.map(i => <ItemNavegacao key={i.chave} item={i} idioma={idioma} pagina={pagina} movel />)}
                  <li>{acao}</li>
                </ul>
              </nav>
              <Idiomas idioma={idioma} pagina={pagina} />
            </div>
          </details>
        </div>
      </header>
      </div>
    </>
  );
}

function Rodape({ idioma, pagina }: { idioma: Idioma; pagina: ChavePagina }) {
  const c = conteudo(idioma);
  return (
    <footer className="rodape">
      <div className="w">
        <div className="cols">
          <Lk className="rod-marca" href={href("home", idioma)} aria-label={`ARARAT — ${c.extra.inicio}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MARCA} alt="ARARAT" width={105.613} height={32} />
          </Lk>
          {c.nav.map(([k, r]) => <Lk className="rod-link" key={k} href={href(k as Pagina, idioma)}>{r}</Lk>)}
          <Lk className="rod-link" href={href("contact", idioma)}>{c.contato}</Lk>
        </div>
        <p className="aviso">{c.rodape.regulatorio}</p>
        {/* crédito das imagens PROSTATEx só onde elas são exibidas (revisão privada); a variante sem capturas não as mostra */}
        <p className="aviso">{mostraImagens() ? c.rodape.aviso : c.rodape.avisoSemImagens}</p>
        <Idiomas idioma={idioma} pagina={pagina} />
      </div>
    </footer>
  );
}

/** Moldura comum: pular, cabeçalho, conteúdo, rodapé e os controladores do lado do cliente (montados/desmontados
 *  por página). `modulos` diz quais controladores a página usa. */
export function Moldura({ idioma, pagina, children, modulos = [], propria = false }:
  { idioma: Idioma; pagina: ChavePagina; children: ReactNode; modulos?: Array<"abertura" | "prostata" | "caso" | "demo" | "bio" | "e2" | "contato">;
    /** a página traz o próprio cabeçalho, main e rodapé (Home aprovada): só os hreflang */
    propria?: boolean }) {
  if (propria) return <>{!SITE_URL ? alternativos(pagina).map((a) => <link key={a.hrefLang} rel="alternate" hrefLang={a.hrefLang} href={a.href} />) : null}{children}</>;
  return (
    <>
      {/* hreflang: com domínio confirmado vêm dos metadados (absolutos); sem ele, relativos, só como estrutura */}
      {!SITE_URL ? alternativos(pagina).map((a) => <link key={a.hrefLang} rel="alternate" hrefLang={a.hrefLang} href={a.href} />) : null}
      <Cabecalho idioma={idioma} pagina={pagina} />
      <main id="conteudo">{children}</main>
      <Rodape idioma={idioma} pagina={pagina} />
      {/* transição entre páginas (candidato privado): entrada curta do conteúdo novo, só em navegação no app */}
      {TRANSICOES ? <EntradaPagina /> : null}
      <Controladores idioma={idioma} modulos={modulos} revisao={REVISAO_PRIVADA} />
    </>
  );
}
