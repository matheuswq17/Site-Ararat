import { conteudo, type Idioma } from "@/lib/ararat/conteudo";
import { href, type Pagina } from "@/lib/ararat/rotas";
import { FOTOS } from "@/lib/ararat/midia";
import { Lk, Seta } from "./base";
import { FundoVideo } from "./FundoVideo";

/* Empresa: propósito documentado (sem história inventada), o trabalho de hoje, a equipe real com biografias e o
 * contato honesto. Biografia: janela modal acessível com JS (bio.ts); sem JS, cada cartão leva à página da pessoa. */

type Pessoa = ReturnType<typeof conteudo>["equipe"][number];

/** Registros institucionais compartilhados por Empresa #contato e Contato nos três idiomas. */
import {CONTATOS} from "./aprovada/canais";
export {CONTATOS};

function Bio({ idioma, p, nivel, hid }: { idioma: Idioma; p: Pessoa; nivel: "h1" | "h2"; hid?: string }) {
  const c = conteudo(idioma);
  const [, nome, foto, func, bio] = p;
  const d = FOTOS[foto] ?? { w: 360, h: 450 };
  const H = nivel;
  const quem = <><H className="bio-nome" id={hid}>{nome}</H><p className="func">{func}</p></>;
  const corpo = <div className="bio-corpo">{bio.map((x) => <p key={x.slice(0, 24)}>{x}</p>)}</div>;
  return (
    <>
      {/* foto nunca maior que o tamanho natural (a de baixa resolução não é ampliada) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="bio-foto" src={`/ararat/time/${foto}`} alt={c.extra.retratoDe + nome} width={d.w} height={d.h} style={{ maxWidth: `min(100%, ${d.w}px)` }} loading="lazy" />
      {/* na janela (hid), nome e função ficam ao lado da foto e o corpo pode ocupar a largura toda */}
      {hid ? <><div className="bio-id">{quem}</div>{corpo}</> : <div className="bio-txt">{quem}{corpo}</div>}
    </>
  );
}

export function PaginaEmpresa({ idioma }: { idioma: Idioma }) {
  const c = conteudo(idioma), Em = c.empresa, Pr = c.propostas;
  return (
    <>
      <section className="sec escura topo-pag topo-com-fundo" aria-labelledby="em-h1">
        <FundoVideo idioma={idioma} />
        <div className="w">
          <span className="estrato" aria-hidden="true" />
          <div className="cabeca-sec" style={{ marginBottom: 0 }}>
            <h1 id="em-h1" className="titulo-sec" data-texto="h1">{Em.titulo}</h1>
            <p className="lead">{Em.lead}</p>
          </div>
        </div>
      </section>
      <section className="sec escura" aria-labelledby="hj-t">
        <div className="w">
          <h2 id="hj-t" className="titulo-sec titulo-medio">{Em.hoje_titulo}</h2>
          <ul className="hoje">
            {Em.hoje.map(([dest, tt, tx, lk]) => (
              <li key={tt}><h3>{tt}</h3><p>{tx}</p><Lk className="link-seta" href={dest.startsWith("#") ? dest : href(dest as Pagina, idioma)}>{lk}</Lk></li>
            ))}
          </ul>
          {/* Parceria de pesquisa (só texto). O logo oficial, quando o Matheus enviar o arquivo e confirmar a
              autorização, entra como segundo filho deste contêiner; até lá nada é reservado para ele. */}
          <div className="parceria-pesquisa">
            <p>{Em.parceriaPesquisa}</p>
          </div>
        </div>
      </section>
      <section className="sec clara" id="equipe" aria-labelledby="eq-t">
        <div className="w">
          <div className="cabeca-sec"><h2 id="eq-t" className="titulo-sec titulo-medio">{Em.equipe}</h2></div>
          <ul className="rostos">
            {c.equipe.map(([pid, nome, foto, func]) => (
              <li key={pid} id={`p-${pid}`}>
                <Lk className="pessoa" href={href(`pessoa:${pid}`, idioma)} data-bio={pid}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/ararat/time/${foto}`} alt="" loading="lazy" width={360} height={450} />
                  <span className="nome">{nome}</span><span className="func">{func}</span>
                  <span className="ver">{Em.bio_abrir}<span className="sr"> — {nome}</span></span>
                </Lk>
              </li>
            ))}
          </ul>
          <div className="equipe-pe">
            <p className="legenda">{Em.nota}</p>
            <div className="equipe-card"><p className="tr-rot">{Pr.equipe_rotulo}</p><p>{Pr.equipe_areas.join(" · ")}</p></div>
          </div>
        </div>
        {c.equipe.map((p) => (
          <dialog key={p[0]} className="bio-dlg" id={`bio-${p[0]}`} aria-labelledby={`bio-${p[0]}-n`} data-bio-dlg={p[0]}>
            <div className="bio-barra">
              <button type="button" className="bio-fechar" data-bio-fechar="">
                <span>{Em.fechar}</span>
                <svg viewBox="0 0 20 20" width={20} height={20} aria-hidden="true"><path d="M3 3l14 14M17 3 3 17" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
              </button>
            </div>
            <div className="bio-grade" role="group" aria-labelledby={`bio-${p[0]}-n`}><Bio idioma={idioma} p={p} nivel="h2" hid={`bio-${p[0]}-n`} /></div>
          </dialog>
        ))}
      </section>
      <section className="sec escura" id="contato" aria-labelledby="ct-t">
        <div className="w contato">
          <div className="contato-cab">
            <h2 id="ct-t" className="titulo-sec titulo-medio">{c.contatoSec.titulo}</h2>
            <div className="conversa-card">
              <p className="tr-rot">{Pr.conversa_rotulo}</p>
              <p><Lk className="link-seta" href="#contato-pessoas">{Pr.conversa_link}<Seta /></Lk></p>
              <p className="cc-meios">{Pr.conversa_meios}</p>
            </div>
          </div>
          <div className="contato-corpo">
            <p className="lead">{c.contatoSec.texto}</p>
            <div className="contato-pessoas" id="contato-pessoas" tabIndex={-1}>
              {CONTATOS.map((p) => (
                <div className="contato-pessoa" key={p.nome}>
                  <h3>{p.nome}</h3>
                  <ul>
                    <li><a href={`mailto:${p.email}`}>{p.email}</a></li>
                    <li><a href={`tel:${p.tel}`}>{p.telVisivel}</a></li>
                    <li><a href={`https://wa.me/${p.tel.slice(1)}`}>WhatsApp<span className="sr"> {c.contatoSec.whatsapp_de} {p.nome}</span></a></li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function PaginaPessoa({ idioma, id }: { idioma: Idioma; id: string }) {
  const c = conteudo(idioma);
  const p = c.equipe.find((x) => x[0] === id)!;
  return (
    <section className="sec clara topo-pag pessoa-pag">
      <div className="w">
        <p><Lk className="link-seta voltar" href={href("company", idioma, `p-${id}`)}>{c.empresa.voltar}</Lk></p>
        <article className="bio-grade bio-pagina"><Bio idioma={idioma} p={p} nivel="h1" /></article>
        <p className="legenda" style={{ marginTop: 32 }}>{c.empresa.nota}</p>
      </div>
    </section>
  );
}

export const idsEquipe = (idioma: Idioma = "en") => conteudo(idioma).equipe.map(([pid]) => pid);
export const pessoa = (idioma: Idioma, id: string) => conteudo(idioma).equipe.find((x) => x[0] === id);
