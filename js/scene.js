/* =========================================================
   CENAS ILUSTRADAS (comum aos jogos "Diferenças" e "Sons")
   Uma cena = fundo temático + objetos (os desenhos de ART sem o
   círculo de fundo), espalhados sem se sobreporem.
   ========================================================= */
const SW=400, SH=300;                                   /* unidades da cena */
const BG_RE=/<circle cx="100" cy="100" r="9\d" fill="url\(#bg\)"\/>/;
const bare=k=>ART[k]? uniq(ART[k].replace(BG_RE,'')) : '';   /* desenho sem o círculo de fundo */

const BACKDROPS={
  campo:`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE8FF"/><stop offset="1" stop-color="#EAF8FF"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#sk)"/>
    <path d="M0 190 Q80 150 170 185 T400 170 V300 H0Z" fill="#A8E38A"/>
    <path d="M0 225 Q120 195 230 222 T400 215 V300 H0Z" fill="#86D46A"/>
    <g stroke="#C79A63" stroke-width="5" stroke-linecap="round"><line x1="20" y1="252" x2="20" y2="284"/><line x1="60" y1="252" x2="60" y2="284"/><line x1="100" y1="252" x2="100" y2="284"/><line x1="14" y1="262" x2="106" y2="262"/></g>`,
  cidade:`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CDEBFF"/><stop offset="1" stop-color="#F1F9FF"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#sk)"/>
    <g fill="#DCE3EE"><rect x="10" y="90" width="60" height="140"/><rect x="80" y="60" width="50" height="170"/><rect x="250" y="80" width="70" height="150"/><rect x="330" y="110" width="60" height="120"/></g>
    <g fill="#fff" opacity=".8"><rect x="22" y="104" width="12" height="14"/><rect x="46" y="104" width="12" height="14"/><rect x="92" y="76" width="10" height="14"/><rect x="110" y="76" width="10" height="14"/><rect x="266" y="96" width="14" height="14"/><rect x="292" y="96" width="14" height="14"/><rect x="344" y="126" width="12" height="14"/></g>
    <rect y="228" width="400" height="72" fill="#A9B4C2"/><g stroke="#fff" stroke-width="5" stroke-dasharray="26 22"><line x1="0" y1="266" x2="400" y2="266"/></g>`,
  quarto:`<rect width="400" height="300" fill="#FFF1D6"/>
    <g stroke="#FFE2AE" stroke-width="10">${[30,90,150,210,270,330,390].map(x=>`<line x1="${x}" y1="0" x2="${x}" y2="215"/>`).join('')}</g>
    <rect x="150" y="26" width="100" height="74" rx="8" fill="#CDEBFF" stroke="#fff" stroke-width="7"/><line x1="200" y1="26" x2="200" y2="100" stroke="#fff" stroke-width="5"/>
    <rect y="215" width="400" height="85" fill="#E8C9A0"/><g stroke="#D9B585" stroke-width="3">${[40,120,200,280,360].map(x=>`<line x1="${x}" y1="215" x2="${x-30}" y2="300"/>`).join('')}</g>`,
  mar:`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE8FF"/><stop offset="1" stop-color="#EAF8FF"/></linearGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD3F2"/><stop offset="1" stop-color="#3FA2D6"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#sk)"/><rect y="120" width="400" height="180" fill="url(#sea)"/>
    <path d="M0 128 q20 -10 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" stroke-width="5" opacity=".7"/>
    <path d="M0 276 Q100 250 200 270 T400 262 V300 H0Z" fill="#F7DFA3"/>`,
  natureza:`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C6E7FF"/><stop offset="1" stop-color="#F0FAFF"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#sk)"/>
    <path d="M0 170 L70 90 L130 160 L210 70 L300 165 L350 115 L400 160 V300 H0Z" fill="#C9D6E3"/>
    <path d="M190 88 L210 70 L232 92 L214 86Z" fill="#fff"/>
    <path d="M0 200 Q100 170 200 198 T400 190 V300 H0Z" fill="#9FDC7F"/>
    <path d="M150 300 Q190 250 260 236 T400 222 V250 Q300 262 250 300Z" fill="#8ED0F5"/>`,
  noite:`<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2B3A78"/><stop offset="1" stop-color="#5A6BB5"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#sk)"/>
    <g fill="#fff">${[[30,30],[90,60],[160,22],[220,48],[300,26],[370,58],[60,110],[340,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>
    <path d="M0 230 Q120 205 240 228 T400 222 V300 H0Z" fill="#3E5C3A"/>`
};
/* objetos que fazem sentido em cada tema (para as diferenças) */
const THEME_ITEMS={
  campo:['vaca','gato','cao','pato','galo','porco','burro','abelha','borboleta','flor','arvore','sapo','maca','casa','carro','bicicleta','ninho','folha','morango','bola'],
  mar:['peixe','tubarao','foca','pinguim','pato','navio','estrela','bola','gelado','balao','sol','nuvem','gota','pombo'],
  noite:['lua','estrela','nuvem','lobo','gato','casa','sino','vela','arvore','rato','balao','robo'],
  quarto:['bola','livro','lapis','guitarra','tambor','robo','boneca','dado','maca','banana','tesoura','violino','sino','regua','luva','domino','gorro','coracao','balao','carro'],
  natureza:['arvore','flor','abelha','borboleta','sapo','lobo','leao','tigre','girafa','nuvem','sol','folha','ninho','dino','pombo']
};

