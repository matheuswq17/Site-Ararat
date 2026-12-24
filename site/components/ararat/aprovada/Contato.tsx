"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Idioma } from "@/lib/ararat/conteudo";
import { contato } from "@/lib/ararat/conteudo/contato";
import { href } from "@/lib/ararat/rotas";
import { CONTATOS, redes } from "./canais";
import { relevo } from "./relevo";
export function Redes() {
  return (
    <span className="socialList">
      {redes.map(([nome, u]) => (
        <a key={nome} href={u} target="_blank" rel="noopener noreferrer">
          {nome}{" "}
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M5 19 19 5M5 5h14v14" />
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
  const [status, setStatus] = useState(""),
    [fallback, setFallback] = useState("");
  useEffect(() => {
    if (canvas.current) return relevo(canvas.current);
  }, []);
  function mensagem(form: HTMLFormElement) {
    const values = new FormData(form),
      campo = (nome: string) => String(values.get(nome) || "").trim();
    const assunto = campo("assunto"),
      corpo = [campo("mensagem"), campo("nome"), campo("org"), campo("email")]
        .filter(Boolean)
        .join("\r\n");
    return { dest: CONTATOS[Number(campo("para"))], assunto, corpo };
  }
  function preparar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { dest, assunto, corpo } = mensagem(event.currentTarget);
    setStatus(
      t(
        "Confirme o envio no seu aplicativo de e-mail. Se ele não abrir, copie a mensagem.",
        "Confirm sending in your email app. If it does not open, copy the message.",
        "Confirme el envío en su aplicación de correo. Si no se abre, copie el mensaje.",
      ),
    );
    location.href =
      "mailto:" +
      dest.email +
      "?subject=" +
      encodeURIComponent(assunto) +
      "&body=" +
      encodeURIComponent(corpo);
  }
  async function copiar(form: HTMLFormElement) {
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
            <div className="linksDirect">
              {CONTATOS.map((p) => (
                <a
                  key={p.tel}
                  href={"https://wa.me/" + p.tel.slice(1)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={p.telVisivel}
                >
                  WhatsApp · {p.nome.split(" ")[0]} ↗
                </a>
              ))}
            </div>
            {CONTATOS.map((p) => (
              <p key={p.email}>
                <a href={"mailto:" + p.email}>{p.email}</a>
              </p>
            ))}
            <div className="network">
              <Redes />
            </div>
          </div>
        </div>
        <section>
          <div className="formBody">
            <h2 className="formHeading">{c.titulo}</h2>
            <p>{c.resposta}</p>
            <form
              onSubmit={preparar}
              onInput={() => {
                setFallback("");
                setStatus("");
              }}
              method="dialog"
            >
              <label htmlFor="why">{c.assunto}</label>
              <select name="assunto" id="why" required defaultValue="">
                <option value="">{c.escolha}</option>
                {Object.values(c.assuntos).map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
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
              <div className="row">
                <div>
                  <label htmlFor="org">
                    {c.instituicao} <span> · {c.opcional}</span>
                  </label>
                  <input
                    id="org"
                    name="org"
                    autoComplete="organization"
                    maxLength={125}
                  />
                </div>
                <div>
                  <label htmlFor="para">
                    {t("Destinatário", "Recipient", "Destinatario")}
                  </label>
                  <select id="para" name="para">
                    {CONTATOS.map((p, i) => (
                      <option key={p.email} value={i}>
                        {p.nome}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <label htmlFor="msg">
                {c.mensagem} <span> · {c.opcional}</span>
              </label>
              <textarea
                id="msg"
                name="mensagem"
                rows={3}
                maxLength={800}
                aria-describedby="notice"
              />
              <p id="notice">{c.aviso}</p>
              <button className="prepare" type="submit">
                {t(
                  "Abrir no e-mail",
                  "Open in email app",
                  "Abrir en el correo",
                )}
                <span aria-hidden="true">→</span>
              </button>
              <p id="local" role="status">
                {status ||
                  t(
                    "Você revisa e envia pelo seu aplicativo de e-mail.",
                    "Review and send from your email app.",
                    "Revise y envíe desde su aplicación de correo.",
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
