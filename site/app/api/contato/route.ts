import { createTransport } from "nodemailer";
import { ORIGEM_OFICIAL, PRODUCAO } from "@/lib/ararat/ambiente";
import { contato } from "@/lib/ararat/conteudo/contato";
import { CONTATOS, destinatario } from "@/components/ararat/aprovada/canais";

export const runtime = "nodejs";

const assuntos = contato.pt.assuntos;
const janela = 10 * 60_000;
const tentativas = new Map<string, number[]>();

// Limite por instância da função. Não guardo os dados do formulário.
function reservar(ip: string) {
  const agora = Date.now();
  for (const [chave, tempos] of tentativas) {
    if (tempos[tempos.length - 1] <= agora - janela) tentativas.delete(chave);
  }
  const limites = [
    ["total", 50],
    ["ip:" + ip, 5],
  ] as const;
  for (const [chave, limite] of limites) {
    const ultimas = (tentativas.get(chave) ?? []).filter(
      (t) => t > agora - janela,
    );
    if (ultimas.length >= limite) return false;
    tentativas.set(chave, ultimas);
  }
  for (const [chave] of limites) tentativas.get(chave)!.push(agora);
  return true;
}

function resposta(status: number) {
  return Response.json(
    { ok: status === 200 },
    {
      status,
      headers: { "Cache-Control": "no-store" },
    },
  );
}

export async function POST(request: Request) {
  const h = request.headers;
  const senha = process.env.ARARAT_SMTP_PASSWORD?.trim();
  if (!PRODUCAO || !senha) return resposta(503);
  if (
    h.get("origin") !== ORIGEM_OFICIAL ||
    h.get("host") !== new URL(ORIGEM_OFICIAL).host
  )
    return resposta(403);
  if (h.get("content-type")?.split(";")[0].trim() !== "application/json")
    return resposta(415);
  if (Number(h.get("content-length")) > 8192) return resposta(413);

  const raw = await request.text().catch(() => "");
  if (Buffer.byteLength(raw) > 8192) return resposta(413);
  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
  } catch {
    return resposta(400);
  }
  const campos = ["assunto", "nome", "email", "org", "mensagem", "website"];
  if (
    !data ||
    typeof data !== "object" ||
    Array.isArray(data) ||
    Object.keys(data).some((k) => !campos.includes(k)) ||
    campos.some((k) => typeof data[k] !== "string")
  )
    return resposta(400);
  const [chave, nome, email, org, mensagem, armadilha] = campos.map((k) =>
    (data[k] as string).trim(),
  );
  if (
    armadilha ||
    !Object.hasOwn(assuntos, chave) ||
    !nome ||
    nome.length > 90 ||
    org.length > 125 ||
    (!mensagem && chave !== "plataforma") ||
    mensagem.length > 800 ||
    mensagem.includes("\0") ||
    /[\u0000-\u001f\u007f]/.test(nome + org + email) ||
    email.length > 180 ||
    !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email)
  )
    return resposta(400);

  const ip =
    h.get("x-vercel-forwarded-for")?.split(",")[0].trim() ||
    h.get("x-real-ip") ||
    "local";
  if (!reservar(ip)) return resposta(429);
  const remetente = CONTATOS[0].email;
  const destino = destinatario(chave).email;
  const assunto = assuntos[chave as keyof typeof assuntos];
  try {
    const smtp = createTransport({
      host: "mail.privateemail.com",
      port: 465,
      secure: true,
      auth: { user: remetente, pass: senha },
      connectionTimeout: 10000,
      greetingTimeout: 8000,
      socketTimeout: 15000,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    const envio = await smtp.sendMail({
      from: { name: "ARARAT | Site", address: remetente },
      to: destino,
      replyTo: { name: nome, address: email },
      subject: "[ARARAT] " + assunto,
      text:
        [
          assunto,
          "Nome: " + nome,
          "E-mail: " + email,
          org && "Instituição: " + org,
        ]
          .filter(Boolean)
          .join("\n") +
        "\n\n" +
        mensagem,
    });
    return resposta(envio.accepted.includes(destino) ? 200 : 502);
  } catch (error) {
    // Registro só a classe do erro, sem credenciais, destinatário ou conteúdo.
    const code = (error as { code?: string })?.code;
    console.error(
      "Contato SMTP",
      code && /^[A-Z_]+$/.test(code) ? code : "ERROR",
    );
    return resposta(502);
  }
}
