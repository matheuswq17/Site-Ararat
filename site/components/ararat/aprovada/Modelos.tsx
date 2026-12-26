import type { Idioma } from "@/lib/ararat/conteudo";
import { dados, Icon, LinkAcao as Link } from "./base";

export function Destaques({ idioma }: { idioma: Idioma }) {
  const { t, url } = dados(idioma);
  return (
    <>
      <section className="caseStrip" id="plataforma">
        <div className="wrap space lift">
          <div className="tag">ARARAT Viewer · 1 min 54 s</div>
          <h2>{t("O que muda no laudo?", "What changes in the report?", "¿Qué cambia en el informe?")}</h2>
          <p className="caseLead">
            {t(
              "Neste outro exame, o laudo automático descreve dois achados. Após a revisão, o radiologista mantém apenas um.",
              "In this separate case, the automatic report describes two findings. After review, the radiologist keeps just one.",
              "En este otro examen, el informe automático describe dos hallazgos. Tras la revisión, el radiólogo conserva solo uno.",
            )}
          </p>
          <div className="caseGrid" id="laudo">
            {[
              [0, "00:00", "t2", t("T2 e ADC em sincronia", "T2 and ADC in sync", "T2 y ADC sincronizados")],
              [2, "00:39", "modelo", t("Os achados em 3D", "Findings in 3D", "Hallazgos en 3D")],
              [5, "01:24", "revisao", t("Ver a decisão do radiologista", "See the final decision", "Ver la decisión del radiólogo")],
            ].map(([n, time, image, label]) => (
              <a key={n} className={n === 5 ? "decision" : undefined} href={url("platform") + "?demo=viewer&cena=" + n + "#video"}>
                <img src={"/ararat/video/viewer41/" + image + ".webp"} width="896" height="504" alt="" loading="lazy" />
                <span><small>{time}</small>{label}<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M5 3v14l11-7Z" fill="currentColor" stroke="none" /></svg></span>
              </a>
            ))}
          </div>
          <div className="caseFoot">
            <a className="btn viewerFull" href={url("platform") + "?demo=viewer&cena=0#video"}>
              {t("Ver vídeo completo", "Watch full video", "Ver vídeo completo")} · 1:54
            </a>
            <Link destino={url("platform", "laudo")}>
              {t(
                "Explorar outro laudo",
                "Explore another report",
                "Explorar otro informe",
              )}
            </Link>
          </div>
        </div>
      </section>
      <section id="evidencias" className="light homeSources">
        <div className="wrap space lift">
          <div className="tag">{t("Evidências", "Evidence", "Evidencia")}</div>
          <h2>
            {t(
              "O que já foi estudado?",
              "What has been studied?",
              "¿Qué se ha estudiado?",
            )}
          </h2>
          <a className="studyRowHome" href={url("evidence", "estudo-isup")}>
            <span>
              Clinical Radiology{" "}
              <small>{t("Publicado", "Published", "Publicado")} · 2026</small>
            </span>
            <span>
              {t(
                "Classificação ISUP por radiômica em T2",
                "ISUP grading using T2 radiomics",
                "Clasificación ISUP por radiómica en T2",
              )}
              <small>
                {t(
                  "112 lesões previamente localizadas. O estudo não avaliou a detecção automática.",
                  "112 previously located lesions. The study did not evaluate automated detection.",
                  "112 lesiones ya localizadas. El estudio no evaluó la detección automática.",
                )}
              </small>
            </span>
            <Icon id="away" />
          </a>
          <a
            className="studyRowHome"
            id="segmentacao"
            href={url("evidence", "segmentacao")}
          >
            <span>
              Academic Radiology
              <small>
                {t(
                  "Submetido · Ainda não publicado",
                  "Submitted · Not yet published",
                  "Enviado · Aún no publicado",
                )}
              </small>
            </span>
            <span>
              {t(
                "Segmentação da próstata e das lesões",
                "Prostate and lesion segmentation",
                "Segmentación de próstata y lesiones",
              )}
              <small>
                {t(
                  "Teste interno com dados da UCLA. A validação externa é uma etapa separada.",
                  "Internal testing with UCLA data. External validation is a separate step.",
                  "Prueba interna con datos de UCLA. La validación externa es una etapa aparte.",
                )}
              </small>
            </span>
            <Icon id="away" />
          </a>
          <Link destino={url("evidence")}>
            {t(
              "Consultar métodos e resultados",
              "Explore methods and results",
              "Consultar métodos y resultados",
            )}
          </Link>
        </div>
      </section>
    </>
  );
}
