// Pacote ARARAT-Home-Aprovada (24/12/2026). Mudança em relação ao original: os textos vêm de T (três idiomas).
export function montarHome(raiz, T) {
const fim = new AbortController();
const ouvir = (alvo, tipo, fn, opts={})=>alvo.addEventListener(tipo,fn,{...opts,signal:fim.signal});
const $=s=>raiz.querySelector(s),$$=s=>Array.from(raiz.querySelectorAll(s)),pi=Math.PI,tau=2*pi,clamp=v=>Math.max(0,Math.min(1,v)),mix=(a,b,t)=>a+(b-a)*t;
function ease(t){t=clamp(t);return t*t*(3-2*t)}
function cue(t,start,end){return ease((t-start)/(end-start))}
const rm=matchMedia('(prefers-reduced-motion:reduce)'),dialog=$('#contact'),menu=$('.menu'),head=$('header');
const ctx=id=>$(id).getContext('2d');
function line(c,x1,y1,x2,y2,col='#aaa',w=1){c.beginPath();c.strokeStyle=col;c.lineWidth=w;c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function text(c,s,x,y,size=20,col='#eee',weight=400,align='left'){c.fillStyle=col;c.textAlign=align;c.font=weight+' '+size+'px AraratAprovada, sans-serif';c.fillText(s,x,y)}
function rect(c,x,y,w,h,r,fill,stroke){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(stroke){c.lineWidth=1;c.strokeStyle=stroke;c.stroke()}}
function pt(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill()}
function cursor(c,x,y,scale){c.save();c.translate(x,y);c.scale(scale,scale);c.fillStyle='#fff';c.strokeStyle='#111';c.lineWidth=1.6;c.beginPath();c.moveTo(0,0);for(let [a,b] of [[4,28],[10,21],[17,34],[22,31],[15,19],[25,18]])c.lineTo(a,b);c.closePath();c.fill();c.stroke();c.restore()}
function ring(j=0,k=1,variant=0){
 const p=new Path2D();
 for(let i=0;i<=128;i++){
 const a=tau*i/128,v=Math.sin(a),u=Math.cos(a),l=1-.058*Math.cos(4*a)+.02*Math.cos(7*a+2*j)+.026*Math.sin(3*a+j);
 let x=177*u*(1+.18*v+.06*j)*l,y=139*v*l+19*Math.sin(a*3+j*.8)-22*Math.cos(2*a)+15*j;
 x+=12*Math.sin(a*2-j)*Math.sin(a*3+j*.4);y-=17*Math.pow(Math.max(0,v),8);
 if(variant){x=68*u*(1+.23*v)+10*v+9*Math.cos(2*a+j);y=82*v+10*Math.sin(2*a+j)}
 x=x*k+8*Math.sin(9*k+a*3)*(1-k);y=y*k+9*Math.sin(5*k-3*a)*(1-k);
 if(i===0)p.moveTo(x,y);else p.lineTo(x,y)
 }p.closePath();return p
}
const border=ring(),sliceBank=[];
function makeSlices(){
 for(let n=-6;n<=6;n++){
 const j=n/6,s=document.createElement('canvas');s.width=900;s.height=760;let c=s.getContext('2d');c.translate(450,380);c.scale(2.25,2.25);
 let scale=Math.sqrt(1-.83*j*j);c.scale(scale,scale);
 let b=ring(j),g=c.createRadialGradient(-22,-4,10,0,0,180);
 g.addColorStop(0,'#171717');g.addColorStop(.45,'#404040');g.addColorStop(.84,'#151515');g.addColorStop(1,'#7e7e7e');
 c.fillStyle=g;c.fill(b);c.strokeStyle='#ecece9';c.lineWidth=1.1;c.stroke(b);
 let seed=3487+n*4,rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 c.save();c.clip(b);
 for(let i=0;i<14500;i++){let x=rand()*380-190,y=rand()*320-150;c.fillStyle='rgba(250,250,245,'+(.24*rand())+')';c.fillRect(x,y,.6,.6)}
 for(let i=0;i<65;i++){
 const k=.2+i/80;c.lineWidth=.45;c.strokeStyle='rgba(248,248,242,'+(.11+.41*k*k)+')';c.stroke(ring(j,k))
 }
 for(let sign of [-1,1]){c.save();c.scale(sign,1);c.translate(57,1);c.rotate(.28);let mask=ring(j,1,1);c.fillStyle='#111d';c.fill(mask);
 for(let i=0;i<38;i++){c.strokeStyle='rgba(246,246,241,'+(.16+.4*i/38)+')';c.lineWidth=.46;c.stroke(ring(j,.1+i/43,1))}c.restore()}
 c.restore();sliceBank.push(s)
 }
}
function tissue(c,n=6){c.drawImage(sliceBank[n],-200,-169,400,338)}
function corners(c,x,y,w,h,d,col){
 for(const a of [0,1])for(const b of [0,1]){
 const u=x+w*a,v=y+h*b;line(c,u,v,u+(a?-d:d),v,col,1.5);line(c,u,v,u,v+(b?-d:d),col,1.5)
 }}
function overlay(c,t){
 if(t<=0)return;c.save();c.globalAlpha*=clamp(t*4);c.lineWidth=3.4;c.strokeStyle='#fff';c.shadowColor='#fff';c.shadowBlur=7;c.setLineDash([1150*clamp(t),1400]);c.stroke(border);c.setLineDash([]);c.shadowBlur=0;
 if(t>.72){c.globalAlpha*=cue(t,.72,1);c.fillStyle='#ffffff35';c.fill(border);for(let z of [0,1,2,3]){const p=border;let a=z/4*tau;let x=177*Math.cos(a)*(.942+.02*Math.cos(7*a)),y=139*Math.sin(a)*(.942+.02*Math.cos(7*a))+19*Math.sin(3*a)-22*Math.cos(2*a)-17*Math.pow(Math.max(0,Math.sin(a)),8);if(z%2===0){pt(c,x,y,5,'white');pt(c,x,y,2,'#111')}}}c.restore()
}
const hero=ctx('#hero'),phase=$('#phase'),segments=$$('.timeline button');
function renderHero(t){
 const c=hero,focus=cue(t,1.8,3.5)-cue(t,10.6,12),zoom=cue(t,5.5,6.9)-cue(t,10.4,11.65),show=cue(t,3.1,5.2)-cue(t,9.55,9.96),tilt=.61*(1-focus),angle=(-.63+.14*Math.sin(t*pi/6))*(1-focus);
 const drift=Math.sin(t*pi/6)*9;
 c.clearRect(0,0,800,700);c.save();c.translate(408,346+drift);
 const glow=c.createRadialGradient(0,0,30,0,0,339);glow.addColorStop(0,'#ffffff16');glow.addColorStop(1,'#ffffff00');c.fillStyle=glow;c.fillRect(-390,-345,780,690);
 const cs=Math.cos(angle),sn=Math.sin(angle),ca=Math.cos(tilt),sa=Math.sin(tilt);
 const sel=t<1.9?4-4*cue(t,0,1.7):t>11.2?4*cue(t,11.2,12):0;
 const spread=1+focus*1.55;
 for(let i=-6;i<=6;i++){
 let opacity=1-cue(focus,.06,.95);if(i===0)opacity=1;if(opacity<.008)continue;
 const z=i*29*spread,dist=1+z*.00043,s=dist*mix(1.06,1.39-zoom*.22,focus),active=(1-clamp(Math.abs(sel-i)));
 c.save();c.globalAlpha=opacity;c.rotate(-.16*(1-focus));c.translate(sn*z,-sa*cs*z);
 c.transform(cs*s,sa*sn*s,0,ca*s,0,0);
 let g=c.createLinearGradient(-226,-171,214,181);
 g.addColorStop(0,'rgba(210,210,210,'+(.13+.14*active)+')');g.addColorStop(.22,'rgba(35,35,35,.11)');g.addColorStop(.5,'rgba(12,12,12,'+(.072+.48*active)+')');g.addColorStop(.85,'rgba(33,33,33,.12)');g.addColorStop(1,'rgba(250,250,250,'+(.14+.06*active)+')');
 rect(c,-214,-183,428,366,9,g,'rgba(247,247,247,'+(.34+.65*active)+')');
 c.globalAlpha=opacity*(.065+.935*active);corners(c,-201,-170,402,340,10,'#eee');text(c,'T2',-187,-145,11,'white');text(c,String(i+7).padStart(2,'0')+' / 13',186,156,11,'white',400,'right');
 c.globalAlpha=opacity*(.059+.941*active);c.globalCompositeOperation="lighter";tissue(c,i+6);
 c.globalCompositeOperation="source-over";if(i===0){c.globalAlpha=1;overlay(c,show)}
 c.restore()
 }
 if(zoom>0){
 c.save();c.globalAlpha=zoom;c.translate(0,6*(1-zoom));
 rect(c,-251,222,502,62,9,'#1b1b1b','#444');text(c,'Viewer',-230,260,21);text(c,T.contorno,79,260,19,'#d3d3d3');let k=1-cue(t,9.55,9.8);rect(c,176,240,51,26,13,k>.5?'#eee':'#555');pt(c,189+25*k,253,9,k>.5?'#111':'#f1f1ef');let click=cue(t,7.6,9.47);c.globalAlpha*=cue(t,7.2,7.6);cursor(c,86+124*click,165+88*click,1.07-.21*Math.sin(pi*cue(t,9.36,9.72)));c.restore()}
 c.restore();
 const i=Math.floor(t/3)%4;if(phase.dataset.i!=i){phase.dataset.i=i;phase.textContent=T.fases[i];segments.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))}
 segments.forEach((b,j)=>b.style.setProperty('--p',clamp(t/3-j)))
}
function drawViewer(c,t,layer){
 c.save();c.fillStyle='#080808';c.fillRect(0,0,1080,600);
 rect(c,0,0,1080,50,0,'#191919');text(c,'ARARAT',20,33,24,'#eee',550);text(c,'Viewer',119,33,22,'#aaa');
 text(c,T.exemplo,1054,32,18,'#bbb',400,'right');
 for(let i=0;i<5;i++){let y=76+i*98;rect(c,12,y,108,87,4,'#0f0f0f',i===2?'#eee':'#313131');c.save();c.translate(65,y+43);c.scale(.27,.27);tissue(c,2+i*2);c.restore()}
 line(c,133,50,133,560,'#333');line(c,799,50,799,560,'#333');
 let n=Math.round(4+2*cue(t,0,2)-2*cue(t,7,8));
 text(c,T.axial,157,87,17,'#ddd');text(c,T.corte+' 0'+(n+1)+' / 13',771,87,17,'#ccc',400,'right');
 c.save();c.translate(462,300);const scale=1.34+.14*Math.sin(t*pi/8);c.scale(scale,scale);tissue(c,n);
 if(n===6)overlay(c,layer);c.restore();
 text(c,T.camadas,828,101,24,'white',500);line(c,828,122,1054,122,'#383838');
 text(c,T.original,828,171,20,'white');pt(c,1038,164,5,'#ddd');
 rect(c,817,196,248,54,5,'#202020');text(c,T.contorno,830,230,20,'#eee');
 rect(c,999,211,49,24,12,layer>.5?'#ddd':'#555');pt(c,1011+25*layer,223,9,layer>.5?'#111':'#fafafa');
 line(c,828,281,1050,281,'#393939');text(c,T.series,828,330,19,'#aaa');['T2','ADC','DWI'].forEach((s,i)=>{rect(c,828+i*76,351,67,41,6,i?'#202020':'#e7e7e7');text(c,s,862+i*76,378,17,i?'#eee':'#111',450,'center')});
 rect(c,0,560,1080,40,0,'#191919');text(c,T.rm,20,587,17,'#ddd');text(c,T.revisao,1050,587,17,'#ddd',400,'right');
 if(t>1.5&&t<7){let v=cue(t,1.5,3)-cue(t,6,7);c.globalAlpha=v;cursor(c,789+244*v,390-167*v,1.1)}c.restore()
}
let maskManual=null;
function renderDesk(t){
 let k=maskManual===null?cue(t,2.1,3.35)-cue(t,5.7,6.05):Number(maskManual);
 drawViewer(ctx('#desk'),t,k);const b=$('#mask');b.setAttribute('aria-pressed',k>.5);b.querySelector('span').textContent=k>.5?T.ocultar:T.exibir
}
function queue(c,t){
 text(c,'ARARAT   /   Hub',70,92,24,'#bdbdbd');text(c,T.fila,70,170,54,'#f8f8f6',350);
 const progress=cue(t,.3,5.1);rect(c,73,220,834,325,12,'#171717','#444');
 text(c,T.exame,105,268,22,'#bbb');text(c,T.series,430,268,22,'#bbb');text(c,T.preparo,656,268,22,'#bbb');
 for(let i=0;i<3;i++){
 let y=294+67*i;line(c,97,y,883,y,'#393939');
 text(c,T.rm,105,y+42,24);text(c,['T2 · ADC · DWI','T2 · ADC','T2 · DWI'][i],430,y+42,22,'#bbb');
 if(i===0||i===1&&progress>.99)text(c,T.paraRevisao,656,y+42,22);else if(i===1){rect(c,656,y+32,200,4,2,'#444');rect(c,656,y+32,Math.max(1,progress*200),4,2,'#eee')}else text(c,T.naFila,656,y+42,22,'#aaa')
 }
}
function drawModel(c,t){
 text(c,'ARARAT   /   Model',52,72,24,'#ddd');
 c.save();c.translate(480,330);let a=.4*Math.sin(t*pi/3.5),ex=cue(t,.3,2.3)-cue(t,5.4,7);
 for(let j=-42;j<=42;j++){
 const b=j/43,s=Math.sqrt(1-b*b),z=(155+ex*110)*b;
 c.save();c.translate(-z*Math.sin(a+.3),z*.68);c.scale(1.56*s,.79*s);c.rotate(a*.44);
 c.lineWidth=j===0?3:.88;c.strokeStyle=j===0?'white':'rgba(251,251,250,'+(.48-.25*Math.abs(b))+')';c.fillStyle='#15151526';c.fill(border);c.stroke(border);c.restore()
 }
 c.restore()
}
let chapter=2,art=$$('.items article'),screen=ctx('#product');
function setChapter(i){
 chapter=i;art.forEach((a,j)=>{a.classList.toggle('on',j===i);a.querySelector('button').setAttribute('aria-expanded',i===j);a.querySelector('.fold').inert=i!==j;a.style.setProperty('--p',0)});
 if(!rm.matches)screen.canvas.animate([{opacity:.13,transform:'scale(.982)'},{opacity:1,transform:'scale(1)'}],{duration:360,easing:'ease-out'})
}
function renderProduct(t){
 const i=Math.floor(t/7);if(i!==chapter)setChapter(i);const c=screen,v=t%7;c.clearRect(0,0,980,698);c.save();
 if(i===0)queue(c,v);
 if(i===1)drawModel(c,v);
 if(i===2){c.translate(38,61);c.scale(.837,.837);drawViewer(c,v,1-cue(v,3.1,3.5)+cue(v,5.5,5.95))}
 c.restore();art[i].style.setProperty('--p',v/7)
}
function landscape(t){
 const c=ctx('#mountain'),w=c.canvas.clientWidth,h=c.canvas.clientHeight,d=Math.min(1.6,devicePixelRatio||1);
 if(c.canvas.width!==Math.round(w*d)||c.canvas.height!==Math.round(h*d)){c.canvas.width=w*d;c.canvas.height=h*d}
 c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,w,h);
 const small=w<810,y0=small?.85:.74,a=small?.36:.55;
 const shift=.027*Math.sin(t*pi/7);
 for(let j=0;j<82;j++){
 let z=j/81;c.beginPath();
 for(let i=0;i<=194;i++){
 let x=i/194,f=x+z*.13+shift;
 const ridge=(u,v,p,r)=>Math.exp(-(Math.abs((f-u)/p)**1.61)-((z-v)/r)**2);
 let p=ridge(.8,.4,.135,.44)+.41*ridge(.539,.56,.13,.42)+.32*ridge(1.01,.52,.124,.51)+.084*Math.sin(13*f+z*2)+.06*Math.sin(22*f-z*5);
 let y=h*(y0+.26*z-a*p);if(i)c.lineTo(w*x,y);else c.moveTo(0,y)
 }
 c.strokeStyle='rgba(255,255,252,'+(.10+.58*Math.sin(z*pi))+')';c.lineWidth=.84;c.stroke();c.lineTo(w,h);c.lineTo(0,h);c.fillStyle='#090909';c.fill()
 }
}
function icons(){ $$('summary canvas').forEach((can,i)=>{let c=can.getContext('2d');c.save();c.translate(86,65);
 for(let j=0;j<13;j++){c.strokeStyle='rgba(255,255,255,'+(.96-j*.041)+')';c.lineWidth=1.3;c.save();
 if(i===0){c.scale(.38-j*.017,.36-j*.016);c.rotate(.05*j);c.lineWidth=3;c.stroke(border)}else for(let sign of [1,-1]){c.save();c.scale(sign,1);c.translate(27,0);c.rotate(.33-j*.01);c.scale(.46-j*.021,.63-j*.031);c.lineWidth=2.4;c.stroke(ring(0,1,1));c.restore()}
 c.restore()}c.restore()})}
