import { Site } from "@/components/ararat/aprovada/Site";
import { metadados } from "@/lib/ararat/metadados";

export const metadata = metadados("prostate", "es");
export default function Pagina() {
  return <Site idioma="es" pagina="prostate" />;
}
