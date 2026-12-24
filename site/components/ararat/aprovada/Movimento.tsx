"use client";
import { useEffect } from "react";
import type { Idioma } from "@/lib/ararat/conteudo";
import { montar } from "./motor.mjs";
import type { Rota } from "./base";
export function Movimento({
  idioma,
  pagina,
}: {
  idioma: Idioma;
  pagina: Rota;
}) {
  useEffect(() => montar(document.body, pagina, idioma), [idioma, pagina]);
  return null;
}