/* posições sem sobreposição: grelha com folga, cada objeto numa célula */
function layoutScene(n, size, W=SW, H=SH, spare=true){
  const area={x:10,y:14,w:W-20,h:H-22};
  const cols=Math.max(2,Math.round(Math.sqrt(n*area.w/area.h))), rows=Math.ceil(n/cols)+((spare&&n>4&&Math.random()<.5)?1:0);
  const cw=area.w/cols, ch=area.h/rows, cells=shuffle([...Array(cols*rows).keys()]).slice(0,n);
  const s0=Math.min(size, cw*.92, ch*.92);
  return cells.map(i=>{
    const c=i%cols, r=(i/cols)|0, s=s0*(.85+Math.random()*.15);
    return {x:area.x+c*cw+cw/2+(Math.random()-.5)*(cw-s)*.8, y:area.y+r*ch+ch/2+(Math.random()-.5)*(ch-s)*.8, s};
  });
}
function objSVG(o){
  const s=o.s*(o.scale||1);
  return `<g class="obj" data-i="${o.i}" transform="translate(${o.x.toFixed(1)} ${o.y.toFixed(1)})"><g class="bob"><g${o.rot? ` transform="rotate(${o.rot})"` : ''}>
    <rect x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" fill="transparent"/>
    <svg x="${-s/2}" y="${-s/2}" width="${s}" height="${s}" viewBox="16 16 168 168">${o.html||bare(o.k)}</svg></g></g></g>`;
}
/* o fundo é desenhado em 400x300; numa cena vertical é recortado ao centro */
function sceneSVG(theme, objs, W=SW, H=SH){
  const bg= W===SW&&H===SH? uniq(BACKDROPS[theme])
    : `<svg width="${W}" height="${H}" viewBox="0 0 ${SW} ${SH}" preserveAspectRatio="xMidYMax slice">${uniq(BACKDROPS[theme])}</svg>`;
  return bg + objs.map(objSVG).join('') + '<g class="marks"></g>';
}
/* coordenadas de um toque dentro do SVG */
function svgPoint(svg,e){
  const pt=svg.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY;
  return pt.matrixTransform(svg.getScreenCTM().inverse());
}
function ringAt(svg, x, y, r, cls='ring-ok'){
  const g=svg.querySelector('.marks'); if(!g) return null;
  const el=document.createElementNS('http://www.w3.org/2000/svg','circle');
  el.setAttribute('cx',x); el.setAttribute('cy',y); el.setAttribute('r',r); el.setAttribute('class',cls);
  g.appendChild(el); return el;
}
/* encaixa uma ou duas imagens 4:3 no espaço livre (lado a lado ou empilhadas) */
function fitPics(box, n, ratio=SW/SH){
  const W=box.clientWidth, H=box.clientHeight, gap=14;
  if(n===1){ const w=Math.min(W, H*ratio); return {w, dir:'row'}; }
  const side=Math.min((W-gap)/2, H*ratio), stack=Math.min(W, (H-gap)/2*ratio);
  return side>=stack? {w:side, dir:'row'} : {w:stack, dir:'column'};
}

/* =========================================================
   JOGO — DIFERENÇAS
   As duas imagens têm os mesmos objetos, nos mesmos sítios e com as
   mesmas cores. Cada diferença é UMA PARTE QUE FALTA num objeto:
   uma orelha, uma pata, um olho, uma pétala, uma roda, uma janela...
   Como se descobre o que se pode tirar (sem desenhar nada à mão):
   1. cada parte do desenho (e cada grupo de partes) é candidata;
   2. tira-se a parte + o que está desenhado por cima dela (ex.: a
      orelha e o interior da orelha), para não ficarem bocados soltos;
   3. desenha-se o objeto com e sem essa parte e comparam-se os píxeis:
      só ficam remoções que mudam uma zona pequena mas bem visível.
   O resultado fica guardado (cache) para as rondas seguintes.
   ========================================================= */
