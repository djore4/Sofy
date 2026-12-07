/* =========================================================
   JOGO 1 — MÁQUINA DE SÍLABAS (com descoberta de palavras)
   ========================================================= */
/* Todas as 12 consoantes x 5 vogais = 60 sílabas, cada uma com palavra + desenho */
const CONS = ['B','D','F','G','L','M','N','P','R','S','T','V'];
const SYL_WORDS = {
  BA:[{w:'BALÃO',k:'balao'},{w:'BANANA',k:'banana'}], BE:[{w:'BEBÉ',k:'bebe'},{w:'BESOURO',k:'besouro'}], BI:[{w:'BICICLETA',k:'bicicleta'}], BO:[{w:'BOLA',k:'bola'},{w:'BONECA',k:'boneca'}], BU:[{w:'BURRO',k:'burro'}],
  DA:[{w:'DADO',k:'dado'}], DE:[{w:'DEDO',k:'dedo'},{w:'DENTE',k:'dente'}], DI:[{w:'DINOSSAURO',k:'dino'}], DO:[{w:'DOCE',k:'doce'},{w:'DOMINÓ',k:'domino'}], DU:[{w:'DUENDE',k:'duende'}],
  FA:[{w:'FADA',k:'fada'},{w:'FACA',k:'faca'}], FE:[{w:'FEIJÃO',k:'feijao'}], FI:[{w:'FITA',k:'fita'},{w:'FIGO',k:'figo'}], FO:[{w:'FOCA',k:'foca'},{w:'FOLHA',k:'folha'}], FU:[{w:'FUNIL',k:'funil'}],
  GA:[{w:'GATO',k:'gato'},{w:'GALO',k:'galo'}], GE:[{w:'GELADO',k:'gelado'},{w:'GELO',k:'gelo'}], GI:[{w:'GIRAFA',k:'girafa'}], GO:[{w:'GORRO',k:'gorro'},{w:'GOTA',k:'gota'}], GU:[{w:'GUITARRA',k:'guitarra'}],
  LA:[{w:'LÁPIS',k:'lapis'},{w:'LARANJA',k:'laranja'}], LE:[{w:'LEÃO',k:'leao'},{w:'LEITE',k:'leite'}], LI:[{w:'LIMÃO',k:'limao'},{w:'LIVRO',k:'livro'}], LO:[{w:'LOBO',k:'lobo'}], LU:[{w:'LUA',k:'lua'},{w:'LUVA',k:'luva'}],
  MA:[{w:'MAÇÃ',k:'maca'},{w:'MÃO',k:'mao'}], ME:[{w:'MELÃO',k:'melao'},{w:'MESA',k:'mesa'}], MI:[{w:'MILHO',k:'milho'},{w:'MINHOCA',k:'minhoca'}], MO:[{w:'MORANGO',k:'morango'},{w:'MOTA',k:'mota'}], MU:[{w:'MÚSICA',k:'musica'}],
  NA:[{w:'NARIZ',k:'nariz'},{w:'NAVIO',k:'navio'}], NE:[{w:'NEVE',k:'neve'}], NI:[{w:'NINHO',k:'ninho'}], NO:[{w:'NOZES',k:'nozes'}], NU:[{w:'NUVEM',k:'nuvem'}],
  PA:[{w:'PATO',k:'pato'},{w:'PANDA',k:'panda'}], PE:[{w:'PEIXE',k:'peixe'},{w:'PÉ',k:'pe'}], PI:[{w:'PINGUIM',k:'pinguim'},{w:'PINCEL',k:'pincel'}], PO:[{w:'PORCO',k:'porco'},{w:'POMBO',k:'pombo'}], PU:[{w:'PUMA',k:'puma'},{w:'PULGA',k:'pulga'}],
  RA:[{w:'RATO',k:'rato'}], RE:[{w:'REI',k:'rei'},{w:'RÉGUA',k:'regua'}], RI:[{w:'RIO',k:'rio'}], RO:[{w:'ROBÔ',k:'robo'},{w:'RODA',k:'roda'}], RU:[{w:'RUA',k:'rua'}],
  SA:[{w:'SAPO',k:'sapo'},{w:'SAPATO',k:'sapato'}], SE:[{w:'SETE',k:'sete'},{w:'SETA',k:'seta'}], SI:[{w:'SINO',k:'sino'}], SO:[{w:'SOL',k:'sol'}], SU:[{w:'SUMO',k:'sumo'}],
  TA:[{w:'TAMBOR',k:'tambor'},{w:'TAÇA',k:'taca'}], TE:[{w:'TESOURA',k:'tesoura'},{w:'TEIA',k:'teia'}], TI:[{w:'TIGRE',k:'tigre'},{w:'TINTA',k:'tinta'}], TO:[{w:'TOMATE',k:'tomate'}], TU:[{w:'TUBARÃO',k:'tubarao'}],
  VA:[{w:'VACA',k:'vaca'}], VE:[{w:'VELA',k:'vela'},{w:'VEADO',k:'veado'}], VI:[{w:'VIOLINO',k:'violino'}], VO:[{w:'VOVÓ',k:'vovo'}], VU:[{w:'VULCÃO',k:'vulcao'}]
};
let activeCon='B';
function phonetic(t){ return t.replace(/A/g,'Á').replace(/E/g,'É').replace(/O/g,'Ó'); }
/* fala a sílaba em minúsculas (evita que o TTS soletre "érre á" em vez de "rá") */
function saySyllable(syl){ return phonetic(syl).toLowerCase(); }
function randomCon(){ stopSpeech(); activeCon=CONS[(Math.random()*CONS.length)|0]; document.getElementById('syl-con').innerText=activeCon; speak(sayLetter(activeCon)); }
document.getElementById('syl-random').addEventListener('click', randomCon);

let dragEl=null;
document.querySelectorAll('.vowel').forEach(card=>{
  card.addEventListener('touchstart', e=>{ startDrag(card,e.touches[0]); stopSpeech(); speak(sayLetter(card.dataset.v)); }, {passive:true});
  card.addEventListener('mousedown', e=>{ startDrag(card,e); stopSpeech(); speak(sayLetter(card.dataset.v)); });
});
function startDrag(card,pt){ dragEl=card.cloneNode(true);
  Object.assign(dragEl.style,{position:'fixed',zIndex:1000,left:(pt.clientX-38)+'px',top:(pt.clientY-38)+'px',opacity:.95});
  dragEl.dataset.v=card.dataset.v; document.body.appendChild(dragEl); }
function moveDrag(pt){ if(!dragEl) return;
  dragEl.style.left=(pt.clientX-38)+'px'; dragEl.style.top=(pt.clientY-38)+'px';
  const d=document.getElementById('syl-drop').getBoundingClientRect();
  document.getElementById('syl-drop').classList.toggle('hot', pt.clientX>d.left&&pt.clientX<d.right&&pt.clientY>d.top&&pt.clientY<d.bottom); }
