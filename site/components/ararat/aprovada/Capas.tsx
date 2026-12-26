import type { Idioma } from "@/lib/ararat/conteudo";
import { href } from "@/lib/ararat/rotas";
import { Icon, Pausa, traduzir } from "./base";

export function Capas({
  idioma,
  resumo = false,
  inicio = false,
}: {
  idioma: Idioma;
  resumo?: boolean;
  inicio?: boolean;
}) {
  const t = traduzir(idioma);
  const destino = (id: string) =>
    inicio ? href("evidence", idioma, id) : "#" + id;
  const titulo = t(
    "Capas ilustrativas dos estudos",
    "Illustrative study covers",
    "Portadas ilustrativas de los estudios",
  );
  const isup = t(
    "Classificação ISUP",
    "ISUP classification",
    "Clasificación ISUP",
  );
  const seg = t("Segmentação em RM", "MRI segmentation", "Segmentación en RM");
  const status = t(
    "Submetido · Ainda não publicado",
    "Submitted · Not yet published",
    "Enviado · Aún sin publicar",
  );
  const classe = resumo ? "journalCover" : "deckCard";
  const capas = (
    <>
      <a
        className={classe}
        href={destino("estudo-isup")}
        data-caption={isup}
        aria-label={isup + " · Clinical Radiology"}
      >
        <span className="coverMast">Clinical Radiology</span>
        <span className="coverMeta">
          <span>{t("Publicado", "Published", "Publicado")} · 2026</span>
          <span>Ohannesian et al.</span>
        </span>
        <canvas
          width="840"
          height="630"
          id={resumo ? "studyCover" : "sculpt"}
          aria-hidden="true"
        />
        <span className="coverFoot">
          <span>
            <strong>{isup}</strong>
            {t("Radiômica em T2", "T2 radiomics", "Radiómica en T2")}
          </span>
          <Icon cl="down" />
        </span>
      </a>
      <a
        className={classe + " academicCover"}
        href={destino("segmentacao")}
        data-caption={seg}
        aria-hidden={resumo ? undefined : true}
        tabIndex={resumo ? undefined : -1}
        aria-label={
          seg +
          " · Academic Radiology · " +
          status +
          " · " +
          t("Coautores do", "Coauthors from", "Coautores del") +
          " Hospital Israelita Albert Einstein"
        }
      >
        <span className="coverMast">Academic Radiology</span>
        <span className="coverMeta">{status}</span>
        <canvas
          width="840"
          height="630"
          id={resumo ? "segStudyCover" : "segArt"}
          aria-hidden="true"
        />
        <span className="coverFoot">
          <span>
            <strong>{seg}</strong>
            {t(
              "Afiliação de coautores",
              "Coauthor affiliation",
              "Afiliación de coautores",
            )}
          </span>
          <img
            src="/ararat/pesquisa/einstein.png"
            width="150"
            height="150"
            alt="Hospital Israelita Albert Einstein"
            draggable="false"
          />
        </span>
      </a>
    </>
  );
  if (resumo)
    return (
      <figure className="coverColumn">
        <div className="coverPair">{capas}</div>
        <figcaption>
          <span>{t(
            "Capas ilustrativas · Selecione uma capa para ler o estudo.",
            "Illustrative covers · Select a cover to read the study.",
            "Portadas ilustrativas · Seleccione una portada para leer el estudio.",
          )}</span>
          <Pausa id="pauseCovers" idioma={idioma} />
        </figcaption>
      </figure>
    );
  return (
    <figure className="scene researchDeck" aria-label={titulo}>
      <div className="deckStage" id="studyDeck">
        {capas}
      </div>
      <figcaption>
        <span className="deckInfo">
          <span>
            {t(
              "Capas ilustrativas",
              "Illustrative covers",
              "Portadas ilustrativas",
            )}
          </span>
          <span data-current-cover>01 / 02 · {isup}</span>
        </span>
        <i />
        <div className="deckButtons">
          <button
            type="button"
            className="round"
            data-shift="-1"
            aria-controls="studyDeck"
            aria-label={t(
              "Capa anterior",
              "Previous cover",
              "Portada anterior",
            )}
          >
            <Icon cl="prev" />
          </button>
          <Pausa id="stopSculpt" idioma={idioma} />
          <button
            type="button"
            className="round"
            data-shift="1"
            aria-controls="studyDeck"
            aria-label={t("Próxima capa", "Next cover", "Siguiente portada")}
          >
            <Icon />
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
