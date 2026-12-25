import { Site } from "@/components/ararat/aprovada/Site";
import { metadados } from "@/lib/ararat/metadados";

export const metadata = metadados("institutions", "en", "Hospitals and clinics | ARARAT", "Review DICOM intake, model processing and prostate MRI review with your IT team.");
export default function Pagina() {
  return <Site idioma="en" pagina="institutions" />;
}
