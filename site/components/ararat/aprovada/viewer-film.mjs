const base = "/ararat/video/viewer41/";
const chapters = [
  [0, "O mesmo ponto em T2 e ADC", "The same point on T2 and ADC", "El mismo punto en T2 y ADC"],
  [17.97, "Segmentação e navegação", "Segmentation and navigation", "Segmentación y navegación"],
  [39.15, "Localização em 3D", "3D localization", "Localización en 3D"],
  [51.74, "Medições e contornos", "Measurements and contours", "Mediciones y contornos"],
  [59.96, "Geração do laudo", "Report generation", "Generación del informe"],
  [84.08, "Revisão e decisão final", "Review and final decision", "Revisión y decisión final"]
];
const transcript = [
  "Olha onde a inteligência artificial marcou. Consegue encontrar esse mesmo ponto na outra imagem? Olha só. A imagem muda. Mas a região é a mesma. No ARARAT Viewer, quando eu seleciono um ponto na sequência T2, a mira acompanha automaticamente a região correspondente no ADC.",
  "Aqui, a inteligência artificial já realizou a segmentação da próstata e das suas diferentes regiões anatômicas, além de identificar dois possíveis achados, destacados em laranja. Conforme eu navego pelos cortes do exame, as imagens em T2 e ADC são atualizadas simultaneamente, permitindo acompanhar esses achados em diferentes sequências da ressonância.",
  "E onde ficam esses dois achados, um em relação ao outro? Com a reconstrução tridimensional da próstata, eu consigo girar o modelo livremente e visualizar a posição de cada um deles, por diferentes ângulos.",
  "Aqui, o radiologista também pode realizar medições diretamente sobre as imagens e desenhar manualmente o contorno de novos achados.",
  "E como todas essas informações chegam ao laudo? O ARARAT gera automaticamente uma versão do laudo para a revisão do radiologista. Esse documento reúne as características dos achados, imagens multiparamétricas, dados radiômicos e gráficos comparativos com uma população de referência. Também é possível visualizar a localização anatômica de cada achado e acessar o texto estruturado do laudo.",
  "Mas o que muda quando o radiologista revisa essas informações? Veja este exemplo. A versão automática descreve dois achados. Já a versão revisada, apenas um. O radiologista ainda pode escolher entre um relatório completo ou resumido. Tudo isso, em um único ambiente. Da análise das imagens à elaboração do laudo, a inteligência artificial auxilia o trabalho do radiologista. E a decisão final... é do radiologista."
];
const stamp = n => Math.floor(Math.round(n)/60)+":"+String(Math.round(n)%60).padStart(2,"0");
export function selectFilm(root, t, signal, locale) {
  const q = sel => root.querySelector(sel);
  const detail = new URLSearchParams(location.search).get("demo")==="viewer";
  const nav = document.createElement("div");
  nav.className="filmModes";
  for(const [viewer,name] of [
    [false,t("Hub e Viewer","Hub and Viewer","Hub y Viewer")+" · 32 s"],
    [true,t("Viewer em detalhe","Viewer in detail","Viewer en detalle")+" · 1:54"]
  ]) {
    const a=document.createElement("a");
    a.href=location.pathname+(viewer?"?demo=viewer":"")+"#video";
    a.textContent=name;
    if(detail===viewer) a.setAttribute("aria-current","page");
    nav.append(a);
  }
  const all = document.createElement("button");
  all.type="button";
  all.className="filmAll";
  all.textContent=t("Ver vídeo completo","Watch full video","Ver vídeo completo") + (detail ? " · 1:54" : " · 32 s");
  nav.append(all);
  root.prepend(nav);
  const original=Array.from(root.children).filter(node=>node!==nav);
  if(detail) {
    // Preserve the original DOM for React cleanup and development remounts.
    const pane=document.createElement("div");
    pane.className="filmDetail";
    const title=t("O Viewer em ação","Viewer in action","El Viewer en acción");
    const label=t("Capítulos","Chapters","Capítulos");
    pane.innerHTML=`
      <div class="ar-title"><h2 id="viewerTitle">${title}</h2><span>ARARAT Viewer · 1 min 54 s</span></div>
      <div class="ar-grid">
        <div class="ar-player" tabindex="0" role="group" aria-label="${title}">
          <video controls muted playsinline preload="none" width="1920" height="1080" lang="pt-BR" aria-label="${title}" poster="${base}capa.webp" src="${base}viewer.mp4">
          <track kind="subtitles" label="${t("Português","English","Español")}" srclang="${locale}" src="${base}legendas.${t("pt-BR","en","es")}.vtt"></video>
          <div class="viewerSubs" aria-hidden="true"></div>
        </div>
        <aside class="ar-chapters" aria-label="${label}"><div class="ar-label">${label}</div>
          ${chapters.map(([time,...names])=>`<button type="button" class="ar-row" data-time="${time}"><span class="ar-stamp">${stamp(time)}</span><span class="ar-name">${t(...names)}</span><i aria-hidden="true"></i></button>`).join("")}
        </aside>
      </div>
      <div class="ar-foot"><span>${t("Áudio e legendas em português","Portuguese audio · English subtitles","Audio en portugués · Subtítulos en español")}</span>
        <details><summary>${t("Transcrição do vídeo","Transcript in Portuguese","Transcripción en portugués")}</summary>
          <div lang="pt-BR"></div>
        </details>
      </div>`;
    const list=pane.querySelector("details div");
    transcript.forEach((text,i)=>{
      const p=document.createElement("p"), btn=document.createElement("button");
      btn.type="button";
      btn.textContent=stamp(chapters[i][0]);
      btn.addEventListener("click",()=>root.querySelectorAll(".ar-row")[i].click(),{signal});
      p.append(btn,document.createTextNode(text));
      list.append(p);
    });
    original.forEach(node=>node.remove());
    root.append(pane);
    root.setAttribute("aria-labelledby","viewerTitle");
    const next=original.find(el=>el.classList.contains("filmNext"))?.cloneNode(true);
    if(next) {
      next.querySelector("p").textContent=t("Neste exame, o laudo automático descreve dois achados e o revisado, um. A decisão final é do radiologista.","In this exam, the automated report describes two findings and the reviewed report one. The radiologist makes the final decision.","En este examen, el informe automático describe dos hallazgos y el revisado, uno. La decisión final es del radiólogo.");
      pane.append(next);
    }
    const track=q("track"),sub=q(".viewerSubs");
    track.track.mode="hidden";
    const update=()=>{sub.textContent=track.track.activeCues?.[0]?.text||""};
    track.track.addEventListener("cuechange",update,{signal});
    track.addEventListener("load",update,{signal});
    signal.addEventListener("abort",()=>{
      pane.remove();
      root.append(...original);
      root.setAttribute("aria-labelledby","filmTitle");
    },{once:true});
  }
  signal.addEventListener("abort",()=>nav.remove(),{once:true});
  return detail;
}
