import { conteudo, type Idioma } from "@/lib/ararat/conteudo";
import { home2 } from "@/lib/ararat/conteudo/home2";
import { srcVideo, VIDEO_DEMO, videoDisponivel } from "@/lib/ararat/midia";
import { href } from "@/lib/ararat/rotas";
import { Lk, Seta } from "./base";

/** Pontos de entrada conferidos no 03d2-v2, relativos aos marcadores do resumo.
 * A preparação acelerada aparece dentro de 0:18–0:33 e as máscaras no final de 0:39–1:00. */
export function DemoCapitulos({ idioma }: { idioma: Idioma }) {
  const t = home2[idioma], v = conteudo(idioma).plataforma.video;
  const arquivo = VIDEO_DEMO.horizontal;
  const tempo = (i: number) => {
    const [min, seg] = v.resumo[i][0].split(":").map(Number);
    return min * 60 + seg;
  };
  const capitulos = [
    ["hub", "Hub", tempo(1), 8, href("platform", idioma, "receber"), t.receber],
    ["model", "Model", tempo(3) + 6, 8, href("prostate", idioma), t.componentes],
    ["viewer", "Viewer", tempo(6) - 6, 7, href("platform", idioma, "revisar"), t.revisar],
  ] as const;
  return (
    <section className="inicio-demo" id="caso" aria-labelledby="caso-t" data-capitulos="">
      <div className="w">
        <h2 id="caso-t">{t.titulo}</h2>
        <div className="inicio-grade">
          {videoDisponivel() && (
            <figure>
              <div className="inicio-player">
                <div className="inicio-tela">
                  {/* O quadro público do Viewer fica visível até haver um quadro do trecho selecionado. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={srcVideo(VIDEO_DEMO.quadroViewer + "960.webp")} loading="lazy" width={960} height={540} alt={v.resumo[6][1]} />
                  <video muted playsInline preload="none" width={arquivo.w} height={arquivo.h}
                    aria-label={v.rotulo_video} aria-describedby="origem-demo"
                    data-src={srcVideo(arquivo.arquivo)} />
                  <div className="inicio-progresso" aria-hidden="true" />
                </div>
                <div className="inicio-comandos">
                  <button type="button" hidden data-sequencia="" data-retomar={t.retomar} data-pausar={t.pausar} data-tocar={t.tocar}>{t.pausar}</button>
                  <button type="button" hidden data-pausar-trecho="" data-pausar={t.pausarTrecho}>{t.pausarTrecho}</button>
                </div>
                <p role="status" hidden>{t.indisponivel}</p>
              </div>
              <figcaption>
                <p id="origem-demo">{t.origem}</p>
                <Lk className="inicio-link" href={href("platform", idioma, "video")}>{t.video}<Seta /></Lk>
              </figcaption>
            </figure>
          )}
          <div className="inicio-lista">
            {capitulos.map(([id, nome, inicio, duracao, destino, link]) => (
              <article key={id} id={`cap-${id}`} data-inicio={inicio} data-duracao={duracao}>
                <h3 id={`cap-${id}-t`}>
                  <span>{nome}</span>
                  <button type="button" hidden aria-controls={`texto-${id}`} aria-expanded="true">{nome}</button>
                </h3>
                <div id={`texto-${id}`}>
                  <p>{t[id]}{id === "model" && <small>{t.acelerado}</small>}</p>
                  <Lk className="inicio-link" href={destino}>{link}<Seta /></Lk>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
