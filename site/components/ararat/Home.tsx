import { conteudo, type Idioma } from "@/lib/ararat/conteudo";
import { home2 } from "@/lib/ararat/conteudo/home2";
import { href, type Pagina } from "@/lib/ararat/rotas";
import { BotaoPausa, Lk, Ponto, Seta } from "./base";
import { DemoHero } from "./DemoHero";
import { DemoCapitulos } from "./DemoCapitulos";

function frentes(idioma: Idioma) {
  const c = conteudo(idioma);
  return [
    ["prostate", c.home.estagio[0][1], c.estagio.frente_validacao],
    ["thyroid", c.home.estagio[1][1], c.estagio.desenv],
  ] as const;
}

function Abertura({ idioma }: { idioma: Idioma }) {
  const c = conteudo(idioma);
  return (
    <section className="inicio-abertura" data-hero="" aria-labelledby="h1">
      <div className="w inicio-grade">
        <div data-txt="">
          <h1 id="h1">{c.abertura.h1}</h1>
          <ul className="inicio-estagios" aria-label={c.extra.estagioRotulo}>
            {frentes(idioma).map(([id, nome, estado]) => (
              <li key={id}><strong>{nome}</strong> · <span>{estado}</span></li>
            ))}
          </ul>
          <div className="inicio-acoes">
            <Lk className="btn btn-1" href={href("platform", idioma)}>{c.extra.verPlataforma}<Seta /></Lk>
            <Lk href={href("prostate", idioma)}>{c.home.cta2}</Lk>
          </div>
        </div>
        <DemoHero idioma={idioma}><BotaoPausa idioma={idioma} /></DemoHero>
      </div>
    </section>
  );
}

function SolucoesHome({ idioma }: { idioma: Idioma }) {
  return (
    <section className="inicio-solucoes" id="solucoes" aria-labelledby="hs-t">
      <div className="w">
        <h2 id="hs-t">{conteudo(idioma).home.sol_titulo}</h2>
        <ul>
          {frentes(idioma).map(([id, nome, estado], i) => (
            <li key={id}>
              <Lk href={href(id, idioma)}>
                <h3 id={i ? "hs-t2" : "hs-p"}>{nome}</h3>
                <span>{estado}</span>
                <span className="inicio-link">{home2[idioma].detalhes}<Seta /></span>
              </Lk>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Onde roda: Hub e Viewer no computador da instituição; processamento dos modelos em nuvem.
 *  Os conectores (esquema.css, E14) seguem a ordem origem → pasta → Hub → nuvem → Viewer → relatório. */
/** Folha do relatório no esquema (E14 v2): decorativa. */
const FolhaRelatorio = () => (
  <svg className="esq-folha" viewBox="0 0 18 22" aria-hidden="true"><path pathLength="1" d="M1 1h11l5 5v15H1z" /><path pathLength="1" d="M4.5 9.5h9" /><path pathLength="1" d="M4.5 13h9" /><path pathLength="1" d="M4.5 16.5h5.5" /></svg>
);

export function EsquemaOndeRoda({ idioma, legenda, id = "esq-leg", className = "esquema" }: { idioma: Idioma; legenda: string; id?: string; className?: string }) {
  const A = conteudo(idioma).evidHome;
  const [pacs, ...nos] = A.nos;
  return (
    <figure className={className} aria-labelledby={id}>
      <div className="esq">
        <div className={`no no-${pacs[0]}`}><b>{pacs[1]}</b><span>{pacs[2]}</span></div>
        <div className="inst"><span className="inst-rot">{A.inst}</span>
          <ol className="nos">{nos.map(([k, n, d]) => <li key={k} className={`no no-${k}`}><b>{n}</b><span>{d}</span>{k === "rel" ? <FolhaRelatorio /> : null}</li>)}</ol>
        </div>
        <div className="nuvem"><span className="nuvem-rot">{A.nuvem_rot}</span>
          <div className="no no-nuvem"><b>{A.nuvem_no[0]}</b><span>{A.nuvem_no[1]}</span></div>
          <span className="esq-saidas">{A.saidas_rot}</span>
        </div>
      </div>
      <p className="esq-plano"><Ponto cheio={false} />{A.plano}</p>
      <figcaption id={id} className="legenda">{legenda}</figcaption>
    </figure>
  );
}

function EvidenciaHome({ idioma }: { idioma: Idioma }) {
  const { autores, periodico, ano, doi } = conteudo(idioma).publicacao;
  const t = home2[idioma];
  return (
    <section className="inicio-estudo" id="evidencia" aria-labelledby="ev-t">
      <div className="w inicio-grade">
        <h2 id="ev-t">{t.pergunta}</h2>
        <div>
          <p id="pub-t">{t.resposta}</p>
          <p>{t.limite}</p>
          <p><Lk href={`https://doi.org/${doi}`}>{autores} · <cite>{periodico}</cite>, {ano} · DOI {doi}</Lk></p>
          <Lk className="inicio-link" href={href("evidence", idioma, "fichas")}>{t.evidencia}<Seta /></Lk>
        </div>
      </div>
    </section>
  );
}

function Encerramento({ idioma }: { idioma: Idioma }) {
  const c = conteudo(idioma), t = home2[idioma];
  return (
    <section className="inicio-fim" aria-labelledby="cf-t">
      <div className="w">
        <div className="inicio-grade">
          <div>
            <h2 id="cf-t">{c.evidHome.conf_titulo}</h2>
            <ul className="inicio-equipe">
              {c.equipe.map(([id, nome, foto]) => (
                <li key={id}><Lk href={href(`pessoa:${id}`, idioma)} title={nome}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/ararat/time/${foto}`} alt={nome} width={64} height={64} loading="lazy" />
                </Lk></li>
              ))}
            </ul>
            <Lk className="inicio-link" href={href("company", idioma, "equipe")}>{c.home.pessoas_cta}<Seta /></Lk>
          </div>
          <nav aria-labelledby="pu-t">
            <h2 id="pu-t">{c.publicos.titulo}</h2>
            <ul>{c.publicos.itens.map(([dest, anc, quem]) => (
              <li key={quem}><Lk className="inicio-link" href={href(dest as Pagina, idioma) + anc}>{quem}<Seta /></Lk></li>
            ))}</ul>
          </nav>
        </div>
        <div className="inicio-contato">
          <h2>{t.convite}</h2>
          <Lk className="btn btn-1" href={href("contact", idioma)}>{t.contato}<Seta /></Lk>
        </div>
      </div>
    </section>
  );
}

export function PaginaHome({ idioma }: { idioma: Idioma }) {
  return (
    <div className="inicio">
      <Abertura idioma={idioma} />
      <DemoCapitulos idioma={idioma} />
      <SolucoesHome idioma={idioma} />
      <EvidenciaHome idioma={idioma} />
      <Encerramento idioma={idioma} />
    </div>
  );
}
