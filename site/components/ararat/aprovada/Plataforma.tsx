import { Laudo } from "./Laudo";
import type { Idioma } from "@/lib/ararat/conteudo";
import { VIDEO_PLATAFORMA, plataformaDisponivel } from "@/lib/ararat/midia";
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
        "O Hub retira os identificadores antes de enviar as imagens ao Model. A IA sugere contornos no T2. De volta à rede do hospital, o Hub associa o resultado ao paciente.",
        "Hub removes patient identifiers before sending images to Model. AI suggests contours on T2. Back on the hospital network, Hub links the results to the patient.",
        "Hub retira los identificadores antes de enviar las imágenes a Model. La IA propone contornos en T2. En la red del hospital, Hub vincula el resultado al paciente.",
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
  const hasVideo = plataformaDisponivel();
  const { base, duracao } = VIDEO_PLATAFORMA;
  const chapters = [
    [
      0,
      t("Segmentação por IA", "AI segmentation", "Segmentación por IA"),
      t(
        "A IA delimita as zonas da próstata e destaca um achado de 12 mm.",
        "AI outlines the prostate zones and highlights a 12 mm finding.",
        "La IA delimita las zonas de la próstata y destaca un hallazgo de 12 mm.",
      ),
    ],
    [
      4,
      t("Fila do Hub", "Hub queue", "Cola del Hub"),
      t(
        "O radiologista abre o caso no Hub.",
        "The radiologist opens the case in Hub.",
        "El radiólogo abre el caso en Hub.",
      ),
    ],
    [
      8,
      t("Séries e modelo 3D", "Series and 3D model", "Series y modelo 3D"),
      t(
        "O Viewer sincroniza T2 e ADC e mostra os dois focos no modelo 3D ilustrativo.",
        "Viewer synchronizes T2 and ADC and shows both findings on an illustrative 3D model.",
        "Viewer sincroniza T2 y ADC y muestra los dos focos en un modelo 3D ilustrativo.",
      ),
    ],
    [
      17,
      t("Revisão clínica", "Clinical review", "Revisión clínica"),
      t(
        "O radiologista revisa e confirma os achados de 12 mm e 11 mm.",
        "The radiologist reviews and confirms the 12 mm and 11 mm findings.",
        "El radiólogo revisa y confirma los hallazgos de 12 mm y 11 mm.",
      ),
    ],
    [
      23.43,
      t("Laudo automático", "Automated report", "Informe automático"),
      t(
        "O radiologista recebe o PDF gerado com os achados que confirmou.",
        "The radiologist receives the PDF generated from the confirmed findings.",
        "El radiólogo recibe el PDF generado con los hallazgos confirmados.",
      ),
    ],
  ] as const;
  const clock = (time: number) =>
    "0:" + String(Math.floor(time)).padStart(2, "0");
  const label = t("Capítulos", "Chapters", "Capítulos");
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
          <Link destino={url("platform","video")} tipo="btn">
            {t("Hub e Viewer", "Hub and Viewer", "Hub y Viewer")} · {duracao} s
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
          data-duration={duracao}
          id="video"
          className="wrap ar-film"
          aria-labelledby="filmTitle"
        >
          <div className="ar-title">
            <h2 id="filmTitle">{v.titulo}</h2>
            <span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path d="m10 9 5 3-5 3Z" />
              </svg>
              {t("Demonstração", "Demo", "Demostración")} <b>·</b> {duracao} s
            </span>
          </div>
          <div className="ar-grid">
            <div
              className="ar-player"
              tabIndex={0}
              role="group"
              aria-label={v.rotulo_video}
            >
              <video
                controls
                muted
                playsInline
                preload="metadata"
                src={base + "ararat.mp4"}
                poster={base + "capa.jpg"}
                aria-label={v.rotulo_video}
                width="1280"
                height="720"
                lang="pt-BR"
              >
                {v.falha}
              </video>
            </div>
            <aside className="ar-chapters" aria-label={label}>
              <div className="ar-label">
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M8 6h13M8 12h13M8 18h13M3 6h.5M3 12h.5M3 18h.5" />
                </svg>
                {label}
              </div>
              {chapters.map(([start, title], i) => (
                <button
                  type="button"
                  key={start}
                  data-time={start}
                  className="ar-row"
                >
                  <span className="ar-thumb">
                    <img alt="" src={base + "c" + i + ".jpg"} />
                    <i />
                  </span>
                  <span className="ar-name">{title}</span>
                  <span className="ar-stamp">{clock(start)}</span>
                </button>
              ))}
            </aside>
          </div>
          <div className="ar-foot">
            <span>
              {t(
                "Exemplo B · Dados ilustrativos — sistema em validação",
                "Example B · Illustrative data — system under validation",
                "Ejemplo B · Datos ilustrativos — sistema en validación",
              )}
            </span>
            <details>
              <summary>
                {t("Resumo do vídeo", "Video summary", "Resumen del vídeo")}
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <path d="m5 9 7 7 7-7" />
                </svg>
              </summary>
              <div>
                {chapters.map(([start, , desc]) => (
                  <p key={start}>
                    <b>{clock(start)}</b>
                    <span>{desc}</span>
                  </p>
                ))}
              </div>
            </details>
          </div>
          <div className="filmNext">
            <p>
              {t(
                "Aos 23 s, o laudo reúne os achados confirmados. O PI-RADS do vídeo é ilustrativo.",
                "At 0:23, the report brings together the confirmed findings. The PI-RADS score is illustrative.",
                "En el segundo 23, el informe reúne los hallazgos confirmados. El PI-RADS es ilustrativo.",
              )}
            </p>
            <Link destino="#laudo">
              {t(
                "Explorar outro laudo",
                "Explore another report",
                "Explorar otro informe",
              )}
            </Link>
            <button className="btn innerContact" data-why="1">
              {t(
                "Solicitar demonstração",
                "Request a demo",
                "Solicitar demostración",
              )}
            </button>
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
        <div className="viewerActions">
          <a href={url("platform")+"?demo=viewer&cena=3#video"}>{t("Ver medições e contornos","Watch measurements and outlines","Ver mediciones y contornos") + " · 00:52"}</a>
          <a href={url("platform")+"?demo=viewer&cena=0#video"}>{t("Ver vídeo completo","Watch full video","Ver vídeo completo")} · 1:54</a>
        </div>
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
                  "O Hub e o Viewer rodam na instituição. Apenas as imagens desidentificadas seguem para o Model na nuvem. O Hub mantém o vínculo com o paciente na rede do hospital.",
                  "Hub and Viewer run locally. Only de-identified images go to Model in the cloud. Hub keeps the link to the patient on the hospital network.",
                  "Hub y Viewer se ejecutan en la institución. Solo las imágenes desidentificadas se envían a Model en la nube. Hub conserva el vínculo con el paciente en la red del hospital.",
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
      <div className="wrap techLink">
        <Link destino={url("institutions")}>
          {t(
            "Ver o fluxo de dados e os requisitos de TI",
            "See data flow and IT requirements",
            "Ver el flujo de datos y los requisitos de TI",
          )}
        </Link>
      </div>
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
