import { Capas } from "./Capas";
import { Segmentacao } from "./Segmentacao";
import type { Idioma } from "@/lib/ararat/conteudo";
import { videoDisponivel } from "@/lib/ararat/midia";
import { dados, Pessoas, Icon, LinkAcao as Link } from "./base";
export function Home({ idioma }: { idioma: Idioma }) {
  const { t, url, db } = dados(idioma);
  const hasVideo = videoDisponivel();
  return (
    <main id="inicio" tabIndex={-1}>
      <section className="first wrap">
        <div className="opening">
          <div className="intro">
            <h1>
              {t(
                "IA para revisar a RM de próstata.",
                "AI for prostate MRI review.",
                "IA para revisar la RM de próstata.",
              )}
            </h1>
            <div className="hair"></div>
            <p>
              {t(
                "O radiologista compara as marcações da IA com as imagens originais e decide o que usar.",
                "The radiologist compares AI annotations with the original images and decides what to use.",
                "El radiólogo compara las marcas de la IA con las imágenes originales y decide cuáles usar.",
              )}
            </p>
            <div className="actions demoActions">
              {hasVideo && (
                <a className="btn watchDemo" href={url("platform", "video")}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 2.5v11l9-5.5Z" />
                  </svg>
                  {t(
                    "Ver o software em uso",
                    "See the software in action",
                    "Ver el software en uso",
                  )}
                  <span>{db.plataforma.video.duracao}</span>
                </a>
              )}
              <Link
                destino="#demonstracao"
                tipo={hasVideo ? "textlink" : "btn"}
              >
                {t(
                  "Explorar os cortes",
                  "Explore slices",
                  "Explorar los cortes",
                )}
              </Link>
            </div>
            <a className="researchNote" href={url("evidence", "segmentacao")}>
              <img
                src="/ararat/pesquisa/einstein.png"
                width="88"
                height="88"
                alt=""
              />
              <span>
                <strong>
                  {t(
                    "Pesquisa em RM de próstata",
                    "Prostate MRI research",
                    "Investigación en RM de próstata",
                  )}
                </strong>
                {t(
                  "O estudo de segmentação tem coautores do Hospital Israelita Albert Einstein.",
                  "The segmentation study includes coauthors from Hospital Israelita Albert Einstein.",
                  "El estudio de segmentación cuenta con coautores del Hospital Israelita Albert Einstein.",
                )}
              </span>
              <Icon id="away" />
            </a>
          </div>
          <div className="artifact">
            <div className="visual">
              <canvas
                id="hero"
                width="1600"
                height="1400"
                role="img"
                aria-label={t(
                  "Treze cortes T2. No corte 8, os contornos, a lesão e a classificação PI-RADS 4 são fictícios.",
                  "Thirteen T2 slices. Slice 8 shows simulated contours, a fictional lesion and an illustrative PI-RADS 4 score.",
                  "Trece cortes T2. En el corte 8, los contornos, la lesión y la clasificación PI-RADS 4 son ficticios.",
                )}
              ></canvas>
            </div>
            <div className="artbar">
              <div className="caption">
                <span id="phase">
                  {t("Cortes de RM", "MRI slices", "Cortes de RM")}
                </span>
                <small>
                  {t(
                    "Simulação ilustrativa",
                    "Illustrative simulation",
                    "Simulación ilustrativa",
                  )}
                </small>
              </div>
              <div
                className="timeline"
                aria-label={t(
                  "Etapas da animação",
                  "Animation steps",
                  "Etapas de la animación",
                )}
              >
                <button
                  aria-label={t("Cortes de RM", "MRI slices", "Cortes de RM")}
                ></button>
                <button
                  aria-label={t(
                    "Zonas da próstata",
                    "Prostate zones",
                    "Zonas de la próstata",
                  )}
                ></button>
                <button
                  aria-label={t(
                    "Lesão simulada",
                    "Simulated lesion",
                    "Lesión simulada",
                  )}
                ></button>
                <button
                  aria-label={t(
                    "Revisão humana",
                    "Human review",
                    "Revisión humana",
                  )}
                ></button>
              </div>
              <button
                id="pauseHero"
                className="round pause"
                aria-label={t(
                  "Pausar animação",
                  "Pause animation",
                  "Pausar animación",
                )}
              ></button>
            </div>
          </div>
        </div>
        <div className="status">
          <a href={url("prostate")}>
            <b>{t("RM de próstata", "Prostate MRI", "RM de próstata")}</b>{" "}
            <span>
              {t(
                "Validação externa em curso",
                "External validation in progress",
                "Validación externa en curso",
              )}
            </span>
          </a>
          <a href={url("thyroid")}>
            <b>
              {t(
                "Ultrassom de tireoide",
                "Thyroid ultrasound",
                "Ecografía de tiroides",
              )}
            </b>{" "}
            <span>
              {t("Em desenvolvimento", "In development", "En desarrollo")}
            </span>
          </a>
        </div>
      </section>
      <section className="light workstation" id="demonstracao">
        <div className="wrap">
          <div className="split lift">
            <div>
              <div className="tag">ARARAT Viewer</div>
              <h2>
                {t("O radiologista", "The radiologist", "El radiólogo")}
                <br />
                {t("decide.", "decides.", "decide.")}
              </h2>
            </div>
            <div className="viewerTools">
              <div className="sliceHeader">
                <div>
                  {t("T2 axial", "Axial T2", "T2 axial")}
                  <span id="number">08 / 13</span>
                </div>
                <div className="slicePlayback">
                  <button
                    type="button"
                    id="slicePrev"
                    className="round"
                    aria-label={t(
                      "Corte anterior",
                      "Previous slice",
                      "Corte anterior",
                    )}
                  >
                    <Icon />
                  </button>
                  <button
                    type="button"
                    id="pauseDesk"
                    className="round pause"
                    aria-label={t(
                      "Pausar demonstração",
                      "Pause demo",
                      "Pausar demostración",
                    )}
                  />
                  <button
                    type="button"
                    id="sliceNext"
                    className="round"
                    aria-label={t(
                      "Próximo corte",
                      "Next slice",
                      "Corte siguiente",
                    )}
                  >
                    <Icon />
                  </button>
                </div>
              </div>
              <div className="sliceWindow">
                <div
                  id="slice"
                  role="radiogroup"
                  aria-label={t(
                    "Cortes axiais",
                    "Axial slices",
                    "Cortes axiales",
                  )}
                >
                  {Array.from({ length: 13 }, (_, i) => (
                    <button
                      type="button"
                      key={i}
                      role="radio"
                      aria-checked={i === 7}
                      tabIndex={i === 7 ? 0 : -1}
                      aria-label={t("Corte", "Slice", "Corte") + " " + (i + 1)}
                    >
                      <img
                        src={
                          "/ararat/home-aprovada/prostatex/t2-" +
                          String(i + 3).padStart(2, "0") +
                          ".webp"
                        }
                        width="80"
                        height="70"
                        alt=""
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="sliceActions">
                <div
                  className="sliceLayers"
                  role="group"
                  aria-label={t("Camada", "Layer", "Capa")}
                >
                  <button type="button" id="sliceOriginal" aria-pressed="false">
                    Original
                  </button>
                  <button type="button" id="mask" aria-pressed="true">
                    {t("Contornos", "Contours", "Contornos")}
                  </button>
                </div>
                <button type="button" id="sliceTarget">
                  {t("Ver lesão", "View lesion", "Ver lesión")}
                </button>
              </div>
            </div>
          </div>
          <div className="work lift">
            <div className="workScene">
              <img
                src="/ararat/home-aprovada/radiologista.webp"
                width="1672"
                height="941"
                loading="lazy"
                alt={t(
                  "Radiologista à esquerda do monitor, com a mão direita no mouse.",
                  "Radiologist to the left of the monitor, right hand on the mouse.",
                  "Radiólogo a la izquierda del monitor, con la mano derecha en el ratón.",
                )}
              />
              <div className="monitor">
                <canvas
                  id="desk"
                  width="1080"
                  height="600"
                  role="img"
                  aria-label={t(
                    "Exemplo interativo do Viewer, com comparação de camadas.",
                    "Interactive Viewer example comparing layers.",
                    "Ejemplo interactivo de Viewer para comparar capas.",
                  )}
                ></canvas>
              </div>
            </div>
          </div>
          <div className="below">
            <span>
              {t(
                "Simulação do Viewer · Lesão e classificação fictícias",
                "Viewer simulation · Fictional lesion and score",
                "Simulación de Viewer · Lesión y clasificación ficticias",
              )}
            </span>
            {hasVideo && (
              <a className="textlink" href={url("platform", "video")}>
                {t(
                  "Ver gravação do software",
                  "Watch the software recording",
                  "Ver grabación del software",
                )}{" "}
                <svg>
                  <use href="#away" />
                </svg>
              </a>
            )}
          </div>
          <details className="imageCredit">
            <summary>
              {t(
                "Créditos das imagens",
                "Image credits",
                "Créditos de las imágenes",
              )}{" "}
              · PROSTATEx
            </summary>
            <p>
              Litjens, G., Debats, O., Barentsz, J., Karssemeijer, N., &amp;
              Huisman, H. (2017). SPIE-AAPM PROSTATEx Challenge Data (Version 2)
              [dataset]. The Cancer Imaging Archive.{" "}
              <a href="https://doi.org/10.7937/K9TCIA.2017.MURS5CL">
                doi:10.7937/K9TCIA.2017.MURS5CL
              </a>{" "}
              ·{" "}
              <a href="https://creativecommons.org/licenses/by/3.0/">
                CC BY 3.0
              </a>
            </p>
            <p>
              {t(
                "Imagens recortadas, redimensionadas e com contraste ajustado. Contornos, lesão e classificação simulados.",
                "Images cropped, resized and contrast adjusted. Contours, lesion and score are simulated.",
                "Imágenes recortadas y redimensionadas con contraste ajustado. Contornos, lesión y clasificación simulados.",
              )}
            </p>
          </details>
        </div>
      </section>
      <section id="plataforma" className="wrap space">
        <div className="split lift">
          <div>
            <div className="tag">
              {t("Plataforma", "Platform", "Plataforma")}
            </div>
            <h2>
              {t(
                "Do exame à revisão.",
                "From exam to review.",
                "Del examen a la revisión.",
              )}
            </h2>
          </div>
          <p className="context">
            {t(
              "O Hub organiza os casos. Durante o preparo, o Model gera as marcações que o radiologista revisa no Viewer.",
              "Hub organizes cases. During preparation, Model generates the annotations the radiologist reviews in Viewer.",
              "Hub organiza los casos. Durante la preparación, Model genera las marcas que el radiólogo revisa en Viewer.",
            )}
          </p>
        </div>
        <div className="chapters lift">
          <div className="display">
            <canvas
              id="product"
              role="img"
              width="980"
              height="698"
              aria-label={t(
                "Ilustração animada do capítulo selecionado",
                "Animation of the selected chapter",
                "Animación del capítulo seleccionado",
              )}
            ></canvas>
            <div className="readout">
              <small>
                {t(
                  "Demonstração ilustrativa",
                  "Illustrative demo",
                  "Demostración ilustrativa",
                )}
              </small>
              <button
                id="pauseProduct"
                className="pause round"
                aria-label={t(
                  "Pausar sequência",
                  "Pause sequence",
                  "Pausar secuencia",
                )}
              ></button>
            </div>
          </div>
          <div className="items">
            <article>
              <button
                className="choice"
                aria-expanded="false"
                aria-controls="txt0"
              >
                <small>01</small> Hub
                <svg>
                  <use href="#plus" />
                </svg>
              </button>
              <div className="fold" id="txt0">
                <div>
                  <p>
                    {t(
                      "O Hub recebe as séries de imagens, prepara os exames e organiza a fila de revisão.",
                      "Hub receives image series, prepares exams and organizes the review queue.",
                      "Hub recibe las series de imágenes, prepara los exámenes y organiza la cola de revisión.",
                    )}
                  </p>
                  <a href={url("platform", "receber")} className="textlink">
                    {t("Conhecer o Hub", "Explore Hub", "Conocer Hub")}{" "}
                    <svg>
                      <use href="#away" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
            <article>
              <button
                className="choice"
                aria-expanded="false"
                aria-controls="txt1"
              >
                <small>02</small> Model
                <svg>
                  <use href="#plus" />
                </svg>
              </button>
              <div className="fold" id="txt1">
                <div>
                  <p>
                    {t(
                      "Cada modelo atua em uma tarefa específica, como delimitar a glândula ou identificar suas zonas.",
                      "Each model performs a specific task, such as outlining the gland or identifying its zones.",
                      "Cada modelo realiza una tarea específica, como delimitar la glándula o identificar sus zonas.",
                    )}
                  </p>
                  <a href={url("prostate", "componentes")} className="textlink">
                    {t(
                      "Explorar os componentes",
                      "Explore components",
                      "Explorar los componentes",
                    )}{" "}
                    <svg>
                      <use href="#away" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
            <article className="on">
              <button
                className="choice"
                aria-expanded="true"
                aria-controls="txt2"
              >
                <small>03</small> Viewer
                <svg>
                  <use href="#plus" />
                </svg>
              </button>
              <div className="fold" id="txt2">
                <div>
                  <p>
                    {t(
                      "No Viewer, o radiologista compara imagens e marcações. Ele pode confirmar, corrigir ou rejeitar cada saída.",
                      "In Viewer, the radiologist compares images and annotations, then confirms, corrects or rejects each output.",
                      "En Viewer, el radiólogo compara imágenes y marcas. Puede confirmar, corregir o rechazar cada resultado.",
                    )}
                  </p>
                  <a href={url("platform", "revisar")} className="textlink">
                    {t("Conhecer o Viewer", "Explore Viewer", "Conocer Viewer")}{" "}
                    <svg>
                      <use href="#away" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
        <div className="reportLink">
          <p>
            {t(
              "Após a revisão, a ARARAT gera o laudo com as imagens e os volumes da próstata e das lesões.",
              "After review, ARARAT generates a report with images and volumes for the prostate and lesions.",
              "Tras la revisión, ARARAT genera el informe con las imágenes y los volúmenes de la próstata y de las lesiones.",
            )}
          </p>
          <Link destino={url("platform", "laudo")}>
            {t("Explorar o laudo", "Explore the report", "Explorar el informe")}
          </Link>
        </div>
      </section>
      <section className="wrap space sol" id="solucoes">
        <div className="tag">{t("Soluções", "Solutions", "Soluciones")}</div>
        <h2 className="lift">
          {t(
            "Frentes de desenvolvimento.",
            "Areas of development.",
            "Áreas de desarrollo.",
          )}
        </h2>
        <details id="prostata">
          <summary>
            <canvas width="172" height="132" aria-hidden="true"></canvas>
            <h3>{t("RM de próstata", "Prostate MRI", "RM de próstata")}</h3>
            <span>
              {t(
                "Validação externa em curso",
                "External validation in progress",
                "Validación externa en curso",
              )}
            </span>
            <svg>
              <use href="#plus" />
            </svg>
          </summary>
          <div className="detail">
            <p>
              {t(
                "Segmentação da glândula e das zonas, localização e segmentação de lesões e classificação PI-RADS em desenvolvimento. O protocolo e o escopo da validação externa por componente ainda não foram publicados.",
                "Gland and zone segmentation, lesion localization and segmentation, and PI-RADS classification in development. The external validation protocol and its scope by component have not been published.",
                "Segmentación de la glándula y las zonas, localización y segmentación de lesiones y clasificación PI-RADS en desarrollo. Aún no se han publicado el protocolo ni el alcance de la validación externa por componente.",
              )}
            </p>
            <a className="textlink" href={url("prostate")}>
              {t(
                "Ver os quatro componentes",
                "View all four components",
                "Ver los cuatro componentes",
              )}{" "}
              <svg>
                <use href="#away" />
              </svg>
            </a>
          </div>
        </details>
        <details id="tireoide">
          <summary>
            <canvas width="172" height="132" aria-hidden="true"></canvas>
            <h3>
              {t(
                "Ultrassom de tireoide",
                "Thyroid ultrasound",
                "Ecografía de tiroides",
              )}
            </h3>
            <span>
              {t("Em desenvolvimento", "In development", "En desarrollo")}
            </span>
            <svg>
              <use href="#plus" />
            </svg>
          </summary>
          <div className="detail">
            <p>
              {t(
                "A frente de ultrassom de tireoide está em desenvolvimento. Ainda não há previsão pública de disponibilidade.",
                "Thyroid ultrasound is in development. No release date has been announced.",
                "La ecografía de tiroides está en desarrollo. Aún no se ha anunciado una fecha de disponibilidad.",
              )}
            </p>
            <a className="textlink" href={url("thyroid")}>
              {t(
                "Acompanhar a frente",
                "Explore this work",
                "Conocer el proyecto",
              )}{" "}
              <svg>
                <use href="#away" />
              </svg>
            </a>
          </div>
        </details>
      </section>
      <Segmentacao idioma={idioma} />
      <section id="evidencias" aria-labelledby="homeStudies">
        <div className="wrap space evid lift">
          <div className="evidHeading">
            <div className="tag">
              {t("Evidências", "Evidence", "Evidencia")}
            </div>
            <h2 id="homeStudies">
              {t(
                "Pesquisa em RM de próstata.",
                "Prostate MRI research.",
                "Investigación en RM de próstata.",
              )}
            </h2>
          </div>
          <Capas idioma={idioma} inicio />
          <div className="researchList">
            <a href={url("evidence", "estudo-isup")}>
              <span>
                {t("Publicado", "Published", "Publicado")} · Clinical Radiology
                · 2026
              </span>
              <strong>
                {t(
                  "Classificação ISUP por radiômica em T2",
                  "ISUP classification using T2 radiomics",
                  "Clasificación ISUP por radiómica en T2",
                )}
              </strong>
              <Icon id="away" />
            </a>
            <a href={url("evidence", "segmentacao")}>
              <span>
                {t("Submetido", "Submitted", "Enviado")} · Academic Radiology
              </span>
              <strong>
                {t(
                  "Segmentação da próstata e das lesões",
                  "Prostate and lesion segmentation",
                  "Segmentación de la próstata y de las lesiones",
                )}
              </strong>
              <Icon id="away" />
            </a>
            <p>
              {t(
                "Os dois estudos usaram bases públicas e testes internos. A validação externa em RM de próstata é uma etapa separada.",
                "Both studies used public datasets and internal tests. External validation in prostate MRI is a separate step.",
                "Ambos estudios utilizaron datos públicos y pruebas internas. La validación externa en RM de próstata es una etapa aparte.",
              )}
            </p>
            <div className="researchLinks">
              <Link destino={url("evidence")}>
                {t("Todas as evidências", "All evidence", "Toda la evidencia")}
              </Link>
              <Link destino={"https://doi.org/" + db.publicacao.doi} externo>
                {t(
                  "Ler o artigo publicado",
                  "Read the published article",
                  "Leer el artículo publicado",
                )}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section id="empresa" className="light">
        <div className="wrap space">
          <div className="tag">{t("Empresa", "Company", "Empresa")}</div>
          <div className="peopleTop lift">
            <h2>
              {t(
                "Quem faz a ARARAT.",
                "The people behind ARARAT.",
                "Quiénes somos.",
              )}
            </h2>
            <a href={url("company")} className="textlink">
              {t("Sobre a empresa", "About us", "Sobre la empresa")}{" "}
              <svg>
                <use href="#away" />
              </svg>
            </a>
          </div>
          <Pessoas idioma={idioma} />
        </div>
      </section>
      <section className="mount">
        <canvas id="mountain" aria-hidden="true"></canvas>
        <div className="wrap lift">
          <h2>{t("Vamos conversar?", "Let’s talk.", "¿Hablamos?")}</h2>
          <div className="actions">
            <button className="btn contact" data-why="1">
              {t(
                "Conhecer a plataforma",
                "Explore the platform",
                "Conocer la plataforma",
              )}{" "}
              <Icon id="away" />
            </button>
            <button className="textlink contact" data-why="2">
              {t(
                "Propor uma pesquisa",
                "Propose a study",
                "Proponer un estudio",
              )}{" "}
              <Icon id="away" />
            </button>
          </div>
        </div>
        <button
          className="pause round"
          id="pauseMount"
          aria-label={t("Pausar montanha", "Pause mountain", "Pausar montaña")}
        ></button>
      </section>
    </main>
  );
}
