import { conteudo, type Idioma } from './conteudo';
import { href, type Pagina } from './rotas';
import { videoDisponivel } from './midia';

type Categoria = 'solutions' | 'platform' | 'evidence' | 'company';
type Atalho = { rotulo: string; href: string };
/** `categoria` nomeia o grupo; `rotulo` é o texto do link principal. */
export type GrupoNavegacao = { chave: Categoria; categoria: string; rotulo: string; href: string; atalhos: Atalho[] };

/** Mesmos destinos no desktop e no celular; rótulos vêm do conteúdo das próprias páginas. */
export function gruposNavegacao(idioma: Idioma): GrupoNavegacao[] {
  const c = conteudo(idioma);
  const prostata = c.home.estagio[0][1];
  const link = (pagina: Pagina, rotulo: string, ancora?: string): Atalho => ({ rotulo, href: href(pagina, idioma, ancora) });
  const atalhos: Record<Categoria, Atalho[]> = {
    solutions: [link('prostate', prostata), link('thyroid', `${c.tireoide.titulo} ·\u00a0${c.estagio.desenv.toLowerCase()}`)],
    platform: [...(videoDisponivel() ? [link('platform', c.plataforma.video.atalho, 'video')] : []), ...c.plataforma.grupos.map(g => link('platform', g.titulo, g.id)), link('platform', c.plataforma.adocao_titulo, 'adocao')],
    evidence: [link('evidence', c.fichasTitulo, 'fichas'), link('evidence', c.extra.estudos, 'estudos')],
    company: [link('company', c.empresa.equipe, 'equipe'), link('contact', c.contato)],
  };
  return c.nav.map(([chave, categoria]) => {
    return { chave: chave as Categoria, categoria, rotulo: categoria, href: href(chave as Categoria, idioma), atalhos: atalhos[chave as Categoria] };
  });
}
