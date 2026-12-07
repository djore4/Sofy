/* ids únicos por render -> nunca há colisões de gradientes */
let _uid=0;
function uniq(s){
  const n = '_a'+(_uid++);
  return s.replace(/id="([^"]+)"/g,(m,p)=>`id="${p}${n}"`).replace(/url\(#([^)]+)\)/g,(m,p)=>`url(#${p}${n})`);
}
function art(key){ const s = ART[key]; return s ? uniq(s) : ''; }

/* =========================================================
   DADOS (uma só lista alimenta os dois jogos de escolha)
   ========================================================= */
const ITEMS = [
  {k:'sol',pt:'Sol',L:'S',en:'sun'},        {k:'lua',pt:'Lua',L:'L',en:'moon'},
  {k:'estrela',pt:'Estrela',L:'E',en:'star'},{k:'nuvem',pt:'Nuvem',L:'N',en:'cloud'},
  {k:'flor',pt:'Flor',L:'F',en:'flower'},   {k:'arvore',pt:'Árvore',L:'A',en:'tree'},
  {k:'gato',pt:'Gato',L:'G',en:'cat'},      {k:'cao',pt:'Cão',L:'C',en:'dog'},
  {k:'pato',pt:'Pato',L:'P',en:'duck'},     {k:'peixe',pt:'Peixe',L:'P',en:'fish'},
  {k:'vaca',pt:'Vaca',L:'V',en:'cow'},      {k:'rato',pt:'Rato',L:'R',en:'mouse'},
  {k:'leao',pt:'Leão',L:'L',en:'lion'},     {k:'borboleta',pt:'Borboleta',L:'B',en:'butterfly'},
  {k:'abelha',pt:'Abelha',L:'A',en:'bee'},  {k:'bola',pt:'Bola',L:'B',en:'ball'},
  {k:'casa',pt:'Casa',L:'C',en:'house'},    {k:'carro',pt:'Carro',L:'C',en:'car'},
  {k:'maca',pt:'Maçã',L:'M',en:'apple'},    {k:'banana',pt:'Banana',L:'B',en:'banana'},
  {k:'balao',pt:'Balão',L:'B',en:'balloon'},{k:'coracao',pt:'Coração',L:'C',en:'heart'},
  {k:'tigre',pt:'Tigre',L:'T',en:'tiger'}, {k:'girafa',pt:'Girafa',L:'G',en:'giraffe'},
  {k:'pinguim',pt:'Pinguim',L:'P',en:'penguin'}, {k:'porco',pt:'Porco',L:'P',en:'pig'},
  {k:'sapo',pt:'Sapo',L:'S',en:'frog'}, {k:'foca',pt:'Foca',L:'F',en:'seal'},
  {k:'tubarao',pt:'Tubarão',L:'T',en:'shark'}, {k:'lobo',pt:'Lobo',L:'L',en:'wolf'},
  {k:'morango',pt:'Morango',L:'M',en:'strawberry'}, {k:'limao',pt:'Limão',L:'L',en:'lemon'},
  {k:'gelado',pt:'Gelado',L:'G',en:'ice cream'}, {k:'sino',pt:'Sino',L:'S',en:'bell'},
  {k:'tambor',pt:'Tambor',L:'T',en:'drum'}, {k:'robo',pt:'Robô',L:'R',en:'robot'},
  {k:'rei',pt:'Rei',L:'R',en:'king'}, {k:'bicicleta',pt:'Bicicleta',L:'B',en:'bicycle'},
  {k:'guitarra',pt:'Guitarra',L:'G',en:'guitar'}, {k:'dino',pt:'Dinossauro',L:'D',en:'dinosaur'}
];
const ABC = ['A','B','C','D','E','F','G','L','M','N','O','P','R','S','T','U','V'];

/* =========================================================
   VOZ (PT-PT / Inglês)
   ========================================================= */
const synth = window.speechSynthesis;
let muted = localStorage.getItem('ab.muted')==='1';
let voices = [];
function loadVoices(){ voices = synth ? synth.getVoices() : []; }
loadVoices();
if (synth && synth.onvoiceschanged !== undefined) synth.onvoiceschanged = loadVoices;
/* ---- preferências de voz (escolhidas pelos pais no painel "Som e voz") ---- */
/* as frases já têm ritmos próprios (0.7–0.9); isto só afina. Abaixo de ~0.68 a voz
   sintética arrasta as sílabas e soa MAIS robótica, por isso há um mínimo. */
