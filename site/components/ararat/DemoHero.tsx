import type { ReactNode } from "react";
import { conteudo, type Idioma } from "@/lib/ararat/conteudo";

import { home2 } from "@/lib/ararat/conteudo/home2";

const contorno = "M122 125C120 104 141 96 159 98C178 96 198 105 198 124C199 143 180 152 160 151C140 153 124 144 122 125Z";

/** Contorno e glândula partilham o mesmo traçado no plano central. */
function Anatomia() {
  return (
    <defs>
      <pattern id="rm-trama" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
        <path d="M0 0V3" stroke="#777" strokeWidth=".8" />
      </pattern>
      <g id="rm-lado" stroke="#9B9B9B" strokeWidth=".7">
        <path fill="url(#rm-trama)" d="M117 42C86 41 40 65 34 104Q33 114 42 111C55 91 69 83 88 78C100 74 104 59 117 42Z" />
        <path fill="#292929" d="M103 72Q121 51 136 65L149 82C119 88 105 110 105 134Q94 159 72 151Q89 129 85 106Z" />
        <path fill="#505050" d="M125 66Q121 54 140 50Q156 46 156 58L154 73Q141 84 125 66Z" />
        <path fill="#2D2D2D" d="M39 145C40 170 70 197 108 199Q130 200 134 180Q115 168 111 151C93 170 64 163 39 145Z" />
        <path fill="#5F5F5F" d="M50 166Q86 187 114 169M68 184Q93 192 109 178" />
        <path fill="url(#rm-trama)" d="M82 93C100 109 86 145 66 146C52 149 37 136 40 120Q43 102 62 96Z" />
        <path fill="#303030" stroke="#D0D0D0" strokeWidth="2" d="M77 110C88 125 75 142 60 138C43 134 44 116 54 109Q67 99 77 110Z" />
        <path fill="#4E4E4E" d="M95 88Q108 93 114 114L112 144Q98 160 90 153C106 124 92 119 95 88Z" />
        <path fill="none" d="M49 92Q68 69 91 65M95 203Q129 216 146 191M116 146Q129 166 133 164" />
      </g>
      <g id="rm-corte" strokeLinejoin="round">
        <path fill="#3F3F3F" stroke="#C0C0C0" strokeWidth=".9" d="M160 20C236 20 303 58 303 125C303 178 254 218 202 219Q185 220 160 209Q135 220 118 219C66 218 17 178 17 125C17 58 84 20 160 20Z" />
        <path fill="#222222" stroke="#818181" d="M160 31C231 31 292 67 292 124C292 171 249 208 200 209Q182 210 160 198Q138 210 120 209C71 208 28 171 28 124C28 67 89 31 160 31Z" />
        <use href="#rm-lado" />
        <use href="#rm-lado" transform="translate(320 0) scale(-1 1)" />
        <path fill="#5D5D5D" stroke="#A5A5A5" d="M137 175C137 155 182 154 183 175C183 197 137 198 137 175Z" />
        <path fill="#272727" d="M145 175C145 165 174 165 175 174C175 188 145 187 145 175Z" />
      </g>
      <g id="rm-glandula">
        <path fill="#7F7F7F" stroke="#B1B1B1" d={contorno} />
        <path fill="#3C3C3C" stroke="#C4C4C4" d="M135 120C135 110 146 105 160 110C174 105 185 111 185 121C185 137 173 137 160 134C147 138 135 135 135 120Z" />
        <path fill="none" stroke="#9C9C9C" d="M160 110V134M127 128Q142 151 160 140Q178 150 193 128" />
      </g>
    </defs>
  );
}

export function DemoHero({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  const t = home2[idioma];
  const etapas = [conteudo(idioma).home.cta2, "Model", "Viewer", t.revisao];
  return (
    <figure className="demo-hero" data-demo-hero="">
      <div className="dh-campo">
        <svg className="dh-diagrama" viewBox="0 0 440 260" role="img" aria-label={t.descricao}>
          <Anatomia />
          <g stroke="#656565" fill="none" strokeWidth=".7">
            <path d="M27 39V13H53M387 13H413V39M27 221V247H53M387 247H413V221" />
            {Array.from({ length: 21 }, (_, i) => <path key={i} d={`M27 ${60 + 7 * i}h${i % 5 ? 4 : 9}`} />)}
          </g>
          <path data-plano="" d="M24 130H39" stroke="white" strokeWidth="2" />
          <g data-enquadramento="" transform="translate(24 10)">
            <use href="#rm-corte" />
            <g data-glandula="">
              <use href="#rm-glandula" />
              <path data-contorno="" d={contorno} pathLength="1" strokeDasharray="1" fill="none" stroke="white" strokeWidth="2.7" />
            </g>
          </g>
          <path className="dh-guia" d="M225 133L266 91H368" stroke="#dedede" strokeWidth=".8" fill="none" />
        </svg>
        <button className="dh-camada" type="button" aria-pressed="true" disabled>
          <svg viewBox="0 0 32 24" aria-hidden="true" stroke="currentColor" fill="none" strokeWidth="1.7">
            <path d="M2 12Q16 -7 30 12Q16 31 2 12Z" />
            <circle cx="16" cy="12" r="4.5" />
            <path className="dh-oculta" d="M5 1L27 23" />
          </svg>
          {t.camada}
          <svg className="dh-cursor" viewBox="0 0 24 28" aria-hidden="true">
            <path d="M2 2L6 24L11 18L16 26L21 23L16 15L23 13Z" stroke="#0b0b0b" strokeWidth="1.7" fill="white" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <figcaption>
        <div><strong data-estado-hero="">{t.revisao}</strong><span>{t.exemplo}</span></div>
        <div className="dh-controles" role="group" aria-label={t.etapas} hidden>
          {etapas.map((nome, i) => (
            <button key={nome} type="button" aria-label={`${i + 1}. ${nome}`} aria-pressed={i === 3} data-etapa={nome}>{i + 1}</button>
          ))}
          {children}
        </div>
      </figcaption>
    </figure>
  );
}