const tracks=[];
function track(selector,pauseName,seconds,initial,render,shortName,stillTime){
 let el=$(selector),b=$(pauseName);
 const o={el,b,length:seconds,t:rm.matches?stillTime:initial,render,visible:false,paused:rm.matches,last:0,stillTime,
 sync(){this.b.classList.toggle('still',this.paused);this.b.setAttribute('aria-label',(this.paused?T.reproduzir:T.pausar)+shortName);this.b.title=this.b.getAttribute('aria-label')},
 pause(time=this.t){this.paused=true;this.t=time;this.sync();this.render(time)},
 resume(){if(el.id==='desk'){maskManual=null}this.paused=false;this.last=performance.now();this.sync();wake()}
 };
 tracks.push(o);o.sync();render(o.t);b.onclick=()=>o.paused?o.resume():o.pause();return o
}
let animation=null,lastFrame=0;
function best(){
 let winner,score=0;
 for(const o of tracks){
 if(!o.visible)continue;let r=o.el.getBoundingClientRect(),v=Math.min(innerHeight,r.bottom)-Math.max(0,r.top);
 let s=v/Math.min(innerHeight,r.height)-.2*Math.abs((r.top+r.bottom)/2-innerHeight/2)/innerHeight;
 if(s>score){score=s;winner=o}}
 return winner
}
function tick(now){animation=null;if(document.hidden||dialog.open)return;
 let o=best();if(!o||o.paused)return;
 if(now-o.last>32){let dt=(now-o.last)*.001;o.t=(o.t+(dt>.9?0:Math.min(.25,dt)))%o.length;o.last=now;o.render(o.t)}
 wake()}