const SPEEDS={muito:0.88, calma:0.96, normal:1.08};
const voicePref={ uri: localStorage.getItem('ab.voice')||'', speed: localStorage.getItem('ab.speed')||'calma' };
const isPT=v=>{ const l=v.lang.toLowerCase().replace('_','-'); return l==='pt-pt'||/portugal/i.test(v.name); };
const isBR=v=>{ const l=v.lang.toLowerCase().replace('_','-'); return l==='pt-br'||/brasil|brazil/i.test(v.name); };
/* qualidade estimada: vozes "naturais"/neurais e melhoradas soam muito menos mecânicas */
function voiceQuality(v){
  const n=v.name.toLowerCase(); let s=0;
  if(/(natural|neural|online|wavenet|studio)/.test(n)) s+=60;        /* ex.: Microsoft Raquel Online (Natural) */
  if(/(premium|enhanced|melhorada|aprimorada)/.test(n)) s+=45;       /* ex.: Joana (Melhorada) no iPhone */
  if(/(google|siri)/.test(n)) s+=20;
  /* preferência: voz feminina (pedido do produto); masculinas ficam disponíveis no painel */
  if(/(raquel|fernanda|joana|catarina|inês|ines|helena|female|feminina)/.test(n)) s+=25;
  if(/(duarte|cristiano|male|masculina)/.test(n) && !/female/.test(n)) s-=15;
  if(/(compact|espeak|e-speak|pico)/.test(n)) s-=60;                 /* vozes antigas, as mais robóticas */
  if(v.localService===false) s+=8;
  return s;
}
/* escolhe a MELHOR voz: a dos pais (se existir), senão pt-PT de melhor qualidade (evita pt-BR) */
function pickVoice(lang){
  const want = lang.startsWith('pt') ? 'pt' : 'en';
  const cand = voices.filter(v=>v.lang.toLowerCase().startsWith(want));
  if(!cand.length) return null;
  if(want==='pt' && voicePref.uri){ const mine=cand.find(v=>v.voiceURI===voicePref.uri); if(mine) return mine; }
  const score = v=>{
    let s=voiceQuality(v);
    if(want==='pt'){ if(isPT(v)) s+=100; if(isBR(v)) s-=60; }
    else if(v.lang.toLowerCase().includes('en-gb')) s+=40;
    return s;
  };
  return cand.slice().sort((a,b)=>score(b)-score(a))[0];
}
/* texto mais calmo: sem pontos de exclamação (o motor de voz "grita" menos)
   e com pausa natural depois de vírgulas e pontos */
function calmText(t){ return String(t).replace(/!/g,'.').replace(/\s+/g,' ').trim(); }
/* A fala NÃO se auto-cancela: só paramos quando é mesmo para interromper
   (botão, mudança de ecrã, nova escolha). As rondas encadeiam-se por callback,
   por isso nenhuma frase é cortada a meio. */
/* cada interrupção invalida as sequências em curso (não continuam depois de canceladas) */
let speechGen=0;
function stopSpeech(){ speechGen++; try{ synth && synth.cancel(); }catch(e){} }
function speak(text, lang='pt-PT', rate=0.9, onDone, forceVoice){
  if(!text||muted||!synth){ if(onDone) setTimeout(onDone, muted&&text? 500 : 0); return; }
  const t=calmText(text), r=Math.min(1.15, Math.max(0.68, rate*(SPEEDS[voicePref.speed]||0.96)));
  const u=new SpeechSynthesisUtterance(t); const v=forceVoice||pickVoice(lang); if(v) u.voice=v;
  u.lang= v? v.lang : lang; u.rate=r; u.pitch=1.0;
  let done=false; const finish=()=>{ if(done) return; done=true; if(onDone) onDone(); };
  u.onend=finish; u.onerror=finish;
  /* rede de segurança caso os eventos não disparem (alguns browsers); mais lenta = mais tempo */
  setTimeout(finish, (Math.max(1400, t.length*95) + 1200)/r);
  synth.speak(u);
}
function speakSeq(items, onDone){
  let i=0; const gen=speechGen;
  (function next(){
    if(gen!==speechGen) return;
    if(i>=items.length){ if(onDone) onDone(); return; }
    const it=items[i++];
    speak(it.t, it.l||'pt-PT', it.r||0.72, ()=> setTimeout(next, 200));
  })();
}
/* nomes das letras em PT (para a criança ouvir a sua escolha) */
/* grafias fonéticas para o TTS dizer os nomes das letras em pt-PT
   (é aberto = 'é'; e fechado = 'ê'; G = 'gê' [ʒe], não 'guê') */
