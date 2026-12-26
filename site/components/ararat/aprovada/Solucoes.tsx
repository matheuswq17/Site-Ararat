import type { Idioma } from "@/lib/ararat/conteudo";
import {
  Abertura,
  Guia,
  Lead,
  Ficha,
  Icon,
  LinkAcao as Link,
  Encerrar,
  Pausa,
  dados,
} from "./base";
type Props = { idioma: Idioma };
export function Solucoes({ idioma }: Props) {
  const { t, url, nomes } = dados(idioma);
  const inicio = t("Por onde começar", "Where to start", "Por dónde empezar");
  const opcoes = [
    [
      t(
        "Validação externa em curso",
        "External validation in progress",
        "Validación externa en curso",
      ),
      t(
        "Quatro componentes para delimitar estruturas, localizar lesões e classificar cada lesão.",
        "Four components to outline structures, locate lesions and classify each lesion.",
        "Cuatro componentes para delimitar estructuras, localizar lesiones y clasificar cada lesión.",
      ),
      t("Ver componentes", "View components", "Ver componentes"),
    ],
    [
      t("Em desenvolvimento", "In development", "En desarrollo"),
      t(
        "A segunda frente da ARARAT. O escopo, os dados e os resultados ainda não foram publicados.",
        "Our second area of research. Its scope, data and results have yet to be published.",
        "La segunda área de ARARAT. Aún no se han publicado el alcance, los datos ni los resultados.",
      ),
      t("Conhecer a frente", "Explore this work", "Conocer el proyecto"),
    ],
  ];
  const publicos = [
    [
      t("Radiologistas", "Radiologists", "Radiólogos"),
      t(
        "Comparar imagens e revisar as saídas no Viewer.",
        "Compare images and review outputs in Viewer.",
        "Comparar imágenes y revisar resultados en Viewer.",
      ),
      url("platform", "revisar"),
    ],
    [
      t("Urologistas", "Urologists", "Urólogos"),
      t(
        "Entender o que chega no relatório do radiologista.",
        "See what the radiologist includes in the report.",
        "Entender qué incluye el informe del radiólogo.",
      ),
      url("prostate", "urologia"),
    ],
    [
      t("Gestores hospitalares", "Hospital managers", "Gestores hospitalarios"),
      t(
        "Conferir requisitos e instalação na instituição.",
        "Check local installation requirements.",
        "Ver requisitos e instalación en la institución.",
      ),
      url("institutions"),
    ],
    [
      t("Pesquisa clínica", "Clinical research", "Investigación clínica"),
      t(
        "Consultar os estudos e seus limites.",
        "Review studies and their limitations.",
        "Consultar estudios y sus límites.",
      ),
      url("evidence"),
    ],
  ];
  return (
    <>
      <Abertura
        idioma={idioma}
        pagina="solutions"
        titulo={t(
          "Duas frentes de imagem médica.",
          "Two areas of medical imaging.",
          "Dos áreas de imagen médica.",
        )}
        texto={t(
          "Começamos com a ressonância da próstata. Agora, também estudamos o ultrassom de tireoide.",
          "We started with prostate MRI. We are now studying thyroid ultrasound as well.",
          "Empezamos con la resonancia de próstata. Ahora también estudiamos la ecografía de tiroides.",
        )}
        arte={t(
          "Imagem e revisão · Ilustração",
          "Imaging and review · Illustration",
          "Imagen y revisión · Ilustración",
        )}
      >
        <Link destino="#frentes" tipo="btn">
          {t("Comparar soluções", "Compare solutions", "Comparar soluciones")}
        </Link>
        <Link destino={url("platform")}>{nomes.platform}</Link>
      </Abertura>
      <Guia
        itens={[
          ["frentes", nomes.solutions],
          ["publicos", inicio],
        ]}
      />
      <section id="frentes" className="light">
        <div className="wrap space">
          <div className="tag">
            {t(
              "Frentes de desenvolvimento",
              "Areas of development",
              "Áreas de desarrollo",
            )}
          </div>
          <Lead
            titulo={t(
              "O que muda em cada frente?",
              "How do they differ?",
              "¿Qué cambia en cada área?",
            )}
          >
            {t(
              "A modalidade, a tarefa dos modelos e o estágio da pesquisa são específicos de cada frente.",
              "Each area has a different imaging method, model task and research stage.",
              "Cada área tiene su propia modalidad, tarea y etapa de investigación.",
            )}
          </Lead>
          <div className="choices lift">
            {(["prostate", "thyroid"] as const).map((k, i) => (
              <div key={k} className="option">
                <div className="miniArt">
                  <canvas
                    id={"tiny" + i}
                    width="420"
                    height="336"
                    aria-hidden="true"
                  />
                  <Pausa
                    id={i === 0 ? "stopMini" : "stopBeam"}
                    idioma={idioma}
                  />
                </div>
                <div>
                  <h3>
                    <a href={url(k)}>{nomes[k]}</a>
                  </h3>
                  <p>{opcoes[i][1]}</p>
                </div>
                <div className="optionRight">
                  <span>{opcoes[i][0]}</span>
                  <b>
                    {opcoes[i][2]}
                    <Icon />
                  </b>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap space" id="publicos">
        <div className="tag">{inicio}</div>
        <div className="columns lift">
          <h2>
            {t(
              "Qual é o seu papel?",
              "What is your role?",
              "¿Cuál es su función?",
            )}
          </h2>
          <div className="audience">
            {publicos.map(([n, v, u]) => (
              <a key={n} href={u}>
                <div>
                  <h3>{n}</h3>
                  <p>{v}</p>
                </div>
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </section>
      <Encerrar idioma={idioma} tema={1}>
        {t(
          "Quer conhecer a ARARAT?",
          "Get to know ARARAT.",
          "¿Quiere conocer ARARAT?",
        )}
      </Encerrar>
    </>
  );
}
export function Tireoide({ idioma }: Props) {
  const { t, db, url } = dados(idioma);
  return (
    <>
      <Abertura
        idioma={idioma}
        pagina="thyroid"
        titulo={
          <>
            {t("Ultrassom", "Thyroid", "Ecografía")}
            <br />
            {t("de tireoide.", " ultrasound.", " de tiroides.")}
          </>
        }
        texto={t(
          "A segunda frente da ARARAT está em desenvolvimento. A equipe estuda como aplicar modelos de imagem ao fluxo de revisão do ultrassom.",
          "Our second area is in development. The team is studying how imaging models could support ultrasound review.",
          "La segunda área de ARARAT está en desarrollo. Estudiamos cómo aplicar modelos de imagen a la revisión de ecografías.",
        )}
        arte={t(
          "Ondas de ultrassom · Ilustração abstrata",
          "Ultrasound waves · Abstract illustration",
          "Ondas de ultrasonido · Ilustración abstracta",
        )}
      >
        <Link destino="#estado" tipo="btn">
          {t("Ver estágio atual", "See current stage", "Ver etapa actual")}
        </Link>
        <Link destino={url("solutions")}>
          {t("Outras frentes", "Other areas", "Otras áreas")}
        </Link>
      </Abertura>
      <section id="estado" className="light">
        <div className="wrap space">
          <div className="tag">
            {t("Estágio atual", "Current stage", "Etapa actual")}
          </div>
          <div className="columns lift">
            <div>
              <h2>
                {t("Em desenvolvimento.", "In development.", "En desarrollo.")}
              </h2>
              <p>
                {t(
                  "O escopo, os dados e os resultados dessa frente serão apresentados quando confirmados.",
                  "Scope, data and results will be shared once confirmed.",
                  "Se presentarán el alcance, los datos y los resultados cuando estén confirmados.",
                )}
              </p>
            </div>
            <dl className="spec">
              {db.tireoide.pagina.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <Encerrar idioma={idioma} tema={2}>
        {t(
          "Fale com a equipe de pesquisa.",
          "Talk to the research team.",
          "Hable con el equipo de investigación.",
        )}
      </Encerrar>
    </>
  );
}
export function Prostata({ idioma }: Props) {
  const { t, db, url, nomes } = dados(idioma);
  const camadas = [
    [
      t("Original", "Original", "Original"),
      t(
        "Observe a anatomia do corte sem marcações.",
        "View the anatomy of this slice without overlays.",
        "Observe la anatomía del corte sin marcas.",
      ),
    ],
    [
      t("Glândula", "Gland", "Glándula"),
      t(
        "O contorno externo destaca a glândula no corte selecionado.",
        "The outer contour highlights the gland on the selected slice.",
        "El contorno externo destaca la glándula en el corte seleccionado.",
      ),
    ],
    [
      t("Zonas", "Zones", "Zonas"),
      t(
        "Em dourado, a zona de transição ao redor da uretra. Em azul, a zona periférica.",
        "Gold marks the transition zone around the urethra. Blue marks the peripheral zone.",
        "El dorado indica la zona de transición alrededor de la uretra y el azul, la zona periférica.",
      ),
    ],
  ];
  const comps = t("Componentes", "Components", "Componentes");
  return (
    <>
      <Abertura
        idioma={idioma}
        pagina="prostate"
        titulo={nomes.prostate + "."}
        texto={t(
          "A ARARAT desenvolveu quatro componentes para segmentar a próstata e suas zonas, localizar lesões e classificar cada uma. A validação externa dessa frente está em curso.",
          "ARARAT has developed four components to segment the prostate and its zones, locate lesions and classify each one. External validation of this work is underway.",
          "ARARAT ha desarrollado cuatro componentes para segmentar la próstata y sus zonas, localizar lesiones y clasificar cada una. La validación externa de esta área está en curso.",
        )}
        arte={t(
          "Plano de corte · Lesão simulada",
          "Slice plane · Simulated lesion",
          "Plano de corte · Lesión simulada",
        )}
      >
        <Link destino="#cortes" tipo="btn">
          {t("Explorar os cortes", "Explore slices", "Explorar cortes")}
        </Link>
        <Link destino="#componentes">{comps}</Link>
      </Abertura>
      <Guia
        itens={[
          ["cortes", t("Cortes", "Slices", "Cortes")],
          ["componentes", comps],
          ["urologia", t("Relatório", "Report", "Informe")],
        ]}
      />
      <section className="light" id="cortes">
        <div className="wrap space">
          <div className="tag">
            {t(
              "Exploração interativa",
              "Interactive exploration",
              "Exploración interactiva",
            )}
          </div>
          <Lead
            titulo={t(
              "O mesmo corte, três leituras.",
              "One slice, three views.",
              "Un corte, tres lecturas.",
            )}
          >
            {t(
              "Percorra os cortes da base ao ápice da próstata. Alterne as camadas para comparar a glândula inteira e suas zonas.",
              "Move from the base of the prostate to the apex. Switch layers to compare the whole gland and its zones.",
              "Recorra los cortes desde la base hasta el ápice de la próstata. Cambie de capa para comparar la glándula completa y sus zonas.",
            )}
          </Lead>
          <div className="stepBody lift">
            <div className="display">
              <canvas
                id="sliceCanvas"
                width="1720"
                height="1320"
                role="img"
                aria-label={t(
                  "Desenho de um corte ilustrativo e suas camadas",
                  "Illustrated slice and layers",
                  "Ilustración de un corte y sus capas",
                )}
              />
              <div className="readout">
                <small>
                  {t(
                    "Ilustração · Sem dados de pacientes",
                    "Illustration · No patient data",
                    "Ilustración · Sin datos de pacientes",
                  )}
                </small>
                <Pausa id="stopSlice" idioma={idioma} />
              </div>
            </div>
            <div className="sliceTools">
              <div className="tag">
                {t("Camada visível", "Visible layer", "Capa visible")}
              </div>
              <div className="layers">
                {camadas.map(([n, info], i) => (
                  <button
                    key={n}
                    aria-pressed={i === 1}
                    data-layer={i}
                    data-info={info}
                    data-apex={
                      i === 2
                        ? t(
                            "Neste corte do ápice, apenas a zona periférica está destacada em azul.",
                            "At this apical slice, only the peripheral zone is highlighted in blue.",
                            "En este corte del ápice, solo se destaca la zona periférica en azul.",
                          )
                        : undefined
                    }
                    aria-controls="sliceCanvas layerText"
                  >
                    {n}
                  </button>
                ))}
              </div>
              <p id="layerText">{camadas[1][1]}</p>
              <div className="measure">
                <label htmlFor="sliceRange">
                  {t("Corte", "Slice", "Corte")}
                </label>
                <output id="sliceCount" htmlFor="sliceRange">
                  07 / 13
                </output>
              </div>
              <input
                type="range"
                min="1"
                max="13"
                step="any"
                defaultValue="7"
                id="sliceRange"
              />
              <div className="steer">
                <button
                  className="round"
                  id="less"
                  aria-label={t(
                    "Corte anterior",
                    "Previous slice",
                    "Corte anterior",
                  )}
                >
                  <Icon cl="prev" />
                </button>
                <button
                  className="round"
                  id="more"
                  aria-label={t(
                    "Corte seguinte",
                    "Next slice",
                    "Corte siguiente",
                  )}
                >
                  <Icon />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap space" id="componentes">
        <div className="tag">ARARAT Model</div>
        <Lead
          titulo={t(
            "Uma tarefa por componente.",
            "One task per component.",
            "Una tarea por componente.",
          )}
        >
          {t(
            "O estágio de desenvolvimento de cada componente é distinto da validação externa da frente de RM. O protocolo e o escopo por componente ainda não foram publicados.",
            "Component development and external validation of the MRI program are separate. The protocol and scope by component remain unpublished.",
            "El desarrollo de cada componente es independiente de la validación externa de RM. Aún no se han publicado el protocolo ni el alcance por componente.",
          )}
        </Lead>
        <div className="viewerActions">
          <a href={url("platform")+"?demo=viewer&cena=1#video"}>{t("Ver a segmentação","Watch segmentation","Ver la segmentación") + " · 00:18"}</a>
          <a href={url("platform")+"?demo=viewer&cena=0#video"}>{t("Ver vídeo completo","Watch full video","Ver vídeo completo")} · 1:54</a>
        </div>
        <div className="folds lift">
          {db.prostata.componentes.map((v, i) => (
            <Ficha
              key={v.id}
              id={v.id}
              titulo={v.nome}
              aberta={i === 0}
              estado={db.estagio[v.estagio as keyof typeof db.estagio]}
            >
              <p>{v.tarefa}</p>
              <p>
                <b>
                  {t(
                    "Revisão pelo radiologista",
                    "Radiologist review",
                    "Revisión del radiólogo",
                  )}
                </b>
                <br />
                {v.papel}
              </p>
              {v.id === "zonas" ? (
                <>
                  <p>
                    {t(
                      "Ainda não publicamos resultados separados por zona.",
                      "Separate results by zone have not been published yet.",
                      "Aún no se han publicado resultados por zona.",
                    )}
                  </p>
                  <Link destino="#cortes">
                    {t(
                      "Comparar as zonas",
                      "Compare the zones",
                      "Comparar las zonas",
                    )}
                  </Link>
                </>
              ) : v.id === "pirads" ? (
                <>
                  <p>
                    {t(
                      "A categoria PI-RADS das demonstrações é fictícia. O estudo de ISUP avaliou outra tarefa.",
                      "The PI-RADS category in the demos is fictional. The ISUP study assessed a different task.",
                      "La categoría PI-RADS de los ejemplos es ficticia. El estudio ISUP evaluó otra tarea.",
                    )}
                  </p>
                  <Link destino={url("evidence", "estudos")}>
                    {t(
                      "O que o estudo de ISUP avaliou?",
                      "What did the ISUP study assess?",
                      "¿Qué evaluó el estudio ISUP?",
                    )}
                  </Link>
                </>
              ) : (
                <Link destino={url("evidence", "segmentacao")}>
                  {v.id === "lesoes"
                    ? t(
                        "Como os contornos foram avaliados",
                        "How outlines were assessed",
                        "Cómo se evaluaron los contornos",
                      )
                    : t(
                        "Ver estudo de segmentação",
                        "View segmentation study",
                        "Ver estudio de segmentación",
                      )}
                </Link>
              )}
            </Ficha>
          ))}
        </div>
        <p className="footnote">
          {t(
            "PI-RADS é uma categoria radiológica. O grau ISUP é uma classificação da patologia.",
            "PI-RADS is a radiological category. ISUP grade is a pathology classification.",
            "PI-RADS es una categoría radiológica. El grado ISUP es una clasificación patológica.",
          )}
        </p>
      </section>
      <section className="light" id="urologia">
        <div className="wrap space">
          <div className="tag">
            {t("Para urologistas", "For urologists", "Para urólogos")}
          </div>
          <div className="columns lift">
            <h2>
              {t(
                "O que chega ao relatório?",
                "What goes into the report?",
                "¿Qué contiene el informe?",
              )}
            </h2>
            <div>
              <p>
                {t(
                  "O radiologista escolhe as imagens-chave e as medidas que acompanham sua interpretação. A decisão clínica permanece com o profissional.",
                  "The radiologist selects the key images and measurements that accompany their interpretation. The clinician makes the clinical decision.",
                  "El radiólogo elige las imágenes clave y las medidas que acompañan su interpretación. La decisión clínica corresponde al profesional.",
                )}
              </p>
              <p>
                {t(
                  "A indicação de biópsia ou tratamento cabe à equipe médica.",
                  "The medical team decides whether to recommend biopsy or treatment.",
                  "El equipo médico decide si recomienda una biopsia o un tratamiento.",
                )}
              </p>
              <Link destino={url("platform", "laudo")}>
                {t(
                  "Explorar o laudo automático",
                  "Explore the automated report",
                  "Explorar el informe automático",
                )}
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap space" id="pesquisa">
        <div className="columns lift">
          <div>
            <div className="tag">
              {t("Linha de pesquisa", "Research", "Línea de investigación")}
            </div>
            <h2>
              {t(
                "Imagem e dados clínicos.",
                "Imaging and clinical data.",
                "Imagen y datos clínicos.",
              )}
            </h2>
          </div>
          <div>
            <p>{db.prostata.pesquisa.tarefa}</p>
            <p>{db.prostata.pesquisa.nota}</p>
            <Link destino={url("evidence", "estudo-isup")}>
              {t(
                "Ver o estudo de classificação ISUP",
                "Explore the ISUP classification study",
                "Ver el estudio de clasificación ISUP",
              )}
            </Link>
          </div>
        </div>
      </section>
      <Encerrar idioma={idioma} tema={1}>
        {t(
          "Converse sobre RM de próstata.",
          "Talk to us about prostate MRI.",
          "Hablemos de RM de próstata.",
        )}
      </Encerrar>
    </>
  );
}
