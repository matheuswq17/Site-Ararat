import type { ReactNode } from "react";

/* Cartões de fluxo das propostas do Figma "ARARAT — Home | Rascunho" (23/12/2026). A composição estática é a do
 * Figma; o sinal dourado que percorre os nós vem de lib/ararat/cliente/trilha.ts ([data-trilha], [data-tr-no],
 * [data-tr-etapa]). Os nós são decorativos (aria-hidden); a ordem fica na lista. */

const No = () => <span className="tr-no" data-tr-no="" aria-hidden="true" />;

/** Cartão com trilha vertical: rótulo, etapas em ordem e, opcionalmente, uma ilustração ao lado e uma linha final. */
export function TrilhaVertical({ rotulo, itens, lado, pe, rotuloLista, className = "" }:
  { rotulo?: string; itens: readonly ReactNode[]; lado?: ReactNode; pe?: ReactNode; rotuloLista?: string; className?: string }) {
  return (
    <div className={`tr-card tr-v ${className}`} data-trilha="">
      {rotulo ? <p className="tr-rot">{rotulo}</p> : null}
      <div className="tr-corpo">
        <ol className="tr-lista" aria-label={rotuloLista ?? rotulo}>
          {itens.map((t, i) => <li key={i} data-tr-etapa=""><No /><span className="tr-txt">{t}</span></li>)}
        </ol>
        {lado}
      </div>
      {pe ? <p className="tr-pe">{pe}</p> : null}
    </div>
  );
}

/** Cartão com trilha horizontal: etapas numeradas (título e linhas), linha final opcional. Empilha no celular. */
export function TrilhaHorizontal({ rotulo, etapas, pe, className = "", numerar = true }:
  { rotulo: string; etapas: readonly (readonly string[])[]; pe?: ReactNode; className?: string; numerar?: boolean }) {
  return (
    <div className={`tr-card tr-h ${className}`} data-trilha="">
      <p className="tr-rot">{rotulo}</p>
      <ol className="tr-lista" aria-label={rotulo}>
        {etapas.map(([titulo, ...linhas], i) => (
          <li key={titulo} data-tr-etapa="">
            <No />
            <span className="tr-tit">{numerar ? <span className="tr-num" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span> : null}{titulo}</span>
            {linhas.map((l) => <span key={l} className="tr-lin">{l}</span>)}
          </li>
        ))}
      </ol>
      {pe ? <p className="tr-pe">{pe}</p> : null}
    </div>
  );
}

/** Esquema de cortes: três planos sobrepostos e o contorno de uma glândula no da frente. Ilustração, não imagem de
 *  exame; o texto alternativo diz isso. */
export function Cortes({ rotulo, alt }: { rotulo: string; alt: string }) {
  return (
    <figure className="tr-cortes">
      <svg viewBox="0 0 104 90" role="img" aria-label={alt}>
        {[0, 1, 2].map((i) => <rect key={i} data-corte="" x={2 + i * 10} y={2 + i * 10} width={70} height={58} rx={2} />)}
        <g data-corte-alvo="">
          <ellipse cx={57} cy={51} rx={24} ry={16} className="c-glandula" />
          <ellipse cx={57} cy={51} rx={19} ry={12} className="c-zona" />
          <ellipse cx={57} cy={52} rx={7.5} ry={5} className="c-centro" />
        </g>
      </svg>
      <figcaption>{rotulo}</figcaption>
    </figure>
  );
}
