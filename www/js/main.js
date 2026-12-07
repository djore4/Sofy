/* =========================================================
   ARQUITETURA DE UTILIZAÇÃO
   Arranque ─► (1.ª vez) Boas-vindas ─🔒─► PIN + perfis (adulto)
          └─► Quem vai brincar? (perfis) ─► Início da criança ─► Jogo ─► Nível
                                               │
                                               └─🔒─► PIN ─► Área dos pais
                                    (Perfis · Regras · Definições · Progresso)
   - Os pais criam os perfis; a criança escolhe o seu (ou os pais "entregam").
   - Modo seguro: a sessão fica no perfil até um adulto a terminar com o PIN
     (mesmo que a app seja fechada e aberta).
   - A criança só vê os jogos permitidos para si, por categoria.
   - Limite de tempo por criança -> "Hora de descansar" (só os pais desbloqueiam).
   - Botão "voltar" do Android/navegador: fecha painéis e volta ao início.
   ========================================================= */

/* ---------- catálogo ---------- */
const AGES=[2,3,4,5,6,7,8,9,10];
const BANDS=[
  {name:'Pequeninos',     from:2, to:3},
  {name:'Pré-escolar',    from:4, to:5},
  {name:'1.º e 2.º ano',  from:6, to:7},
  {name:'3.º e 4.º ano',  from:8, to:10}
];
const bandOf=a=>BANDS.findIndex(b=>a>=b.from&&a<=b.to);
const CATS=[
  {id:'desc', name:'Descobrir',      ico:'🔎'},
  {id:'pal',  name:'Letras e palavras', ico:'🔤'},
  {id:'num',  name:'Números',        ico:'🔢'},
  {id:'des',  name:'Desafios',       ico:'🧩'}
];
const GAMES=[
  {id:'cores',   cat:'desc', name:'Cores',            desc:'Toca na cor certa',          ages:[2,4],  art:'icoCores',  tint:'#FFE5E2', col:'#e0554f', kind:'quiz'},
  {id:'formas',  cat:'desc', name:'Formas',           desc:'Círculos, estrelas e mais',  ages:[2,4],  art:'icoFormas', tint:'#DDF8F5', col:'#028f86', kind:'quiz'},
  {id:'animais', cat:'desc', name:'Quem faz?',        desc:'Os sons dos animais',        ages:[2,4],  art:'vaca',      tint:'#E4F7D6', col:'#3f9a45', kind:'quiz'},
  {id:'sons',    cat:'desc', name:'De onde vem o som?', desc:'Ouve e encontra na imagem', ages:[2,10], art:'tambor',    tint:'#E4F1FF', col:'#2270bd', screen:'g-sons', enter:()=>enterSons(), levels:true, isNew:true,
     rec:a=> a<=3? 0 : a<=5? 1 : a<=7? 2 : 3},
  {id:'syl',     cat:'pal',  name:'Sílabas',          desc:'Junta letras e ouve',        ages:[3,6],  art:'icoSyl',    tint:'#DDF8F5', col:'#028f86', screen:'g-syl', enter:()=>setTimeout(randomCon,350)},
  {id:'let',     cat:'pal',  name:'Primeiras Letras', desc:'Com que letra começa?',      ages:[3,6],  art:'icoLet',    tint:'#FFE5E2', col:'#e0554f', screen:'g-let', enter:()=>{ renderMeter('let'); newLetterRound(); }},
  {id:'eng',     cat:'pal',  name:'Inglês',           desc:'Aprende palavras novas',     ages:[3,8],  art:'icoEng',    tint:'#ECE8FF', col:'#6b5ad1', screen:'g-eng', enter:()=>{ renderMeter('eng'); newEnglishRound(); }},
  {id:'ler',     cat:'pal',  name:'Ler Palavras',     desc:'Qual é a palavra?',          ages:[5,7],  art:'livro',     tint:'#E4F1FF', col:'#2270bd', kind:'quiz'},
  {id:'orto',    cat:'pal',  name:'Ortografia',       desc:'Como se escreve?',           ages:[7,10], art:'icoOrto',   tint:'#FFE5E2', col:'#e0554f', kind:'quiz'},
  {id:'contar',  cat:'num',  name:'Contar',           desc:'Quantos são?',               ages:[3,6],  art:'icoContar', tint:'#FFF3D1', col:'#c98a00', kind:'quiz'},
  {id:'seq',     cat:'num',  name:'Sequências',       desc:'O que vem a seguir?',        ages:[4,9],  art:'icoSeq',    tint:'#FFE5EF', col:'#d9548a', kind:'quiz'},
  {id:'contas',  cat:'num',  name:'Contas',           desc:'Somar e subtrair',           ages:[6,10], art:'icoContas', tint:'#DDF8F5', col:'#028f86', kind:'quiz'},
  {id:'horas',   cat:'num',  name:'Relógio',          desc:'Que horas são?',             ages:[6,9],  art:'icoHoras',  tint:'#FFF3D1', col:'#c98a00', kind:'quiz'},
  {id:'tab',     cat:'num',  name:'Tabuada',          desc:'Multiplicar e dividir',      ages:[7,10], art:'icoTab',    tint:'#ECE8FF', col:'#6b5ad1', kind:'quiz'},
  {id:'mem',     cat:'des',  name:'Memória',          desc:'Encontra os pares',          ages:[3,10], art:'icoMem',    tint:'#ECE8FF', col:'#6b5ad1', kind:'mem'},
  {id:'diff',    cat:'des',  name:'Diferenças',       desc:'Descobre o que mudou',       ages:[3,10], art:'icoDiff',   tint:'#FFE5EF', col:'#d9548a', screen:'g-diff', enter:()=>enterDiff(), levels:true, isNew:true},
  {id:'maze',    cat:'des',  name:'Labirinto',        desc:'Leva o caracol ao sol',      ages:[3,10], art:'icoMaze',   tint:'#FFF3D1', col:'#c98a00', screen:'g-maze', enter:()=>enterMaze(), levels:true}
];
const gameById=id=>GAMES.find(g=>g.id===id);
const fitsAge=g=>AGE>=g.ages[0]&&AGE<=g.ages[1];
const allowed=g=>!(P&&P.hidden[g.id]);
Object.assign(NO_METER,{diff:1, sons:1});

