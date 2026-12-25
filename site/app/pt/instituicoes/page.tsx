import { Site } from "@/components/ararat/aprovada/Site";
import { metadados } from "@/lib/ararat/metadados";

export const metadata = metadados("institutions", "pt", "Hospitais e clínicas | ARARAT", "Avalie com a equipe de TI o fluxo DICOM, o processamento dos modelos e a revisão de RM de próstata.");
export default function Pagina() {
  return <Site idioma="pt" pagina="institutions" />;
}