window.addEventListener('touchmove', e=>{ if(dragEl) moveDrag(e.touches[0]); }, {passive:true});
window.addEventListener('mousemove', e=>{ if(dragEl) moveDrag(e); });
function endDrag(pt){ if(!dragEl) return;
  const drop=document.getElementById('syl-drop'), d=drop.getBoundingClientRect(); drop.classList.remove('hot');
  if(pt.clientX>d.left&&pt.clientX<d.right&&pt.clientY>d.top&&pt.clientY<d.bottom) dropVowel(dragEl.dataset.v);
  dragEl.remove(); dragEl=null; }
window.addEventListener('touchend', e=>{ if(dragEl) endDrag(e.changedTouches[0]); });
window.addEventListener('mouseup', e=>{ if(dragEl) endDrag(e); });

function dropVowel(v){
  stopSpeech();
  const drop=document.getElementById('syl-drop'), res=document.getElementById('syl-result');
  const syl=activeCon+v, list=SYL_WORDS[syl];
  const word=list[(Math.random()*list.length)|0];   /* pode haver várias palavras por sílaba */
  drop.innerText=v;
  /* toda a sílaba tem palavra + desenho: mostra a sílaba, depois a palavra */
  document.getElementById('syl-ri').innerHTML=art(word.k);
  document.getElementById('syl-rt').innerText=word.w;
  res.classList.add('show');
  speakSeq([{t:saySyllable(syl),r:0.82},{t:word.w.toLowerCase(),r:0.92}]);
  setTimeout(()=>{ res.classList.remove('show'); drop.innerText='?'; }, 2900);
}

/* =========================================================
   JOGO 2 — PRIMEIRAS LETRAS (ouve-se sempre a letra escolhida)
   ========================================================= */
const letBag=makeBag(ITEMS.length);
let letCur=null, letSolved=false, letBusy=false;
function newLetterRound(){
  if(!onScreen('g-let')) return;
  letSolved=false; letBusy=false;
  letCur=ITEMS[drawBag(letBag)];
  const round=document.getElementById('let-round');
  round.classList.remove('in');
  document.getElementById('let-art').innerHTML=art(letCur.k);
  const distract=shuffle(ABC.filter(l=>l!==letCur.L)).slice(0,2);
  const opts=shuffle([letCur.L,...distract]);
  const box=document.getElementById('let-opts'); box.innerHTML='';
  opts.forEach(l=>{ const el=document.createElement('div'); el.className='opt-letter'; el.innerText=l; el.dataset.l=l;
    el.addEventListener('click',()=>chooseLetter(el,l)); box.appendChild(el); });
  requestAnimationFrame(()=>round.classList.add('in'));
  setTimeout(()=>{ if(onScreen('g-let')) letterPrompt(); }, 520);   /* pausa antes de falar */
}
function letterPrompt(){
  if(letSolved) speakSeq([{t:letCur.pt,r:0.8},{t:'começa com a '+sayLetter(letCur.L)+'.',r:0.75}]);
  else speakSeq([{t:letCur.pt,r:0.8},{t:'Com que letra começa?',r:0.85}]);
}
document.getElementById('let-ear').addEventListener('click', ()=>{ if(letSolved) return; stopSpeech(); letBusy=false; letterPrompt(); });
function chooseLetter(el,l){
  if(letSolved||letBusy) return;
  if(l===letCur.L){
    letSolved=true; letBusy=true;
    el.classList.add('pick-right');
    document.querySelectorAll('#let-opts .opt-letter').forEach(o=>{ if(o!==el) o.classList.add('dim'); });
    celebrate();
    const reward=addStar('let');
    /* ouve a letra escolhida + confirmação COMPLETA; só depois avança */
    stopSpeech();
    speakSeq([{t:sayLetter(l),r:0.8},{t:'Boa!'},{t:letCur.pt+' começa com a '+sayLetter(letCur.L)+'.',r:0.78}],
      ()=> reward ? showReward('let', newLetterRound) : setTimeout(newLetterRound, 1000));
  } else {
    letBusy=true;
    el.classList.add('shake'); setTimeout(()=>el.classList.remove('shake'),450);
    stopSpeech();
    speakSeq([{t:sayLetter(l),r:0.8},{t:'Não é essa. Tenta outra vez.',r:0.82}], ()=>{ letBusy=false; });
  }
}

/* =========================================================
   JOGO 3 — INGLÊS (saco baralhado -> muita variedade)
   ========================================================= */
const engBag=makeBag(ITEMS.length);
let engCur=null, engSolved=false, engBusy=false;
function newEnglishRound(){
  if(!onScreen('g-eng')) return;
  engSolved=false; engBusy=false;
  engCur=ITEMS[drawBag(engBag)];
  const others=shuffle(ITEMS.filter(w=>w.k!==engCur.k)).slice(0,Math.max(2,nOpts()-1));
  /* a partir dos 7 anos também se lê a palavra em inglês */
  document.getElementById('eng-prompt').innerText = AGE>=7? 'Encontra: '+engCur.en : 'Ouve e escolhe a imagem certa';
  const opts=shuffle([engCur,...others]);
  const round=document.getElementById('eng-round'); round.classList.remove('in');
  const box=document.getElementById('eng-opts'); box.innerHTML=''; box.classList.toggle('four', opts.length===4);
  opts.forEach(w=>{ const el=document.createElement('div'); el.className='opt-img'; el.innerHTML=art(w.k); el.dataset.k=w.k;
    el.addEventListener('click',()=>chooseEnglish(el,w)); box.appendChild(el); });
  requestAnimationFrame(()=>round.classList.add('in'));
  setTimeout(()=>{ if(onScreen('g-eng')) englishPrompt(); }, 520);
}
/* jogo de escuta: diz só a palavra inglesa, de forma clara (sem frase PT antes) */
function englishPrompt(){ speak(engCur.en, 'en-GB', 0.82); }
document.getElementById('eng-ear').addEventListener('click', ()=>{ if(engSolved) return; stopSpeech(); engBusy=false; englishPrompt(); });
function chooseEnglish(el,w){
  if(engSolved||engBusy) return;
  if(w.k===engCur.k){
    engSolved=true; engBusy=true;
    el.classList.add('pick-right');
    document.querySelectorAll('#eng-opts .opt-img').forEach(o=>{ if(o!==el) o.classList.add('dim'); });
    celebrate();
    const reward=addStar('eng');
    stopSpeech();
    speakSeq([{t:'Boa!'},{t:engCur.en,l:'en-GB',r:0.75},{t:'é '+engCur.pt,r:0.8}],
      ()=> reward ? showReward('eng', newEnglishRound) : setTimeout(newEnglishRound, 1100));
  } else {
    engBusy=true;
    el.classList.add('shake'); setTimeout(()=>el.classList.remove('shake'),450);
    stopSpeech();
    speakSeq([{t:'Tenta outra vez.',r:0.82},{t:engCur.en,l:'en-GB',r:0.8}], ()=>{ engBusy=false; });
  }
}

/* =========================================================
   JOGO 4 — LABIRINTO (leva o caracol até ao sol, como no quadro)
   Labirinto perfeito gerado ao acaso: há sempre um só caminho.
   A criança arrasta o dedo; o caracol só anda por onde não há parede
   e deixa um rasto de marcador vermelho. Voltar atrás apaga o rasto.
   ========================================================= */