function wake(){if(fim.signal.aborted)return;if(!animation&&!document.hidden&&!dialog.open)animation=requestAnimationFrame(tick)}
function menuState(show){head.classList.toggle('open',show);menu.setAttribute('aria-expanded',show);menu.setAttribute('aria-label',show?T.fecharMenu:T.abrirMenu)}
menu.onclick=()=>menuState(!head.classList.contains('open'));
ouvir(document,'keydown',e=>{if(e.key==='Escape'&&head.classList.contains('open')){menuState(false);menu.focus()}});
ouvir(document,'click',e=>{if(!menu.contains(e.target))menuState(false)});
function scrollUpdate(){head.classList.toggle('compact',scrollY>30);$$('nav a').forEach(a=>{let r=$(a.hash).getBoundingClientRect();a.classList.toggle('active',r.top<=innerHeight*.37&&r.bottom>innerHeight*.37)});wake()}
function hashUpdate(){if(['#prostata','#tireoide'].includes(location.hash))$(location.hash).open=true}
ouvir(window,'hashchange',hashUpdate);hashUpdate();
$$('.status a').forEach(a=>a.onclick=()=>$(a.hash).open=true);
$$('.contact').forEach(b=>b.onclick=()=>{
 const frame=dialog.querySelector('iframe');
 if(frame.dataset.file&&!frame.srcdoc){const bin=atob(frame.dataset.file);frame.srcdoc=new TextDecoder().decode(Uint8Array.from(bin,c=>c.charCodeAt(0)))}
 dialog.showModal();$('.close').focus()});
