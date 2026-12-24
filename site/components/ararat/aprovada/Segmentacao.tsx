import type { Idioma } from "@/lib/ararat/conteudo";
import { dados, Icon, LinkAcao as Link } from "./base";

const colecao = "https://doi.org/10.7937/TCIA.2020.A61IOC1A";

export function Segmentacao({
  idioma,
  completo = false,
}: {
  idioma: Idioma;
  completo?: boolean;
}) {
  const { t, url } = dados(idioma);
  const format = (n: number) =>
    n.toLocaleString(idioma, { minimumFractionDigits: 3 });
  const titulo = t(
    "Localizar uma lesão é só o primeiro passo.",
    "Finding a lesion is only the first step.",
    "Localizar una lesión es solo el primer paso.",
  );
  const thresholds = [
    [t("Qualquer sobreposição", "Any overlap", "Cualquier superposición"), 48],
    ["IoU ≥ 0,10", 40],
    ["IoU ≥ 0,25", 31],
    ["IoU ≥ 0,50", 11],
  ] as const;
  return (
    <section
      className="light segmentation"
      id="segmentacao"
      aria-labelledby="segTitle"
    >
      <div className="wrap space">
        {completo && (
          <div className="journalHeader">
            <strong>Academic Radiology</strong>
            <span>
              {t(
                "Submetido · Ainda não publicado",
                "Submitted · Not yet published",
                "Enviado · Aún sin publicar",
              )}
            </span>
          </div>
        )}
        <div className="segHead lift">
          <div>
            <div className="tag">
              {t(
                "Segmentação da próstata e das lesões",
                "Prostate and lesion segmentation",
                "Segmentación de la próstata y de las lesiones",
              )}
            </div>
            <h2 id="segTitle">{titulo}</h2>
            <p>
              {t(
                "Até onde vai o contorno de uma lesão? A equipe da ARARAT investigou como a precisão da IA varia com o tamanho da próstata e das lesões.",
                "Where does a lesion end? ARARAT researchers studied how segmentation performance varies with prostate and lesion size.",
                "¿Dónde termina una lesión? El equipo de ARARAT estudió cómo varía la precisión de la segmentación según el tamaño de la próstata y de las lesiones.",
              )}
            </p>
            {!completo && (
              <div className="journalStatus">
                <strong>Academic Radiology</strong> ·{" "}
                {t(
                  "Manuscrito submetido, ainda não publicado",
                  "Submitted manuscript, not yet published",
                  "Manuscrito enviado, aún no publicado",
                )}
              </div>
            )}
          </div>
          <aside className="affiliation">
            <div className="affiliationArt">
              <canvas aria-hidden="true" />
              <img
                src="/ararat/pesquisa/einstein.png"
                loading="lazy"
                alt=""
                width="128"
                height="128"
              />
            </div>
            <p>
              {t(
                "Cinco dos sete autores têm vínculo com o ",
                "Five of the seven authors are affiliated with ",
                "Cinco de los siete autores están vinculados al ",
              )}
              <strong>Hospital Israelita Albert Einstein</strong>.
            </p>
            <Link destino={colecao} tipo="imageSource" externo>
              <span>
                <small>
                  {t(
                    "Fonte das imagens",
                    "Image source",
                    "Fuente de las imágenes",
                  )}{" "}
                  · UCLA
                </small>
                Prostate-MRI-US-Biopsy
              </span>
            </Link>
          </aside>
        </div>
        {completo ? (
          <>
            <div className="segBody lift" id="resultados-segmentacao">
              <div>
                <div className="tag">
                  {t(
                    "Submetido à Academic Radiology",
                    "Submitted to Academic Radiology",
                    "Enviado a Academic Radiology",
                  )}
                </div>
                <h3>
                  {t(
                    "O quanto os contornos coincidem?",
                    "How closely do the outlines match?",
                    "¿Cuánto coinciden los contornos?",
                  )}
                </h3>
                <p>
                  {t(
                    "No teste interno, a equipe usou exames da coleção da UCLA que ficaram fora do treinamento. Um modelo delimitou a próstata e outro, as lesões. O índice Dice mede quanto cada contorno coincide com a referência. Um valor de 1 indica coincidência perfeita.",
                    "For internal testing, the team used scans from the UCLA collection held out of training. One model outlined the prostate and another outlined lesions. The Dice score measures overlap with the reference. A score of 1 means a perfect match.",
                    "En la prueba interna, el equipo usó estudios de la colección de UCLA que se reservaron fuera del entrenamiento. Un modelo delimitó la próstata y otro, las lesiones. El índice Dice mide la coincidencia con la referencia. Un valor de 1 indica coincidencia perfecta.",
                  )}
                </p>
                <dl className="segStats">
                  <div>
                    <dt>
                      {t(
                        "Próstata inteira",
                        "Whole gland",
                        "Próstata completa",
                      )}{" "}
                      · <span data-count>124</span>{" "}
                      {t("pacientes", "patients", "pacientes")}
                    </dt>
                    <dd>
                      <span data-count>{format(0.912)}</span>{" "}
                      <small>
                        {t("Dice médio", "Mean Dice", "Dice medio")}
                      </small>
                    </dd>
                  </div>
                  <div>
                    <dt>
                      {t("Lesões", "Lesions", "Lesiones")} ·{" "}
                      <span data-count>57</span>{" "}
                      {t("pacientes", "patients", "pacientes")}
                    </dt>
                    <dd>
                      <span data-count>{format(0.431)}</span>{" "}
                      <small>
                        {t(
                          "Dice mediano por paciente",
                          "Median patient-level Dice",
                          "Dice mediano por paciente",
                        )}
                      </small>
                    </dd>
                  </div>
                </dl>
                <p>
                  {t(
                    "Os contornos coincidiram mais em próstatas maiores. Para as lesões, a diferença entre faixas de volume só foi significativa na análise exploratória que reuniu os grupos de validação e teste.",
                    "Outlines matched more closely in larger prostates. For lesions, the difference between volume groups was significant only in an exploratory analysis pooling validation and test data.",
                    "Los contornos coincidieron más en próstatas de mayor tamaño. Para las lesiones, la diferencia entre grupos de volumen solo fue significativa en el análisis exploratorio que combinó validación y prueba.",
                  )}
                </p>
              </div>
              <figure className="overlapPlot">
                <figcaption>
                  <span className="studyLabel">
                    {t(
                      "Segmentação · Teste interno com dados da UCLA",
                      "Segmentation · Internal test on UCLA data",
                      "Segmentación · Prueba interna con datos de UCLA",
                    )}
                  </span>
                  {t(
                    "Lesões que atendem a cada critério",
                    "Lesions meeting each criterion",
                    "Lesiones que cumplen cada criterio",
                  )}
                </figcaption>
                <p>
                  {t(
                    "A IA marcou parte de 48 das 66 lesões de referência. Em 11, a sobreposição atingiu pelo menos 50% do volume combinado dos dois contornos.",
                    "Of 66 reference lesions, 48 overlapped a prediction. Only 11 met the 50% intersection over union threshold.",
                    "De 66 lesiones de referencia, 48 coincidieron en alguna medida con la predicción. Solo 11 alcanzaron una superposición de al menos el 50% según la IoU.",
                  )}
                </p>
                {thresholds.map(([label, n]) => (
                  <div className="overlapRow" key={n}>
                    <span>
                      {idioma === "en" ? label.replace(",", ".") : label}
                    </span>
                    <b>
                      <span data-count>{n}</span> / 66
                    </b>
                    <div aria-hidden="true">
                      <i style={{ width: (n / 66) * 100 + "%" }} />
                    </div>
                  </div>
                ))}
                <small>
                  {t(
                    "IoU é o volume em comum dividido pelo volume total da união. No primeiro critério, bastava um voxel em comum com uma previsão de pelo menos 20 voxels.",
                    "IoU is the intersection volume divided by the union volume. The first criterion required one shared voxel with a predicted component of at least 20 voxels.",
                    "IoU es el volumen de intersección dividido por el volumen de la unión. El primer criterio exigió un vóxel compartido con una predicción de al menos 20 vóxeles.",
                  )}
                </small>
              </figure>
            </div>
            <div className="segFoot">
              <h3 lang="en">
                Beyond Global Dice: How Does Deep Learning Segmentation
                Performance Vary on Prostate MRI?
              </h3>
              <div>
                <p>
                  {t(
                    "Estudo retrospectivo de uma única instituição, sem teste externo. Todos os pacientes do teste de lesões tinham câncer clinicamente significativo. Os resultados não estimam o desempenho em pacientes sem a doença nem validam a plataforma para uso clínico.",
                    "This retrospective, single-center study had no external test. All patients in the lesion test set had clinically significant cancer. The results do not estimate performance in patients without the disease or validate the platform for clinical use.",
                    "Estudio retrospectivo de un único centro, sin prueba externa. Todos los pacientes de la prueba de lesiones tenían cáncer clínicamente significativo. Los resultados no estiman el rendimiento en pacientes sin la enfermedad ni validan la plataforma para uso clínico.",
                  )}
                </p>
                <Link destino={colecao} externo>
                  {t(
                    "Consultar a base de imagens",
                    "View the dataset",
                    "Consultar la base de imágenes",
                  )}
                </Link>
              </div>
            </div>
          </>
        ) : null}
        <div className="researchLinks">
          {!completo && (
            <Link destino={url("evidence", "segmentacao")}>
              {t(
                "Explorar os resultados",
                "Explore the results",
                "Explorar los resultados",
              )}
            </Link>
          )}
          <button className="textlink contact" data-why="2">
            {t(
              "Falar com a equipe de pesquisa",
              "Contact the research team",
              "Contactar al equipo de investigación",
            )}{" "}
            <Icon id="away" />
          </button>
        </div>
      </div>
    </section>
  );
}
