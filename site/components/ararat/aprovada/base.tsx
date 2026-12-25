import type { ReactNode } from "react";
import { conteudo, type Idioma } from "@/lib/ararat/conteudo";
import { href, type Pagina } from "@/lib/ararat/rotas";
export type Rota = Pagina | `pessoa:${string}`;
export const traduzir =
  (idioma: Idioma) => (pt: string, en: string, es: string) =>
    ({ pt, en, es })[idioma];
export function dados(idioma: Idioma) {
  const t = traduzir(idioma);
  return {
    t,
    db: conteudo(idioma),
    url: (p: Rota, id?: string) => href(p, idioma, id),
    nomes: {
      contact: t("Contato", "Contact", "Contacto"),
      home: t("Início", "Home", "Inicio"),
      solutions: t("Soluções", "Solutions", "Soluciones"),
      platform: t("Plataforma", "Platform", "Plataforma"),
      prostate: t("RM de próstata", "Prostate MRI", "RM de próstata"),
      thyroid: t(
        "Ultrassom de tireoide",
        "Thyroid ultrasound",
        "Ecografía de tiroides",
      ),
      evidence: t("Evidências", "Evidence", "Evidencia"),
      institutions: t("Instituições", "Institutions", "Instituciones"),
      company: t("Empresa", "Company", "Empresa"),
    },
  };
}
export const logo =
  "/ararat/marca-v2/assinatura-horizontal-compacta-negativo.svg";
export const Icon = ({ id = "arr", cl = "" }: { id?: string; cl?: string }) => (
  <svg className={cl} aria-hidden="true">
    <use href={"#" + id} />
  </svg>
);
export const LinkAcao = ({
  destino,
  children,
  tipo = "textlink",
  externo = false,
}: {
  destino: string;
  children: ReactNode;
  tipo?: string;
  externo?: boolean;
}) => (
  <a
    className={tipo}
    href={destino}
    {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
  >
    {children}{" "}
    <Icon
      id={externo ? "away" : "arr"}
      cl={destino.startsWith("#") ? "down" : ""}
    />
  </a>
);
export function Pessoas({
  idioma,
  bio = false,
}: {
  idioma: Idioma;
  bio?: boolean;
}) {
  const { db, t, url } = dados(idioma);
  return (
    <div className="portraits lift">
      {db.equipe.map(([id, nome, , cargo]) => (
        <a
          key={id}
          id={bio ? "perfil-" + id : undefined}
          href={url(("pessoa:" + id) as Rota)}
        >
          <img
            className="teamphoto"
            loading="lazy"
            src={`/ararat/time/${id}-480.webp`}
            srcSet={`/ararat/time/${id}-480.webp 480w, /ararat/time/${id}-1120.webp 1120w`}
            sizes="(max-width: 700px) 44vw, (max-width: 1000px) 30vw, 260px"
            alt=""
          />
          <h4>{nome}</h4>
          <p>{cargo}</p>
          {bio && (
            <span className="seeBio">
              {t("Ler biografia", "Read biography", "Leer biografía")} <Icon />
            </span>
          )}
        </a>
      ))}
    </div>
  );
}
export function Pausa({ id, idioma }: { id: string; idioma: Idioma }) {
  return (
    <button
      id={id}
      className="round pause"
      aria-label={traduzir(idioma)(
        "Pausar animação",
        "Pause animation",
        "Pausar animación",
      )}
    />
  );
}
export function Abertura({
  idioma,
  pagina,
  titulo,
  texto,
  arte,
  cena,
  children,
}: {
  idioma: Idioma;
  pagina: Pagina;
  titulo: ReactNode;
  texto: string;
  arte?: string;
  cena?: ReactNode;
  children: ReactNode;
}) {
  const { url, nomes } = dados(idioma);
  return (
    <section className="newHero wrap">
      <div className="leadSide">
        {["prostate", "thyroid"].includes(pagina) ? (
          <a className="return" href={url("solutions")}>
            <Icon cl="prev" />
            {nomes.solutions}
          </a>
        ) : (
          <div className="tag">{nomes[pagina]}</div>
        )}
        <h1>{titulo}</h1>
        <div className="hair" />
        <p>{texto}</p>
        <div className="actions">{children}</div>
      </div>
      {cena ?? (
        <figure className="scene">
          <canvas
            width="1170"
            height="910"
            id="sculpt"
            aria-label={arte}
            role="img"
          />
          <figcaption>
            <span>{arte}</span>
            <i />
            <Pausa id="stopSculpt" idioma={idioma} />
          </figcaption>
        </figure>
      )}
    </section>
  );
}
export const Guia = ({ itens }: { itens: [string, string][] }) => (
  <div className="wrap miniNav">
    {itens.map(([id, n], i) => (
      <a key={id} href={"#" + id}>
        <small>0{i + 1}</small>
        {n}
        <Icon cl="down" />
      </a>
    ))}
  </div>
);
export const Lead = ({
  titulo,
  children,
}: {
  titulo: string;
  children: ReactNode;
}) => (
  <div className="split lift">
    <h2>{titulo}</h2>
    <p className="context">{children}</p>
  </div>
);
export const Ficha = ({
  titulo,
  id,
  estado,
  children,
  aberta,
}: {
  titulo: string;
  id?: string;
  estado?: string;
  children: ReactNode;
  aberta?: boolean;
}) => (
  <details className="rowFold" id={id} open={aberta}>
    <summary>
      <span className="rowTitle">{titulo}</span>
      {estado && <span className="state">{estado}</span>}
      <Icon id="plus" />
    </summary>
    <div className="detail">{children}</div>
  </details>
);
export const Lista = ({ itens }: { itens: readonly string[] }) => (
  <ul className="bullets">
    {itens.map((v) => (
      <li key={v}>{v.replaceAll("; ", " · ")}</li>
    ))}
  </ul>
);
export function Encerrar({
  idioma,
  children,
  tema = 0,
}: {
  idioma: Idioma;
  children?: ReactNode;
  tema?: number;
}) {
  const t = traduzir(idioma);
  return (
    <section className="ask">
      <div className="wrap lift">
        <h2>
          {children || t("Vamos conversar?", "Let’s talk.", "¿Hablamos?")}
        </h2>
        <button className="btn innerContact" data-why={tema}>
          {tema === 1
            ? t(
                "Solicitar demonstração",
                "Request a demo",
                "Solicitar demostración",
              )
            : tema === 2
              ? t(
                  "Propor uma pesquisa",
                  "Propose a study",
                  "Proponer un estudio",
                )
              : tema === 3
                ? t(
                    "Solicitar avaliação técnica",
                    "Request a technical review",
                    "Solicitar evaluación técnica",
                  )
                : t(
                    "Fale com a ARARAT",
                    "Contact ARARAT",
                    "Contactar con ARARAT",
                  )}{" "}
          <Icon id="away" />
        </button>
      </div>
    </section>
  );
}
