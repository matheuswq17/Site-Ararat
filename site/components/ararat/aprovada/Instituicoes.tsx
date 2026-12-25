import {
  dados,
  Abertura,
  LinkAcao as Link,
  Encerrar,
  Lista,
  Ficha,
} from "./base";
import type { Idioma } from "@/lib/ararat/conteudo";

export function Instituicoes({ idioma }: { idioma: Idioma }) {
  const { t, db, url } = dados(idioma),
    p = db.plataforma;
  const steps = [
    [
      t("Entrada local", "Local intake", "Entrada local"),
      "Hub",
      t(
        "O Hub reúne T2, ADC e difusão por pasta monitorada ou importação manual de séries DICOM. A transferência a partir do PACS depende da instituição.",
        "Hub collects T2, ADC and diffusion series from a watched folder or a manual DICOM import. The institution determines how studies leave PACS.",
        "Hub reúne T2, ADC y difusión mediante una carpeta supervisada o importación manual de series DICOM. La transferencia desde el PACS depende de cada institución.",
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
        "Os modelos processam o exame em um servidor na nuvem. O processamento em servidor da própria instituição está planejado.",
        "Models process the exam on a cloud server. A server at the institution is planned.",
        "Los modelos procesan el estudio en un servidor en la nube. Está previsto un servidor en la propia institución.",
      ),
    ],
    [
      t("Revisão local", "Local review", "Revisión local"),
      "Viewer",
      t(
        "O radiologista compara as séries, revisa os contornos e escolhe quais achados entram no laudo. A equipe confere a prévia antes de exportar o PDF.",
        "The radiologist compares series, reviews outlines and selects report findings. The team checks the preview before exporting the PDF.",
        "El radiólogo compara las series, revisa los contornos y elige los hallazgos del informe. El equipo comprueba la vista previa antes de exportar el PDF.",
      ),
    ],
  ];
  const privacy = t(
    "Antes de processar um exame, confirme com a instituição quais dados podem sair da rede, como o Hub remove e reassocia identificadores e quais regras de acesso, armazenamento e retenção se aplicam.",
    "Before processing an exam, confirm which data may leave the network, how Hub removes and restores identifiers, and the applicable access, storage and retention rules.",
    "Antes de procesar el estudio, confirme qué datos pueden salir de la red, cómo Hub retira y reasocia identificadores y qué reglas de acceso, almacenamiento y conservación se aplican.",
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
          "O Hub e o Viewer rodam na instituição. Os modelos de IA processam as imagens na nuvem. Veja o que avaliar com radiologia e TI.",
          "Hub and Viewer run at your institution. AI models process images in the cloud. Explore the requirements with radiology and IT.",
          "Hub y Viewer se ejecutan en la institución. Los modelos de IA procesan las imágenes en la nube. Revise los requisitos con radiología y TI.",
        )}
        cena={
          <div className="networkArt">
            <svg viewBox="0 0 500 320" aria-hidden="true">
              {Array.from({ length: 23 }, (_, i) => (
                <path
                  key={i}
                  opacity={0.15 + i * 0.028}
                  d={`M 56 ${238 + i * 2} C 115 ${236 - i * 1.4} 119 ${52 + i * 3.2} 250 ${52 + i * 3.2} S 385 ${236 - i * 1.4} 444 ${238 + i * 2}`}
                />
              ))}
              {[
                [56, 239],
                [250, 52],
                [444, 239],
              ].map(([x, y], i) => (
                <g key={x}>
                  <circle r="18" cx={x} cy={y} fill="#101010" />
                  <text
                    x={x}
                    y={y + 5}
                    fill="white"
                    stroke="none"
                    textAnchor="middle"
                    fontSize="14"
                  >
                    0{i + 1}
                  </text>
                  <text
                    x={x}
                    y={i === 1 ? 19 : 314}
                    fill="white"
                    stroke="none"
                    textAnchor="middle"
                    fontSize="19"
                  >
                    {steps[i][1]}
                  </text>
                </g>
              ))}
            </svg>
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