$('.close').onclick=()=>dialog.close();dialog.onclose=wake;
const showItems=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){e.target.classList.add('seen');showItems.unobserve(e.target)}},{rootMargin:'0px 0px -5% 0px'});
raiz.classList.add('js');$$('.lift').forEach(el=>showItems.observe(el));
makeSlices();icons();setChapter(2);
let heroPlayer=track('#hero','#pauseHero',12,0,renderHero,T.nomes.animacao,4.94),
deskPlayer=track('#desk','#pauseDesk',8,3.8,renderDesk,T.nomes.demonstracao,4),
productPlayer=track('#product','#pauseProduct',21,14,renderProduct,T.nomes.sequencia,16),
mountPlayer=track('#mountain','#pauseMount',14,0,landscape,T.nomes.montanha,0);
const observer=new IntersectionObserver(entries=>{entries.forEach(e=>{let o=tracks.find(o=>o.el===e.target);o.visible=e.isIntersecting;if(o.visible){o.last=performance.now();o.render(o.t)}});wake()},{threshold:[0,.1,.35,.7]});
tracks.forEach(o=>observer.observe(o.el));
segments.forEach((b,i)=>b.onclick=()=>heroPlayer.pause([.95,5.21,7.98,10.08][i]));
$('#mask').onclick=()=>{maskManual=$('#mask').getAttribute('aria-pressed')!=='true';deskPlayer.pause(4.2)};
art.forEach((a,i)=>{const b=a.querySelector('button');b.onclick=()=>{productPlayer.pause(7*i+2.6);if(innerWidth<850&&$('.display').getBoundingClientRect().bottom<170)$('.display').scrollIntoView({block:'start',behavior:rm.matches?'instant':'smooth'})};
 b.onkeydown=e=>{let dir=['ArrowDown','ArrowRight'].includes(e.key)?1:['ArrowUp','ArrowLeft'].includes(e.key)?-1:0;if(dir){e.preventDefault();let n=art[(i+dir+3)%3].querySelector('button');n.focus();n.click()}}
});
ouvir($('.items'),'focusin',e=>{if(e.target.matches('a'))productPlayer.pause()});
ouvir(rm,'change',()=>{if(rm.matches)tracks.forEach(o=>o.pause(o.stillTime))});
ouvir(document,'visibilitychange',wake);ouvir(window,'scroll',scrollUpdate,{passive:true});ouvir(window,'resize',()=>{landscape(mountPlayer.t);scrollUpdate()});scrollUpdate();
document.fonts.ready.then(()=>{if(!fim.signal.aborted)tracks.forEach(o=>o.render(o.t))});

return () => {
  fim.abort();
  if (animation !== null) cancelAnimationFrame(animation);
  observer.disconnect();
  showItems.disconnect();
  for (const el of raiz.querySelectorAll("button,.status a,dialog")) {
    el.onclick=null;
    el.onkeydown=null;
    el.onclose=null;
  }
  if (dialog.open) dialog.close();
  raiz.classList.remove("js");
};
}
