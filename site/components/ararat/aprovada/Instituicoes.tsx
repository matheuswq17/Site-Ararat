import {
  dados,
  Abertura,
  LinkAcao as Link,
  Encerrar,
  Lista,
  Ficha,
  Pausa,
} from "./base";
import type { Idioma } from "@/lib/ararat/conteudo";

export function Instituicoes({ idioma }: { idioma: Idioma }) {
  const { t, db, url } = dados(idioma),
    p = db.plataforma;
  const steps = [
    [
      t(
        "Entrada e desidentificação",
        "Intake and de-identification",
        "Ingreso y desidentificación",
      ),
      "Hub",
      t(
        "O Hub recebe as séries DICOM por pasta monitorada ou importação manual. Antes do envio, retira os identificadores do paciente e mantém o vínculo com o exame na rede do hospital.",
        "Hub receives DICOM series from a watched folder or manual import. Before sending the images, it removes patient identifiers and keeps the link to the patient on the hospital network.",
        "Hub recibe las series DICOM por carpeta supervisada o importación manual. Antes del envío, retira los identificadores del paciente y conserva el vínculo con el estudio en la red del hospital.",
      ),
    ],
    [
      t(
        "Processamento em nuvem",
        "Cloud processing",
        "Procesamiento en la nube",
      ),
      "Model",
      t(
        "O Model analisa as imagens desidentificadas de T2, ADC e difusão na nuvem. Ele envia os contornos, as lesões sugeridas e suas classificações de volta ao Hub.",
        "Model analyzes de-identified T2, ADC and diffusion images in the cloud. It returns contours, suggested lesions and their classifications to Hub.",
        "Model analiza las imágenes desidentificadas de T2, ADC y difusión en la nube. Devuelve a Hub los contornos, las posibles lesiones y sus clasificaciones.",
      ),
    ],
    [
      t(
        "Reidentificação e revisão",
        "Re-identification and review",
        "Reidentificación y revisión",
      ),
      "Viewer",
      t(
        "Na rede do hospital, o Hub associa o resultado ao paciente de origem. No Viewer, o radiologista revisa as sugestões e escolhe os achados que entram no laudo.",
        "Back on the hospital network, Hub links the results to the original patient. In Viewer, the radiologist reviews the suggestions and selects the findings for the report.",
        "En la red del hospital, Hub vuelve a vincular el resultado con el paciente de origen. En Viewer, el radiólogo revisa las sugerencias y elige los hallazgos que se incluirán en el informe.",
      ),
    ],
  ];
  const privacy = t(
    "Os identificadores do paciente permanecem na rede do hospital. Antes da implantação, confirme com a equipe de TI quais imagens podem ser processadas e as regras de acesso, armazenamento e retenção.",
    "Patient identifiers stay on the hospital network. Before deployment, confirm with IT which images may be processed and which access, storage and retention rules apply.",
    "Los identificadores del paciente permanecen en la red del hospital. Antes de la instalación, confirme con TI qué imágenes se pueden procesar y las reglas de acceso, almacenamiento y conservación.",
  );
  return (
    <>
      <Abertura
        pagina="institutions"
        idioma={idioma}
        titulo={t(
          "ARARAT em hospitais e clínicas.",
          "ARARAT in hospitals and clinics.",
          "ARARAT en hospitales y clínicas.",
        )}
        texto={t(
          "A identificação do paciente fica na rede do hospital. O Hub envia as imagens desidentificadas ao Model na nuvem. Na volta, o Hub vincula o resultado ao paciente para revisão no Viewer.",
          "Patient identifiers stay on the hospital network. Hub sends de-identified images to Model in the cloud. When the results return, Hub links them to the patient for review in Viewer.",
          "La identificación del paciente permanece en la red del hospital. Hub envía las imágenes desidentificadas a Model en la nube. Al recibir el resultado, Hub lo vincula al paciente para su revisión en Viewer.",
        )}
        cena={
          <div
            className="networkArt lift"
          >
            <svg viewBox="0 0 600 405" role="img"
            aria-label={t(
              "Hub, desidentificação local, Model na nuvem, reidentificação pelo Hub na rede do hospital e revisão no Viewer.",
              "Hub, local de-identification, Model in the cloud, re-identification by Hub on the hospital network and review in Viewer.",
              "Hub, desidentificación local, Model en la nube, reidentificación por Hub en la red del hospital y revisión en Viewer.",
            )}
            >
              {Array.from({ length: 23 }, (_, i) => {
                const d = i - 11;
                return (
                  <path
                    key={i}
                    fill="none"
                    opacity={0.19 + i * 0.026}
                    d={`M 52 ${333 + d * 1.5} C 96 ${333 + d} ${103 + d} 268 ${130 + d} 220 S 210 ${86 + d * 2.2} 300 ${86 + d * 2.2} S ${443 - d} 172 ${470 - d} 220 S 504 ${333 + d} 548 ${333 + d * 1.5}`}
                  />
                );
              })}
              <defs>
                <path id="examRoute" d="M52 333 C96 333 103 268 130 220 S210 86 300 86 S443 172 470 220 S504 333 548 333" />
              </defs>
              <g className="flowSignal" fill="white" stroke="none" opacity="0">
                <circle r="13" opacity=".16" />
                <circle r="8" opacity=".32" />
                <circle r="5" />
              </g>
              <g fill="white" stroke="none" textAnchor="middle">
                <text x="98" y="112" fontSize="25">
                  {t(
                    "Desidentificação",
                    "De-identification",
                    "Desidentificación",
                  )}
                </text>
                <text x="502" y="112" fontSize="25">
                  {t(
                    "Reidentificação",
                    "Re-identification",
                    "Reidentificación",
                  )}
                </text>
                <text x="300" y="31" fontSize="28">
                  Model
                </text>
                <text x="300" y="146" fontSize="23" fill="#cdcdca">
                  {t("Nuvem", "Cloud", "Nube")}
                </text>
                <text x="300" y="341" fontSize="24" fill="#cdcdca">
                  {t(
                    "Rede do hospital",
                    "Hospital network",
                    "Red del hospital",
                  )}
                </text>
                <text x="52" y="395" fontSize="28">
                  Hub
                </text>
                <text x="548" y="395" fontSize="28">
                  Viewer
                </text>
              </g>
              <path
                d="M98 130 V155 L130 189 M502 130 V155 L470 189 M90 333H193 M407 333H510"
                fill="none"
                stroke="#878785"
                strokeWidth="1.3"
              />
              {[
                {x: 52, y: 333, at: 0, label: "01"},
                {x: 130, y: 220, at: 0.19424, label: "lock"},
                {x: 300, y: 86, at: 0.5, label: "02"},
                {x: 470, y: 220, at: 0.80576, label: "identity"},
                {x: 548, y: 333, at: 1, label: "03"},
              ].map(({x, y, at, label}) => (
                <g key={label} className="examNode" data-at={at} transform={`translate(${x} ${y})`}>
                  <circle className="echo" r="24" fill="none" opacity="0" strokeWidth="1.5" />
                  <g className="disc" color="#fff" fill="#101010">
                    <circle r="22" strokeWidth="1.4" />
                    {label === "lock" ? (
                      <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path className="lockShackle" d="M-7 -2v-4a7 7 0 0 1 14 0v4" />
                        <path d="M-9 -2h18v13h-18z M0 3v3" />
                      </g>
                    ) : label === "identity" ? (
                      <g fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 -5a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M-13 10c0-10 13-12 17-7" />
                        <path className="identityCheck" d="M3 7l4 4 8-10" pathLength="1" strokeDasharray="1 1" />
                      </g>
                    ) : (
                      <text y="7" fill="currentColor" stroke="none" textAnchor="middle" fontSize="20">{label}</text>
                    )}
                  </g>
                </g>
              ))}
            </svg>
            <Pausa id="pauseExam" idioma={idioma} />
          </div>
        }
      >
        <button className="btn innerContact" data-why="3">
          {t(
            "Solicitar avaliação técnica",
            "Request a technical review",
            "Solicitar evaluación técnica",
          )}
        </button>
        <Link destino="#requisitos">
          {t("Ver requisitos", "Requirements", "Ver requisitos")}
        </Link>
      </Abertura>
      <section className="light">
        <div className="wrap space lift">
          <div className="tag">
            {t("Fluxo de dados", "Data flow", "Flujo de datos")}
          </div>
          <h2>
            {t(
              "Por onde passa o exame?",
              "Where does the exam go?",
              "¿Por dónde pasa el estudio?",
            )}
          </h2>
          <div className="techSteps">
            {steps.map(([place, name, body], i) => (
              <div key={name}>
                <small>
                  0{i + 1}　/　{place}
                </small>
                <h3>{name}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
          <div className="techSafety">
            <strong>
              {t(
                "Privacidade e segurança",
                "Privacy and security",
                "Privacidad y seguridad",
              )}
            </strong>
            <p>{privacy}</p>
          </div>
        </div>
      </section>
      <section className="wrap space lift techSheet" id="requisitos">
        <div className="tag">
          ARARAT ·{" "}
          {t("Avaliação técnica", "Technical review", "Evaluación técnica")}
        </div>
        <h2>
          {t(
            "O que a equipe de TI precisa conferir?",
            "What should IT check?",
            "¿Qué debe revisar el equipo de TI?",
          )}
        </h2>
        <div className="printFlow">
          {steps.map(([place, name, body], i) => (
            <p key={name}>
              <strong>
                0{i + 1} / {name} · {place}
              </strong>
              {body}
            </p>
          ))}
        </div>
        <div className="folds">
          {p.adocao_cols.map(([title, items], i) => (
            <Ficha key={title} aberta={i === 0} titulo={title}>
              <Lista itens={items} />
            </Ficha>
          ))}
          <Ficha titulo={p.definir_titulo}>
            <Lista itens={p.definir} />
            <p>{privacy}</p>
          </Ficha>
          <Ficha titulo={p.aberto_titulo}>
            <Lista itens={p.aberto} />
          </Ficha>
        </div>
        <div className="sheetActions">
          <button className="btn innerContact" data-why="3">
            {t(
              "Solicitar avaliação técnica",
              "Request a technical review",
              "Solicitar evaluación técnica",
            )}
          </button>
          <button className="btn" id="printInstitution">
            {t(
              "Imprimir ficha técnica",
              "Print technical brief",
              "Imprimir ficha técnica",
            )}
          </button>
          <Link destino={url("evidence", "resumo")}>
            {t(
              "Consultar evidências",
              "Explore evidence",
              "Consultar evidencia",
            )}
          </Link>
        </div>
        <p className="modelDisclaimer">{p.disponibilidade}</p>
      </section>
      <Encerrar idioma={idioma} tema={3}>
        {t(
          "Vamos avaliar o seu fluxo?",
          "Discuss your workflow",
          "¿Evaluamos su flujo de trabajo?",
        )}
      </Encerrar>
    </>
  );
}