const LETTER_NAME={A:'á',E:'é',I:'i',O:'ó',U:'u',B:'bê',C:'cê',D:'dê',F:'éfe',G:'gê',
  L:'éle',M:'éme',N:'éne',P:'pê',R:'érre',S:'ésse',T:'tê',V:'vê'};
function sayLetter(l){ return 'letra '+(LETTER_NAME[l]||l); }

/* saco baralhado: cada item sai uma vez por ciclo (máxima variedade) */
function shuffle(a){ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=(Math.random()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]];} return a; }
function makeBag(n){ return {order:[],i:0,n:n}; }
function drawBag(bag){
  if(bag.i>=bag.order.length){
    let arr=shuffle([...Array(bag.n).keys()]);
    if(bag.order.length && arr[0]===bag.order[bag.order.length-1] && bag.n>1){ [arr[0],arr[1]]=[arr[1],arr[0]]; }
    bag.order=arr; bag.i=0;
  }
  return bag.order[bag.i++];
}

/* =========================================================
   PROGRESSO (estrelas guardadas no dispositivo)
   ========================================================= */
const store = {
  get(k,d){ try{ const v=localStorage.getItem('ab.'+k); return v==null? d : JSON.parse(v); }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem('ab.'+k, JSON.stringify(v)); }catch(e){} }
};
const stars = {};                 /* estrelas do perfil ativo (ver usarPerfil) */
const METER_MAX = 5;
const meter = {};
const NO_METER = {maze:1, mem:1};   /* estes jogos já têm o seu próprio fim/prémio */
function renderStars(){
  document.getElementById('star-total').innerText = Object.values(stars).reduce((a,b)=>a+b,0);
}
function renderMeter(g){
  const el=document.querySelector(`[data-meter="${g}"]`); if(!el) return;
  const m=meter[g]||0;
  el.innerHTML=''; for(let i=0;i<METER_MAX;i++){ const s=document.createElement('i'); if(i<m) s.className='on'; s.innerHTML=STAR(i<m); el.appendChild(s); }
}
/* soma uma estrela; devolve true quando completa o medidor (hora do prémio) */
function addStar(g){
  stars[g]=(stars[g]||0)+1; pstore.set('stars',stars); renderStars();
  if(NO_METER[g]) return false;
  meter[g]=(meter[g]||0)+1; renderMeter(g);
  if(meter[g]>=METER_MAX){ meter[g]=0; return true; }
  return false;
}

/* =========================================================
   PAINÉIS
   ========================================================= */
const winSheet=document.getElementById('win');
let winNext=null, winAlt=null;
function showWin({title,text,nextLabel='Outra vez ▶',next,altLabel,alt}){
  document.getElementById('win-title').innerText=title;
  document.getElementById('win-text').innerText=text;
  document.getElementById('win-next').innerText=nextLabel;
  const a=document.getElementById('win-alt'); a.style.display = alt? '' : 'none'; if(altLabel) a.innerText=altLabel;
  winNext=next; winAlt=alt; winSheet.classList.add('show'); burst(40);
}
function hideSheets(){ document.querySelectorAll('.sheet').forEach(s=>s.classList.remove('show')); }
document.getElementById('win-next').addEventListener('click', ()=>{ hideSheets(); stopSpeech(); if(winNext) winNext(); });
document.getElementById('win-alt').addEventListener('click', ()=>{ hideSheets(); stopSpeech(); if(winAlt) winAlt(); });
function showReward(g, then, screen='g-'+g){
  if(!onScreen(screen)) return;
  renderMeter(g);
  showWin({title:'Fantástico!', text:'Ganhaste 5 estrelas! Continua assim.', nextLabel:'Continuar ▶', next:then});
  speak('Fantástico! Ganhaste cinco estrelas!');
}

