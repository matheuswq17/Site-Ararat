import { Laudo } from "./Laudo";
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
  const { db, t, url } = dados(idioma),
    p = db.plataforma,
    v = p.video;
  const hasVideo = videoDisponivel();
  const etapas = [
    [
      t("Receber", "Receive", "Recibir"),
      "Hub",
      t(
        "O Hub reúne as séries T2, ADC e DWI do exame de próstata e coloca o caso na fila de revisão.",
        "Hub groups the T2, ADC and DWI series from the prostate MRI and adds the case to the review queue.",
        "Hub agrupa las series T2, ADC y DWI de la RM de próstata y añade el caso a la cola de revisión.",
      ),
      "receber",
    ],
    [
      t("Preparar", "Prepare", "Preparar"),
      t("Hub e Model", "Hub and Model", "Hub y Model"),
      t(
        "Na série T2, o Model propõe os contornos da próstata e das zonas. O Hub sinaliza quando o exame está pronto para revisão.",
        "Model outlines the prostate and its zones on T2. Hub signals when the exam is ready for review.",
        "Model propone los contornos de la próstata y sus zonas en T2. Hub indica cuándo el estudio está listo para revisión.",
      ),
      "mascaras",
    ],
    [
      t("Revisar", "Review", "Revisar"),
      "Viewer",
      t(
        "O radiologista compara os contornos com o corte original. Pode aceitar, corrigir ou recusar as sugestões da IA e adicionar lesões manualmente.",
        "The radiologist compares contours with the original slice. They can accept, edit or reject AI suggestions and add lesions manually.",
        "El radiólogo compara los contornos con el corte original. Puede aceptar, corregir o rechazar las sugerencias de la IA y añadir lesiones manualmente.",
      ),
      "revisar",
    ],
    [
      t("Documentar", "Document", "Documentar"),
      "Viewer",
      t(
        "O radiologista escolhe quais imagens e medidas do caso entram no relatório e confere a prévia antes de exportar.",
        "The radiologist selects images and measurements for the report and checks the preview before exporting.",
        "El radiólogo elige las imágenes y medidas del caso que se incluyen en el informe y revisa la vista previa antes de exportarlo.",
      ),
      "documentar",
    ],
  ];
  const capitulos = [
    ["0:03", t("Fila do Hub", "Hub queue", "Cola de Hub")],
    ["0:18", t("Preparo", "Processing", "Preparación")],
    ["0:39", t("Séries e 3D", "Series and 3D", "Series y 3D")],
    ["1:00", t("Lesões", "Lesions", "Lesiones")],
    ["1:21", t("Relatório", "Report", "Informe")],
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
        {hasVideo && (
          <Link destino="#video" tipo="btn">
            {t("Ver o vídeo", "Watch video", "Ver el vídeo")} · {v.duracao}
          </Link>
        )}
        <Link destino="#fluxo" tipo={hasVideo ? "textlink" : "btn"}>
          {t("Percorrer o fluxo", "Explore workflow", "Recorrer el flujo")}
        </Link>
      </Abertura>
      <Guia
        itens={[
          ["fluxo", t("Fluxo", "Workflow", "Flujo")],
          ["recursos", t("Recursos", "Features", "Funciones")],
          ["laudo", t("Laudo", "Report", "Informe")],
          ["adocao", local],
        ]}
      />
      {hasVideo && (
        <section
          className="wrap recording"
          id="video"
          aria-labelledby="filmTitle"
        >
          <div className="filmHead">
            <h2 id="filmTitle">{v.titulo}</h2>
            <span>
              {v.rotulo} · {v.duracao}
            </span>
          </div>
          <div className="film">
            <video
              controls
              playsInline
              preload="none"
              aria-label={v.rotulo_video}
              poster={srcVideo(video.quadroViewer + "1600.webp")}
              data-portrait={srcVideo(video.vertical.capa)}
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
            <div
              className="chaptersVideo"
              role="group"
              aria-label={v.resumo_titulo}
            >
              {capitulos.map(([time, label]) => (
                <button key={time} data-time={time}>
                  <span>{time}</span> {label}
                </button>
              ))}
            </div>
            <p>{v.nota}</p>
            <details className="filmLink">
              <summary>{v.resumo_titulo}</summary>
              <p>{v.lead}</p>
              <p>{v.limite}</p>
              {v.resumo.map(([tempo, x]) => (
                <p key={tempo}>
                  <b>{tempo}</b> {x}
                </p>
              ))}
            </details>
          </div>
        </section>
      )}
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
              "Acompanhe um exemplo de RM de próstata. Selecione uma etapa para ir direto a ela ou use a pausa para ver os detalhes.",
              "Follow a sample prostate MRI case. Jump to a stage or pause to take a closer look.",
              "Siga un ejemplo de RM de próstata. Seleccione una etapa para ir directamente a ella o use la pausa para ver los detalles.",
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
                    "Caso 01 · RM de próstata · Simulação",
                    "Case 01 · Prostate MRI · Simulation",
                    "Caso 01 · RM de próstata · Simulación",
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
                  <Link destino={k === "documentar" ? "#laudo" : "#" + k}>
                    {k === "documentar"
                      ? t(
                          "Explorar o laudo",
                          "Explore the report",
                          "Explorar el informe",
                        )
                      : t("Ver recursos", "View features", "Ver funciones")}
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className="caseLinks">
            <Link destino={url("prostate", "cortes")}>
              {t("Comparar as zonas", "Compare zones", "Comparar las zonas")}
            </Link>
            <Link destino={url("prostate", "componentes")}>
              {t(
                "Estágio de cada componente",
                "Component status",
                "Estado de cada componente",
              )}
            </Link>
            <Link destino={url("evidence", "resumo")}>
              {t(
                "O que foi avaliado",
                "What has been evaluated",
                "Qué se ha evaluado",
              )}
            </Link>
          </div>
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
      <Laudo idioma={idioma} />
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
