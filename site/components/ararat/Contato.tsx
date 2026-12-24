import { conteudo, type Idioma } from "@/lib/ararat/conteudo";
import { contato } from "@/lib/ararat/conteudo/contato";
import { CONTATOS } from "./Empresa";
import { Seta } from "./base";

/** Perfis da montanha entre a crista e o primeiro plano. O SVG já chega pronto, inclusive sem JS. */
function Relevo() {
  const crista = [190, 85, 107, 130, 186, 190, 150, 258, 100, 280, 161, 338, 109, 398, 55, 420, 5, 470, 18, 524, 32, 541, 114, 587, 140, 651, 176, 660, 184, 730, 151];
  const base = [282, 66, 300, 97, 228, 163, 235, 218, 241, 240, 293, 311, 274, 379, 256, 384, 201, 483, 218, 556, 231, 586, 266, 626, 279, 666, 292, 701, 280, 730, 255];
  return (
    <svg className="ct-relevo" viewBox="0 0 720 300" preserveAspectRatio="none" fill="none" stroke="currentColor" aria-hidden="true">
      {Array.from({ length: 55 }, (_, i) => {
        const t = i / 54;
        const [y, ...curvas] = crista.map((v, j) => Math.round(v + (base[j] - v) * t));
        return <path key={i} d={`M-10 ${y}C${curvas.join(" ")}`} />;
      })}
    </svg>
  );
}

function Formulario({ idioma }: { idioma: Idioma }) {
  const t = contato[idioma];
  return (
    <section className="ct-formulario" aria-labelledby="ct-titulo">
      <div className="ct-miolo">
        <h2 id="ct-titulo">{t.titulo}</h2>
        {/* Sem destino de rede, sem campos serializáveis e sem envio implícito antes da montagem. */}
        <form id="ct-form" method="dialog" noValidate aria-labelledby="ct-titulo">
          <p className="ct-resposta">{t.resposta}</p>
          <p className="ct-aviso"><strong>{t.simulacao}</strong> · {t.local}</p>
          <noscript><p>{t.semJs}</p></noscript>
          <fieldset>
            <div>
              <label htmlFor="ct-assunto">{t.assunto}</label>
              <select id="ct-assunto" required defaultValue="">
                <option value="">{t.escolha}</option>
                {Object.entries(t.assuntos).map(([valor, texto]) => <option value={valor} key={valor}>{texto}</option>)}
              </select>
              <p id="ct-assunto-erro" className="ct-erro" hidden>{t.erros.assunto}</p>
            </div>
            <div className="ct-dupla">
              <div>
                <label htmlFor="ct-nome">{t.nome}</label>
                <input id="ct-nome" required autoComplete="name" />
                <p id="ct-nome-erro" className="ct-erro" hidden>{t.erros.nome}</p>
              </div>
              <div>
                <label htmlFor="ct-email">{t.email}</label>
                <input id="ct-email" type="email" required autoComplete="email" />
                <p id="ct-email-erro" className="ct-erro" hidden>{t.erros.email}</p>
              </div>
            </div>
            <div>
              <label htmlFor="ct-instituicao">{t.instituicao} <span>· {t.opcional}</span></label>
              <input id="ct-instituicao" autoComplete="organization" />
            </div>
            <div>
              <label htmlFor="ct-mensagem">{t.mensagem} <span>· {t.opcional}</span></label>
              <textarea id="ct-mensagem" rows={3} maxLength={800} aria-describedby="ct-cuidado ct-contador" />
              <div className="ct-ajuda">
                <p id="ct-cuidado">{t.aviso}</p>
                <span id="ct-contador" hidden>0 / 800</span>
              </div>
            </div>
            <div className="ct-acoes">
              <label><input id="ct-falhar" type="checkbox" /> {t.falhar}</label>
              <button type="submit" disabled>{t.enviar}<Seta /></button>
            </div>
          </fieldset>
        </form>
        <p id="ct-estado" role="status" aria-atomic="true" />
        <button type="button" id="ct-repetir" hidden>{t.repetir}<Seta /></button>
      </div>
    </section>
  );
}

export function PaginaContato({ idioma }: { idioma: Idioma }) {
  const t = contato[idioma];
  return (
    <div className="ct-pagina">
      <section className="ct-abertura" aria-labelledby="ct-h1">
        <h1 id="ct-h1">{t.acao}.</h1>
        <p>{t.apoio}</p>
        <ul className="ct-canais">
          {CONTATOS.map(({ nome, email, tel }) => (
            <li key={email}>
              <h2>{nome}</h2>
              <a href={`mailto:${email}`}>{email}</a>
              <a href={`https://wa.me/${tel.slice(1)}`}>WhatsApp<span className="sr"> {conteudo(idioma).contatoSec.whatsapp_de} {nome}</span></a>
            </li>
          ))}
        </ul>
        <Relevo />
      </section>
      <Formulario idioma={idioma} />
    </div>
  );
}