const DIFF_LEVELS=[
  {n:4, d:3, size:150, band:[.04,.16],  tol:16, per:1},
  {n:5, d:5, size:140, band:[.03,.15],  tol:12, per:2},
  {n:6, d:7, size:130, band:[.018,.10], tol:9,  per:2},
  {n:7, d:9, size:120, band:[.009,.065],tol:7,  per:2}
];
const DIFF_CACHE_KEY='diffParts.v4';
try{ localStorage.removeItem('ab.diffParts.v3'); }catch(e){}
const PARTS=Object.assign({}, store.get(DIFF_CACHE_KEY,{}));
const SHAPES_SEL='path,circle,ellipse,rect,polygon,polyline,line,g';
const RAST=120;                                   /* píxeis da comparação */
/* desenho com cada parte numerada (data-p), na mesma ordem usada na análise */
const IDX={};
function indexedHTML(k){
  if(IDX[k]) return IDX[k];
  const t=document.createElement('template'); t.innerHTML=ART[k].replace(BG_RE,'');
  const sv=t.content.firstElementChild;
  [...sv.querySelectorAll(SHAPES_SEL)].filter(e=>!e.closest('defs,clipPath,mask,pattern')).forEach((e,i)=>e.setAttribute('data-p',i));
  return IDX[k]=sv.outerHTML;
}
const svgDoc=h=>h.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" ');
function raster(html){
  return new Promise(res=>{
    const img=new Image();
    img.onload=()=>{ try{ const c=raster.c||(raster.c=document.createElement('canvas')); c.width=c.height=RAST;
      const x=c.getContext('2d',{willReadFrequently:true}); x.clearRect(0,0,RAST,RAST); x.drawImage(img,0,0,RAST,RAST);
      res(x.getImageData(0,0,RAST,RAST).data); }catch(e){ res(null); } };
    img.onerror=()=>res(null);
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgDoc(html));
  });
}
/* analisa um desenho: devolve {html com data-p, cands:[{ids, f, cx, cy, r}]} */
async function analyze(k){
  if(PARTS[k]) return PARTS[k];
  const box=document.createElement('div');
  box.style.cssText='position:fixed;left:0;top:0;width:200px;height:200px;opacity:0;pointer-events:none;z-index:-1;';
  box.innerHTML=ART[k].replace(BG_RE,'').replace('<svg ','<svg width="200" height="200" ');
  document.body.appendChild(box);
  const svg=box.querySelector('svg'), R=svg.getBoundingClientRect();
  const els=[...svg.querySelectorAll(SHAPES_SEL)].filter(e=>!e.closest('defs,clipPath,mask,pattern'));
  const info=els.map((e,i)=>{ e.setAttribute('data-p',i); const b=e.getBoundingClientRect();
    return {e, i, x0:b.left-R.left, y0:b.top-R.top, x1:b.right-R.left, y1:b.bottom-R.top, a:b.width*b.height}; });
  const order=new Map(els.map((e,i)=>[e,i]));
  /* conjuntos a remover: a parte + o que está por cima dela e dentro dela */
  const sets=[], seen=new Set();
  for(const c of info){
    if(c.a<16 || c.a>200*200*.4) continue;
    const ids=new Set([c.i]);
    for(const o of info){
      if(o.i<=c.i || c.e.contains(o.e)) continue;
      const cx=(o.x0+o.x1)/2, cy=(o.y0+o.y1)/2;
      if(o.a<=c.a && cx>c.x0 && cx<c.x1 && cy>c.y0 && cy<c.y1) ids.add(o.i);
    }
    /* não duplicar: um grupo com um só filho = esse filho */
    const key=[...ids].filter(i=>!info.some(p=>ids.has(p.i)&&p.i!==i&&p.e.contains(info[i].e))).sort((a,b)=>a-b).join(',');
    if(seen.has(key)) continue; seen.add(key); sets.push([...ids]);
  }
  box.remove();
  const html=indexedHTML(k);
  const base=await raster(html), cands=[];
  if(base){
    let opaque=0; for(let i=3;i<base.length;i+=4) if(base[i]>20) opaque++;
    const tests=await Promise.all(sets.map(ids=>{
      const t=document.createElement('template'); t.innerHTML=html;
      const sv=t.content.firstElementChild;
      ids.forEach(i=>{ const e=sv.querySelector(`[data-p="${i}"]`); if(e) e.remove(); });
      return raster(sv.outerHTML).then(px=>({ids, px}));
    }));
    for(const {ids,px} of tests){
      if(!px) continue;
      let n=0, gone=0, sum=0, x0=RAST, y0=RAST, x1=0, y1=0;
      for(let y=0;y<RAST;y++) for(let x=0;x<RAST;x++){
        const j=(y*RAST+x)*4;
        const d=Math.max(Math.abs(px[j]-base[j]),Math.abs(px[j+1]-base[j+1]),Math.abs(px[j+2]-base[j+2]),Math.abs(px[j+3]-base[j+3]));
        if(d>48){ n++; sum+=d; if(px[j+3]<40) gone++; if(x<x0)x0=x; if(x>x1)x1=x; if(y<y0)y0=y; if(y>y1)y1=y; }
      }
      if(!n) continue;
      const f=n/Math.max(1,opaque), w=x1-x0+1, h=y1-y0+1;
      if(f<.006 || f>.16) continue;
      if(n/(w*h)<.25) continue;                      /* zona compacta (uma parte, não riscos espalhados) */
      if(Math.max(w,h)>RAST*.42) continue;           /* não pode ser metade do desenho */
      if(sum/n<75) continue;                         /* tem de se ver bem (cor diferente do que fica por baixo) */
      /* buraco: a zona ficou transparente mas está toda rodeada de desenho -> parece estragado, não "falta uma parte" */
      if(gone/n>.5){
        let ring=0, op=0;
        const X0=Math.max(0,x0-2), X1=Math.min(RAST-1,x1+2), Y0=Math.max(0,y0-2), Y1=Math.min(RAST-1,y1+2);
        for(let x=X0;x<=X1;x++) for(const y of [Y0,Y1]){ ring++; if(px[(y*RAST+x)*4+3]>40) op++; }
        for(let y=Y0;y<=Y1;y++) for(const x of [X0,X1]){ ring++; if(px[(y*RAST+x)*4+3]>40) op++; }
        if(op/ring>.8) continue;
      }
      const u=200/RAST;
      cands.push({ids, f:+f.toFixed(4), cx:+((x0+x1+1)/2*u).toFixed(1), cy:+((y0+y1+1)/2*u).toFixed(1), r:+(Math.max(w,h)/2*u).toFixed(1)});
    }
  }
  PARTS[k]={cands};
  store.set(DIFF_CACHE_KEY, PARTS);
  return PARTS[k];
}
/* prepara os desenhos em segundo plano, para o jogo abrir logo */
(function prewarm(){
  const todo=[...new Set(Object.values(THEME_ITEMS).flat())].filter(k=>ART[k]&&!PARTS[k]);
  const next=()=>{ const k=todo.shift(); if(!k) return; analyze(k).then(()=>setTimeout(next,60)); };
  setTimeout(next, 2500);
})();
function withoutParts(k, ids){
  if(!ids.length) return bare(k);
  const t=document.createElement('template'); t.innerHTML=indexedHTML(k);
  const sv=t.content.firstElementChild;
  ids.forEach(i=>{ const e=sv.querySelector(`[data-p="${i}"]`); if(e) e.remove(); });
  return uniq(sv.outerHTML);
}
const df={lvl:0, objs:[], diffs:[], found:0, won:false, miss:0, theme:'campo', tok:0};
const dSvgA=document.getElementById('diff-a'), dSvgB=document.getElementById('diff-b');

