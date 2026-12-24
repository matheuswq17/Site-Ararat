import type { ReactNode } from "react";
import "@/components/ararat/aprovada/home.css";
import "@/components/ararat/aprovada/paginas.css";
import "@/components/ararat/aprovada/contato.css";
import "@/components/ararat/aprovada/ajustes.css";
import { viewportArarat } from "@/lib/ararat/metadados";
export const viewport = { ...viewportArarat, themeColor: "#090909" };
export default function Layout({ children }: { children: ReactNode }) {
 return <html lang="pt-BR"><head><link rel="preload" href="/ararat/fontes/SourceSans3-latin-wght.woff2" as="font" type="font/woff2" crossOrigin="" /></head><body id="topo">{children}</body></html>;
}
