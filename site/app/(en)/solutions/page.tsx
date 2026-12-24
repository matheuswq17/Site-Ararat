import { Site } from "@/components/ararat/aprovada/Site";
import { metadados } from "@/lib/ararat/metadados";

export const metadata = metadados("solutions", "en");
export default function Pagina() {
  return <Site idioma="en" pagina="solutions" />;
}