/* =========================================================
   CELEBRAÇÃO
   ========================================================= */
function burst(n){
  if(settings.calm) n=Math.min(n,6);
  const cols=['#FF6B6B','#FFC93C','#00BFB2','#8E7CFF','#37c26b','#FF7AA8'];
  for(let i=0;i<n;i++){
    const p=document.createElement('div'); p.className='confetti';
    p.style.left=Math.random()*100+'vw'; p.style.background=cols[i%cols.length];
    if(i%3===0) p.style.borderRadius='50%';
    p.style.animation=`fall ${1+Math.random()*1.2}s ${Math.random()*.25}s ease-in forwards`;
    document.body.appendChild(p); setTimeout(()=>p.remove(),2600);
  }
}
function celebrate(){
  const c=document.getElementById('cheer'); c.classList.add('show');
  burst(24);
  setTimeout(()=>c.classList.remove('show'),1200);
}

function onScreen(id){ const el=document.getElementById(id); return !!el && el.classList.contains('active'); }
const rint=(a,b)=>a+((Math.random()*(b-a+1))|0);
const pick=a=>a[(Math.random()*a.length)|0];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* =========================================================
   PERFIS DAS CRIANÇAS E PREFERÊNCIAS
   - Os pais criam um perfil por criança (nome, idade, avatar) e as
     regras de cada uma (tempo diário, jogos visíveis).
   - Cada perfil guarda o seu progresso em chaves próprias: p.<id>.*
   - "Sessão" = perfil que está a jogar. Em modo seguro a sessão só
     termina com o PIN: fechar e abrir a app volta ao mesmo perfil.
   Tudo fica só no dispositivo (localStorage); nada sai do aparelho.
   ========================================================= */
const parental=Object.assign({pin:null, safe:true}, store.get('parental',{}));
const settings=Object.assign({calm:false}, store.get('settings',{}));
const profiles=store.get('profiles',[]);
let P=null, AGE=null;                         /* perfil ativo e a sua idade */
const pstore={
  get(k,d,id=P&&P.id){ return id? store.get('p.'+id+'.'+k,d) : d; },
  set(k,v,id=P&&P.id){ if(id) store.set('p.'+id+'.'+k,v); }
};
const AVATARS=['gato','cao','leao','panda','pinguim','girafa','tigre','foca','sapo','borboleta','dino','robo'];
const AV_BG=['#FFE5E2','#DDF8F5','#ECE8FF','#FFF3D1','#FFE5EF','#E4F1FF','#E4F7D6'];
function newProfile(name='', age=4){
  const id='k'+Date.now().toString(36)+((Math.random()*1e4)|0);
  const used=new Set(profiles.map(x=>x.av)), av=AVATARS.find(a=>!used.has(a))||AVATARS[0];
  return {id, name, age, av, bg:AV_BG[profiles.length%AV_BG.length], limit:0, hidden:{}, showOther:true};
}
function saveProfiles(){ store.set('profiles',profiles); }
function saveParental(){ store.set('parental',parental); }
function saveSettings(){ store.set('settings',settings); applySettings(); }
function applySettings(){ document.body.classList.toggle('calm', !!settings.calm); }
const profileById=id=>profiles.find(x=>x.id===id)||null;
const pname=x=>x&&x.name? x.name : 'Criança';
function usarPerfil(id){
  P=profileById(id); AGE=P? P.age : null;
  store.set('session', P? P.id : null);
  Object.keys(stars).forEach(k=>delete stars[k]); Object.assign(stars, pstore.get('stars',{}));
  Object.keys(meter).forEach(k=>delete meter[k]);
}
function setProfileAge(x,a){
  x.age=a; saveProfiles();
  pstore.set('lvl',{},x.id);            /* níveis voltam ao recomendado para a nova idade */
  if(P&&P.id===x.id) AGE=a;
}
/* migração: antes havia uma só criança (chaves 'age', 'stars', ...) */
(function migrate(){
  const md=store.get('mazeDone',null), ml=store.get('mazeLvl',null);
  if(md){ const m=store.get('lvlDone',{}); m.maze=Object.assign({},md,m.maze||{}); store.set('lvlDone',m); localStorage.removeItem('ab.mazeDone'); }
  if(ml!=null){ const m=store.get('lvl',{}); m.maze=ml; store.set('lvl',m); localStorage.removeItem('ab.mazeLvl'); }
  const oldAge=store.get('age',null);
  if(!profiles.length && oldAge){
    const old=store.get('profile',{}), op=store.get('parental',{});
    const x=newProfile(old.name||'', oldAge);
    if(op.limit) x.limit=op.limit; if(op.hidden) x.hidden=op.hidden; if(op.showOther===false) x.showOther=false;
    profiles.push(x); saveProfiles();
    for(const k of ['stars','lvl','lvlDone','seen','usage','extra']){ const v=store.get(k,null); if(v!=null){ pstore.set(k,v,x.id); localStorage.removeItem('ab.'+k); } }
    if(store.get('mazeSeen',false)){ const sn=pstore.get('seen',{},x.id); sn.maze=1; pstore.set('seen',sn,x.id); }
    ['age','profile','mazeSeen'].forEach(k=>localStorage.removeItem('ab.'+k));
    delete parental.limit; delete parental.hidden; delete parental.showOther; delete parental.lockAge; saveParental();
    store.set('session', x.id);         /* quem já usava a app continua no seu perfil */
  }
  const sid=store.get('session',null);
  if(sid && profileById(sid)) usarPerfil(sid);
})();
/* opções por pergunta conforme a idade (2 anos: só duas, para não frustrar) */
const nOpts=(a=AGE)=> a<=2? 2 : a<=6? 3 : 4;