async function newDiff(lvl=df.lvl, talk=true){
  const L=DIFF_LEVELS[lvl], tok=++df.tok; df.lvl=lvl; df.found=0; df.won=true; df.miss=0; df.diffs=[];
  document.getElementById('diff-lvl-chip').innerText=LVL_NAMES[lvl]+' ▾';
  const theme=pick(Object.keys(THEME_ITEMS));
  const keys=shuffle(THEME_ITEMS[theme].filter(k=>ART[k]));
  if(keys.some(k=>!PARTS[k])){ document.getElementById('diff-found').innerHTML='<span>A preparar as imagens…</span>'; }
  /* escolhe objetos que tenham partes removíveis no tamanho certo para o nível */
  const okC=c=>c.f>=L.band[0] && c.f<=L.band[1];
  const chosen=[];
  for(const k of keys){
    if(chosen.length>=L.n) break;
    const a=await analyze(k); if(tok!==df.tok) return;
    if(a.cands.some(okC)) chosen.push(k);
  }
  for(const k of keys) if(chosen.length<L.n && !chosen.includes(k)) chosen.push(k);
  const pos=layoutScene(chosen.length, L.size, SW, SH, false);
  const objs=pos.map((p,i)=>({...p, i, k:chosen[i], A:[], B:[], taken:[]}));
  const diffs=[];
  for(let round=0; round<L.per && diffs.length<L.d; round++){
    for(const o of shuffle(objs)){
      if(diffs.length>=L.d) break;
      const cs=(PARTS[o.k]? PARTS[o.k].cands : []).filter(c=>okC(c)
        && o.taken.every(t=>Math.hypot(t.cx-c.cx,t.cy-c.cy)>t.r+c.r+6)            /* longe de outra diferença */
        && !c.ids.some(i=>o.A.includes(i)||o.B.includes(i)));
      if(!cs.length) continue;
      const c=pick(cs);
      (Math.random()<.5? o.A : o.B).push(...c.ids);                             /* falta numa das imagens */
      o.taken.push(c);
      diffs.push({i:o.i, x:o.x-o.s/2+(c.cx-16)/168*o.s, y:o.y-o.s/2+(c.cy-16)/168*o.s, r:Math.max(13, c.r*o.s/168)+L.tol, found:false});
    }
  }
  if(tok!==df.tok) return;
  df.theme=theme; df.objs=objs; df.diffs=diffs; df.won=false;
  dSvgA.innerHTML=sceneSVG(theme, objs.map(o=>({...o, html:withoutParts(o.k,o.A)})));
  dSvgB.innerHTML=sceneSVG(theme, objs.map(o=>({...o, html:withoutParts(o.k,o.B)})));
  renderFound();
  layoutDiff();
  if(talk){ stopSpeech(); speak(`Descobre as ${diffs.length} diferenças. Falta qualquer coisa em cada uma!`); }
}
function renderFound(){
  const el=document.getElementById('diff-found');
  el.innerHTML=df.diffs.map(d=>`<i class="${d.found?'on':''}"></i>`).join('')+`<span>${df.found} de ${df.diffs.length}</span>`;
}
function layoutDiff(){
  const wrap=document.getElementById('diff-wrap'), f=fitPics(wrap,2);
  wrap.style.flexDirection=f.dir;
  wrap.querySelectorAll('.pic').forEach(p=>{ p.style.width=f.w+'px'; p.style.height=(f.w*SH/SW)+'px'; });
}
window.addEventListener('resize', ()=>{ if(onScreen('g-diff')) layoutDiff(); if(onScreen('g-sons')) layoutSons(); });