const MAZE_LEVELS=[
  {name:'Fácil',   cols:4, rows:5},
  {name:'Médio',   cols:6, rows:8},
  {name:'Difícil', cols:8, rows:11},
  {name:'Mestre',  cols:10, rows:14}
];
const CS=100, PADX=34, TOP=170, BOT=150;       /* unidades do SVG */
let mzLvl=0;
let mz=null, mzPath=[], mzWon=false, mzDrag=false, mzFace=1, mzHintT=null;
const mzSvg=document.getElementById('maze-svg');

function genMaze(cols,rows){
  const W=[]; for(let r=0;r<rows;r++){ W.push([]); for(let c=0;c<cols;c++) W[r].push({n:1,e:1,s:1,w:1}); }
  const seen=W.map(row=>row.map(()=>false));
  const D=[[-1,0,'n','s'],[0,1,'e','w'],[1,0,'s','n'],[0,-1,'w','e']];
  const entry=(Math.random()*cols)|0;
  const stack=[[rows-1,entry]]; seen[rows-1][entry]=true;
  while(stack.length){                           /* "recursive backtracker": corredores longos */
    const [r,c]=stack[stack.length-1];
    const nb=shuffle(D).filter(([dr,dc])=>{const rr=r+dr,cc=c+dc; return rr>=0&&rr<rows&&cc>=0&&cc<cols&&!seen[rr][cc];});
    if(!nb.length){ stack.pop(); continue; }
    const [dr,dc,a,b]=nb[0]; W[r][c][a]=0; W[r+dr][c+dc][b]=0; seen[r+dr][c+dc]=true; stack.push([r+dr,c+dc]);
  }
  const m={cols,rows,walls:W,entry,exit:0};
  /* saída: a casa da fila de cima mais longe da entrada (caminho mais interessante) */
  const dist=mzBfsAll(m,{c:entry,r:rows-1});
  let best=-1; for(let c=0;c<cols;c++){ const d=dist[c+',0']; if(d>best){best=d; m.exit=c;} }
  return m;
}
const inside=(m,p)=>p.r>=0&&p.r<m.rows&&p.c>=0&&p.c<m.cols;
const same=(a,b)=>a&&b&&a.c===b.c&&a.r===b.r;
function mzOpen(m,a,b){
  const dc=b.c-a.c, dr=b.r-a.r;
  if(Math.abs(dc)+Math.abs(dr)!==1) return false;
  if(!inside(m,a)||!inside(m,b)){
    const o=inside(m,a)? b : a, i=inside(m,a)? a : b;
    if(o.r===m.rows&&o.c===m.entry) return inside(m,i)&&i.r===m.rows-1&&i.c===m.entry;   /* casa de partida (fora, em baixo) */
    if(o.r===-1&&o.c===m.exit)      return inside(m,i)&&i.r===0&&i.c===m.exit;            /* sol (fora, em cima) */
    return false;
  }
  const w=m.walls[a.r][a.c];
  return dc===1? !w.e : dc===-1? !w.w : dr===1? !w.s : !w.n;
}
function mzNext(m,p){ return [{c:p.c,r:p.r-1},{c:p.c+1,r:p.r},{c:p.c,r:p.r+1},{c:p.c-1,r:p.r}].filter(q=>mzOpen(m,p,q)); }
function mzBfsAll(m,from){
  const dist={[from.c+','+from.r]:0}, q=[from];
  while(q.length){ const p=q.shift(); for(const n of mzNext(m,p)){ const k=n.c+','+n.r; if(!(k in dist)){ dist[k]=dist[p.c+','+p.r]+1; q.push(n);} } }
  return dist;
}
/* caminho mais curto (sem a origem), até maxD passos */
function mzRoute(m,from,to,maxD=1e9){
  const prev={}, k=p=>p.c+','+p.r, q=[[from,0]]; prev[k(from)]=null;
  while(q.length){
    const [p,d]=q.shift();
    if(same(p,to)){ const out=[]; let x=p; while(x&&!same(x,from)){ out.unshift(x); x=prev[k(x)]; } return out; }
    if(d>=maxD) continue;
    for(const n of mzNext(m,p)) if(!(k(n) in prev)){ prev[k(n)]=p; q.push([n,d+1]); }
  }
  return null;
}
const cx=p=>PADX+p.c*CS+CS/2, cy=p=>TOP+p.r*CS+CS/2;

