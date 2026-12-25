import type { Idioma } from "@/lib/ararat/conteudo";
import { dados, Icon } from "./base";

export function Ampliar({
  idioma,
  laudo = false,
}: {
  idioma: Idioma;
  laudo?: boolean;
}) {
  const { t } = dados(idioma);
  const title = laudo
    ? t("Ampliar laudo", "Enlarge report", "Ampliar informe")
    : t("Ampliar corte", "Enlarge slice", "Ampliar corte");
  const id = laudo ? "fullReport" : "fullSlice";
  return (
    <>
      <button
        type="button"
        className="expandView"
        aria-label={title}
        aria-controls={id}
        aria-haspopup="dialog"
        title={title}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M4 4l5.5 5.5m5 5L20 20" />
        </svg>
        {!laudo && t("Ampliar", "Expand", "Ampliar")}
      </button>
      <dialog id={id} className="enlargement" aria-label={title}>
        <div className="zoomTitle">
          <span aria-live="polite" />
          <button
            type="button"
            data-close
            aria-label={t("Fechar", "Close", "Cerrar")}
          >
            ×
          </button>
        </div>
        <div className="zoomArea" tabIndex={0}>
          {laudo ? (
            <div className="zoomPaper" />
          ) : (
            <canvas width="1200" height="1020" role="img" />
          )}
        </div>
        {!laudo && (
          <div
            className="zoomLayers"
            role="group"
            aria-label={t("Camada", "Layer", "Capa")}
          >
            <button type="button">Original</button>
            <button type="button">
              {t("Contornos", "Contours", "Contornos")}
            </button>
            <button type="button">{t("Lesão", "Lesion", "Lesión")}</button>
          </div>
        )}
        <div className="zoomControls">
          <button
            type="button"
            data-step="-1"
            aria-label={t("Anterior", "Previous", "Anterior")}
          >
            <Icon cl="prev" />
          </button>
          <button
            type="button"
            data-scale="-1"
            aria-label={t("Reduzir", "Zoom out", "Reducir")}
          >
            −
          </button>
          <output>100%</output>
          <button
            type="button"
            data-scale="1"
            aria-label={t("Aumentar", "Zoom in", "Aumentar")}
          >
            +
          </button>
          <button
            type="button"
            data-step="1"
            aria-label={t("Próximo", "Next", "Siguiente")}
          >
            <Icon />
          </button>
        </div>
      </dialog>
    </>
  );
}
