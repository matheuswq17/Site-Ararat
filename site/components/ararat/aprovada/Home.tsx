import type { Idioma } from "@/lib/ararat/conteudo";
import { dados, Pessoas } from "./base";
export function Home({ idioma }: { idioma: Idioma }) {
  const { t, url } = dados(idioma);
  return (
    <main id="inicio" tabIndex={-1}>
      <section className="first wrap">
        <div className="opening">
          <div className="intro">
            <h1>
              {t(
                "IA para revisão de imagens médicas.",
                "AI for medical image review.",
                "IA para revisar imágenes médicas.",
              )}
            </h1>
            <div className="hair"></div>
            <p>
              {t(
                "Na RM de próstata, o radiologista compara as marcações da IA com as imagens originais e decide o que usar.",
                "In prostate MRI, the radiologist compares AI annotations with the original images and decides what to use.",
                "En la RM de próstata, el radiólogo compara las marcas de la IA con las imágenes originales y decide cuáles usar.",
              )}
            </p>
            <div className="actions">
              <a href="#demonstracao" className="btn">
                {t("Ver como funciona", "See how it works", "Cómo funciona")}{" "}
                <svg className="down">
                  <use href="#arr" />
                </svg>
              </a>
              <a className="textlink" href={url("prostate")}>
                {t("RM de próstata", "Prostate MRI", "RM de próstata")}{" "}
                <svg>
                  <use href="#arr" />
                </svg>
              </a>
            </div>
          </div>
          <div className="artifact">
            <div className="visual">
              <canvas
                id="hero"
                width="1600"
                height="1400"
                role="img"
                aria-label={t(
                  "Treze cortes T2. No corte 10, os contornos, a lesão e a classificação PI-RADS 4 são fictícios.",
                  "Thirteen T2 slices. Slice 10 shows simulated contours, a fictional lesion and an illustrative PI-RADS 4 score.",
                  "Trece cortes T2. En el corte 10, los contornos, la lesión y la clasificación PI-RADS 4 son ficticios.",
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
            <div className="context">
              <p>
                {t(
                  "Percorra os cortes e compare a imagem com e sem os contornos. A lesão e a classificação são fictícias.",
                  "Scroll through the slices and compare the image with and without contours. The lesion and score are fictional.",
                  "Recorra los cortes y compare la imagen con y sin contornos. La lesión y la clasificación son ficticias.",
                )}
              </p>
              <label className="slices" htmlFor="slice">
                <span>{t("T2 axial", "Axial T2", "T2 axial")}</span>
                <input
                  type="range"
                  id="slice"
                  aria-label={t("Corte axial", "Axial slice", "Corte axial")}
                  min="3"
                  max="15"
                  step="1"
                  defaultValue="10"
                />
                <span id="number">10 / 19</span>
              </label>
              <div className="inrow">
                <button className="btn black" id="mask" aria-pressed="true">
                  <svg>
                    <use href="#eye" />
                  </svg>
                  <span>
                    {t(
                      "Ocultar contornos",
                      "Hide contours",
                      "Ocultar contornos",
                    )}
                  </span>
                </button>
                <button
                  id="pauseDesk"
                  className="round pause"
                  aria-label={t(
                    "Pausar demonstração",
                    "Pause demo",
                    "Pausar demostración",
                  )}
                ></button>
              </div>
            </div>
          </div>
          <div className="work lift">
            <img
              src="/ararat/home-aprovada/monitor.png"
              alt={t(
                "Cena ilustrativa de um profissional diante de um monitor.",
                "Illustration of a professional at a monitor.",
                "Ilustración de un profesional frente a un monitor.",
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
          <div className="below">
            <span>
              {t(
                "Simulação do Viewer · Dados ilustrativos",
                "Viewer simulation · Illustrative data",
                "Simulación de Viewer · Datos ilustrativos",
              )}
            </span>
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
                  <a href={url("prostate")} className="textlink">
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
      <section id="evidencias" className="light">
        <div className="wrap space">
          <div className="tag">{t("Evidências", "Evidence", "Evidencia")}</div>
          <div className="evid lift">
            <div>
              <h2>
                {t(
                  "O que a pesquisa mostra?",
                  "What does research show?",
                  "¿Qué muestra la investigación?",
                )}
              </h2>
              <a href={url("evidence")} className="textlink">
                {t("Todas as evidências", "All evidence", "Toda la evidencia")}{" "}
                <svg>
                  <use href="#away" />
                </svg>
              </a>
            </div>
            <div>
              <div className="tag">Clinical Radiology　/　2026</div>
              <h3>
                {t(
                  "Classificação ISUP por radiômica em T2",
                  "ISUP classification using T2 radiomics",
                  "Clasificación ISUP por radiómica en T2",
                )}
              </h3>
              <p>
                {t(
                  "O estudo avaliou internamente um modelo de classificação com imagens da coleção pública PROSTATEx.",
                  "The study internally evaluated a classification model using images from the public PROSTATEx collection.",
                  "El estudio evaluó internamente un modelo de clasificación con imágenes de la colección pública PROSTATEx.",
                )}
              </p>
              <p>
                <strong>
                  {t(
                    "Limite do estudo",
                    "Study limitation",
                    "Límite del estudio",
                  )}
                </strong>
                <br />
                {t(
                  "Essa avaliação não valida a plataforma, o classificador PI-RADS ou os componentes de segmentação.",
                  "This evaluation does not validate the platform, the PI-RADS classifier or the segmentation components.",
                  "Esta evaluación no valida la plataforma, el clasificador PI-RADS ni los componentes de segmentación.",
                )}
              </p>
              <a
                className="textlink"
                href="https://doi.org/10.1016/j.crad.2026.107417"
                target="_blank"
                rel="noopener"
              >
                {t("Ler o artigo", "Read article", "Leer artículo")}{" "}
                <svg>
                  <use href="#away" />
                </svg>
              </a>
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
          <button className="btn contact">
            {t("Fale com a ARARAT", "Contact ARARAT", "Contactar con ARARAT")}{" "}
            <svg>
              <use href="#away" />
            </svg>
          </button>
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