/* traço "à mão" (marcador no quadro branco) */
function wobble(x1,y1,x2,y2){
  const len=Math.hypot(x2-x1,y2-y1), n=Math.max(1,Math.round(len/55));
  const ux=(x2-x1)/len, uy=(y2-y1)/len, j=v=>(Math.random()-.5)*v;
  const pts=[]; for(let i=0;i<=n;i++){ const t=i/n, e=(i===0||i===n)?1.2:3.6;
    pts.push([x1+(x2-x1)*t - uy*j(e), y1+(y2-y1)*t + ux*j(e)]); }
  pts[0][0]-=ux*2; pts[0][1]-=uy*2; pts[n][0]+=ux*2; pts[n][1]+=uy*2;
  let d=`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for(let i=1;i<n;i++){ const mx=(pts[i][0]+pts[i+1][0])/2, my=(pts[i][1]+pts[i+1][1])/2;
    d+=` Q${pts[i][0].toFixed(1)} ${pts[i][1].toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`; }
  return d+` L${pts[n][0].toFixed(1)} ${pts[n][1].toFixed(1)}`;
}
/* junta paredes alinhadas em traços compridos, como se desenha à mão */
function wallPaths(m, hand=true){
  const segs=[], {cols,rows,walls}=m;
  for(let k=0;k<=rows;k++){ let s=null;
    for(let c=0;c<=cols;c++){
      const on = c<cols && (k===0? walls[0][c].n && c!==m.exit : k===rows? walls[rows-1][c].s && c!==m.entry : walls[k][c].n);
      if(on&&s===null) s=c;
      if(!on&&s!==null){ segs.push([PADX+s*CS,TOP+k*CS,PADX+c*CS,TOP+k*CS]); s=null; }
    } }
  for(let j=0;j<=cols;j++){ let s=null;
    for(let r=0;r<=rows;r++){
      const on = r<rows && (j===0? walls[r][0].w : j===cols? walls[r][cols-1].e : walls[r][j].w);
      if(on&&s===null) s=r;
      if(!on&&s!==null){ segs.push([PADX+j*CS,TOP+s*CS,PADX+j*CS,TOP+r*CS]); s=null; }
    } }
  return segs.map(([a,b,c,d])=> hand? wobble(a,b,c,d) : `M${a} ${b} L${c} ${d}`).join(' ');
}
function mzViewBox(m){ return [m.cols*CS+2*PADX, TOP+m.rows*CS+BOT]; }

function renderMaze(){
  const m=mz, [VW,VH]=mzViewBox(m), sw=m.cols>8? 7 : m.cols>6? 8 : 9;
  const start={c:m.entry,r:m.rows}, sun={c:m.exit,r:-1};
  mzSvg.setAttribute('viewBox',`0 0 ${VW} ${VH}`);
  mzSvg.innerHTML=`
    <svg x="${cx(sun)-80}" y="${TOP-176}" width="160" height="160" viewBox="0 0 200 200">${art('solMaze')}</svg>
    <g class="walls"><path d="${wallPaths(m)}" stroke-width="${sw}"/></g>
    <path class="hintpath" id="mz-hint" stroke-width="16"/>
    <path class="trail" id="mz-trail-o" stroke="#E8505B" stroke-width="20" opacity=".85"/>
    <path class="trail" id="mz-trail-i" stroke="#FFA2AC" stroke-width="6" opacity=".75"/>
    <g class="snail" id="mz-snail" style="transform:translate(${cx(start)}px,${cy(start)+6}px)">
      <circle class="ring pulse" r="52"/>
      <g id="mz-face" style="transition:transform .2s"><svg x="-50" y="-62" width="100" height="100" viewBox="0 0 200 200">${art('caracol')}</svg></g>
    </g>`;
  layoutMaze(); drawTrail();
}
function layoutMaze(){
  if(!mz) return;
  const board=document.getElementById('maze-board'), [VW,VH]=mzViewBox(mz);
  const aw=board.clientWidth-40, ah=board.clientHeight-40;   /* margem para a moldura */
  const k=Math.max(.1, Math.min(aw/VW, ah/VH));
  mzSvg.style.width=(VW*k)+'px'; mzSvg.style.height=(VH*k)+'px';
}
window.addEventListener('resize', ()=>{ if(onScreen('g-maze')) layoutMaze(); });

function drawTrail(){
  const pts=mzPath.map(p=>`${cx(p)} ${p.r===mz.rows? cy(p)+6 : cy(p)}`);
  const d=pts.length>1? 'M'+pts.join(' L') : '';
  document.getElementById('mz-trail-o').setAttribute('d',d);
  document.getElementById('mz-trail-i').setAttribute('d',d);
  const p=mzPath[mzPath.length-1], snail=document.getElementById('mz-snail');
  snail.style.transform=`translate(${cx(p)}px,${p.r===mz.rows? cy(p)+6 : cy(p)}px)`;
  document.getElementById('mz-face').style.transform = mzFace<0? 'scaleX(-1)' : 'none';
}

function newMaze(lvl=mzLvl, talk=true){
  mzLvl=lvl; Levels.set('maze',lvl);
  const L=MAZE_LEVELS[lvl];
  mz=genMaze(L.cols,L.rows); mzPath=[{c:mz.entry,r:mz.rows}]; mzWon=false; mzDrag=false; mzFace=1;
  document.getElementById('maze-lvl-chip').innerText=L.name+' ▾';
  renderMaze();
  if(talk){ stopSpeech(); speak('Ajuda o caracol a chegar ao sol! Arrasta o dedo pelo caminho.'); }
}
function enterMaze(){
  markSeen('maze');
  newMaze(Levels.cur('maze'),false);
  requestAnimationFrame(layoutMaze);
  openLevels();
}
function openLevels(){
  openLevelSheet('maze', {sub:'Ajuda o caracol a chegar ao sol ☀️', onPick:i=>newMaze(i), mini:i=>{
    const m=genMaze(MAZE_LEVELS[i].cols,MAZE_LEVELS[i].rows), [VW,VH]=mzViewBox(m);
    return `<svg viewBox="${PADX-10} ${TOP-10} ${VW-2*PADX+20} ${VH-TOP-BOT+20}"><path d="${wallPaths(m,false)}" fill="none" stroke="#252a33" stroke-width="${10+i*3}" stroke-linecap="round"/></svg>`;
  }});
}
document.getElementById('maze-lvl-chip').addEventListener('click', openLevels);

/* ---- arrastar o caracol ---- */
function svgCell(e){
  const pt=mzSvg.createSVGPoint(); pt.x=e.clientX; pt.y=e.clientY;
  const q=pt.matrixTransform(mzSvg.getScreenCTM().inverse());
  let c=Math.floor((q.x-PADX)/CS), r=Math.floor((q.y-TOP)/CS);
  c=Math.max(0,Math.min(mz.cols-1,c)); r=Math.max(-1,Math.min(mz.rows,r));
  return {c,r};
}
function mzMove(e){
  if(!mz||mzWon) return;
  const cur=mzPath[mzPath.length-1], target=svgCell(e);
  if(same(cur,target)) return;
  const route=mzRoute(mz,cur,target,2);          /* tolerante: segue o corredor até 2 casas */
  if(!route) return;
  for(const step of route){
    const last=mzPath[mzPath.length-1];
    if(step.c!==last.c) mzFace = step.c>last.c? -1 : 1;
    if(mzPath.length>1 && same(step,mzPath[mzPath.length-2])) mzPath.pop(); else mzPath.push(step);
  }
  const ring=mzSvg.querySelector('.ring'); if(ring) ring.classList.remove('pulse');
  drawTrail();
  const end=mzPath[mzPath.length-1];
  if(end.r===-1) mazeWin();
}
mzSvg.addEventListener('pointerdown', e=>{ if(!mz||mzWon) return; mzDrag=true; try{ mzSvg.setPointerCapture(e.pointerId); }catch(_){} mzMove(e); });
mzSvg.addEventListener('pointermove', e=>{ if(mzDrag) mzMove(e); });
['pointerup','pointercancel'].forEach(t=>mzSvg.addEventListener(t, ()=>{ mzDrag=false; }));

document.getElementById('maze-hint').addEventListener('click', ()=>{
  if(!mz||mzWon) return;
  const cur=mzPath[mzPath.length-1], route=mzRoute(mz,cur,{c:mz.exit,r:-1});
  if(!route) return;
  const pts=[cur,...route].map(p=>`${cx(p)} ${p.r===mz.rows? cy(p)+6 : cy(p)}`);
  const h=document.getElementById('mz-hint'); h.setAttribute('d','M'+pts.join(' L')); h.classList.add('show');
  clearTimeout(mzHintT); mzHintT=setTimeout(()=>h.classList.remove('show'), 2600);
  stopSpeech(); speak('Segue as bolinhas amarelas!');
});

function mazeWin(){
  mzWon=true; mzDrag=false;
  celebrate(); addStar('maze');
  Levels.win('maze',mzLvl);
  stopSpeech(); speak('Boa! O caracol chegou ao sol!');
  setTimeout(()=>{
    if(!onScreen('g-maze')) return;
    showWin({title:'Boa!', text:'O caracol chegou ao sol! ☀️', nextLabel:'Outro labirinto ▶',
      next:()=>newMaze(mzLvl), altLabel:'Mudar nível', alt:openLevels});
  }, 1100);
}

/* =========================================================
   MOTOR DE PERGUNTAS (cores, formas, animais, contar, sequências,
   ler, contas, relógio, tabuada, ortografia)
   Cada gerador devolve uma pergunta:
   {prompt, say:[seq], vis:html, optCls, opts:[{html,ok,wrong:[seq]}], right:[seq], onVis(el)}
   A dificuldade usa "qa" = idade da criança limitada ao intervalo do jogo
   (um menino de 4 anos que abra a Tabuada recebe a versão mais fácil).
   ========================================================= */
const PRAISE=['Boa!','Muito bem!','Isso mesmo!','Excelente!','Fantástico!'];
let qa=4;
const qz={id:null,q:null,solved:false,busy:false,last:{}};
/* escolhe ao acaso sem repetir a última resposta deste jogo */
function fresh(key, arr, f=x=>x){
  let x, n=0; do{ x=pick(arr); n++; }while(arr.length>1 && f(x)===qz.last[key] && n<20);
  qz.last[key]=f(x); return x;
}
/* opções numéricas: a certa + vizinhas plausíveis (nunca negativas, nunca repetidas) */
function numOpts(r, n, near=[1,2,-1,-2], lo=0, hi=1e9){
  const set=new Set([r]); const cand=shuffle(near.map(d=>r+d)).concat(shuffle([3,-3,4,-4,5,-5,10,-10].map(d=>r+d)));
  for(const c of cand){ if(set.size>=n) break; if(c>=lo&&c<=hi) set.add(c); }
  let k=1; while(set.size<n){ set.add(r+k+set.size); k++; }
  return shuffle([...set]);
}
function withCorrect(c, pool, n, key=x=>x){
  return shuffle([c, ...shuffle(pool.filter(x=>key(x)!==key(c))).slice(0,n-1)]);
}
function numWord(n,g){ return n===1? (g==='f'?'uma':'um') : n===2? (g==='f'?'duas':'dois') : String(n); }

/* ---- desenhos simples gerados ---- */
const PALETTE=['#FF5D5D','#00BFB2','#8E7CFF','#FFB91F','#FF6FA5','#37c26b','#3B82F6'];
const SHAPES=[
  {k:'circulo',n:'círculo',a:'o'},{k:'quadrado',n:'quadrado',a:'o'},{k:'triangulo',n:'triângulo',a:'o'},{k:'estrela',n:'estrela',a:'a'},
  {k:'coracao',n:'coração',a:'o'},{k:'retangulo',n:'retângulo',a:'o'},{k:'losango',n:'losango',a:'o'},{k:'hexagono',n:'hexágono',a:'o'}
];
function shapeSVG(k,c){
  const st=`fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="4" stroke-linejoin="round"`;
  const body={
    circulo:`<circle cx="50" cy="50" r="38" ${st}/>`,
    quadrado:`<rect x="14" y="14" width="72" height="72" rx="6" ${st}/>`,
    triangulo:`<polygon points="50,10 92,86 8,86" ${st}/>`,
    estrela:`<polygon points="50,6 61,38 95,38 67,58 78,92 50,71 22,92 33,58 5,38 39,38" ${st}/>`,
    coracao:`<path d="M50 88 C20 66 6 48 14 30 C22 12 44 14 50 30 C56 14 78 12 86 30 C94 48 80 66 50 88Z" ${st}/>`,
    retangulo:`<rect x="6" y="28" width="88" height="44" rx="6" ${st}/>`,
    losango:`<polygon points="50,6 88,50 50,94 12,50" ${st}/>`,
    hexagono:`<polygon points="28,12 72,12 94,50 72,88 28,88 6,50" ${st}/>`
  }[k];
  return `<svg viewBox="0 0 100 100">${body}</svg>`;
}
function balloonSVG(c){
  return `<svg viewBox="0 0 100 100"><path d="M50 70 q-7 12 2 27" fill="none" stroke="#9aa6b5" stroke-width="2.5"/>
    <polygon points="45,69 55,69 50,75" fill="${c}" stroke="rgba(0,0,0,.2)" stroke-width="2"/>
    <ellipse cx="50" cy="38" rx="27" ry="32" fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="3"/>
    <ellipse cx="40" cy="27" rx="6" ry="11" fill="#fff" opacity=".5" transform="rotate(20 40 27)"/></svg>`;
}
function clockSVG(h,m){
  const ha=((h%12)+m/60)*30, ma=m*6; let marks='';
  for(let i=0;i<60;i++){ if(qa<8 && i%5) continue; const a=i*6*Math.PI/180, r1=i%5?86:82;
    marks+=`<line x1="${(100+r1*Math.sin(a)).toFixed(1)}" y1="${(100-r1*Math.cos(a)).toFixed(1)}" x2="${(100+90*Math.sin(a)).toFixed(1)}" y2="${(100-90*Math.cos(a)).toFixed(1)}" stroke="#b9c2ce" stroke-width="${i%5?1.5:3}"/>`; }
  for(let i=1;i<=12;i++){ const a=i*30*Math.PI/180;
    marks+=`<text x="${(100+68*Math.sin(a)).toFixed(1)}" y="${(100-68*Math.cos(a)+8).toFixed(1)}" font-size="22" font-weight="800" text-anchor="middle" fill="#26324a" font-family="inherit">${i}</text>`; }
  return `<svg class="clock" viewBox="0 0 200 200"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#8E7CFF" stroke-width="8"/>${marks}
    <line x1="100" y1="100" x2="100" y2="54" stroke="#26324a" stroke-width="9" stroke-linecap="round" transform="rotate(${ha} 100 100)"/>
    <line x1="100" y1="100" x2="100" y2="26" stroke="#FF5D5D" stroke-width="6" stroke-linecap="round" transform="rotate(${ma} 100 100)"/>
    <circle cx="100" cy="100" r="8" fill="#26324a"/></svg>`;
}

/* ---- dados ---- */
const COLORS=[
  {n:'vermelho',c:'#FF4D4D'},{n:'azul',c:'#3B82F6'},{n:'amarelo',c:'#FFD23F'},{n:'verde',c:'#34C759'},
  {n:'laranja',c:'#FF9F1C'},{n:'roxo',c:'#8E5CF7'},{n:'cor-de-rosa',c:'#FF7AB6'},{n:'castanho',c:'#8B5A2B'},
  {n:'preto',c:'#2B2B2B'},{n:'branco',c:'#FFFFFF'}
];
const SOUNDS=[
  {k:'vaca',s:'Muuu',n:'a vaca'},{k:'gato',s:'Miau',n:'o gato'},{k:'cao',s:'Ão ão',n:'o cão'},{k:'pato',s:'Quá quá',n:'o pato'},
  {k:'galo',s:'Cócórócó',n:'o galo'},{k:'porco',s:'Oinc oinc',n:'o porco'},{k:'leao',s:'Rrroar',n:'o leão'},{k:'abelha',s:'Bzzz',n:'a abelha'},
  {k:'sapo',s:'Croac croac',n:'o sapo'},{k:'burro',s:'Ió ió',n:'o burro'},{k:'lobo',s:'Auuuu',n:'o lobo'},{k:'pombo',s:'Ru ru ru',n:'o pombo'}
];
const COUNTABLE=[
  {k:'maca',s:'maçã',p:'maçãs',g:'f'},{k:'estrela',s:'estrela',p:'estrelas',g:'f'},{k:'peixe',s:'peixe',p:'peixes',g:'m'},
  {k:'flor',s:'flor',p:'flores',g:'f'},{k:'bola',s:'bola',p:'bolas',g:'f'},{k:'pato',s:'pato',p:'patos',g:'m'},
  {k:'banana',s:'banana',p:'bananas',g:'f'},{k:'balao',s:'balão',p:'balões',g:'m'},{k:'morango',s:'morango',p:'morangos',g:'m'}
];
/* ortografia (pt-PT, Acordo Ortográfico de 1990). Nível 1: 7–8 anos; nível 2: 9–10 anos.
   Os erros escolhidos não são palavras que existam (para não haver duas respostas certas). */
const ORTO1=[
  ['casa','caza','cassa'],['chave','xave','chabe'],['cabeça','cabessa','cabesa'],['girafa','jirafa','girrafa'],
  ['cenoura','senoura','cenora'],['passarinho','pasarinho','passarino'],['gelado','jelado','guelado'],['hoje','oje','hoge'],
  ['homem','omem','homen'],['chuva','xuva','chuba'],['peixe','peiche','pexe'],['açúcar','assúcar','açucar'],
  ['escola','iscola','escolla'],['janela','ganela','janella'],['quatro','coatro','quato'],['quinze','quinse','kinze'],
  ['telhado','teliado','telhádo'],['galinha','galinia','galina'],['sapato','çapato','zapato'],['bicicleta','bissicleta','bicicletta']
];
const ORTO2=[
  ['exame','ezame','eksame'],['táxi','táqui','tácsi'],['próximo','prócimo','próssimo'],['exceção','excessão','eceção'],
  ['piscina','pissina','picina'],['nascer','naser','nasser'],['crescer','creser','crecer'],['hospital','ospital','hespital'],
  ['horário','orário','horáreo'],['cozinha','cosinha','cozinnha'],['também','tambem','tanbém'],['ninguém','ningém','ninguem'],
  ['pêssego','pêcego','pêsego'],['jeito','geito','jeitto'],['viagem','viajen','viagen'],['enxada','enchada','enxáda'],
  ['mexer','mecher','meicher'],['chocolate','xocolate','chocolatte'],['acontecer','acontesser','aconteçer'],['atenção','atensão','atenssão'],
  ['paciência','paciênsia','pasciência'],['húmido','úmido','húmedo'],['êxito','êzito','êsito'],['exercício','ezercício','exercíssio']
];

/* ---- geradores ---- */
const QUIZ={
  cores(){
    const pool=COLORS.slice(0, qa<=2?4 : qa<=3?6 : 10), c=fresh('cores',pool,x=>x.n);
    return {prompt:'Toca no balão '+c.n, say:[{t:'Toca no balão '+c.n+'.',r:.85}], right:[{t:'É o balão '+c.n+'.'}], optCls:'opt-shape',
      opts:withCorrect(c,pool,nOpts(qa),x=>x.n).map(o=>({html:balloonSVG(o.c), ok:o===c,
        wrong:[{t:'Esse balão é '+o.n+'.'},{t:'Toca no balão '+c.n+'.'}]}))};
  },
  formas(){
    const pool=SHAPES.slice(0, qa<=2?4 : qa<=3?6 : 8), s=fresh('formas',pool,x=>x.k), cols=shuffle(PALETTE);
    const art=s.a==='a'? 'a '+s.n : 'o '+s.n;
    return {prompt:'Onde está '+art+'?', say:[{t:'Onde está '+art+'?',r:.85}], right:[{t:(s.a==='a'?'Esta é ':'Este é ')+art+'.'}], optCls:'opt-shape',
      opts:withCorrect(s,pool,nOpts(qa),x=>x.k).map((o,i)=>({html:shapeSVG(o.k, qa<=2? cols[0] : cols[i%cols.length]), ok:o===s,
        wrong:[{t:(o.a==='a'?'Essa é a ':'Esse é o ')+o.n+'.'}]}))};
  },
  animais(){
    const s=fresh('animais',SOUNDS,x=>x.k);
    return {prompt:`Quem faz "${s.s}"?`, say:[{t:'Quem faz'},{t:s.s,r:.7}], right:[{t:s.n.charAt(0).toUpperCase()+s.n.slice(1)+' faz '+s.s+'.'}], optCls:'opt-img',
      opts:withCorrect(s,SOUNDS,nOpts(qa),x=>x.k).map(o=>({html:art(o.k), ok:o===s,
        wrong:[{t:o.n.charAt(0).toUpperCase()+o.n.slice(1)+' faz '+o.s+'.'},{t:'Quem faz '+s.s+'?'}]}))};
  },
  contar(){
    const max= qa<=3?5 : qa<=4?6 : qa<=5?10 : 15, N=rint(qa>=5?3:1, max), it=fresh('contar',COUNTABLE,x=>x.k);
    const q=`Quant${it.g==='f'?'as':'os'} ${it.p} há?`;
    let html=`<div class="count${N>10?' many':''}">`; for(let i=0;i<N;i++) html+=`<div class="it">${art(it.k)}<b></b></div>`; html+='</div>';
    return {prompt:q, say: qa<=4? [{t:q,r:.85},{t:'Toca neles para contar.',r:.9}] : [{t:q,r:.85}], vis:html,
      right:[{t:`Há ${numWord(N,it.g)} ${N===1?it.s:it.p}.`}], optCls:'opt-txt',
      opts:numOpts(N,nOpts(qa),[1,-1,2,-2],1,max+2).map(n=>({html:n, ok:n===N, wrong:[{t:numWord(n,it.g)+'? Conta outra vez.'}]})),
      onVis(el){ let c=0; el.querySelectorAll('.it').forEach(x=>x.addEventListener('click',()=>{
        if(x.classList.contains('done')) return; c++; x.classList.add('done'); x.querySelector('b').innerText=c;
        stopSpeech(); speak(numWord(c,it.g),'pt-PT',1); })); }};
  },
  seq(){
    const useNum = qa>=8 || (qa>=6 && Math.random()<.6) || (qa===5 && Math.random()<.3);
    if(!useNum){
      const pats = qa<=4? ['AB','AAB'] : qa<=5? ['AB','AAB','ABB','ABC'] : ['ABC','AABB','ABBC','AABC'];
      const pat=pick(pats), shapes=shuffle(SHAPES.slice(0,6)), cols=shuffle(PALETTE);
      const tok={}; [...new Set(pat)].forEach((L,i)=>tok[L]={k:shapes[i].k,c:cols[i]});
      const show=Math.min(8, pat.length*2+(pat.length<=2?2:1)), ans=tok[pat[show%pat.length]];
      let html='<div class="seq">'; for(let i=0;i<show;i++){ const t=tok[pat[i%pat.length]]; html+=`<div class="tile">${shapeSVG(t.k,t.c)}</div>`; }
      html+='<div class="tile q">?</div></div>';
      const opts=Object.values(tok).concat([{k:shapes[5].k,c:cols[5]}]).slice(0,Math.max(nOpts(qa),Object.keys(tok).length));
      return {prompt:'O que vem a seguir?', say:[{t:'O que vem a seguir?',r:.85}], vis:html, right:[{t:'O padrão repete-se.'}], optCls:'opt-shape',
        opts:shuffle(opts).map(o=>({html:shapeSVG(o.k,o.c), ok:o===ans, wrong:[{t:'Olha bem para o padrão.'}]}))};
    }
    let terms=[], rule='', step;
    if(qa<=5){ step=1; const s=rint(1,5); terms=[0,1,2,3].map(i=>s+i); rule='Vai de um em um.'; }
    else if(qa===6){ step=pick([1,2,5,10]); const s=step>=5? step*rint(0,3) : rint(0,10); terms=[0,1,2,3].map(i=>s+i*step); rule=`Vai de ${step} em ${step}.`; }
    else {
      const kind = qa>=8? pick(['up','down','double','up']) : pick(['up','up','down']);
      step = qa===7? pick([2,3,5,10]) : pick([3,4,6,7,9,11,25]);
      if(kind==='up'){ const s=rint(0,20); terms=[0,1,2,3].map(i=>s+i*step); rule=`Vai de ${step} em ${step}.`; }
      if(kind==='down'){ const s=step*4+rint(0,20); terms=[0,1,2,3].map(i=>s-i*step); step=-step; rule=`Vai a descer de ${-step} em ${-step}.`; }
      if(kind==='double'){ const s=rint(1,6); terms=[0,1,2,3].map(i=>s*2**i); rule='Cada número é o dobro do anterior.'; step=null; }
    }
    const last=terms[terms.length-1], ans= step==null? last*2 : last+step;
    const html='<div class="seq">'+terms.map(t=>`<div class="tile">${t}</div>`).join('')+'<div class="tile q">?</div></div>';
    const near= step==null? [last+(last-terms[2])-ans, 2, -2, last-ans] : [step, -step, 1, -1];
    return {prompt:'Que número vem a seguir?', say:[{t:'Que número vem a seguir?',r:.85}], vis:html, right:[{t:`Vem o ${ans}. ${rule}`}], optCls:'opt-txt',
      opts:numOpts(ans,nOpts(qa),near).map(n=>({html:n, ok:n===ans, wrong:[{t:'Ainda não. Vê de quanto em quanto avança.'}]}))};
  },
  ler(){
    const it=fresh('ler',ITEMS,x=>x.k), n=nOpts(qa);
    const word=w=> qa<=6? w.toUpperCase() : w.toLowerCase();
    const others=ITEMS.filter(x=>x.pt!==it.pt);
    const same=others.filter(x=>x.pt[0]===it.pt[0]);
    const pool = qa>=6 && same.length>=n-1 ? same : qa<=5 ? others.filter(x=>x.pt[0]!==it.pt[0]) : others;
    const opts=shuffle([it, ...shuffle(pool).slice(0,n-1)]);
    return {prompt:'Qual é a palavra?', say:[{t:'Lê as palavras. Qual é a certa?',r:.85}], vis:`<div class="bigimg">${art(it.k)}</div>`,
      right:[{t:it.pt+'.'}], optCls:'opt-txt word',
      opts:opts.map(o=>({html:word(o.pt), ok:o===it, wrong:[{t:'Esta palavra diz '+o.pt+'.'},{t:'Tenta outra vez.'}]}))};
  },
  contas(){
    let a,b,op;
    if(qa<=6){ op='+'; a=rint(0,9); b=rint(1,10-a); }
    else if(qa===7){ op=pick(['+','−']); if(op==='+'){ a=rint(2,15); b=rint(1,20-a); } else { a=rint(6,20); b=rint(1,a-1); } }
    else if(qa===8){ op=pick(['+','−']); if(op==='+'){ a=rint(10,80); b=rint(5,99-a); } else { a=rint(25,99); b=rint(5,a-5); } }
    else { op=pick(['+','−']);
      if(op==='+'){ a=rint(100,700); b=rint(20,999-a); } else { a=rint(200,999); b=rint(20,a-50); }
      if(qa===9){ a-=a%10; b-=b%10; if(!b) b=10; } }
    const r= op==='+'? a+b : a-b, w= op==='+'? 'mais' : 'menos';
    let vis=`<div><div class="eq">${a} ${op} ${b} = ?</div>`;
    if(qa<=6){ const g=(n,c)=>`<div class="g ${c}">${'<i></i>'.repeat(n)}</div>`; vis+=`<div class="dots">${a?g(a,''):''}${a?'+':''}${g(b,'b')}</div>`; }
    vis+='</div>';
    const near= qa>=8? [1,-1,10,-10,2] : [1,-1,2,-2];
    return {prompt:'Quanto é?', say:[{t:`Quanto é ${a} ${w} ${b}?`,r:.85}], vis, right:[{t:`${a} ${w} ${b} é ${r}.`}], optCls:'opt-txt',
      opts:numOpts(r,nOpts(qa),near).map(n=>({html:n, ok:n===r, wrong:[{t:'Ainda não. Tenta outra vez.'}]}))};
  },
  horas(){
    const ms= qa<=6? [0] : qa===7? [0,30] : qa===8? [0,15,30,45] : [0,5,10,15,20,25,30,35,40,45,50,55];
    const h=rint(1,12), m=pick(ms), fmt=(H,M)=>`${H}:${String(M).padStart(2,'0')}`;
    const hw=H=> H===1?'uma' : H===2?'duas' : String(H), pre=H=> H===1? 'É uma' : 'São '+hw(H);
    const say= m===0? (h===1?'É uma hora.':`São ${hw(h)} horas.`) : m===30? pre(h)+' e meia.' : m===15? pre(h)+' e um quarto.' : `${pre(h)} e ${m}.`;
    const right=fmt(h,m), set=new Set([right]);
    const cand=shuffle([ m? fmt(Math.min(12,Math.max(1,m/5)), (h*5)%60) : null, fmt(h%12+1,m), fmt((h+10)%12+1,m), fmt(h,(m+30)%60), ms.length>2? fmt(h,(m+15)%60) : null ].filter(Boolean));
    for(const c of cand){ if(set.size>=nOpts(qa)) break; set.add(c); }
    while(set.size<nOpts(qa)) set.add(fmt(rint(1,12),pick(ms)));
    return {prompt:'Que horas são?', say:[{t:'Que horas são?',r:.85}], vis:clockSVG(h,m), right:[{t:say}], optCls:'opt-txt',
      opts:shuffle([...set]).map(s=>({html:s, ok:s===right, wrong:[{t:'O ponteiro pequeno mostra a hora, o grande os minutos.'}]}))};
  },
  tab(){
    const tables= qa<=7? [2,5,10] : qa===8? [2,3,4,5,10] : [2,3,4,5,6,7,8,9,10];
    const t=pick(tables), b=rint(1,10), div= qa>=9 && Math.random()<.35;
    let eq,sayQ,r,near,rt;
    if(div){ const p=t*b; eq=`${p} ÷ ${t} = ?`; sayQ=`Quanto é ${p} a dividir por ${t}?`; r=b; near=[1,-1,2,-2]; rt=`${p} a dividir por ${t} é ${b}.`; }
    else { eq=`${t} × ${b} = ?`; sayQ=`Quanto é ${t} vezes ${b}?`; r=t*b; near=[t,-t,b,-b,1,-1]; rt=`${t} vezes ${b} é ${r}.`; }
    return {prompt:'Quanto é?', say:[{t:sayQ,r:.85}], vis:`<div class="eq">${eq}</div>`, right:[{t:rt}], optCls:'opt-txt',
      opts:numOpts(r,nOpts(qa),near,0).map(n=>({html:n, ok:n===r, wrong:[{t:'Ainda não. Tenta outra vez.'}]}))};
  },
  orto(){
    const pool= qa<=7? ORTO1 : qa===8? ORTO1.concat(ORTO2.slice(0,10)) : ORTO2.concat(ORTO2,ORTO1);
    const row=fresh('orto',pool,x=>x[0]), w=row[0];
    return {prompt:'Como se escreve?', say:[{t:w,r:.75},{t:'Como se escreve?',r:.9}], vis:'<div class="eq" style="font-size:3rem">🔊</div>',
      right:[{t:'Escreve-se assim: '+w+'.'}], optCls:'opt-txt word',
      onVis(el){ el.onclick=()=>{ if(qz.solved) return; stopSpeech(); qz.busy=false; speakSeq([{t:w,r:.75}]); }; },
      opts:shuffle(row.map((x,i)=>({html:x, ok:i===0, wrong:[{t:'Não se escreve assim.'},{t:w,r:.75}]})))};
  }
};

function startQuiz(id){
  const g=gameById(id); qz.id=id;
  qa=Math.min(Math.max(AGE||g.ages[0], g.ages[0]), g.ages[1]);
  document.getElementById('quiz-title').innerText=g.name;
  document.getElementById('quiz-meter').dataset.meter=id; renderMeter(id);
  newQuizRound();
}
function newQuizRound(){
  if(!onScreen('g-quiz')) return;
  qz.solved=false; qz.busy=false;
  const q=QUIZ[qz.id](); qz.q=q;
  const round=document.getElementById('quiz-round'); round.classList.remove('in');
  document.getElementById('quiz-prompt').innerText=q.prompt;
  const vis=document.getElementById('quiz-vis'); vis.innerHTML=q.vis||''; vis.onclick=null;
  if(q.onVis) q.onVis(vis);
  const box=document.getElementById('quiz-opts'); box.innerHTML=''; box.classList.toggle('four', q.opts.length===4);
  q.opts.forEach(o=>{ const el=document.createElement('button'); el.className=q.optCls; el.innerHTML=o.html;
    el.addEventListener('click',()=>chooseQuiz(el,o)); box.appendChild(el); });
  requestAnimationFrame(()=>round.classList.add('in'));
  setTimeout(()=>{ if(onScreen('g-quiz') && qz.q===q) speakSeq(q.say); }, 520);
}
document.getElementById('quiz-ear').addEventListener('click', ()=>{ if(qz.solved||!qz.q) return; stopSpeech(); qz.busy=false; speakSeq(qz.q.say); });
function chooseQuiz(el,o){
  if(qz.solved||qz.busy) return;
  if(o.ok){
    qz.solved=true; qz.busy=true;
    el.classList.add('pick-right');
    document.querySelectorAll('#quiz-opts > *').forEach(x=>{ if(x!==el) x.classList.add('dim'); });
    celebrate();
    const reward=addStar(qz.id);
    stopSpeech();
    speakSeq([{t:pick(PRAISE)}, ...qz.q.right], ()=> reward ? showReward(qz.id, newQuizRound, 'g-quiz') : setTimeout(newQuizRound, 900));
  } else {
    qz.busy=true;
    el.classList.add('shake'); setTimeout(()=>el.classList.remove('shake'),450);
    stopSpeech(); speakSeq(o.wrong||[{t:'Tenta outra vez.'}], ()=>{ qz.busy=false; });
  }
}

/* =========================================================
   MEMÓRIA (pares de cartas; número de pares cresce com a idade)
   ========================================================= */
const mem={open:[],lock:false,moves:0,pairs:0,total:0};
const CARD_BACK='<svg viewBox="0 0 24 24"><polygon points="12,1.8 15,8.6 22.4,9.2 16.8,14.1 18.5,21.4 12,17.6 5.5,21.4 7.2,14.1 1.6,9.2 9,8.6" fill="#fff"/></svg>';
function startMem(){
  const a=Math.min(Math.max(AGE||3,3),10);
  const P= a<=3? 3 : a<=5? 4 : a<=7? 6 : 8, cols= P===3? 3 : 4;
  Object.assign(mem,{open:[],lock:false,moves:0,pairs:0,total:P,speakNames:a<=5});
  const items=shuffle(ITEMS).slice(0,P), deck=shuffle([...items,...items]);
  const grid=document.getElementById('mem-grid');
  grid.style.gridTemplateColumns=`repeat(${cols},1fr)`;
  grid.style.width = P===3? 'min(90vw,400px)' : P===4? 'min(94vw,480px)' : 'min(94vw,min(520px,calc(100vh - 230px)))';
  grid.innerHTML=deck.map(it=>`<button class="mcard" data-k="${it.k}" aria-label="Carta"><div class="in"><div class="b">${CARD_BACK}</div><div class="f">${art(it.k)}</div></div></button>`).join('');
  grid.querySelectorAll('.mcard').forEach(c=>c.addEventListener('click',()=>flipMem(c)));
  memInfo(); stopSpeech(); speak('Encontra os pares iguais!');
}
function memInfo(){ document.getElementById('mem-info').innerText=`Pares: ${mem.pairs} de ${mem.total}  ·  Jogadas: ${mem.moves}`; }
function flipMem(c){
  if(mem.lock||c.classList.contains('open')) return;
  c.classList.add('open'); mem.open.push(c);
  if(mem.speakNames){ const it=ITEMS.find(x=>x.k===c.dataset.k); stopSpeech(); speak(it.pt); }
  if(mem.open.length<2) return;
  mem.moves++; const [a,b]=mem.open; mem.open=[];
  if(a.dataset.k===b.dataset.k){
    a.classList.add('matched'); b.classList.add('matched'); mem.pairs++; memInfo(); burst(10);
    if(mem.pairs===mem.total){
      addStar('mem'); celebrate();
      setTimeout(()=>{ if(!onScreen('g-mem')) return; stopSpeech(); speak('Muito bem! Encontraste todos os pares!');
        showWin({title:'Muito bem!', text:`Encontraste todos os pares em ${mem.moves} jogadas.`, nextLabel:'Jogar outra vez ▶', next:startMem}); }, 700);
    }
  } else {
    memInfo(); mem.lock=true;
    setTimeout(()=>{ a.classList.remove('open'); b.classList.remove('open'); mem.lock=false; }, 950);
  }
}