function diffTap(svg,e){
  if(df.won) return;
  const p=svgPoint(svg,e);
  let best=null, bd=1e9;
  for(const d of df.diffs){ if(d.found) continue; const dist=Math.hypot(p.x-d.x,p.y-d.y); if(dist<d.r && dist<bd){ best=d; bd=dist; } }
  if(best){
    best.found=true; df.found++;
    [dSvgA,dSvgB].forEach(s=>ringAt(s,best.x,best.y,best.r-4));
    burst(8); renderFound();
    stopSpeech();
    if(df.found===df.diffs.length){ diffWin(); return; }
    speak(pick(['Boa!','Encontraste uma!','Isso!','Muito bem!']));
  } else {
    /* tocar num sítio que já foi encontrado não conta como erro */
    if(df.diffs.some(d=>d.found && Math.hypot(p.x-d.x,p.y-d.y)<d.r)) return;
    df.miss++;
    const x=ringAt(svg,p.x,p.y,12,'ring-no'); if(x) setTimeout(()=>x.remove(),700);
    if(df.miss%3===0){ stopSpeech(); speak('Aí não. Olha com atenção.'); }
  }
}
[dSvgA,dSvgB].forEach(s=>s.addEventListener('pointerdown', e=>diffTap(s,e)));

document.getElementById('diff-hint').addEventListener('click', ()=>{
  const d=df.diffs.find(x=>!x.found); if(!d||df.won) return;
  [dSvgA,dSvgB].forEach(s=>{ const r=ringAt(s,d.x,d.y,d.r,'ring-hint'); if(r) setTimeout(()=>r.remove(),1800); });
  stopSpeech(); speak('Olha aqui!');
});
function diffWin(){
  df.won=true; celebrate(); addStar('diff'); Levels.win('diff',df.lvl);
  speak('Muito bem! Encontraste todas as diferenças!');
  setTimeout(()=>{
    if(!onScreen('g-diff')) return;
    showWin({title:'Muito bem!', text:`Encontraste as ${df.diffs.length} diferenças! 🔍`, nextLabel:'Outra imagem ▶',
      next:()=>newDiff(df.lvl), altLabel:'Mudar nível', alt:openDiffLevels});
  }, 1100);
}
function openDiffLevels(){
  openLevelSheet('diff', {sub:'Quantas diferenças consegues encontrar?', onPick:i=>newDiff(i),
    mini:i=>`<span class="mini-n">${DIFF_LEVELS[i].d}</span>`});
}
document.getElementById('diff-lvl-chip').addEventListener('click', openDiffLevels);
function enterDiff(){
  markSeen('diff');
  newDiff(Levels.cur('diff'), false);
  requestAnimationFrame(layoutDiff);
  openDiffLevels();
}

/* =========================================================
   SONS SINTETIZADOS (Web Audio) — funcionam offline, sem ficheiros.
   Animais usam a voz (onomatopeias); objetos usam sons gerados.
   ========================================================= */
