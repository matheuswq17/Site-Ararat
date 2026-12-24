export interface TextosCanvas {
  fases: readonly string[]; contorno: string; exemplo: string; axial: string; corte: string; camadas: string; original: string;
  series: string; rm: string; revisao: string; fila: string; exame: string; preparo: string; paraRevisao: string; naFila: string;
  ocultar: string; exibir: string; pausar: string; reproduzir: string;
  nomes: { animacao: string; demonstracao: string; sequencia: string; montanha: string }; abrirMenu: string; fecharMenu: string;
}
export declare function montarHome(raiz: HTMLElement, textos: TextosCanvas): () => void;
