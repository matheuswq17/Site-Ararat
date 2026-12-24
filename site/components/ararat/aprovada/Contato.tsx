"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Idioma } from "@/lib/ararat/conteudo";
import { contato } from "@/lib/ararat/conteudo/contato";
import { href } from "@/lib/ararat/rotas";
import { destinatario, redes } from "./canais";
import { relevo } from "./relevo";
export function Redes() {
  return (
    <span className="socialList">
      {redes.map(([nome, u]) => (
        <a
          key={nome}
          href={u}
          aria-label={nome}
          title={nome}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24">
            {nome === "Instagram" ? (
              <g fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5.8" />
                <circle cx="12" cy="12" r="4.65" />
                <circle
                  cx="18"
                  cy="6"
                  r="1.3"
                  fill="currentColor"
                  stroke="none"
                />
              </g>
            ) : nome === "YouTube" ? (
              <path
                fillRule="evenodd"
                d="M23.5 6.3a3.1 3.1 0 0 0-2.15-2.16C19.46 3.6 12 3.6 12 3.6s-7.46 0-9.35.54A3.1 3.1 0 0 0 .5 6.3 32.6 32.6 0 0 0 0 12c0 2 .17 3.9.5 5.7a3.1 3.1 0 0 0 2.15 2.16c1.89.54 9.35.54 9.35.54s7.46 0 9.35-.54a3.1 3.1 0 0 0 2.15-2.16c.33-1.8.5-3.7.5-5.7s-.17-3.9-.5-5.7ZM9.6 8.4v7.2l6.24-3.6Z"
              />
            ) : (
              <path
                fillRule="evenodd"
                d="M2.7 1h18.6C22.25 1 23 1.75 23 2.7v18.6c0 .95-.75 1.7-1.7 1.7H2.7C1.75 23 1 22.25 1 21.3V2.7C1 1.75 1.75 1 2.7 1ZM4.3 9.3V20h3.3V9.3ZM6 3.9A1.92 1.92 0 1 0 6 7.74 1.92 1.92 0 0 0 6 3.9Zm3.75 5.4V20h3.32v-5.28c0-1.4.27-2.75 2-2.75 1.72 0 1.74 1.6 1.74 2.84V20h3.31v-5.86c0-2.88-.62-5.1-3.98-5.1-1.62 0-2.7.9-3.14 1.73h-.04V9.3Z"
              />
            )}
          </svg>
        </a>
      ))}
    </span>
  );
}
export function Contato({
  idioma,
  modal = false,
}: {
  idioma: Idioma;
  modal?: boolean;
}) {
  const t = (pt: string, en: string, es: string) => ({ pt, en, es })[idioma];
  const c = contato[idioma],
    canvas = useRef<HTMLCanvasElement>(null);
  const [assuntoAtual, setAssuntoAtual] = useState("");
  const [status, setStatus] = useState(""),
    [fallback, setFallback] = useState("");
  useEffect(() => {
    if (canvas.current) return relevo(canvas.current);
  }, []);
  function mensagem(form: HTMLFormElement) {
    const values = new FormData(form),
      campo = (nome: string) => String(values.get(nome) || "").trim();
    const chave = campo("assunto") as keyof typeof c.assuntos,
      assunto = c.assuntos[chave],
      corpo = [campo("mensagem"), campo("nome"), campo("org"), campo("email")]
        .filter(Boolean)
        .join("\r\n");
    return { dest: destinatario(chave), assunto, corpo };
  }
  function preparar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { dest } = mensagem(event.currentTarget);
    setStatus(
      t(
        "Teste concluído. Nenhum e-mail foi enviado. Destinatário previsto",
        "Test complete. No email was sent. Intended recipient",
        "Prueba completa. No se envió ningún correo. Destinatario previsto",
      ) +
        " · " +
        dest.email,
    );
  }
  async function copiar(form: HTMLFormElement) {
    if (!form.querySelector("select")?.reportValidity()) return;
    const { dest, assunto, corpo } = mensagem(form);
    const texto = [assunto, corpo].join("\r\n\r\n");
    try {
      await navigator.clipboard.writeText(texto);
      setStatus(
        t(
          "Mensagem copiada. Envie para ",
          "Message copied. Send to ",
          "Mensaje copiado. Envíelo a ",
        ) + dest.email,
      );
    } catch {
      setFallback(texto);
      setStatus(
        t(
          "Copie o texto abaixo e envie para ",
          "Copy the text below and send it to ",
          "Copie el texto y envíelo a ",
        ) + dest.email,
      );
    }
  }
  const Title = modal ? "h2" : "h1";
  return (
    <div className="formArea">
      <div className="formCols">
        <div className="formIntro">
          <a href={href("home", idioma)}>
            <img
              alt="ARARAT"
              src="/ararat/marca-v2/assinatura-horizontal-compacta-negativo.svg"
            />
          </a>
          <div>
            <Title className="formTitle" id="contact-title">
              {t("Fale com", "Contact", "Hable con")}
              <br />
              {t("a ARARAT.", "ARARAT.", "ARARAT.")}
            </Title>
            <p>{c.apoio}</p>
          </div>
          <canvas ref={canvas} aria-hidden="true" />
          <div className="contacts">
            <div className="network">
              <Redes />
            </div>
          </div>
        </div>
        <section>
          <div className="formBody">
            <h2 className="formHeading">{c.titulo}</h2>
            <p>
              {t(
                "Prévia do formulário. Use dados fictícios. Nenhum e-mail será enviado.",
                "Form preview. Use sample data. No email will be sent.",
                "Vista previa. Usa datos ficticios. No se enviará ningún correo.",
              )}
            </p>
            <form
              onSubmit={preparar}
              onInput={(event) => {
                setAssuntoAtual(
                  event.currentTarget.querySelector("select")!.value,
                );
                setFallback("");
                setStatus("");
              }}
              method="dialog"
            >
              <label htmlFor="why">{c.assunto}</label>
              <select name="assunto" id="why" required defaultValue="">
                <option value="">{c.escolha}</option>
                {Object.entries(c.assuntos).map(([chave, texto]) => (
                  <option key={chave} value={chave}>
                    {texto}
                  </option>
                ))}
              </select>
              {assuntoAtual && (
                <div className="deliveryAddress">
                  {destinatario(assuntoAtual).email}
                </div>
              )}
              <div className="row">
                <div>
                  <label htmlFor="name">{c.nome}</label>
                  <input
                    name="nome"
                    id="name"
                    autoComplete="name"
                    required
                    maxLength={90}
                    pattern={".*\\S.*"}
                    title={c.erros.nome}
                  />
                </div>
                <div>
                  <label htmlFor="email">{c.email}</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="email"
                    required
                    maxLength={180}
                  />
                </div>
              </div>
              <label htmlFor="org">
                {c.instituicao} <span> · {c.opcional}</span>
              </label>
              <input
                id="org"
                name="org"
                autoComplete="organization"
                maxLength={125}
              />
              <label htmlFor="msg">{c.mensagem}</label>
              <textarea
                id="msg"
                name="mensagem"
                rows={3}
                required
                maxLength={800}
                aria-describedby="notice"
              />
              <p id="notice">{c.aviso}</p>
              <button className="prepare" type="submit">
                {t("Enviar mensagem", "Send message", "Enviar mensaje")}
                <span aria-hidden="true">→</span>
              </button>
              <p id="local" role="status">
                {status ||
                  t(
                    "Envio de teste nesta prévia.",
                    "Test only in this preview.",
                    "Envío de prueba en esta vista previa.",
                  )}
              </p>
              <button
                className="altCopy"
                type="button"
                onClick={(e) => copiar(e.currentTarget.form!)}
              >
                {t("Copiar mensagem", "Copy message", "Copiar mensaje")}
              </button>
              {fallback && (
                <textarea
                  className="copyFallback"
                  readOnly
                  value={fallback}
                  aria-label={c.mensagem}
                  onFocus={(e) => e.target.select()}
                />
              )}
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