const Sfx={
  ctx:null,
  ensure(){
    try{
      if(!this.ctx){ const AC=window.AudioContext||window.webkitAudioContext; if(!AC) return null; this.ctx=new AC(); this.out=this.ctx.createGain(); this.out.gain.value=.55; this.out.connect(this.ctx.destination); }
      if(this.ctx.state==='suspended') this.ctx.resume();
    }catch(e){ return null; }
    return this.ctx;
  },
  osc(type,f,t0,dur,g=.3,{a=.01,r=null,dest=null,f1=null}={}){
    const c=this.ctx, o=c.createOscillator(), v=c.createGain();
    o.type=type; o.frequency.setValueAtTime(f,t0); if(f1) o.frequency.exponentialRampToValueAtTime(f1,t0+dur);
    v.gain.setValueAtTime(0,t0); v.gain.linearRampToValueAtTime(g,t0+a);
    v.gain.exponentialRampToValueAtTime(.0001,t0+(r==null?dur:r));
    o.connect(v).connect(dest||this.out); o.start(t0); o.stop(t0+dur+.05); return o;
  },
  noise(dur){
    const c=this.ctx, b=c.createBuffer(1,c.sampleRate*dur,c.sampleRate), d=b.getChannelData(0);
    for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1;
    const s=c.createBufferSource(); s.buffer=b; return s;
  },
  filt(type,f,q=1){ const x=this.ctx.createBiquadFilter(); x.type=type; x.frequency.value=f; x.Q.value=q; x.connect(this.out); return x; },
  pluck(f,t0,dur=1.4,g=.5){              /* corda dedilhada (Karplus-Strong) */
    const c=this.ctx, sr=c.sampleRate, N=Math.round(sr/f), len=sr*dur, b=c.createBuffer(1,len,sr), d=b.getChannelData(0);
    const line=new Float32Array(N); for(let i=0;i<N;i++) line[i]=Math.random()*2-1;
    for(let i=0;i<len;i++){ const j=i%N, nx=(j+1)%N; d[i]=line[j]; line[j]=(line[j]+line[nx])*.497; }
    const s=c.createBufferSource(), v=c.createGain(); v.gain.value=g; s.buffer=b; s.connect(v).connect(this.out); s.start(t0);
  }
};
const SYNTH={
  sino(c,t){ [0,.8].forEach(d=>[[1,.5],[2.01,.25],[2.4,.18],[3.02,.12],[4.5,.06]].forEach(([m,g])=>Sfx.osc('sine',620*m,t+d,1.6,g,{a:.005}))); return 2.4; },
  bicicleta(c,t){ [0,.45].forEach(d=>{ for(let i=0;i<9;i++) Sfx.osc('sine',2300,t+d+i*.035,.05,.22,{a:.003}); Sfx.osc('sine',2300*1.5,t+d,.4,.06); }); return 1; },
  tambor(c,t){ [0,.32,.64,.8].forEach((d,i)=>{ Sfx.osc('sine',170,t+d,.35,.9,{a:.003,f1:55});
    const n=Sfx.noise(.12), v=c.createGain(); v.gain.setValueAtTime(.35,t+d); v.gain.exponentialRampToValueAtTime(.001,t+d+.12); n.connect(v).connect(Sfx.filt('lowpass',1400)); n.start(t+d); }); return 1.3; },
  guitarra(c,t){ [165,208,247,330,415].forEach((f,i)=>Sfx.pluck(f,t+i*.09,1.6,.45)); [196,247,294,392].forEach((f,i)=>Sfx.pluck(f,t+.9+i*.08,1.4,.4)); return 2.3; },
  violino(c,t){
    const notes=[[659,0,.5],[587,.5,.5],[523,1,.8]];
    notes.forEach(([f,d,len])=>{ const o=c.createOscillator(), l=c.createOscillator(), lg=c.createGain(), v=c.createGain();
      o.type='sawtooth'; o.frequency.value=f; l.frequency.value=5.5; lg.gain.value=f*.012; l.connect(lg).connect(o.frequency);
      v.gain.setValueAtTime(0,t+d); v.gain.linearRampToValueAtTime(.16,t+d+.12); v.gain.setValueAtTime(.16,t+d+len-.08); v.gain.linearRampToValueAtTime(0,t+d+len);
      o.connect(v).connect(Sfx.filt('lowpass',2600)); o.start(t+d); l.start(t+d); o.stop(t+d+len+.05); l.stop(t+d+len+.05); });
    return 1.9;
  },
  carro(c,t){ const f=Sfx.filt('lowpass',1800); [[0,.22],[.32,.45]].forEach(([d,len])=>{ Sfx.osc('square',370,t+d,len,.12,{a:.01,r:len,dest:f}); Sfx.osc('square',466,t+d,len,.1,{a:.01,r:len,dest:f}); }); return 1; },
  mota(c,t){ const o=c.createOscillator(), v=c.createGain(), l=c.createOscillator(), lg=c.createGain(), f=Sfx.filt('lowpass',900);
    o.type='sawtooth'; o.frequency.setValueAtTime(65,t); o.frequency.exponentialRampToValueAtTime(150,t+1.1); o.frequency.exponentialRampToValueAtTime(90,t+1.6);
    l.frequency.value=22; lg.gain.value=.12; l.connect(lg).connect(v.gain); v.gain.setValueAtTime(.22,t); v.gain.linearRampToValueAtTime(0,t+1.7);
    o.connect(v).connect(f); o.start(t); l.start(t); o.stop(t+1.75); l.stop(t+1.75); return 1.8; },
  navio(c,t){ const f=Sfx.filt('lowpass',650); [98,147].forEach(fr=>Sfx.osc('sawtooth',fr,t,1.8,.18,{a:.25,r:1.8,dest:f})); return 2; },
  robo(c,t){ const fs=[523,784,659,1047,880,698,988,587]; fs.forEach((f,i)=>Sfx.osc('square',f,t+i*.11,.08,.08,{a:.005})); Sfx.osc('square',300,t+.95,.35,.07,{f1:1200}); return 1.4; },
  abelha(c,t){ const o=c.createOscillator(), l=c.createOscillator(), lg=c.createGain(), v=c.createGain(), f=Sfx.filt('bandpass',700,1.5);
    o.type='sawtooth'; o.frequency.value=225; l.frequency.value=11; lg.gain.value=18; l.connect(lg).connect(o.frequency);
    v.gain.setValueAtTime(0,t); v.gain.linearRampToValueAtTime(.5,t+.2); v.gain.setValueAtTime(.5,t+1.3); v.gain.linearRampToValueAtTime(0,t+1.6);
    o.connect(v).connect(f); o.start(t); l.start(t); o.stop(t+1.65); l.stop(t+1.65); return 1.7; },
  nuvem(c,t){ const n=Sfx.noise(2.6), v=c.createGain(), f=Sfx.filt('lowpass',380);
    v.gain.setValueAtTime(0,t); v.gain.linearRampToValueAtTime(1,t+.04); v.gain.exponentialRampToValueAtTime(.35,t+.4);
    v.gain.linearRampToValueAtTime(.6,t+.9); v.gain.exponentialRampToValueAtTime(.001,t+2.5); n.connect(v).connect(f); n.start(t); return 2.6; }
};
/* fontes de som: nome (com artigo) + som. tts = onomatopeia dita pela voz */
const SOURCES={
  vaca:{n:'a vaca',tts:'Muuuu'}, gato:{n:'o gato',tts:'Miau, miau'}, cao:{n:'o cão',tts:'Ão, ão'}, pato:{n:'o pato',tts:'Quá, quá, quá'},
  galo:{n:'o galo',tts:'Cócórócóóó'}, porco:{n:'o porco',tts:'Oinc, oinc'}, burro:{n:'o burro',tts:'Ió, ió'}, sapo:{n:'o sapo',tts:'Croac, croac'},
  lobo:{n:'o lobo',tts:'Auuuuuu'}, leao:{n:'o leão',tts:'Rrroaarr'}, pombo:{n:'o pombo',tts:'Ru, ru, ru'}, bebe:{n:'o bebé',tts:'Uá, uá'},
  abelha:{n:'a abelha',syn:1}, sino:{n:'o sino',syn:1}, bicicleta:{n:'a bicicleta',syn:1}, tambor:{n:'o tambor',syn:1},
  guitarra:{n:'a guitarra',syn:1}, violino:{n:'o violino',syn:1}, carro:{n:'o carro',syn:1}, mota:{n:'a mota',syn:1},
  navio:{n:'o navio',syn:1}, robo:{n:'o robô',syn:1}, nuvem:{n:'a trovoada',syn:1}
};
const ANIMAL_SRC=['vaca','gato','cao','pato','galo','porco','burro','sapo','pombo'];
const SOUND_THEMES={
  campo:['vaca','gato','cao','pato','galo','porco','burro','abelha','sapo','pombo','bicicleta','sino'],
  cidade:['carro','mota','bicicleta','sino','cao','gato','pombo','bebe','robo'],
  quarto:['tambor','guitarra','violino','sino','robo','gato','bebe','cao'],
  natureza:['abelha','sapo','lobo','leao','nuvem','pato','pombo','burro'],
  mar:['navio','pato','pombo','sino','nuvem','cao','bebe']
};
function playSource(k, done){
  const s=SOURCES[k];
  if(s.syn){
    const c=Sfx.ensure(); if(!c||muted){ if(done) setTimeout(done,400); return; }
    const len=SYNTH[k](c, c.currentTime+.05); if(done) setTimeout(done, len*1000+250);
  } else speak(s.tts,'pt-PT',.8,done);
}

