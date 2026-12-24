import type { Idioma } from "@/lib/ararat/conteudo";
import {
  Abertura,
  Guia,
  Ficha,
  LinkAcao as Link,
  Encerrar,
  dados,
} from "./base";
const legivel = (s: string) =>
  s.replaceAll(" — ", ", ").replace(/; (.)/g, (_, l) => ". " + l.toUpperCase());
export function Evidencias({ idioma }: { idioma: Idioma }) {
  const { db, t, url, nomes } = dados(idioma),
    e = db.evidencia,
    pub = db.publicacao,
    doi = "https://doi.org/" + pub.doi;
  const resumo = [
    [
      t(
        "O que foi publicado?",
        "What has been published?",
        "¿Qué se ha publicado?",
      ),
      t(
        "Um estudo sobre classificação ISUP com avaliação interna em PROSTATEx. Não valida detecção, PI-RADS, segmentação ou a plataforma.",
        "An ISUP classification study evaluated internally on PROSTATEx. It does not validate detection, PI-RADS, segmentation or the platform.",
        "Un estudio de clasificación ISUP con evaluación interna en PROSTATEx. No valida la detección, PI-RADS, la segmentación ni la plataforma.",
      ),
    ],
    [
      t(
        "O que está em revisão?",
        "What is under review?",
        "¿Qué está en revisión?",
      ),
      t(
        "O manuscrito sobre segmentação da próstata e de lesões está em revisão final. Ainda não foi publicado.",
        "The manuscript on prostate and lesion segmentation is in final review and has yet to be published.",
        "El manuscrito sobre segmentación de la próstata y de lesiones está en revisión final. Aún no se ha publicado.",
      ),
    ],
    [
      t(
        "O que está em validação externa?",
        "What is undergoing external validation?",
        "¿Qué está en validación externa?",
      ),
      t(
        "A frente de RM de próstata. O protocolo e o escopo por componente ainda não foram publicados.",
        "The prostate MRI program. The protocol and scope by component remain unpublished.",
        "El proyecto de RM de próstata. Aún no se han publicado el protocolo ni el alcance por componente.",
      ),
    ],
  ];
  const limites = [
    t(
      "Não demonstra benefício clínico ou acurácia diagnóstica.",
      "It does not demonstrate clinical benefit or diagnostic accuracy.",
      "No demuestra beneficio clínico ni precisión diagnóstica.",
    ),
    t(
      "A precisão das máscaras de cada zona ainda não está estabelecida nesses materiais.",
      "These materials do not establish the accuracy of each zone mask.",
      "Estos materiales no establecen la precisión de las máscaras de cada zona.",
    ),
    t(
      "Não determina categoria nem diagnóstico.",
      "It does not determine a category or diagnosis.",
      "No determina categoría ni diagnóstico.",
    ),
    t(
      "Não há resultados publicados ou disponibilidade confirmada.",
      "No results have been published or availability confirmed.",
      "No hay resultados publicados ni disponibilidad confirmada.",
    ),
    t(
      "Não define categoria PI-RADS nem recomenda conduta.",
      "It does not assign PI-RADS categories or recommend clinical action.",
      "No define categorías PI-RADS ni recomienda conductas.",
    ),
    t(
      "O estudo não valida a plataforma ou os demais componentes.",
      "The study does not validate the platform or other components.",
      "El estudio no valida la plataforma ni los demás componentes.",
    ),
    t(
      "Não há resultados publicados.",
      "No results have been published.",
      "No hay resultados publicados.",
    ),
  ];
  const rapido = t("Leitura rápida", "At a glance", "Lectura rápida"),
    estudos = t(
      "Estudos e limites",
      "Studies and limitations",
      "Estudios y límites",
    );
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
          "O estudo publicado avaliou a classificação ISUP por radiômica em T2. A avaliação foi interna e não valida a plataforma.",
          "The published study evaluated ISUP classification using T2 radiomics. The evaluation was internal and does not validate the platform.",
          "El estudio publicado evaluó la clasificación ISUP por radiómica en T2. La evaluación fue interna y no valida la plataforma.",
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
        <Link destino="#fichas">
          {t("Ver por tarefa", "Browse by task", "Ver por tarea")}
        </Link>
      </Abertura>
      <Guia
        itens={[
          ["resumo", t("Resumo", "Summary", "Resumen")],
          ["fichas", t("Tarefas", "Tasks", "Tareas")],
          ["estudos", estudos],
        ]}
      />
      <section id="resumo" className="light">
        <div className="wrap space">
          <div className="tag">{rapido}</div>
          <div className="columns lift">
            <div>
              <h2>
                {t(
                  "O alcance de cada estudo.",
                  "The scope of each study.",
                  "El alcance de cada estudio.",
                )}
              </h2>
              <Link destino={doi} externo>
                Clinical Radiology · 2026
              </Link>
            </div>
            <div className="brief">
              {resumo.map(([q, r]) => (
                <div key={q}>
                  <h3>{q}</h3>
                  <p>{r}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section id="fichas" className="wrap space">
        <div className="tag">{db.fichasTitulo}</div>
        <h2 className="lift">
          {t(
            "Qual é a pergunta?",
            "What is the question?",
            "¿Cuál es la pregunta?",
          )}
        </h2>
        <div
          className="filters"
          aria-label={t("Filtrar tarefas", "Filter tasks", "Filtrar tareas")}
        >
          {[
            t("Todas", "All", "Todas"),
            nomes.prostate,
            t("Pesquisa", "Research", "Investigación"),
            t("Tireoide", "Thyroid", "Tiroides"),
          ].map((n, i) => (
            <button key={n} aria-pressed={i === 0} data-filter={i}>
              {n}
            </button>
          ))}
          <span id="total" role="status">
            {db.fichas.length} {t("tarefas", "tasks", "tareas")}
          </span>
        </div>
        <div className="folds taskList">
          {db.fichas.map((v, i) => (
            <Ficha
              key={v.id}
              titulo={
                v.pergunta ||
                t(
                  "O que foi publicado sobre tireoide?",
                  "What has been published about thyroid ultrasound?",
                  "¿Qué se ha publicado sobre tiroides?",
                )
              }
              id={v.id}
              estado={v.tarefa.replace(
                / \((pesquisa|research|investigación)\)/i,
                "",
              )}
            >
              <p>
                <b>{t("O que sabemos", "What we know", "Qué sabemos")}</b>
                <br />
                {legivel(v.hoje)}
              </p>
              <p>
                <b>{t("Limite", "Limitation", "Límite")}</b>
                <br />
                {limites[i]}
              </p>
              {v.id === "tireoide" ? (
                <Link destino={url("thyroid")}>
                  {t("Estágio da frente", "Current stage", "Etapa actual")}
                </Link>
              ) : v.id === "isup" ? (
                <Link externo destino={doi}>
                  {t("Ler o artigo", "Read the article", "Leer el artículo")}
                </Link>
              ) : v.id === "risco" ? (
                <Link destino={url("prostate", "pesquisa")}>
                  {t(
                    "Sobre a linha de pesquisa",
                    "About the research",
                    "Sobre la investigación",
                  )}
                </Link>
              ) : (
                <Link destino={url("prostate", v.id)}>
                  {t("Ver o componente", "View component", "Ver componente")}
                </Link>
              )}
            </Ficha>
          ))}
        </div>
      </section>
      <section className="light" id="estudos">
        <div className="wrap space">
          <div className="tag">
            {t(
              "Fontes e protocolos",
              "Sources and protocols",
              "Fuentes y protocolos",
            )}
          </div>
          <h2 className="lift">{estudos}.</h2>
          <div className="folds studyList">
            {e.estudos.map((s) => (
              <Ficha
                key={s.id}
                titulo={s.titulo}
                id={"estudo-" + s.id}
                estado={db.estagio[s.estagio as keyof typeof db.estagio]}
              >
                <dl className="spec">
                  {s.v.map((v, j) => (
                    <div key={j}>
                      <dt>{e.campos[j]}</dt>
                      <dd>{legivel(v)}</dd>
                    </div>
                  ))}
                </dl>
                {s.id === "isup" && (
                  <>
                    <p className="papername">{pub.titulo}</p>
                    <Link externo destino={doi}>
                      {t(
                        "Abrir artigo no periódico",
                        "Open journal article",
                        "Abrir artículo en la revista",
                      )}
                    </Link>
                  </>
                )}
              </Ficha>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap space">
        <div className="columns lift">
          <h2>
            {t(
              "Termos da pesquisa.",
              "Research terms.",
              "Términos de investigación.",
            )}
          </h2>
          <div className="folds restrained">
            {e.termos.map(([n, v]) => (
              <Ficha key={n} titulo={n}>
                <p>{legivel(v)}</p>
              </Ficha>
            ))}
          </div>
        </div>
      </section>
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
