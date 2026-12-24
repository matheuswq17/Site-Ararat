import type { Metadata } from "next";
import { Site } from "@/components/ararat/aprovada/Site";
import { idsEquipe, pessoa } from "@/components/ararat/Empresa";
import { metadados } from "@/lib/ararat/metadados";

/** Página individual de cada pessoa da equipe: destino sem JavaScript dos cartões da Empresa. */
export const dynamicParams = false;
export function generateStaticParams() { return idsEquipe().map((id) => ({ id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = pessoa("es", id)!;
  return metadados(`pessoa:${id}`, "es", `${p[1]} | ARARAT`, `${p[1]} — ${p[3]}. ${p[4][0]}`);
}

export default async function Pagina({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <Site idioma="es" pagina={`pessoa:${id}`} />;
}
