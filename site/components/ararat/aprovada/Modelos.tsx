import type { Idioma } from "@/lib/ararat/conteudo";
import { dados, Icon, LinkAcao as Link } from "./base";

export function Modelos({ idioma }: { idioma: Idioma }) {
  const { t, db, url } = dados(idioma);
  const names = [
    t("Glândula", "Gland", "Glándula"),
    t("Zonas", "Zones", "Zonas"),
    t("Lesões", "Lesions", "Lesiones"),
    t("Classificação", "Classification", "Clasificación"),
  ];
  const notes = [
    t("Contorno da glândula", "Gland outline", "Contorno glandular"),
    t(
      "Zona periférica e zona de transição",
      "Peripheral and transition zones",
      "Zona periférica y zona de transición",
    ),
    t(
      "Área suspeita simulada",
      "Simulated suspicious area",
      "Área sospechosa simulada",
    ),
    t(
      "Categoria sugerida para a lesão",
      "Suggested lesion category",
      "Categoría sugerida para la lesión",
    ),
  ];
  return (
    <section className="wrap space atlas" id="modelos">
      <div className="lift">
        <div className="tag">ARARAT Model</div>
        <h2>
          {t(
            "O que a IA analisa?",
            "What does AI analyze?",
            "¿Qué analiza la IA?",
          )}
        </h2>
        <div
          id="solucoes"
          className="modelChoices"
          role="group"
          aria-label={t("Camada de IA", "AI layer", "Capa de IA")}
        >
          {names.map((s, i) => (
            <button
              type="button"
              key={s}
              data-model={i}
              aria-pressed={i === 0}
              aria-controls={"info-" + i}
            >
              <small>0{i + 1}</small>
              {s}
            </button>
          ))}
        </div>
        <div className="modelLayout">
          <figure className="axialFrame">
            <div className="axialTop">
              <span>T2 · {t("Exemplo A", "Example A", "Ejemplo A")}</span>
              <div className="modelPlayback">
                <button type="button" id="originalAI" aria-pressed="false">
                  {t("Ver original", "View original", "Ver original")}
                </button>
                <button
                  id="pauseModel"
                  type="button"
                  className="round pause"
                  aria-label={t(
                    "Pausar modelos de IA",
                    "Pause AI models",
                    "Pausar modelos de IA",
                  )}
                />
              </div>
            </div>
            <div className="modelImage">
              <canvas
                role="img"
                aria-label={t(
                  "Corte T2 com contornos simulados",
                  "T2 slice with simulated contours",
                  "Corte T2 con contornos simulados",
                )}
                id="modelCanvas"
                width="1000"
                height="850"
              />
              <div id="modelGrade" hidden>
                <strong>PI-RADS 4</strong>
                <span>
                  {t(
                    "Exemplo fictício",
                    "Fictional example",
                    "Ejemplo ficticio",
                  )}
                </span>
              </div>
            </div>
            <figcaption>
              {notes.map((s, i) => (
                <span hidden={i !== 0} key={s} data-legend={i}>
                  {s}
                </span>
              ))}
              <span hidden data-legend="original">
                {t("Imagem original", "Original image", "Imagen original")}
              </span>
              <span>08 / 13</span>
            </figcaption>
          </figure>
          <div className="modelDetail">
            <button type="button" id="resumeModels" hidden>
              {t("Retomar sequência", "Resume sequence", "Reanudar secuencia")}{" "}
              <Icon />
            </button>
            {db.prostata.componentes.map((m, i) => (
              <div id={"info-" + i} key={m.id} hidden={i !== 0}>
                <div className="modelStage">
                  {db.estagio[m.estagio as keyof typeof db.estagio]}
                </div>
                <h3>{m.nome}</h3>
                <p>{m.tarefa}</p>
                <div className="reviewRole">
                  <strong>
                    {t("O radiologista", "The radiologist", "El radiólogo")}
                  </strong>{" "}
                  {m.papel.charAt(0).toLowerCase() + m.papel.slice(1)}
                </div>
                <Link destino={url("prostate", m.id)}>
                  {t(
                    "Ver detalhes e evidências",
                    "Details and evidence",
                    "Detalles y evidencia",
                  )}
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="modelDisclaimer">
          {t(
            "Dados ilustrativos — sistema em validação. A validação externa em RM de próstata ainda não tem resultados publicados por componente.",
            "Illustrative data — system under validation. External prostate MRI validation results by component have not yet been published.",
            "Datos ilustrativos — sistema en validación. Aún no se han publicado resultados por componente de la validación externa en RM de próstata.",
          )}{" "}
          <a href="#creditosRM">
            {t("Créditos da imagem", "Image credits", "Créditos de la imagen")}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Destaques({ idioma }: { idioma: Idioma }) {
  const { t, url } = dados(idioma);
  return (
    <>
      <section className="light caseStrip" id="plataforma">
        <div className="wrap space lift">
          <div className="tag">
            {t(
              "Exemplo B · Hub e Viewer",
              "Example B · Hub and Viewer",
              "Ejemplo B · Hub y Viewer",
            )}
          </div>
          <h2>
            {t(
              "Um achado de 12 mm, da imagem ao laudo.",
              "A 12 mm finding, from image to report.",
              "Un hallazgo de 12 mm, de la imagen al informe.",
            )}
          </h2>
          <div className="caseGrid" id="laudo">
            {[
              [0, "0:00", t("A IA sugere", "AI suggests", "La IA sugiere")],
              [
                3,
                "0:17",
                t(
                  "O radiologista revisa",
                  "The radiologist reviews",
                  "El radiólogo revisa",
                ),
              ],
              [
                4,
                "0:23",
                t(
                  "O laudo é gerado",
                  "The report is generated",
                  "Se genera el informe",
                ),
              ],
            ].map(([n, time, label]) => (
              <a key={n} href={url("platform") + "?cena=" + n + "#video"}>
                <img
                  src={"/ararat/video/v44/c" + n + ".jpg"}
                  width="320"
                  height="180"
                  alt=""
                  loading="lazy"
                />
                <span>
                  <small>{time}</small>
                  {label}
                  <Icon id="away" />
                </span>
              </a>
            ))}
          </div>
          <div className="caseFoot">
            <p>
              {t(
                "Selecione uma cena para ver o vídeo. Os achados e a classificação são ilustrativos.",
                "Select a scene to watch the video. Findings and scores are illustrative.",
                "Seleccione una escena para ver el vídeo. Los hallazgos y la clasificación son ilustrativos.",
              )}
            </p>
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
      <section id="evidencias" className="wrap space homeSources">
        <div className="lift">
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
      <section className="light">
        <div className="wrap space lift homePaths">
          <div>
            <div className="tag">
              {t(
                "Hospitais e clínicas",
                "Hospitals and clinics",
                "Hospitales y clínicas",
              )}
            </div>
            <h3>
              {t(
                "Como funciona na sua instituição?",
                "How does it fit your institution?",
                "¿Cómo funciona en su institución?",
              )}
            </h3>
            <p>
              {t(
                "Veja como os exames chegam ao Hub, onde a IA processa as imagens e o que avaliar com a equipe de TI.",
                "See how studies reach Hub, where AI runs and what to review with IT.",
                "Vea cómo llegan los estudios a Hub, dónde se procesan las imágenes y qué revisar con TI.",
              )}
            </p>
            <Link destino={url("institutions")}>
              {t(
                "Ver requisitos de implantação",
                "Review deployment requirements",
                "Ver requisitos de implementación",
              )}
            </Link>
          </div>
          <div id="empresa">
            <div className="tag">{t("Empresa", "Company", "Empresa")}</div>
            <h3>
              {t(
                "Quem faz a ARARAT?",
                "Who builds ARARAT?",
                "¿Quién está detrás de ARARAT?",
              )}
            </h3>
            <p>
              {t(
                "Engenheiros, pesquisadores e médicos trabalham juntos para levar a pesquisa em imagem à estação de revisão.",
                "Engineering, research and clinical teams bring imaging research to the reading room.",
                "Ingeniería, investigación y práctica clínica se unen para llevar la investigación a la estación de lectura.",
              )}
            </p>
            <Link destino={url("company", "equipe")}>
              {t("Conhecer a equipe", "Meet the team", "Conocer al equipo")}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
