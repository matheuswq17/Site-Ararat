import { Capas } from "./Capas";
import { Segmentacao } from "./Segmentacao";
import type { Idioma } from "@/lib/ararat/conteudo";
import { LinkAcao as Link, Encerrar, dados } from "./base";
export function Evidencias({ idioma }: { idioma: Idioma }) {
  const { db, t } = dados(idioma),
    e = db.evidencia,
    pub = db.publicacao,
    doi = "https://doi.org/" + pub.doi;
  const contornos = t("Segmentação", "Segmentation", "Segmentación");
  const publicado = t("Publicado", "Published", "Publicado");
  const submetido = t("Submetido", "Submitted", "Enviado");
  const resumo = [
    {
      status: publicado,
      revista: "Clinical Radiology",
      destino: "#estudo-isup",
      titulo: t("A imagem em T2 distingue grupos ISUP?", "Can T2 imaging distinguish ISUP groups?", "¿La imagen T2 distingue grupos ISUP?"),
      texto: t("O estudo avaliou 112 lesões já localizadas na base PROSTATEx. Não testou a detecção automática nem a classificação PI-RADS.", "The study evaluated 112 previously located PROSTATEx lesions. It did not test automatic detection or PI-RADS scoring.", "El estudio evaluó 112 lesiones ya localizadas en PROSTATEx. No probó la detección automática ni la clasificación PI-RADS."),
      link: t(
        "Ver a classificação ISUP",
        "Explore ISUP classification",
        "Ver la clasificación ISUP",
      ),
    },
    {
      status: submetido,
      revista: "Academic Radiology",
      destino: "#segmentacao",
      titulo: t("Até onde os contornos coincidem?", "How closely do the contours match?", "¿Cuánto coinciden los contornos?"),
      texto: t("O teste interno comparou os contornos da próstata e das lesões com referências da UCLA. O artigo foi submetido e ainda não foi publicado.", "An internal test compared prostate and lesion outlines with UCLA references. The paper was submitted and has not yet been published.", "Una prueba interna comparó contornos de próstata y lesiones con referencias de UCLA. El artículo está enviado y aún no se ha publicado."),
      link: t(
        "Ver a segmentação",
        "Explore segmentation",
        "Ver la segmentación",
      ),
    },
  ];
  const rapido = t("Leitura rápida", "At a glance", "Lectura rápida");
  const num = (n: number, digits = 1) =>
    n.toLocaleString(idioma, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
  const metrics = [
    [t("Sensibilidade", "Sensitivity", "Sensibilidad"), 85.7],
    [t("Especificidade", "Specificity", "Especificidad"), 78.6],
    [t("Acurácia", "Accuracy", "Exactitud"), 81.0],
  ] as const;
  const intervals = [
    ["AUC", 0.84, 0.63, 0.98],
    [
      t("Precisão média", "Average precision", "Precisión media"),
      0.7,
      0.35,
      0.97,
    ],
  ] as const;
  return (
    <>
      <section className="wrap researchHead">
        <div className="tag">{t("Evidências", "Evidence", "Evidencia")}</div>
        <h1>{t("O que já foi avaliado?", "What has been evaluated?", "¿Qué se ha evaluado?")}</h1>
        <p>{t(
          "Dois estudos de RM de próstata investigam perguntas diferentes. Veja o que cada um permite concluir.",
          "Two prostate MRI studies address different questions. Explore their findings and limits.",
          "Dos estudios de RM de próstata abordan preguntas distintas. Conozca sus resultados y límites.",
        )}</p>
      </section>
      <div className="studyLinks">
        <div className="wrap">
          <a href="#resumo">{t("Resumo", "Summary", "Resumen")}</a>
          <a href="#estudo-isup">ISUP</a>
          <a href="#segmentacao">
            {t("Segmentação", "Segmentation", "Segmentación")}
          </a>
        </div>
      </div>
      <section id="resumo" className="light">
        <div className="wrap space">
          <div className="tag">{rapido}</div>
          <div className="columns lift paperSummary">
            <Capas idioma={idioma} resumo />
            <div className="brief">
              {resumo.map(
                ({ status, revista, destino, titulo, texto, link }) => (
                  <div key={revista}>
                    <div className="studyLabel">
                      {status} · {revista}
                    </div>
                    <h3>{titulo}</h3>
                    <p>{texto}</p>
                    <Link destino={destino}>{link}</Link>
                  </div>
                ),
              )}
              <div>
                <h3>
                  {t(
                    "O que está em validação externa?",
                    "What is undergoing external validation?",
                    "¿Qué está en validación externa?",
                  )}
                </h3>
                <p>
                  {t(
                    "A frente de RM de próstata da ARARAT. A validação externa é separada dos dois estudos e ainda não tem resultados publicados por componente.",
                    "ARARAT’s prostate MRI program. External validation is separate from both studies. Results by component have yet to be published.",
                    "El programa de RM de próstata de ARARAT. La validación externa es independiente de ambos estudios y aún no hay resultados publicados por componente.",
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <article
        id="estudo-isup"
        className="wrap space studyReader"
        aria-labelledby="paperTitle"
      >
        <div id="fichas" className="journalHeader">
          <strong>Clinical Radiology</strong>
          <span>{publicado} · 2026</span>
        </div>
        <div id="isup" className="columns lift">
          <h2 id="paperTitle">{e.estudos[0].titulo}</h2>
          <div>
            <p>
              {t(
                "O estudo investigou se as características de uma lesão na ressonância ajudam a distinguir dois grupos de grau da biópsia, ISUP 1–2 e ISUP 3–5.",
                "The study examined whether MRI features of a lesion could distinguish between two groups of biopsy grades, ISUP 1–2 and ISUP 3–5.",
                "El estudio evaluó si las características de una lesión en la resonancia permiten distinguir dos grupos de grado de la biopsia, ISUP 1–2 e ISUP 3–5.",
              )}
            </p>
            <Link destino={doi} externo>
              {t(
                "Ler na Clinical Radiology",
                "Read in Clinical Radiology",
                "Leer en Clinical Radiology",
              )}
            </Link>
          </div>
        </div>
        <div className="studyRow lift">
          <div>
            <div className="tag">01　/　PROSTATEx</div>
            <h3>
              {t(
                "112 lesões confirmadas por biópsia",
                "112 biopsy-confirmed lesions",
                "112 lesiones confirmadas por biopsia",
              )}
            </h3>
            <p>
              {t(
                "A análise retrospectiva reuniu 77 lesões com ISUP abaixo de 3 e 35 com ISUP igual ou superior a 3.",
                "The retrospective analysis included 77 lesions graded below ISUP 3 and 35 graded ISUP 3 or higher.",
                "El análisis retrospectivo incluyó 77 lesiones con ISUP inferior a 3 y 35 con ISUP igual o superior a 3.",
              )}
            </p>
          </div>
          <figure className="gradePlot">
            <figcaption>
              {t(
                "Distribuição por grau ISUP",
                "Distribution by ISUP grade",
                "Distribución por grado ISUP",
              )}
            </figcaption>
            <div className="gradeBars">
              {[32.1, 36.6, 17.9, 7.1, 6.3].map((value, i) => (
                <div key={i}>
                  <span>ISUP {i + 1}</span>
                  <div
                    className="barColumn"
                    style={{ height: (value / 40) * 100 + "%" }}
                  >
                    <b data-count>{num(value)}%</b>
                  </div>
                </div>
              ))}
            </div>
          </figure>
        </div>
        <div className="studyRow lift">
          <div>
            <div className="tag">02　/　{t("Método", "Methods", "Método")}</div>
            <h3>
              {t(
                "Da imagem ao modelo",
                "From image to model",
                "De la imagen al modelo",
              )}
            </h3>
          </div>
          <div>
            <p>
              {t(
                "Nas imagens axiais em T2, a equipe posicionou regiões esféricas de 5 mm nos locais indicados pelo radiologista. O PyRadiomics extraiu 107 características de cada região.",
                "The team placed 5 mm spherical regions at locations marked by a radiologist on axial T2-weighted images. PyRadiomics extracted 107 features per region.",
                "En las imágenes axiales en T2, el equipo situó regiones esféricas de 5 mm en los puntos indicados por el radiólogo. PyRadiomics extrajo 107 características por región.",
              )}
            </p>
            <p>
              {t(
                "A equipe usou validação cruzada em dez partes no treinamento e reservou pacientes para um teste interno independente do treino.",
                "Training used ten-fold cross-validation. An internal test set included patients held out from training.",
                "El entrenamiento utilizó validación cruzada de diez particiones. El equipo reservó pacientes para una prueba interna independiente del entrenamiento.",
              )}
            </p>
          </div>
        </div>
        <div className="studyRow lift" id="resultados">
          <div>
            <div className="tag">03　/　Clinical Radiology · PROSTATEx</div>
            <h3>
              {t(
                "Classificação ISUP no teste interno",
                "ISUP classification on the internal test set",
                "Clasificación ISUP en la prueba interna",
              )}
            </h3>
            <p>
              {t(
                "O modelo com melhor desempenho foi o Random Forest. A área sob a curva (AUC) mede a capacidade de separar os dois grupos. O intervalo amplo indica incerteza na estimativa.",
                "Random forest performed best. The area under the curve (AUC) measures how well the model separates the two groups. The wide interval indicates uncertainty in the estimate.",
                "Random Forest obtuvo el mejor rendimiento. El área bajo la curva (AUC) mide la capacidad de separar los dos grupos. El intervalo amplio indica incertidumbre en la estimación.",
              )}
            </p>
          </div>
          <div>
            <figure className="intervalPlot">
              <figcaption>
                <span className="studyLabel">Clinical Radiology · ISUP</span>
                {t(
                  "Estimativas e intervalos de confiança de 95%",
                  "Estimates and 95% confidence intervals",
                  "Estimaciones e intervalos de confianza del 95%",
                )}
              </figcaption>
              {intervals.map(([label, score, low, high]) => (
                <div key={label}>
                  <div className="intervalLabel">
                    <span>{label}</span>
                    <span>
                      <b data-count>{num(score, 2)}</b>　({num(low, 2)}–
                      {num(high, 2)})
                    </span>
                  </div>
                  <div className="intervalTrack" aria-hidden="true">
                    <i
                      style={{
                        left: low * 100 + "%",
                        width: (high - low) * 100 + "%",
                      }}
                    />
                    <span style={{ left: score * 100 + "%" }} />
                  </div>
                </div>
              ))}
              <div className="plotTicks" aria-hidden="true">
                <span>0</span>
                <span>{num(0.5)}</span>
                <span>1</span>
              </div>
            </figure>
            <dl className="studyMetrics">
              {metrics.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd data-count>{num(value)}%</dd>
                </div>
              ))}
              <div>
                <dt>F1</dt>
                <dd data-count>{num(0.75, 2)}</dd>
              </div>
            </dl>
          </div>
        </div>
        <div className="studyRow lift" id="estudos">
          <div>
            <div className="tag">
              04　/　{t("Interpretação", "Interpretation", "Interpretación")}
            </div>
            <h3>
              {t(
                "Alcance do estudo",
                "Scope of the study",
                "Alcance del estudio",
              )}
            </h3>
          </div>
          <div>
            <p>
              {t(
                "O modelo recebeu a localização de lesões já conhecidas. O estudo não avaliou a busca de novas lesões nem validou a segmentação, o PI-RADS ou a plataforma para uso clínico.",
                "The model received the locations of known lesions. The study did not test detection of new lesions or validate segmentation, PI-RADS or the platform for clinical use.",
                "El modelo recibió la localización de lesiones conocidas. El estudio no evaluó la detección de nuevas lesiones ni validó la segmentación, PI-RADS o la plataforma para uso clínico.",
              )}
            </p>
          </div>
        </div>
        <div className="studyRef">
          <div className="tag">
            {t("Fonte dos gráficos", "Chart source", "Fuente de los gráficos")}
          </div>
          <cite lang="en">{pub.titulo}</cite>
          <p>
            V. A. Ohannesian, M. X. S. Toledo, L. A. P. Santos, M. J. Francisco
            Neto, R. G. Garcia
          </p>
          <p>Clinical Radiology · 2026 · DOI {pub.doi}</p>
          <div>
            <Link destino={doi} externo>
              {t("Artigo original", "Original article", "Artículo original")}
            </Link>
            <Link destino="https://pubmed.ncbi.nlm.nih.gov/42442123/" externo>
              PubMed
            </Link>
          </div>
        </div>
      </article>
      <Segmentacao idioma={idioma} completo />
      <Encerrar idioma={idioma} tema={2}>
        {t(
          "Converse sobre pesquisa.",
          "Let’s discuss research.",
          "Hablemos de investigación.",
        )}
      </Encerrar>
    </>
  );
}
