import { Site } from "@/components/ararat/aprovada/Site";
import { metadados } from "@/lib/ararat/metadados";

export const metadata = metadados("institutions", "es", "Hospitales y clínicas | ARARAT", "Evalúe con TI el flujo DICOM, el procesamiento de modelos y la revisión de RM de próstata.");
export default function Pagina() {
  return <Site idioma="es" pagina="institutions" />;
}
