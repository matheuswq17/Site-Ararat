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
  envioDireto = false,
}: {
  idioma: Idioma;
  modal?: boolean;
  envioDireto?: boolean;
}) {
  const t = (pt: string, en: string, es: string) => ({ pt, en, es })[idioma];
  const c = contato[idioma],
    canvas = useRef<HTMLCanvasElement>(null);
  const [assunto, setAssunto] = useState("");
  const demo = assunto === "plataforma";
  const tech = assunto === "implantacao";
  const research = assunto === "pesquisa";
  const heading =
    demo || tech || research
      ? c.assuntos[assunto as keyof typeof c.assuntos]
      : c.titulo;
  const intro = demo
    ? t(
        "Vamos mostrar um caso de RM de próstata, da sugestão da IA ao laudo. Deixe seu e-mail para combinarmos um horário.",
        "See a prostate MRI case from AI suggestion to report. Leave your email to arrange a time.",
        "Vea un caso de RM de próstata desde la sugerencia de la IA hasta el informe. Deje su correo para coordinar un horario.",
      )
    : tech
      ? t(
          "Conte como sua instituição recebe os exames e o que a equipe de TI precisa avaliar.",
          "Tell us how your institution receives exams and what your IT team needs to evaluate.",
          "Cuéntenos cómo recibe los estudios su institución y qué necesita evaluar su equipo de TI.",
        )
      : research
        ? t(
            "Que pergunta você gostaria de investigar com a nossa equipe?",
            "What research question would you like to explore with our team?",
            "¿Qué pregunta le gustaría investigar con nuestro equipo?",
          )
        : c.resposta;
  const selectRef = useRef<HTMLSelectElement>(null);
  useEffect(() => {
    if (modal) return;
    const initial = new URLSearchParams(location.search).get("assunto");
    if (initial && Object.hasOwn(c.assuntos, initial) && selectRef.current) {
      selectRef.current.value = initial;
      setAssunto(initial);
    }
  }, [modal, c]);
  const [enviando, setEnviando] = useState(false);
  const [falhou, setFalhou] = useState(false);
  const [status, setStatus] = useState(""),
    [fallback, setFallback] = useState("");
  useEffect(() => {
    if (canvas.current) return relevo(canvas.current);
  }, []);
  // O teclado móvel pode recobrir o campo mesmo sem alterar a altura do documento.
  useEffect(() => {
    const viewport = window.visualViewport;
    const form = selectRef.current?.form;
    if (!viewport || !form) return;
    let frame = 0;
    function reveal() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const field = document.activeElement;
        if (
          !viewport ||
          !(field instanceof HTMLElement) ||
          !form?.contains(field)
        )
          return;
        if (!field.matches("input, select, textarea")) return;
        const bounds = field.getBoundingClientRect();
        const top = viewport.offsetTop;
        if (
          bounds.top < top + 16 ||
          bounds.bottom > top + viewport.height - 22
        ) {
          field.scrollIntoView({ block: "center", behavior: "instant" });
        }
      });
    }
    viewport.addEventListener("resize", reveal);
    form.addEventListener("focusin", reveal);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("resize", reveal);
      form.removeEventListener("focusin", reveal);
    };
  }, []);
  useEffect(() => {
    if (status && falhou) {
      selectRef.current?.form
        ?.querySelector('[role="status"]')
        ?.scrollIntoView({ block: "nearest" });
    }
  }, [status, falhou]);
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
  async function preparar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!envioDireto) return abrirEmail(form);
    if (enviando) return;
    const dados = Object.fromEntries(new FormData(form));
    setFalhou(false);
    setFallback("");
    setEnviando(true);
    setStatus(t("Enviando…", "Sending…", "Enviando…"));
    try {
      const resposta = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
        signal: AbortSignal.timeout(40000),
      });
      if (!resposta.ok || (await resposta.json()).ok !== true) {
        if (resposta.status === 429) {
          setFalhou(true);
          setStatus(
            t(
              "Aguarde alguns minutos ou use seu aplicativo de e-mail.",
              "Wait a few minutes or use your email app.",
              "Espere unos minutos o use su aplicación de correo.",
            ),
          );
          return;
        }
        throw new Error("contato");
      }
      form.reset();
      setAssunto("");
      setStatus(
        demo
          ? t(
              "Recebemos seu pedido. Vamos combinar a demonstração por e-mail.",
              "Request received. We’ll arrange the demo by email.",
              "Solicitud recibida. Coordinaremos la demostración por correo.",
            )
          : t(
              "Mensagem enviada. Vamos responder pelo e-mail que você informou.",
              "Message sent. We’ll reply to the email address you provided.",
              "Mensaje enviado. Le responderemos al correo que indicó.",
            ),
      );
    } catch {
      setFalhou(true);
      setStatus(
        t(
          "Não foi possível confirmar o envio. Sua mensagem continua no formulário.",
          "We couldn’t confirm delivery. Your message is still in the form.",
          "No pudimos confirmar el envío. El mensaje sigue en el formulario.",
        ),
      );
    } finally {
      setEnviando(false);
    }
  }
  function abrirEmail(form: HTMLFormElement) {
    if (!form.reportValidity()) return;
    const { dest, assunto, corpo } = mensagem(form);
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
          {modal && <div className="contacts">
            <div className="network">
              <Redes />
            </div>
          </div>}
        </div>
        <section>
          <div className="formBody">
            <h2 className="formHeading">{heading}</h2>
            <p>{intro}</p>
            <form
              onSubmit={preparar}
              aria-busy={enviando}
              onInput={() => {
                setFallback("");
                setStatus("");
                setFalhou(false);
              }}
              method="dialog"
            >
              {envioDireto && (
                <input
                  name="website"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="formWebsite"
                  autoComplete="off"
                />
              )}
              <label htmlFor="why">{c.assunto}</label>
              <select
                name="assunto"
                id="why"
                ref={selectRef}
                onInput={(e) => setAssunto(e.currentTarget.value)}
                onChange={(e) => setAssunto(e.currentTarget.value)}
                disabled={enviando}
                required
                defaultValue=""
              >
                <option value="">{c.escolha}</option>
                {Object.entries(c.assuntos).map(([chave, texto]) => (
                  <option key={chave} value={chave}>
                    {texto}
                  </option>
                ))}
              </select>
              <div className="row">
                <div>
                  <label htmlFor="name">{c.nome}</label>
                  <input
                    name="nome"
                    readOnly={enviando}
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
                    readOnly={enviando}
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
                readOnly={enviando}
                autoComplete="organization"
                maxLength={125}
              />
              <label htmlFor="msg">
                {demo
                  ? t(
                      "O que deseja explorar?",
                      "What would you like to explore?",
                      "¿Qué desea explorar?",
                    )
                  : c.mensagem}{" "}
                {(!envioDireto || demo) && <span> · {c.opcional}</span>}
              </label>
              <textarea
                id="msg"
                name="mensagem"
                readOnly={enviando}
                rows={3}
                required={envioDireto && !demo}
                maxLength={800}
                aria-describedby="notice"
              />
              <p id="notice">{c.aviso}</p>
              <details className="contactInfo">
                <summary>
                  {t(
                    "Como usamos seus dados",
                    "How we use your data",
                    "Cómo usamos sus datos",
                  )}
                </summary>
                <p>
                  {t(
                    "A equipe usa os dados deste formulário para responder à solicitação por e-mail. Para dúvidas sobre seus dados, selecione Outro assunto.",
                    "The team uses this information to reply by email. For questions about your data, select Other.",
                    "El equipo usa los datos del formulario para responder por correo. Para consultas sobre sus datos, seleccione Otro asunto.",
                  )}
                </p>
              </details>
              <button className="prepare" type="submit" disabled={enviando}>
                {envioDireto
                  ? demo
                    ? t(
                        "Solicitar demonstração",
                        "Request a demo",
                        "Solicitar demostración",
                      )
                    : t("Enviar mensagem", "Send message", "Enviar mensaje")
                  : t(
                      "Abrir no e-mail",
                      "Open in email app",
                      "Abrir en el correo",
                    )}
                <span aria-hidden="true">→</span>
              </button>
              <p id="local" role="status">
                {status ||
                  (!envioDireto &&
                    t(
                      "Você revisa e envia pelo seu aplicativo de e-mail.",
                      "Review and send from your email app.",
                      "Revise y envíe desde su aplicación de correo.",
                    ))}
              </p>
              {falhou && (
                <button
                  type="button"
                  className="altCopy"
                  onClick={(e) => abrirEmail(e.currentTarget.form!)}
                >
                  {t(
                    "Abrir no e-mail",
                    "Open in email app",
                    "Abrir en el correo",
                  )}
                </button>
              )}
              <button
                disabled={enviando}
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
            {!modal && <div className="endSocial"><Redes /></div>}
          </div>
        </section>
      </div>
    </div>
  );
}