/* "Novo" nos jogos ainda não abertos */
const isSeen=id=>!!pstore.get('seen',{})[id];
function markSeen(id){ const m=pstore.get('seen',{}); if(!m[id]){ m[id]=1; pstore.set('seen',m); } }

/* ---------- navegação ---------- */
function showScreen(id){
  stopSpeech(); hideSheets();
  document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if(id==='menu') renderMenu();
  if(id==='who') renderLogin();
  if(id!=='menu' && id!=='start') pushNav();
}
/* histórico: um único passo "para dentro", para o botão voltar trazer ao menu */
function pushNav(){ if(!(history.state&&history.state.deep)) try{ history.pushState({deep:1},''); }catch(e){} }
window.addEventListener('popstate', ()=>{
  if(document.querySelector('.sheet.show')){ hideSheets(); stopSpeech(); pushNav(); return; }
  const cur=document.querySelector('.screen.active');
  if(!cur || cur.id==='menu' || cur.id==='start') return;
  if(cur.id==='rest'){ pushNav(); return; }                     /* da pausa não se foge com o "voltar" */
  if(cur.id==='parents'){ leaveParents(); return; }
  if(cur.id==='who' || cur.id==='welcome'){ showScreen('start'); return; }
  showScreen('menu');
});
function goHome(){
  if(history.state&&history.state.deep){ history.back(); return; }
  showScreen('menu');
}
document.querySelectorAll('[data-home]').forEach(b=>b.addEventListener('click', goHome));
document.querySelectorAll('[data-parents]').forEach(b=>b.addEventListener('click', ()=>openParents()));

function openGame(id){
  const g=gameById(id);
  if(limitLeftSec()<=0) return goRest();
  if(g.screen){ showScreen(g.screen); if(g.enter) g.enter(); return; }
  if(g.kind==='quiz'){ showScreen('g-quiz'); startQuiz(id); return; }
  if(g.kind==='mem'){ showScreen('g-mem'); startMem(); }
}

/* ---------- início da criança ---------- */
let menuCat='all';
function cardHTML(g){
  const n=stars[g.id]||0, isNew=(g.isNew||g.id==='maze') && !isSeen(g.id);
  return `<button class="card" data-game="${g.id}" style="--tint:${g.tint}">
    ${isNew? '<span class="badge new">Novo</span>' : ''}${n? `<span class="badge">★ ${n}</span>` : ''}
    <div class="art">${art(g.art)}</div>
    <div class="name" style="color:${g.col}">${g.name}</div><div class="desc">${g.desc}</div>
    <span class="ages-tag">${g.levels? '4 níveis · ' : ''}${g.ages[0]}–${g.ages[1]} anos</span></button>`;
}
function renderMenu(){
  if(!P) return;
  const mine=GAMES.filter(g=>allowed(g)&&fitsAge(g));
  const rest=P.showOther? GAMES.filter(g=>allowed(g)&&!fitsAge(g)) : [];
  const cats=CATS.filter(c=>mine.some(g=>g.cat===c.id));
  if(menuCat!=='all' && !cats.some(c=>c.id===menuCat)) menuCat='all';
  /* separadores por categoria (só aparecem se houver mais de uma) */
  document.getElementById('cats').innerHTML = cats.length>1
    ? `<button data-cat="all" class="${menuCat==='all'?'on':''}">⭐ Todos</button>`+cats.map(c=>`<button data-cat="${c.id}" class="${menuCat===c.id?'on':''}">${c.ico} ${c.name}</button>`).join('')
    : '';
  const shown=cats.filter(c=>menuCat==='all'||c.id===menuCat);
  document.getElementById('cards').innerHTML = mine.length
    ? shown.map(c=>`<h2 class="cat-h">${c.ico} ${c.name}</h2><div class="cards">${mine.filter(g=>g.cat===c.id).map(cardHTML).join('')}</div>`).join('')
    : '<p class="empty">Os pais ainda não escolheram jogos para esta idade. 🔒</p>';
  document.getElementById('cards-more').innerHTML=rest.map(cardHTML).join('');
  document.getElementById('more-btn').style.display = rest.length? '' : 'none';
  if(!rest.length) document.getElementById('more-wrap').classList.remove('show');
  document.getElementById('age-label').innerText=AGE+' anos';
  const av=document.getElementById('me-av'); av.innerHTML=art(P.av); av.style.background=P.bg;
  document.getElementById('hello').innerText = `Olá, ${pname(P)}! 👋`;
  document.getElementById('menu-title').innerText='Jogos para '+AGE+' anos';
  document.getElementById('menu-sub').innerText=BANDS[bandOf(AGE)].name;
  document.querySelectorAll('#menu [data-game]').forEach(c=>c.addEventListener('click', ()=>openGame(c.dataset.game)));
  document.querySelectorAll('#cats [data-cat]').forEach(b=>b.addEventListener('click', ()=>{ menuCat=b.dataset.cat; renderMenu(); }));
  renderStars(); renderSound();
}
document.getElementById('more-btn').addEventListener('click', ()=>{
  const w=document.getElementById('more-wrap'), on=!w.classList.contains('show');
  w.classList.toggle('show',on); document.getElementById('more-btn').innerText = on? 'Esconder ▴' : 'Ver jogos de outras idades ▾';
});

