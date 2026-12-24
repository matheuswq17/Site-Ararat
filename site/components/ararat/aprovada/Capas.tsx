import type { Idioma } from "@/lib/ararat/conteudo";
import { Icon, Pausa, traduzir } from "./base";

export function Capas({ idioma }: { idioma: Idioma }) {
  const t = traduzir(idioma);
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
  return (
    <figure className="scene researchDeck" aria-label={titulo}>
      <div className="deckStage" id="studyDeck">
        <a
          className="deckCard"
          href="#estudo-isup"
          data-caption={isup}
          aria-label={isup + " · Clinical Radiology"}
        >
          <span className="coverMast">Clinical Radiology</span>
          <span className="coverMeta">
            <span>{t("Publicado", "Published", "Publicado")} · 2026</span>
            <span>Ohannesian et al.</span>
          </span>
          <canvas width="840" height="630" id="sculpt" aria-hidden="true" />
          <span className="coverFoot">
            <span>
              <strong>{isup}</strong>
              {t("Radiômica em T2", "T2 radiomics", "Radiómica en T2")}
            </span>
            <Icon cl="down" />
          </span>
        </a>
        <a
          className="deckCard academicCover"
          href="#segmentacao"
          data-caption={seg}
          aria-hidden="true"
          tabIndex={-1}
          aria-label={seg + " · Academic Radiology · " + status}
        >
          <span className="coverMast">Academic Radiology</span>
          <span className="coverMeta">{status}</span>
          <canvas width="840" height="630" id="segArt" aria-hidden="true" />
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
