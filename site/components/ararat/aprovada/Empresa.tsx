import type { Idioma } from "@/lib/ararat/conteudo";
import {
  Abertura,
  Icon,
  LinkAcao as Link,
  Encerrar,
  dados,
  Pessoas,
} from "./base";
import { notFound } from "next/navigation";
export function Empresa({ idioma }: { idioma: Idioma }) {
  const { db, t, url } = dados(idioma);
  return (
    <>
      <Abertura
        idioma={idioma}
        pagina="company"
        titulo={
          <>
            {t("Quem faz", "The people", "Quiénes somos")}
            <br />
            {t("a ARARAT.", "at ARARAT.", "en ARARAT.")}
          </>
        }
        texto={t(
          "Da pesquisa em RM de próstata ao software de revisão, reunimos engenharia, pesquisa e prática clínica.",
          "From prostate MRI research to image review software, we bring together engineering, research and clinical practice.",
          "Desde la investigación en RM de próstata hasta el software de revisión, reunimos ingeniería, investigación y práctica clínica.",
        )}
        arte={t(
          "ARARAT · Relevo em camadas",
          "ARARAT · Layered terrain",
          "ARARAT · Relieve en capas",
        )}
      >
        <Link destino="#equipe" tipo="btn">
          {t("Conheça a equipe", "Meet the team", "Conocer al equipo")}
        </Link>
        <Link destino="#historia">
          {t("Nossa história", "Our story", "Nuestra historia")}
        </Link>
      </Abertura>
      <section className="light" id="historia">
        <div className="wrap space">
          <div className="tag">
            {t("Como começou", "How it started", "Cómo empezó")}
          </div>
          <div className="columns lift">
            <h2>
              {t(
                "Da pesquisa à sala de laudo.",
                "From research to the reading room.",
                "De la investigación a la sala de lectura.",
              )}
            </h2>
            <div>
              <p>
                {t(
                  "A ARARAT começou com a investigação de imagens de ressonância da próstata. Em 2026, a equipe publicou um estudo sobre classificação ISUP por radiômica em T2 na",
                  "ARARAT began with prostate MRI research. In 2026, the team published a study on ISUP classification using T2 radiomics in",
                  "ARARAT comenzó con la investigación de imágenes de RM de próstata. En 2026, el equipo publicó un estudio sobre clasificación ISUP por radiómica en T2 en",
                )}{" "}
                <em>Clinical Radiology</em>.
              </p>
              <p>
                {t(
                  "O trabalho trouxe outra pergunta. Como permitir que o radiologista confira as marcações dos modelos ao lado das imagens originais? Foi a partir dela que a equipe desenvolveu o Hub e o Viewer.",
                  "How could radiologists check model annotations alongside the original images? That question led the team to develop Hub and Viewer.",
                  "¿Cómo permitir al radiólogo comprobar las marcas de los modelos junto a las imágenes originales? Esa pregunta llevó al equipo a desarrollar Hub y Viewer.",
                )}
              </p>
              <Link destino={url("evidence")}>
                {t(
                  "Conhecer as evidências",
                  "Explore the evidence",
                  "Conocer la evidencia",
                )}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section id="equipe" className="light">
        <div className="wrap space">
          <div className="tag">{t("Equipe", "Team", "Equipo")}</div>
          <h2 className="lift">
            {t(
              "As pessoas por trás do projeto.",
              "The people behind the project.",
              "Las personas detrás del proyecto.",
            )}
          </h2>
          <Pessoas idioma={idioma} bio />
          <p className="footnote">{db.empresa.nota}</p>
        </div>
      </section>
      <section className="wrap space">
        <div className="columns lift">
          <div>
            <div className="tag">
              {t("ARARAT hoje", "ARARAT today", "ARARAT hoy")}
            </div>
            <h2>
              {t("Como trabalhamos.", "How we work.", "Cómo trabajamos.")}
            </h2>
          </div>
          <div className="audience">
            {db.empresa.pilares.map(([n, v], i) => (
              <a
                key={n}
                href={[url("platform"), url("evidence"), "#equipe"][i]}
              >
                <div>
                  <h3>{n}</h3>
                  <p>{v}</p>
                </div>
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </section>
      <Encerrar idioma={idioma} />
    </>
  );
}
const larguras: Record<string, number> = {
  matheus: 746,
  miguel: 880,
  hartmann: 880,
  rodrigo: 552,
  victor: 304,
};

export function Pessoa({ idioma, id }: { idioma: Idioma; id: string }) {
  const { db, t, url } = dados(idioma),
    n = db.equipe.findIndex((p) => p[0] === id);
  if (n === -1) notFound();
  const [, nome, foto, cargo, bio] = db.equipe[n],
    largura = larguras[id],
    next = db.equipe[(n + 1) % db.equipe.length];
  return (
    <>
      <section className="wrap biography">
        <div className="profileText">
          <a className="return" href={url("company", "equipe")}>
            <Icon cl="prev" />
            {t("Voltar à equipe", "Back to team", "Volver al equipo")}
          </a>
          <h1>{nome}</h1>
          <p>{cargo}</p>
          <div className="hair" />
          {bio.map((v) => (
            <p key={v}>{v}</p>
          ))}
        </div>
        <div className="portraitFrame" style={{ maxWidth: largura }}>
          <img
            alt={nome}
            width={largura}
            height={largura ? Math.round(largura * 1.25) : undefined}
            src={
              largura
                ? `/ararat/time/perfil-${id}-${largura}.webp`
                : "/ararat/time/" + foto
            }
          />
        </div>
      </section>
      <section className="wrap nextBio">
        <div>
          <div className="tag">
            {t("Próximo perfil", "Next profile", "Siguiente perfil")}
          </div>
          <Link destino={url(`pessoa:${next[0]}`)}>{next[1]}</Link>
        </div>
        <Link destino={url("company", "equipe")}>
          {t("Equipe completa", "Full team", "Equipo completo")}
        </Link>
      </section>
    </>
  );
}