/* =========================================================
   NÍVEIS (comum a todos os jogos com níveis: labirinto,
   diferenças, sons). Cada jogo recomenda um nível para a idade;
   a criança pode sempre escolher outro.
   ========================================================= */
const LVL_NAMES=['Fácil','Médio','Difícil','Mestre'], LVL_CLS=['easy','mid','hard','master'];
const recLevel=(a=AGE)=> !a||a<=4? 0 : a<=6? 1 : a<=8? 2 : 3;
const Levels={
  rec(id){ const g=typeof gameById==='function'&&gameById(id); return g&&g.rec? g.rec(AGE||4) : recLevel(); },
  cur(id){ const v=pstore.get('lvl',{})[id]; return v==null? this.rec(id) : v; },
  set(id,i){ const m=pstore.get('lvl',{}); m[id]=i; pstore.set('lvl',m); },
  done(id,pid){ return pstore.get('lvlDone',{},pid)[id]||{}; },
  win(id,i){ const m=pstore.get('lvlDone',{}); m[id]=m[id]||{}; m[id][i]=(m[id][i]||0)+1; pstore.set('lvlDone',m); }
};
/* painel genérico "Escolhe o nível" */
let lvlPick=null, lvlClose=null;
function openLevelSheet(id, {title='Escolhe o nível', sub='', mini=null, onPick, onClose=null}){
  const rec=Levels.rec(id), done=Levels.done(id);
  document.getElementById('lvl-title').innerText=title;
  document.getElementById('lvl-sub').innerText=sub;
  document.getElementById('lvl-list').innerHTML=LVL_NAMES.map((n,i)=>`
    <button class="lvl ${LVL_CLS[i]}" data-pick="${i}">
      <div class="mini">${mini? mini(i) : `<span class="mini-n">${i+1}</span>`}</div>${n}
      <span class="st">${'★'.repeat(i+1)}</span>
      ${done[i]? `<span class="done">✓ ${done[i]}</span>` : ''}${i===rec? '<span class="rec">Para ti</span>' : ''}
    </button>`).join('');
  lvlPick=onPick; lvlClose=onClose;
  document.querySelectorAll('#lvl-list [data-pick]').forEach(b=>b.addEventListener('click', ()=>{
    hideSheets(); stopSpeech(); Levels.set(id,+b.dataset.pick); if(lvlPick) lvlPick(+b.dataset.pick);
  }));
  document.getElementById('lvl-sheet').classList.add('show');
  stopSpeech(); speak('Escolhe o nível.');
}
document.getElementById('lvl-sheet').addEventListener('click', e=>{ if(e.target.id==='lvl-sheet'){ hideSheets(); stopSpeech(); if(lvlClose) lvlClose(); } });