/* =========================================================
   JOGO — DE ONDE VEM O SOM?
   Ouve-se um som; a criança toca no que o faz na imagem.
   Fácil: 3 animais. Médio: 5 fontes. Difícil: 6 fontes e
   2 sons seguidos (tocar pela ordem). Mestre: 8 fontes e 3 sons.
   ========================================================= */
const SONS_LEVELS=[
  {n:3, seq:1, size:150, animals:true},
  {n:5, seq:1, size:125},
  {n:6, seq:2, size:115},
  {n:8, seq:3, size:100}
];
const SONS_ROUNDS=5;
const sn={lvl:0, round:0, objs:[], target:[], step:0, busy:false, won:false, theme:'campo', lastKey:null, W:SW, H:SH};
const sSvg=document.getElementById('sons-svg');

function startSons(lvl=sn.lvl, talk=true){
  sn.lvl=lvl; sn.round=0; sn.won=false;
  document.getElementById('sons-lvl-chip').innerText=LVL_NAMES[lvl]+' ▾';
  newSonsRound(talk);
}
function newSonsRound(talk=true){
  if(!onScreen('g-sons')) return;
  const L=SONS_LEVELS[sn.lvl];
  const theme= L.animals? 'campo' : pick(Object.keys(SOUND_THEMES)); sn.theme=theme;
  const pool=shuffle(L.animals? ANIMAL_SRC : SOUND_THEMES[theme]).slice(0,L.n);
  /* em cenários com poucas fontes, completa com outras */
  while(pool.length<L.n){ const k=pick(Object.keys(SOURCES)); if(!pool.includes(k)) pool.push(k); }
  /* ecrã ao alto -> cena vertical (3:4), para aproveitar o espaço */
  const body=document.querySelector('#g-sons .body'), tall=body.clientHeight-70 > body.clientWidth*1.05;
  sn.W= tall? SH : SW; sn.H= tall? SW : SH;
  sSvg.setAttribute('viewBox',`0 0 ${sn.W} ${sn.H}`);
  const pos=layoutScene(L.n, L.size, sn.W, sn.H);
  sn.objs=pool.map((k,i)=>({...pos[i], i, k}));
  let tg=shuffle(pool).slice(0,L.seq);
  if(tg[0]===sn.lastKey && pool.length>L.seq) tg=shuffle(pool).slice(0,L.seq);
  sn.target=tg; sn.lastKey=tg[0]; sn.step=0; sn.busy=true;
  sSvg.innerHTML=sceneSVG(theme, sn.objs, sn.W, sn.H);
  sSvg.querySelectorAll('.obj').forEach(g=>g.addEventListener('click', ()=>sonsTap(g)));
  renderSonsInfo(); layoutSons();
  stopSpeech();
  const intro = L.seq>1? `Ouve ${L.seq===2?'os dois sons':'os três sons'} e toca pela ordem.` : 'Ouve. De onde vem este som?';
  setTimeout(()=>{ if(!onScreen('g-sons')) return; speak(talk||sn.round===0? intro : (L.seq>1?'Ouve bem.':'E agora?'),'pt-PT',.85, playTargets); }, 450);
}
function playTargets(){
  if(!onScreen('g-sons')) return;
  sn.busy=true; let i=0; const gen=speechGen;
  (function next(){
    if(gen!==speechGen||!onScreen('g-sons')) return;
    if(i>=sn.target.length){ sn.busy=false; return; }
    playSource(sn.target[i++], ()=>setTimeout(next, 500));
  })();
}
function renderSonsInfo(){
  const L=SONS_LEVELS[sn.lvl], el=document.getElementById('sons-info');
  let h='';
  for(let i=0;i<SONS_ROUNDS;i++) h+=`<i class="${i<sn.round?'on':''}"></i>`;
  h+=`<span>Ronda ${Math.min(sn.round+1,SONS_ROUNDS)} de ${SONS_ROUNDS}</span>`;
  if(L.seq>1) h+=`<span class="seqpill">${sn.target.map((_,i)=>`<b class="${i<sn.step?'on':''}">${i+1}</b>`).join('')}</span>`;
  el.innerHTML=h;
  const m=muted; document.getElementById('sons-muted').classList.toggle('show',m); document.getElementById('sons-pic').style.display=m?'none':'';
}
function layoutSons(){
  const box=document.querySelector('#g-sons .body'), pic=document.getElementById('sons-pic');
  const r=sn.W/sn.H, W=box.clientWidth-8, H=box.clientHeight-70, w=Math.max(200,Math.min(W, H*r));
  pic.style.width=w+'px'; pic.style.height=(w/r)+'px';
}
function bounce(g, cls){ g.classList.remove('hop','nope'); void g.getBBox(); g.classList.add(cls); setTimeout(()=>g.classList.remove(cls),650); }
function sonsTap(g){
  if(sn.busy||sn.won) return;
  const o=sn.objs[+g.dataset.i], want=sn.target[sn.step];
  stopSpeech();
  if(o.k===want){
    bounce(g,'hop'); ringAt(sSvg,o.x,o.y,o.s/2+6);
    sn.step++; renderSonsInfo();
    if(sn.step<sn.target.length){ speak(pick(['Isso!','Boa!','Certo!'])+' E a seguir?'); return; }
    sn.busy=true; celebrate();
    const reward=addStar('sons');
    sn.round++;
    speakSeq([{t:pick(PRAISE)},{t:(sn.target.length>1? 'Acertaste na ordem.' : 'Era '+SOURCES[o.k].n+'.')}], ()=>{
      if(!onScreen('g-sons')) return;
      if(sn.round>=SONS_ROUNDS) return sonsWin();
      setTimeout(()=>newSonsRound(false), 500);
    });
    void reward;
  } else {
    bounce(g,'nope'); sn.busy=true;
    /* ouve o som do que tocou: comparar ajuda a aprender */
    speak('Esse é '+SOURCES[o.k].n+'.','pt-PT',.85, ()=>playSource(o.k, ()=>{
      if(!onScreen('g-sons')) return;
      if(sn.target.length>1){ sn.step=0; renderSonsInfo(); sSvg.querySelectorAll('.ring-ok').forEach(r=>r.remove()); speak('Vamos ouvir outra vez, desde o início.','pt-PT',.85, playTargets); }
      else speak('Ouve outra vez.','pt-PT',.85, playTargets);
    }));
  }
}
function sonsWin(){
  sn.won=true; Levels.win('sons',sn.lvl); celebrate();
  speak('Fantástico! Tens um ouvido de ouro!');
  showWin({title:'Ouvido de ouro!', text:`Acertaste nas ${SONS_ROUNDS} rondas! 👂`, nextLabel:'Jogar outra vez ▶',
    next:()=>startSons(sn.lvl), altLabel:'Mudar nível', alt:openSonsLevels});
}
function openSonsLevels(){
  openLevelSheet('sons', {sub:'Ouve com atenção e toca no que faz o som 👂', onPick:i=>startSons(i),
    onClose:()=>{ if(!sn.target.length) startSons(sn.lvl); },
    mini:i=>`<span class="mini-n">${SONS_LEVELS[i].seq>1? '♪'.repeat(SONS_LEVELS[i].seq) : SONS_LEVELS[i].n}</span>`});
}
document.getElementById('sons-lvl-chip').addEventListener('click', openSonsLevels);
document.getElementById('sons-ear').addEventListener('click', ()=>{
  if(sn.won||!sn.target.length) return; Sfx.ensure(); stopSpeech(); sn.step=0;
  sSvg.querySelectorAll('.ring-ok').forEach(r=>r.remove()); renderSonsInfo(); playTargets();
});
document.getElementById('sons-unmute').addEventListener('click', ()=>{ setMuted(false); renderSonsInfo(); newSonsRound(true); });
function enterSons(){
  markSeen('sons'); Sfx.ensure();                          /* desbloqueia o áudio com o toque que abriu o jogo */
  sn.lvl=Levels.cur('sons'); sn.round=0; sn.won=false; sn.target=[];
  document.getElementById('sons-lvl-chip').innerText=LVL_NAMES[sn.lvl]+' ▾';
  sSvg.innerHTML=''; renderSonsInfo(); requestAnimationFrame(layoutSons);
  openSonsLevels();
}
