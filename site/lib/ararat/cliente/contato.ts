import type { Idioma } from "../conteudo";
import { contato } from "../conteudo/contato";

// A simulação recebe apenas o cenário de teste, nunca os dados preenchidos.
function simularEnvio(falhar: boolean, signal: AbortSignal) {
  return new Promise<boolean>((resolve) => {
    const cancelar = () => { clearTimeout(timer); resolve(false); };
    const timer = window.setTimeout(() => {
      signal.removeEventListener("abort", cancelar);
      resolve(!falhar);
    }, 900);
    signal.addEventListener("abort", cancelar, { once: true });
  });
}

export function montarContato(idioma: Idioma) {
  const form = document.querySelector<HTMLFormElement>("#ct-form");
  if (!form) return () => {};
  const t = contato[idioma];
  const campos = form.querySelector("fieldset")!;
  const assunto = form.querySelector("select")!;
  const mensagem = form.querySelector("textarea")!;
  const contador = form.querySelector<HTMLElement>("#ct-contador")!;
  const falhar = form.querySelector<HTMLInputElement>("#ct-falhar")!;
  const enviar = form.querySelector("button")!;
  const titulo = document.getElementById("ct-titulo")!;
  const estado = document.getElementById("ct-estado")!;
  const repetir = document.getElementById("ct-repetir")!;
  const eventos = new AbortController();
  const { signal } = eventos;

  const sugestao = new URLSearchParams(location.search).get("assunto");
  if (sugestao && Object.hasOwn(t.assuntos, sugestao) && !assunto.value) assunto.value = sugestao;

  const contar = () => { contador.textContent = `${mensagem.value.length} / ${mensagem.maxLength}`; };
  contar();
  contador.hidden = false;
  mensagem.addEventListener("input", contar, { signal });

  type Campo = HTMLInputElement | HTMLSelectElement;
  const obrigatorios = [...form.querySelectorAll<Campo>("[required]")];
  function validar(campo: Campo) {
    const valido = campo.validity.valid && !!campo.value.trim();
    const erro = document.getElementById(campo.id + "-erro")!;
    erro.hidden = valido;
    campo.setAttribute("aria-invalid", String(!valido));
    if (valido) campo.removeAttribute("aria-describedby");
    else campo.setAttribute("aria-describedby", erro.id);
    return valido;
  }

  obrigatorios.forEach(campo => campo.addEventListener("input", () => {
    if (campo.getAttribute("aria-invalid") === "true") validar(campo);
  }, { signal }));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (campos.disabled || form.hidden) return;
    estado.textContent = "";
    const [primeiro] = obrigatorios.filter(campo => !validar(campo));
    if (primeiro) {
      primeiro.focus();
      return;
    }

    campos.disabled = true;
    form.setAttribute("aria-busy", "true");
    estado.textContent = t.carregando;
    estado.scrollIntoView({ block: "nearest" });
    const ok = await simularEnvio(falhar.checked, signal);
    if (signal.aborted) return;
    campos.disabled = false;
    form.removeAttribute("aria-busy");
    if (!ok) {
      falhar.checked = false;
      estado.textContent = t.falha;
      enviar.focus();
      estado.scrollIntoView({ block: "nearest" });
      return;
    }
    form.reset();
    contar();
    form.hidden = true;
    titulo.textContent = t.conclusao;
    estado.textContent = t.sucesso;
    repetir.hidden = false;
    repetir.focus();
  }, { signal });

  repetir.addEventListener("click", () => {
    repetir.hidden = true;
    titulo.textContent = t.titulo;
    estado.textContent = "";
    form.hidden = false;
    assunto.focus();
  }, { signal });
  enviar.disabled = false;

  return () => {
    eventos.abort();
    enviar.disabled = true;
  };
}
