import { Ampliar } from "./Ampliar";
import { Destaques } from "./Modelos";
import type { Idioma } from "@/lib/ararat/conteudo";
import { VIDEO_PLATAFORMA, plataformaDisponivel } from "@/lib/ararat/midia";
import { dados, Icon, LinkAcao as Link } from "./base";
export function Home({ idioma }: { idioma: Idioma }) {
  const { t, url } = dados(idioma);
  const hasVideo = plataformaDisponivel();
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
                "A IA delimita a próstata e suas zonas, sinaliza lesões suspeitas e sugere uma classificação para cada uma. O radiologista revisa os achados e confere o laudo gerado automaticamente.",
                "AI outlines the prostate and its zones, flags suspicious lesions and suggests a score for each one. The radiologist reviews the findings and checks the automatically generated report.",
                "La IA delimita la próstata y sus zonas, señala lesiones sospechosas y propone una clasificación para cada una. El radiólogo revisa los hallazgos y comprueba el informe generado automáticamente.",
              )}
            </p>
            <div className="actions demoActions">
              {hasVideo && (
                <a className="btn watchDemo" href={url("platform", "video")}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M4 2.5v11l9-5.5Z" />
                  </svg>
                  {t("Visão geral", "Overview", "Visión general")}
                  <span>{VIDEO_PLATAFORMA.duracao} s</span>
                </a>
              )}
              <a className="caseDemo" href={url("platform") + "?demo=viewer&cena=0#video"}>
                {t("Caso no Viewer", "Viewer case", "Caso en Viewer")} <span>1:54</span>
              </a>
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
                    "Estudo de segmentação · Submetido",
                    "Segmentation study · Submitted",
                    "Estudio de segmentación · Enviado",
                  )}
                </strong>
                {t(
                  "Cinco dos sete autores têm vínculo com o Hospital Israelita Albert Einstein.",
                  "Five of the seven authors are affiliated with Hospital Israelita Albert Einstein.",
                  "Cinco de los siete autores están vinculados al Hospital Israelita Albert Einstein.",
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
          <a href="#demonstracao">
            {t("Explorar um corte", "Explore a slice", "Explorar un corte")}{" "}
            <Icon cl="down" />
          </a>
        </div>
      </section>
      <section className="light workstation" id="demonstracao">
        <div className="wrap">
          <div className="split lift">
            <div>
              <div className="tag">
                ARARAT Viewer · {t("Corte interativo", "Interactive slice", "Corte interactivo")}
              </div>
              <h2>
                {t("O radiologista", "The radiologist", "El radiólogo")} <br />
                {t("decide.", "decides.", "decide.")}
              </h2>
              <p className="sliceIntro" id="modelos">
                {t(
                  "Alterne entre a imagem original, os contornos e a lesão. A IA sugere a categoria PI-RADS. O radiologista define a classificação final.",
                  "Compare the original image, contours and lesion. AI suggests a PI-RADS category. The radiologist makes the final assessment.",
                  "Compare la imagen original, los contornos y la lesión. La IA sugiere la categoría PI-RADS. El radiólogo define la clasificación final.",
                )}
              </p>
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
                  <button type="button" id="sliceOriginal" aria-pressed="true">
                    Original
                  </button>
                  <button type="button" id="mask" aria-pressed="false">
                    {t("Contornos", "Contours", "Contornos")}
                  </button>
                  <button type="button" id="sliceTarget" aria-pressed="false">
                    {t("Lesão", "Lesion", "Lesión")}
                  </button>
                </div>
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
                <span id="sliceGrade" hidden>
                  PI-RADS 4
                </span>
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
              <Ampliar idioma={idioma} />
            </div>
          </div>
          <div className="below">
            <span>
              {t(
                "Lesão e PI-RADS fictícios",
                "Fictional lesion and score",
                "Lesión y clasificación ficticias",
              )}
            </span>
            <Link destino={url("prostate", "componentes")}>
              {t("Conhecer os quatro modelos", "Explore all four models", "Conocer los cuatro modelos")}
            </Link>
          </div>
          <details id="creditosRM" className="imageCredit">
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
      <Destaques idioma={idioma} />
      <section className="mount">
        <canvas id="mountain" aria-hidden="true"></canvas>
        <div className="wrap lift">
          <h2>{t("Vamos conversar?", "Let’s talk.", "¿Hablamos?")}</h2>
          <div className="audiencePaths">
            {[
              [
                "1",
                t("Radiologistas", "Radiologists", "Radiólogos"),
                t(
                  "Solicitar demonstração",
                  "Request a demo",
                  "Solicitar demostración",
                ),
              ],
              [
                "3",
                t(
                  "Hospitais e clínicas",
                  "Hospitals and clinics",
                  "Hospitales y clínicas",
                ),
                t(
                  "Solicitar avaliação técnica",
                  "Request a technical review",
                  "Solicitar evaluación técnica",
                ),
              ],
              [
                "2",
                t("Pesquisadores", "Researchers", "Investigadores"),
                t(
                  "Propor uma pesquisa",
                  "Propose a study",
                  "Proponer un estudio",
                ),
              ],
            ].map(([why, nome, acao]) => (
              <button
                type="button"
                key={why}
                className="contact"
                data-why={why}
              >
                <small>{nome}</small>
                <span>
                  {acao} <Icon id="away" />
                </span>
              </button>
            ))}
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
