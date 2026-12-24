import type { Idioma } from "@/lib/ararat/conteudo";
import {
  srcVideo,
  videoDisponivel,
  VIDEO_DEMO as video,
} from "@/lib/ararat/midia";
import {
  Abertura,
  Guia,
  Lead,
  Ficha,
  Lista,
  LinkAcao as Link,
  Encerrar,
  Pausa,
  dados,
} from "./base";
export function Plataforma({ idioma }: { idioma: Idioma }) {
  const { db, t } = dados(idioma),
    p = db.plataforma,
    v = p.video;
  const etapas = [
    [
      t("Receber", "Receive", "Recibir"),
      "Hub",
      t(
        "O Hub recebe as séries DICOM por importação manual ou pasta monitorada e organiza os exames na fila.",
        "Hub receives DICOM series via manual import or a watched folder and queues the exams.",
        "Hub recibe las series DICOM por importación manual o carpeta supervisada y organiza los exámenes en la cola.",
      ),
      "receber",
    ],
    [
      t("Preparar", "Prepare", "Preparar"),
      t("Hub e Model", "Hub and Model", "Hub y Model"),
      t(
        "Enquanto o Hub prepara o caso, os modelos disponíveis geram as saídas que o radiologista vai revisar.",
        "As Hub prepares the case, available models generate outputs for the radiologist to review.",
        "Mientras Hub prepara el caso, los modelos disponibles generan resultados para que el radiólogo los revise.",
      ),
      "receber",
    ],
    [
      t("Revisar", "Review", "Revisar"),
      "Viewer",
      t(
        "O radiologista compara as séries e pode confirmar, corrigir ou rejeitar cada saída.",
        "The radiologist compares series and can confirm, correct or reject each output.",
        "El radiólogo compara las series y puede confirmar, corregir o rechazar cada resultado.",
      ),
      "revisar",
    ],
    [
      t("Documentar", "Document", "Documentar"),
      "Viewer",
      t(
        "O radiologista seleciona imagens-chave e medidas para o relatório e confere a prévia antes de exportar.",
        "The radiologist selects key images and measurements for the report and checks the preview before exporting.",
        "El radiólogo selecciona imágenes clave y medidas para el informe y revisa la vista previa antes de exportar.",
      ),
      "documentar",
    ],
  ];
  const local = t(
    "Instalação local",
    "Local installation",
    "Instalación local",
  );
  return (
    <>
      <Abertura
        idioma={idioma}
        pagina="platform"
        titulo={
          <>
            {t("Do exame", "From exam", "Del examen")}
            <br />
            {t("à revisão.", "to review.", "a la revisión.")}
          </>
        }
        texto={t(
          "O Hub prepara os casos. No Viewer, o radiologista compara as imagens, revisa as marcações e documenta sua leitura.",
          "Hub prepares cases. In Viewer, the radiologist compares images, reviews annotations and documents findings.",
          "Hub prepara los casos. En Viewer, el radiólogo compara imágenes, revisa marcas y documenta su lectura.",
        )}
        arte={t(
          "Hub e Viewer · Simulação",
          "Hub and Viewer · Simulation",
          "Hub y Viewer · Simulación",
        )}
      >
        <Link destino="#fluxo" tipo="btn">
          {t("Percorrer o fluxo", "Explore workflow", "Recorrer el flujo")}
        </Link>
        <Link destino="#adocao">
          {t("Instalação", "Installation", "Instalación")}
        </Link>
      </Abertura>
      <Guia
        itens={[
          ["fluxo", t("Fluxo", "Workflow", "Flujo")],
          ["recursos", t("Recursos", "Features", "Funciones")],
          ["adocao", local],
        ]}
      />
      <section className="light" id="fluxo">
        <div className="wrap space">
          <div className="tag">
            {t(
              "Plataforma em ação",
              "Platform in action",
              "Plataforma en acción",
            )}
          </div>
          <Lead
            titulo={t(
              "Um caso, quatro etapas.",
              "One case, four stages.",
              "Un caso, cuatro etapas.",
            )}
          >
            {t(
              "Acompanhe a sequência ou escolha uma etapa para ver o que acontece com o exame.",
              "Follow the sequence or select a stage to see what happens to the exam.",
              "Siga la secuencia o elija una etapa para ver qué ocurre con el examen.",
            )}
          </Lead>
          <div className="stepTabs lift">
            {etapas.map(([n], i) => (
              <button
                key={n}
                className="stageTab"
                data-step={i}
                aria-pressed={i === 0}
              >
                <small>0{i + 1}</small>
                {n}
              </button>
            ))}
          </div>
          <div className="stepBody lift">
            <div className="display">
              <canvas
                width="1127"
                height="782"
                id="flowCanvas"
                role="img"
                aria-label={t(
                  "Simulação das quatro etapas da plataforma",
                  "Simulation of the four stages",
                  "Simulación de las cuatro etapas",
                )}
              />
              <div className="readout">
                <small>
                  {t(
                    "Exemplo ilustrativo",
                    "Illustrative example",
                    "Ejemplo ilustrativo",
                  )}
                </small>
                <Pausa id="stopFlow" idioma={idioma} />
              </div>
            </div>
            <div className="spoken" id="explain">
              {etapas.map(([n, h, d, k], i) => (
                <div key={n} hidden={i !== 0}>
                  <div className="tag">
                    0{i + 1}　/　{h}
                  </div>
                  <h3>{n}</h3>
                  <p>{d}</p>
                  <Link destino={"#" + k}>
                    {t("Ver recursos", "View features", "Ver funciones")}
                  </Link>
                </div>
              ))}
            </div>
          </div>
          {videoDisponivel() && (
            <details className="filmLink" id="video">
              <summary>
                {t(
                  "Ver a gravação original",
                  "Watch the recording",
                  "Ver la grabación original",
                )}{" "}
                · {v.duracao}
              </summary>
              <div className="film">
                <p>{v.lead}</p>
                <video
                  controls
                  playsInline
                  preload="none"
                  aria-label={v.rotulo_video}
                  poster={srcVideo(video.horizontal.capa)}
                >
                  <source
                    media={"(max-width: " + video.verticalAte + "px)"}
                    src={srcVideo(video.vertical.arquivo)}
                    type="video/mp4"
                  />
                  <source
                    src={srcVideo(video.horizontal.arquivo)}
                    type="video/mp4"
                  />
                  {v.falha}
                </video>
                <p>{v.nota}</p>
                <p>{v.limite}</p>
                <details>
                  <summary>{v.resumo_titulo}</summary>
                  {v.resumo.map(([tempo, x]) => (
                    <p key={tempo}>
                      <b>{tempo}</b> {x}
                    </p>
                  ))}
                </details>
              </div>
            </details>
          )}
        </div>
      </section>
      <section id="recursos" className="wrap space">
        <div className="tag">
          {t("Hub e Viewer", "Hub and Viewer", "Hub y Viewer")}
        </div>
        <Lead
          titulo={t(
            "Recursos de revisão.",
            "Review tools.",
            "Herramientas de revisión.",
          )}
        >
          {t(
            "Veja como o radiologista navega pelo exame, trabalha com medidas e escolhe o que vai para o relatório.",
            "See how radiologists navigate exams, take measurements and select content for reports.",
            "Vea cómo el radiólogo recorre el examen, toma medidas y selecciona el contenido del informe.",
          )}
        </Lead>
        <div className="folds lift">
          {p.grupos.map((g) => (
            <Ficha
              key={g.id}
              titulo={g.titulo}
              id={g.id}
              estado={g.produto === "hub" ? "Hub" : "Viewer"}
            >
              <p>{g.texto.replaceAll("; ", " · ")}</p>
              <Lista itens={g.itens} />
            </Ficha>
          ))}
        </div>
      </section>
      <section id="adocao" className="light">
        <div className="wrap space">
          <div className="tag">{local}</div>
          <div className="columns lift">
            <div>
              <h2>
                {t(
                  "Dentro da instituição.",
                  "At your institution.",
                  "En la institución.",
                )}
              </h2>
              <p>
                {t(
                  "O Hub e o Viewer rodam localmente. A forma de receber os exames é definida com cada instituição.",
                  "Hub and Viewer run locally. Each institution defines how it receives exams.",
                  "Hub y Viewer se ejecutan localmente. La recepción de exámenes se define con cada institución.",
                )}
              </p>
            </div>
            <div className="folds restrained">
              {p.adocao_cols.map(([n, vs], i) => (
                <Ficha key={n} titulo={n} aberta={i === 0}>
                  <Lista itens={vs} />
                </Ficha>
              ))}
              <Ficha
                titulo={t("O que combinar", "What to agree on", "Qué acordar")}
              >
                <Lista itens={p.definir} />
              </Ficha>
              <Ficha
                titulo={t(
                  "O que falta publicar",
                  "Pending information",
                  "Qué queda por publicar",
                )}
              >
                <Lista itens={p.aberto} />
              </Ficha>
            </div>
          </div>
        </div>
      </section>
      <Encerrar idioma={idioma} tema={3}>
        {t(
          "Como seria na sua instituição?",
          "How would this work at your institution?",
          "¿Cómo sería en su institución?",
        )}
      </Encerrar>
    </>
  );
}
