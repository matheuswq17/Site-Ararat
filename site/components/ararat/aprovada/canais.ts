const matheus = {
  nome: "Matheus Xavier",
  email: "matheus.xavier@araratdx.com",
};
const victor = {
  nome: "Victor Ohannesian",
  email: "victor.ohannesian@araratdx.com",
};
export const CONTATOS = [matheus, victor];
export function destinatario(assunto: string) {
  return assunto === "modelo" || assunto === "pesquisa" ? victor : matheus;
}
export const redes = [
  ["Instagram", "https://www.instagram.com/ararat.dx/?hl=pt-br"],
  ["YouTube", "https://www.youtube.com/@araratdx"],
  [
    "LinkedIn",
    "https://www.linkedin.com/company/araratdx/posts/?viewAsMember=true",
  ],
] as const;
