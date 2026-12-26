import { IDIOMAS, LANG_HTML, type Idioma } from "@/lib/ararat/conteudo";
import { secaoDaPagina } from "@/lib/ararat/rotas";
import { alternativos } from "@/lib/ararat/metadados";
import { PRODUCAO, SITE_URL } from "@/lib/ararat/ambiente";
import "./experiencia.css";
import "./responsivo.css";
import "./player.css";
import "./viewer.css";
import "./revisao.css";
import { Instituicoes } from "./Instituicoes";
import { Home } from "./Home";
import { Empresa, Pessoa } from "./Empresa";
import { Evidencias } from "./Evidencias";
import { Plataforma } from "./Plataforma";
import { Solucoes, Prostata, Tireoide } from "./Solucoes";
import { Movimento } from "./Movimento";
import { Contato, Redes } from "./Contato";
import { dados, Icon, logo, type Rota } from "./base";
const paginas = {
  institutions: Instituicoes,
  solutions: Solucoes,
  prostate: Prostata,
  thyroid: Tireoide,
  platform: Plataforma,
  evidence: Evidencias,
  company: Empresa,
};
export function Site({ idioma, pagina }: { idioma: Idioma; pagina: Rota }) {
  const { t, url, nomes } = dados(idioma),
    atual = secaoDaPagina(pagina);
  const envioDireto =
    PRODUCAO && Boolean(process.env.ARARAT_SMTP_PASSWORD?.trim());
  const destino = pagina === "home" ? "#inicio" : "#internas";
  const idiomas = (
    <span className="langList" aria-label={t("Idioma", "Language", "Idioma")}>
      {IDIOMAS.map((l) => (
        <a
          href={urlEm(l)}
          key={l}
          hrefLang={LANG_HTML[l]}
          lang={LANG_HTML[l]}
          aria-current={l === idioma ? "true" : undefined}
        >
          {l.toUpperCase()}
        </a>
      ))}
    </span>
  );
  function urlEm(l: Idioma) {
    return dados(l).url(pagina);
  }
  const destinos = (
    ["platform", "solutions", "evidence", "institutions", "company"] as const
  ).map((k) => (
    <a
      key={k}
      href={url(k)}
      className={atual === k ? "current" : undefined}
      aria-current={pagina === k ? "page" : undefined}
    >
      {nomes[k]}
    </a>
  ));
  const marca = (
    <a href={url("home")} className="brand">
      <img alt="ARARAT" src={logo} />
    </a>
  );
  const alternates = !SITE_URL
    ? alternativos(pagina).map((a) => (
        <link
          key={a.hrefLang}
          rel="alternate"
          hrefLang={a.hrefLang}
          href={a.href}
        />
      ))
    : null;
  if (pagina === "contact")
    return (
      <>
        {alternates}
        <Movimento idioma={idioma} pagina={pagina} />
        <main>
          <Contato idioma={idioma} envioDireto={envioDireto} />
        </main>
        <div className="wrap standalone">
          {idiomas}
          <a href={url("home")}>{nomes.home} ↑</a>
        </div>
      </>
    );
  const Interna = paginas[pagina as keyof typeof paginas];
  return (
    <>
      {alternates}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="0"
        height="0"
        style={{ position: "absolute", width: 0, height: 0 }}
        aria-hidden="true"
      >
        <defs>
          <symbol id="arr" viewBox="0 0 24 24">
            <path d="M3 12h17m-7-7 7 7-7 7" />
          </symbol>
          <symbol id="away" viewBox="0 0 24 24">
            <path d="M5 19 19 5M5 5h14v14" />
          </symbol>
          <symbol id="plus" viewBox="0 0 24 24">
            <path d="M3 12h18M12 3v18" />
          </symbol>
          <symbol id="eye" viewBox="0 0 24 24">
            <path d="M1 12Q12-3 23 12Q12 27 1 12Z" />
            <circle cx="12" cy="12" r="3.4" />
          </symbol>
        </defs>
      </svg>
      <a className="skip" href={destino}>
        {t("Ir ao conteúdo", "Skip to content", "Saltar al contenido")}
      </a>
      <header>
        <div className="nav">
          {marca}
          <nav id="links">
            {destinos}
            {idiomas}
          </nav>
          <a
            href={url("contact") + "?assunto=plataforma"}
            className="btn contact"
            data-why="1"
          >
            {t(
              "Solicitar demonstração",
              "Request a demo",
              "Solicitar demostración",
            )}{" "}
            <Icon id="away" />
          </a>
          <button
            className="menu round"
            aria-label={t("Abrir menu", "Open menu", "Abrir menú")}
            aria-expanded="false"
            aria-controls="links"
          >
            <i />
            <i />
          </button>
        </div>
      </header>
      {pagina === "home" ? (
        <Home idioma={idioma} />
      ) : (
        <main id="internas" tabIndex={-1}>
          {Interna ? (
            <Interna idioma={idioma} />
          ) : (
            <Pessoa idioma={idioma} id={pagina.slice(7)} />
          )}
        </main>
      )}
      <footer className="wrap">
        {marca}
        <div>
          {destinos}
          <a className="contact" href={url("contact")}>
            {nomes.contact}
          </a>
        </div>
        <a
          className="round"
          href="#topo"
          aria-label={t("Voltar ao início", "Back to top", "Volver al inicio")}
        >
          <Icon cl="up" />
        </a>
      </footer>
      <div className="networkBar wrap">
        <Redes />
        {idiomas}
      </div>
      <dialog id="contact" aria-labelledby="contact-title">
        <button
          className="close round"
          aria-label={t(
            "Fechar contato",
            "Close contact form",
            "Cerrar contacto",
          )}
        >
          ×
        </button>
        <Contato idioma={idioma} envioDireto={envioDireto} modal />
      </dialog>
      <Movimento idioma={idioma} pagina={pagina} />
    </>
  );
}
