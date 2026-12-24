import type { Idioma } from "@/lib/ararat/conteudo";
import type { Pagina } from "@/lib/ararat/rotas";
export function montar(
  raiz: HTMLElement,
  rota: Pagina | `pessoa:${string}`,
  idioma: Idioma,
): () => void;