/* som: a criança pode ligar/desligar; voz e ritmo estão nas Definições dos pais */
const soundBtn=document.getElementById('sound-btn');
function renderSound(){ soundBtn.innerText = muted? '🔇' : '🔊'; }
function setMuted(m){ muted=m; localStorage.setItem('ab.muted', m?'1':'0'); stopSpeech(); renderSound(); }
soundBtn.addEventListener('click', ()=>{ setMuted(!muted); if(!muted) speak('Som ligado.'); });

/* ---------- login: "Quem vai brincar?" ---------- */
function renderLogin(){
  const box=document.getElementById('who-list');
  box.innerHTML=profiles.map(x=>{ const out=limitLeftSec(x)<=0;
    return `<button class="who-card${out?' out':''}" data-login="${x.id}" style="--tint:${x.bg}">
      <span class="av big" style="background:${x.bg}">${art(x.av)}</span><b>${esc(pname(x))}</b><small>${out? 'A descansar 🌙' : x.age+' anos'}</small></button>`; }).join('');
  box.querySelectorAll('[data-login]').forEach(b=>b.addEventListener('click', ()=>{
    usarPerfil(b.dataset.login);
    if(limitLeftSec()<=0) return goRest();
    showScreen('menu'); speak(`Olá, ${pname(P)}! Escolhe um jogo.`);
  }));
  setTimeout(()=>{ if(onScreen('who')) speak('Quem vai brincar?'); }, 300);
}
/* trocar de criança: em modo seguro só com o PIN */
document.getElementById('me-btn').addEventListener('click', ()=>{
  const out=()=>{ usarPerfil(null); showScreen(profiles.length? 'who' : 'welcome'); };
  if(parental.safe) openGate(out); else out();
});
document.getElementById('welcome-go').addEventListener('click', ()=>openParents('kids'));

/* ---------- arranque ---------- */
document.querySelectorAll('[data-art]').forEach(el=>{ el.innerHTML = art(el.dataset.art); });
document.querySelectorAll('[data-logo]').forEach(el=>{ el.innerHTML = uniq(LOGO); });
document.querySelectorAll('[data-ico]').forEach(el=>{ el.innerHTML = UI[el.dataset.ico]; });
document.querySelectorAll('[data-star]').forEach(el=>{ el.style.cssText='width:22px;height:22px;display:inline-block'; el.innerHTML = STAR(true); });
let greeted=false;
document.getElementById('start-btn').addEventListener('click', ()=>{
  Sfx.ensure();
  if(!profiles.length) return showScreen('welcome');
  if(!P) return showScreen('who');                    /* sem sessão ativa: login */
  if(limitLeftSec()<=0) return goRest();
  showScreen('menu');
  if(!greeted){ greeted=true; speak(`Olá, ${pname(P)}! Escolhe um jogo.`); }
});
applySettings(); renderSound(); renderStars();

/* ---------- app instalável + offline ---------- */
let installEvt=null;
window.addEventListener('beforeinstallprompt', e=>{ e.preventDefault(); installEvt=e; document.getElementById('install-btn').classList.add('show'); });
document.getElementById('install-btn').addEventListener('click', async ()=>{
  if(!installEvt) return; installEvt.prompt(); try{ await installEvt.userChoice; }catch(e){}
  installEvt=null; document.getElementById('install-btn').classList.remove('show');
});
if('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && !window.Capacitor){
  window.addEventListener('load', ()=>{ navigator.serviceWorker.register('sw.js').catch(()=>{}); });
}
