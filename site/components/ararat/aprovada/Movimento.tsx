"use client";
import { useEffect } from "react";
import type { Idioma } from "@/lib/ararat/conteudo";
import { relevo } from "./relevo";
import { rolagem } from "./rolagem";
import { montar } from "./motor.mjs";
import type { Rota } from "./base";
export function Movimento({
  idioma,
  pagina,
}: {
  idioma: Idioma;
  pagina: Rota;
}) {
  useEffect(rolagem, [idioma, pagina]);
  useEffect(() => {
    const canvas = document.querySelector<HTMLCanvasElement>(
      ".affiliationArt canvas",
    );
    if (canvas) return relevo(canvas, 4200);
  }, [idioma, pagina]);
  useEffect(() => {
    if (pagina !== "contact") return montar(document.body, pagina, idioma);
  }, [idioma, pagina]);
  return null;
}
