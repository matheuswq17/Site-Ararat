import type { MetadataRoute } from "next";
import { ORIGEM_OFICIAL, PRODUCAO } from "@/lib/ararat/ambiente";
import { conteudo, IDIOMAS } from "@/lib/ararat/conteudo";
import { ROTAS, rotaPessoa } from "@/lib/ararat/rotas";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!PRODUCAO) return [];
  return IDIOMAS.flatMap((idioma) => {
    const paginas = Object.values(ROTAS).map((rotas) => rotas[idioma]);
    const equipe = conteudo(idioma).equipe.map(([id]) => rotaPessoa(idioma, id));
    return [...paginas, ...equipe].map((rota) => ({ url: ORIGEM_OFICIAL + rota }));
  });
}
