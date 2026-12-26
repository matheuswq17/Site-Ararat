// Depois de npm run build, verificar o HTML entregue pelo Next sem depender de JS de cliente.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
import { liberadoNoPublico } from "../../lib/ararat/exposicao.mjs";
const dist = process.env.ARARAT_BUILD_DIR || ".next";
const manifest = JSON.parse(
  readFileSync(join(dist, "prerender-manifest.json"), "utf8"),
);
const pages = new Map();
for (const route of Object.keys(manifest.routes).filter((p) =>
  liberadoNoPublico(p),
)) {
  if (route.startsWith("/_") || route.endsWith(".rsc") || route === "/sitemap.xml" || route === "/robots.txt") continue;
  const raw = readFileSync(
    join(
      dist,
      "server/app",
      route === "/" ? "index.html" : route.slice(1) + ".html",
    ),
    "utf8",
  );
  const html = raw.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, "ID duplicado em " + route);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, "Título em " + route);
  assert.equal(
    (html.match(/<main[ >]/g) || []).length,
    1,
    "Conteúdo em " + route,
  );
  assert.doesNotMatch(
    html,
    /Simular envio|Simulate submission|Simular envío|\/privado\/|#p-/,
    route,
  );
  assert.doesNotMatch(html, /wa\.me\/|whatsapp|href="tel:|name="para"/i, route);
  for (const id of [
    "plataforma",
    "pesquisa",
    "implantacao",
    "tecnica",
    "modelo",
    "outro",
  ])
    assert(
      html.includes('<option value="' + id + '">'),
      route + " sem assunto " + id,
    );
  for (const token of [
    "instagram.com/ararat.dx/",
    "youtube.com/@araratdx",
    "linkedin.com/company/araratdx/",
  ]) {
    assert(html.includes(token), route + " sem " + token);
  }
  const groups = html.match(/class="socialList"/g)?.length;
  assert.equal(
    groups,
    ["/contact", "/pt/contato", "/es/contacto"].includes(route) ? 1 : 2,
    route,
  );
  for (const network of ["Instagram", "YouTube", "LinkedIn"]) {
    const icons = html.match(
      new RegExp('aria-label="' + network + '"[^>]*><svg', "g"),
    );
    assert.equal(icons?.length, groups, route + " · " + network);
  }
  if (["/research", "/pt/pesquisa", "/es/investigacion"].includes(route)) {
    assert.doesNotMatch(html, /data-filter=|class="[^"]*taskList/);
    const summary = html.slice(
      html.indexOf('id="resumo"'),
      html.indexOf('id="estudo-isup"'),
    );
    const covers =
      summary.match(/<a class="journalCover[^"]*"[^>]*>[\s\S]*?<\/a>/g) ?? [];
    assert.equal(covers.length, 2, route);
    assert.match(
      covers[0],
      /href="#estudo-isup"[\s\S]*Clinical Radiology[\s\S]*id="studyCover"/,
    );
    assert.match(
      covers[1],
      /href="#segmentacao"[\s\S]*Academic Radiology[\s\S]*id="segStudyCover"[\s\S]*einstein.png/,
    );
    for (const cover of covers)
      assert.doesNotMatch(
        cover.split(">")[0],
        /aria-hidden="true"|tabindex="-1"/i,
      );
    for (const token of [
      "studyCover",
      "gradePlot",
      "intervalPlot",
      "resultados",
      "https://doi.org/10.1016/j.crad.2026.107417",
      "https://pubmed.ncbi.nlm.nih.gov/42442123/",
    ]) {
      assert(html.includes(token), route + " sem " + token);
    }
  }
  pages.set(route, { html, ids });
}
assert.equal(pages.size, 42);
const robots = readFileSync(join(dist, "server/app/robots.txt.body"), "utf8");
const mapa = readFileSync(join(dist, "server/app/sitemap.xml.body"), "utf8");
const urls = [...mapa.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (process.env.VERCEL_ENV === "production" && process.env.ARARAT_REVISAO_PRIVADA !== "1") {
  const origem = "https://araratdiagnostics.com";
  assert(robots.includes("Sitemap: " + origem + "/sitemap.xml"));
  assert.equal(urls.length, pages.size);
  for (const [rota, { html }] of pages) {
    const url = origem + rota;
    assert(urls.includes(url), rota);
    assert(html.includes('name="robots" content="index, follow"'), rota);
    for (const tag of ['rel="canonical" href', 'property="og:url" content']) {
      const valor = html.split(tag + '="')[1]?.split('"')[0];
      assert(valor && new URL(valor).href === url, tag + " em " + rota);
    }
    const idiomas = [...html.matchAll(/rel="alternate" hrefLang="[^"]+" href="([^"]+)"/g)];
    assert.equal(idiomas.length, 4, rota);
    for (const [, link] of idiomas) assert(urls.includes(new URL(link).href), link);
  }
} else {
  assert(robots.includes("Disallow: /"));
  assert.equal(urls.length, 0);
  for (const { html } of pages.values()) assert(html.includes('content="noindex, nofollow"'));
}
let count = 0;
for (const [route, { html }] of pages) {
  for (const [, dest] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)) {
    if (!/^[/#]/.test(dest)) continue;
    const u = new URL(dest, "https://ararat.invalid" + route),
      p = pages.get(u.pathname);
    assert(p, route + " aponta para " + dest);
    if (u.hash)
      assert(p.ids.includes(u.hash.slice(1)), route + " sem alvo em " + dest);
    count++;
  }
}
for (const route of ["/", "/pt", "/es"])
  for (const id of [
    "hero",
    "desk",
    "mountain",
    "pauseHero",
    "pauseDesk",
    "modelos",
    "plataforma",
    "evidencias",
    "sliceGrade",
    "pauseMount",
    "mask",
    "slice",
    "sliceTarget",
    "laudo",
    "segmentacao",
    "number",
  ])
    assert(pages.get(route).ids.includes(id));
for (const route of ["/", "/pt", "/es"]) {
  const { html } = pages.get(route);
  assert(html.includes('class="workScene"'));
  assert(html.includes("/ararat/home-aprovada/radiologista.webp"));
  assert(html.includes('#laudo"'));
  const researchPath = {
    "/": "/research",
    "/pt": "/pt/pesquisa",
    "/es": "/es/investigacion",
  }[route];
  const note = html.match(/<a class="researchNote"[^>]*>[\s\S]*?<\/a>/)?.[0];
  assert(note && html.indexOf(note) < html.indexOf('class="artifact"'), route);
  assert(note.includes('href="' + researchPath + '#segmentacao"'));
  assert(note.includes('src="/ararat/pesquisa/einstein.png"'));
  assert.match(note, /(?:Cinco dos sete autores|Five of the seven authors|Cinco de los siete autores)[^<]*Hospital Israelita Albert Einstein/);
  assert(html.includes('href="' + researchPath + '#estudo-isup"'));
  assert.equal((html.match(/class="watchDemo"|class="btn watchDemo"/g) || []).length, 1);
  assert.match(html, /class="caseDemo"[^>]*cena=0#video"[^>]*>[^<]+(?:<!-- -->)?\s*<span>1:54/);
  assert.match(html, /class="decision"[^>]*cena=5#video"/);
  assert(html.includes('#componentes"'));
  assert(!html.includes('id="modelCanvas"'));
  const strip = html.slice(
    html.indexOf('id="slice"'),
    html.indexOf('class="sliceActions"'),
  );
  assert.equal((strip.match(/role="radio"/g) || []).length, 13);
  assert.equal((strip.match(/aria-checked="true"/g) || []).length, 1);
  assert.deepEqual(
    [...strip.matchAll(/t2-(\d+)\.webp/g)].map((m) => Number(m[1])),
    Array.from({ length: 13 }, (_, i) => i + 3),
  );
  for (const id of ["slicePrev", "sliceNext", "sliceOriginal"])
    assert(pages.get(route).ids.includes(id));
  assert.match(html, /id="number">08 \/ 13/);
  assert.doesNotMatch(html, /\d+ \/ 19|03 (a|to) 15/);
  assert(html.includes("https://doi.org/10.7937/K9TCIA.2017.MURS5CL"));
  assert(html.includes("https://creativecommons.org/licenses/by/3.0/"));
}
for (const route of ["/", "/pt", "/es"]) {
  const { html } = pages.get(route);
  assert.match(html, /112[\s\S]*UCLA/);
  for (const i of [0, 2, 5]) assert(html.includes('?demo=viewer&amp;cena='+i+'#video'));
  assert(html.includes('class="btn viewerFull"'));
  assert(html.includes('data-why="1"'));
  assert(!html.includes('class="affiliation"'));
}
for (const route of ["/solutions", "/pt/solucoes", "/es/soluciones"]) {
  for (const id of ["tiny0", "tiny1", "stopMini", "stopBeam"])
    assert(pages.get(route).ids.includes(id));
}
for (const route of ["/research", "/pt/pesquisa", "/es/investigacion"]) {
  const { html } = pages.get(route);
  const card = html.match(
    /<aside class="affiliation">([\s\S]*?)<\/aside>/,
  )?.[1];
  assert(card?.includes("einstein.png"), route);
  assert.match(
    card,
    /Hospital Israelita Albert Einstein[\s\S]*href="https:\/\/doi.org\/10\.7937\/TCIA\.2020\.A61IOC1A"[\s\S]*UCLA[\s\S]*Prostate-MRI-US-Biopsy/,
  );
}
for (const route of ["/platform", "/pt/plataforma", "/es/plataforma"]) {
  const { html, ids } = pages.get(route);
  assert(ids.includes("laudo"));
  assert.equal((html.match(/class="flowStep"/g) || []).length, 4);
  assert(ids.includes("recursos") && ids.includes("revisar"));
  assert(html.includes('#requisitos"'));
  assert.equal((html.match(/aria-controls="report[0-3]"/g) || []).length, 4);
  for (const id of ["report0", "report1", "report2", "report3"])
    assert(ids.includes(id));
  assert.doesNotMatch(html, /ARARAT-03|41[.,]5 cm|35[.,]6 cm/);
  if (ids.includes("video"))
    assert.equal((html.match(/data-time="/g) || []).length, 5);
}
for (const route of ["/research", "/pt/pesquisa", "/es/investigacion"]) {
  const { html, ids } = pages.get(route);
  assert(ids.includes("segmentacao"));
  const deck = html.slice(
    html.indexOf('id="resumo"'),
    html.indexOf('id="estudo-isup"'),
  );
  assert.match(deck, /href="#estudo-isup"[\s\S]*Clinical Radiology/);
  assert.match(
    deck,
    /href="#segmentacao"[\s\S]*Academic Radiology[\s\S]*einstein.png/,
  );
  assert(!deck.includes("data-shift="));
  assert(deck.includes('id="studyCover"') && deck.includes('id="segStudyCover"'));
  assert.equal((html.match(/data-count=/g) || []).length, 19);
  assert(!ids.includes("studyDeck"));
  assert(ids.includes("pauseCovers"));
  const published = html.slice(
    html.indexOf('id="estudo-isup"'),
    html.indexOf('id="segmentacao"'),
  );
  const submitted = html.slice(html.indexOf('id="segmentacao"'));
  assert.match(
    published,
    /Clinical Radiology[\s\S]*PROSTATEx[\s\S]*intervalPlot/,
  );
  assert.doesNotMatch(published, /Academic Radiology|overlapPlot/);
  assert.match(
    submitted,
    /Academic Radiology[\s\S]*UCLA[\s\S]*resultados-segmentacao[\s\S]*Academic Radiology[\s\S]*overlapPlot/,
  );
  assert.doesNotMatch(submitted, /Clinical Radiology|intervalPlot/);
  for (const token of [
    "Academic Radiology",
    "UCLA",
    "Hospital Israelita Albert Einstein",
    "Prostate-MRI-US-Biopsy",
  ])
    assert(html.includes(token));
  assert.equal((html.match(/class="overlapRow"/g) || []).length, 4);
}
for (const route of ["/institutions", "/pt/instituicoes", "/es/instituciones"]) {
  const {html, ids} = pages.get(route);
  assert(ids.includes("pauseExam") && ids.includes("examRoute"));
  const stops = [...html.matchAll(/class="examNode" data-at="([^"]+)"/g)];
  assert.deepEqual(stops.map(s => Number(s[1])), [0, 0.19424, 0.5, 0.80576, 1]);
}
for (const name of [
  "series",
  "glandula",
  "foco-1",
  "foco-2",
  "mapas",
  "sinais",
]) {
  const image = readFileSync("public/ararat/laudo/" + name + ".webp");
  assert.equal(image.toString("ascii", 8, 16), "WEBPVP8 ");
  const size = image.readUInt32LE(16);
  assert.equal(image.length, 20 + size + (size % 2));
}
for (let n = 3; n <= 15; n++) {
  const frame = readFileSync(
    "public/ararat/home-aprovada/prostatex/t2-" +
      String(n).padStart(2, "0") +
      ".webp",
  );
  assert.equal(frame.toString("ascii", 8, 16), "WEBPVP8 ");
  // Aceito apenas um bloco VP8, sem EXIF, XMP ou dados extras.
  const size = frame.readUInt32LE(16);
  assert.equal(frame.length, 20 + size + (size % 2));
}
console.log(
  pages.size +
    " páginas, " +
    count +
    " links locais, âncoras, canais e controles da home verificados.",
);
