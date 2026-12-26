import { Ampliar } from "./Ampliar";
import type { Idioma } from "@/lib/ararat/conteudo";
import { dados, Icon, LinkAcao as Link } from "./base";

export function Laudo({
  idioma,
  inicio = false,
}: {
  idioma: Idioma;
  inicio?: boolean;
}) {
  const { t, url } = dados(idioma);
  const partes = [
    {
      nome: t("Imagens-chave", "Key images", "Imágenes clave"),
      texto: t(
        "O radiologista compara T2, ADC e difusão com o mapa de calor e os contornos das duas lesões.",
        "The radiologist compares T2, ADC and diffusion images with the heatmap and the outlines of both lesions.",
        "El radiólogo compara T2, ADC y difusión con el mapa de calor y los contornos de ambas lesiones.",
      ),
      figuras: [
        [
          "series",
          t(
            "Seis imagens do mesmo caso, com ampliação da primeira lesão, mapa de calor e contornos.",
            "Six views of one case, including a close-up of the first lesion, heatmap and outlines.",
            "Seis vistas de un caso con ampliación de la primera lesión, mapa de calor y contornos.",
          ),
        ],
      ],
    },
    {
      nome: t("Volumes", "Volumes", "Volúmenes"),
      texto: t(
        "A ARARAT calcula o volume da próstata e de cada lesão em cm³ a partir dos contornos em todos os cortes. Aqui, um corte de cada estrutura.",
        "ARARAT calculates the volume of the prostate and each lesion in cm³ from contours across all slices. One slice per structure is shown here.",
        "ARARAT calcula el volumen de la próstata y de cada lesión en cm³ a partir de los contornos en todos los cortes. Aquí se muestra un corte por estructura.",
      ),
      figuras: [
        ["glandula", t("Próstata", "Prostate", "Próstata")],
        ["foco-1", t("Lesão 01", "Lesion 01", "Lesión 01")],
        ["foco-2", t("Lesão 02", "Lesion 02", "Lesión 02")],
      ],
    },
    {
      nome: t("Perfil de sinal", "Signal profile", "Perfil de señal"),
      texto: t(
        "Em cada gráfico, o cinza representa a próstata. O azul e o amarelo mostram como o sinal de cada lesão se distribui em T2, ADC e difusão.",
        "The charts compare signal in both lesions, shown in blue and yellow, with the gland in gray across T2, ADC and diffusion.",
        "Los gráficos comparan la señal de ambas lesiones, en azul y amarillo, con la de la glándula, en gris, en T2, ADC y difusión.",
      ),
      figuras: [
        [
          "sinais",
          t(
            "Histogramas de T2, ADC e difusão de alto valor b.",
            "Histograms of T2, ADC and high b-value diffusion.",
            "Histogramas de T2, ADC y difusión con valor b alto.",
          ),
        ],
      ],
    },
    {
      nome: t("Localização em 3D", "3D location", "Ubicación en 3D"),
      texto: t(
        "Três vistas da mesma reconstrução mostram onde as lesões ficam em relação à glândula e uma à outra.",
        "Three views of the same reconstruction show where the lesions sit relative to the gland and to each other.",
        "Tres vistas de la misma reconstrucción muestran la ubicación de las lesiones respecto a la glándula y entre sí.",
      ),
      figuras: [
        [
          "mapas",
          t(
            "Próstata e duas lesões nos planos axial, coronal e sagital.",
            "Prostate and two lesions in axial, coronal and sagittal views.",
            "Próstata y dos lesiones en los planos axial, coronal y sagital.",
          ),
        ],
      ],
    },
  ];
  return (
    <section
      id="laudo"
      className="wrap space report"
      aria-labelledby="reportTitle"
    >
      <div className="reportIntro lift">
        <div className="tag">
          {t("Laudo automático", "Automated reporting", "Informe automático")}
        </div>
        <h2 id="reportTitle">
          {inicio
            ? t(
                "O laudo ganha forma.",
                "The report takes shape.",
                "El informe toma forma.",
              )
            : t(
                "Da segmentação ao laudo.",
                "From segmentation to report.",
                "De la segmentación al informe.",
              )}
        </h2>
        <p>
          {inicio
            ? t(
                "Com os achados revisados, a ARARAT reúne imagens, volumes e mapas em um laudo estruturado. O radiologista confere a versão final antes de exportar.",
                "After review, ARARAT assembles images, volumes and maps into a structured report. The radiologist checks the final version before export.",
                "Tras la revisión, ARARAT reúne imágenes, volúmenes y mapas en un informe estructurado. El radiólogo lo comprueba antes de exportar.",
              )
            : t(
                "Depois que o radiologista revisa os achados e os contornos, a ARARAT reúne automaticamente as imagens, os volumes da próstata e das lesões e os gráficos em um laudo estruturado. O radiologista confere a versão final antes de exportar.",
                "Once the radiologist reviews the findings and contours, ARARAT automatically assembles the images, prostate and lesion volumes and charts into a structured report. The radiologist checks the final version before export.",
                "Una vez que el radiólogo revisa los hallazgos y los contornos, ARARAT reúne automáticamente las imágenes, los volúmenes de la próstata y de las lesiones y los gráficos en un informe estructurado. El radiólogo revisa la versión final antes de exportarla.",
              )}
        </p>
        <div className="viewerActions">
          <a href={url("platform")+"?demo=viewer&cena=4#video"}>{t("Ver a geração do laudo em outro exame","See reporting on another exam","Ver el informe de otro examen") + " · 01:00"}</a>
          <a href={url("platform")+"?demo=viewer&cena=0#video"}>{t("Ver vídeo completo","Watch full video","Ver vídeo completo")} · 1:54</a>
        </div>
        <div
          role="group"
          className="reportNav"
          aria-label={t(
            "Explorar o laudo",
            "Explore the report",
            "Explorar el informe",
          )}
        >
          {partes.map(({ nome }, i) => (
            <button
              type="button"
              key={nome}
              aria-pressed={i === 0}
              aria-controls={"report" + i}
            >
              <small>0{i + 1}</small>
              {nome}
              <Icon />
            </button>
          ))}
        </div>
        {inicio && (
          <Link destino={url("platform", "laudo")}>
            {t(
              "Explorar na Plataforma",
              "Explore the platform",
              "Explorar en la plataforma",
            )}
          </Link>
        )}
      </div>
      <div className="reportPreview lift">
        <div className="reportPaper">
          <div className="reportBrand">
            <img
              src="/ararat/marca-v2/assinatura-horizontal-compacta-positivo.svg"
              alt="ARARAT"
              width="112"
              height="32"
            />
            <div className="reportControls">
              <span id="reportCount">01 / 04</span>
              <button
                type="button"
                className="pause round"
                id="stopReport"
                aria-label={t("Pausar laudo", "Pause report", "Pausar informe")}
              />
              <Ampliar idioma={idioma} laudo />
            </div>
          </div>
          <div className="reportPages">
            {partes.map(({ nome, texto, figuras }, i) => (
              <figure key={nome} id={"report" + i} hidden={i !== 0}>
                <h3>{nome}</h3>
                <div className="reportImages">
                  {figuras.map(([src, alt]) => (
                    <div key={src}>
                      <img
                        src={"/ararat/laudo/" + src + ".webp"}
                        alt={figuras.length > 1 ? "" : alt}
                        loading="lazy"
                      />
                      {figuras.length > 1 && <span>{alt}</span>}
                    </div>
                  ))}
                </div>
                <figcaption>{texto}</figcaption>
              </figure>
            ))}
          </div>
        </div>
        <div className="reportPlayback">
          <small>
            {inicio
              ? t(
                  "Outro exame de exemplo · Sistema em validação",
                  "Separate sample exam · System under validation",
                  "Otro examen de ejemplo · Sistema en validación",
                )
              : t(
                  "Recortes de um laudo de exemplo · Sistema em validação",
                  "Sample report excerpts · System under validation",
                  "Fragmentos de un informe de ejemplo · Sistema en validación",
                )}
          </small>
        </div>
      </div>
    </section>
  );
}
