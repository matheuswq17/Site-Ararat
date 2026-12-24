import { Segmentacao } from "./Segmentacao";
import type { Idioma } from "@/lib/ararat/conteudo";
import {
  Abertura,
  Guia,
  Icon,
  LinkAcao as Link,
  Encerrar,
  dados,
} from "./base";
export function Evidencias({ idioma }: { idioma: Idioma }) {
  const { db, t } = dados(idioma),
    e = db.evidencia,
    pub = db.publicacao,
    doi = "https://doi.org/" + pub.doi;
  const classificacao = t(
    "Classificação ISUP",
    "ISUP classification",
    "Clasificación ISUP",
  );
  const contornos = t("Segmentação", "Segmentation", "Segmentación");
  const publicado = t("Publicado", "Published", "Publicado");
  const submetido = t("Submetido", "Submitted", "Enviado");
  const resumo = [
    {
      status: publicado,
      revista: "Clinical Radiology",
      destino: "#estudo-isup",
      titulo: t(
        "O que foi publicado?",
        "What has been published?",
        "¿Qué se ha publicado?",
      ),
      texto: t(
        "A equipe investigou se a radiômica em T2 distingue grupos de grau ISUP em 112 lesões já localizadas na base PROSTATEx.",
        "The team tested whether T2 radiomics could distinguish ISUP grade groups in 112 previously located lesions from PROSTATEx.",
        "El equipo evaluó si la radiómica en T2 distingue grupos de grado ISUP en 112 lesiones ya localizadas de PROSTATEx.",
      ),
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
      titulo: t(
        "O que foi submetido?",
        "What has been submitted?",
        "¿Qué se ha enviado?",
      ),
      texto: t(
        "Em outro estudo, a equipe mediu quanto os contornos da próstata e das lesões gerados pela IA coincidem com os de referência em exames da UCLA.",
        "A separate study measured how closely AI outlines of the prostate and lesions matched reference contours on scans from UCLA.",
        "En otro estudio, el equipo midió cuánto coinciden los contornos de la próstata y de las lesiones generados por la IA con los de referencia en estudios de UCLA.",
      ),
      link: t(
        "Ver a segmentação",
        "Explore segmentation",
        "Ver la segmentación",
      ),
    },
  ];
  const rapido = t("Leitura rápida", "At a glance", "Lectura rápida");
  const ler = t(
    "Explorar o estudo",
    "Explore the study",
    "Explorar el estudio",
  );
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
      <Abertura
        idioma={idioma}
        pagina="evidence"
        titulo={t(
          "O que já foi avaliado?",
          "What has been evaluated?",
          "¿Qué se ha evaluado?",
        )}
        texto={t(
          "Dois estudos independentes em RM de próstata. O artigo publicado trata da classificação ISUP. O manuscrito submetido avalia a segmentação da próstata e das lesões.",
          "Two independent prostate MRI studies. The published article examines ISUP classification. The submitted manuscript evaluates prostate and lesion segmentation.",
          "Dos estudios independientes de RM de próstata. El artículo publicado trata de la clasificación ISUP. El manuscrito enviado evalúa la segmentación de la próstata y de las lesiones.",
        )}
        arte={t(
          "Estudo ISUP · Capa ilustrativa",
          "ISUP study · Illustrative cover",
          "Estudio ISUP · Portada ilustrativa",
        )}
      >
        <Link destino="#resumo" tipo="btn">
          {rapido}
        </Link>
        <Link destino="#segmentacao">
          {t(
            "Estudo de segmentação",
            "Segmentation study",
            "Estudio de segmentación",
          )}
        </Link>
      </Abertura>
      <Guia
        itens={[
          ["resumo", t("Resumo", "Summary", "Resumen")],
          ["estudo-isup", classificacao],
          ["segmentacao", contornos],
        ]}
      />
      <section id="resumo" className="light">
        <div className="wrap space">
          <div className="tag">{rapido}</div>
          <div className="columns lift paperSummary">
            <div className="coverColumn">
              <a
                className="journalCover"
                href="#estudo-isup"
                aria-label={ler + " · Clinical Radiology"}
              >
                <span className="journalName">Clinical Radiology</span>
                <span className="journalLine">
                  <span>2026</span>
                  <span>{pub.autores}</span>
                </span>
                <canvas
                  id="studyCover"
                  width="1032"
                  height="774"
                  aria-hidden="true"
                />
                <span className="journalTitle">
                  {t(
                    "Classificação ISUP",
                    "ISUP classification",
                    "Clasificación ISUP",
                  )}
                </span>
                <span className="journalLine">
                  {t("Radiômica em T2", "T2 radiomics", "Radiómica en T2")}
                  <Icon cl="down" />
                </span>
              </a>
              <small>
                {t(
                  "Capa ilustrativa da ARARAT",
                  "Illustrative cover by ARARAT",
                  "Portada ilustrativa de ARARAT",
                )}
              </small>
            </div>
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
                    <b>{num(value)}%</b>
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
                      <b>{num(score, 2)}</b>　({num(low, 2)}–{num(high, 2)})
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
                  <dd>{num(value)}%</dd>
                </div>
              ))}
              <div>
                <dt>F1</dt>
                <dd>{num(0.75, 2)}</dd>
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
