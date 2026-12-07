/* =========================================================
   ÁREA DOS PAIS
   - Porta com PIN de 4 dígitos (criado no 1.º acesso).
     Esqueci-me do PIN -> conta de adulto (2 algarismos x 2 algarismos)
     para criar um novo. Uma conta simples não chega: a app tem
     tabuada, portanto as crianças mais velhas resolvê-la-iam.
   - Perfis: criar/editar/eliminar crianças, "entregar" o dispositivo
     a uma criança, modo seguro (sessão presa ao perfil).
   - Regras (por criança): tempo diário, jogos visíveis.
   - Definições (globais): PIN, som e voz, animações.
   - Progresso (por criança): tempo dos últimos 7 dias, estrelas e níveis.
   ========================================================= */

/* ---------- tempo de jogo (conta só com a app visível e fora da área dos pais) ---------- */
const today=()=>{ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const usageOf=(id=P&&P.id)=>pstore.get('usage',{},id);
function usedSec(day=today(), id){ return usageOf(id)[day]||0; }
function extraMin(id=P&&P.id){ const e=pstore.get('extra',null,id); return e&&e.day===today()? e.min : 0; }
function limitLeftSec(x=P){ return x&&x.limit? (x.limit+extraMin(x.id))*60 - usedSec(today(),x.id) : Infinity; }
const UNTIMED={start:1, parents:1, rest:1, who:1, welcome:1};
let tickLast=Date.now();
setInterval(()=>{
  const now=Date.now(), dt=Math.min(30,(now-tickLast)/1000); tickLast=now;
  const cur=document.querySelector('.screen.active');
  if(!P || document.visibilityState!=='visible' || !cur || UNTIMED[cur.id]) return;
  const u=usageOf(), d=today(); u[d]=(u[d]||0)+dt;
  const keys=Object.keys(u).sort(); while(keys.length>21) delete u[keys.shift()];   /* só 3 semanas */
  pstore.set('usage',u);
  checkLimit();
}, 5000);
document.addEventListener('visibilitychange', ()=>{ tickLast=Date.now(); });
let warned5=false;
function checkLimit(){
  const left=limitLeftSec();
  if(left===Infinity) return;
  const cur=document.querySelector('.screen.active');
  if(left<=0){ if(cur && !UNTIMED[cur.id]) goRest(); return; }
  if(left<=300 && !warned5){ warned5=true; stopSpeech(); speak('Faltam cinco minutos para descansar.'); }
  if(left>300) warned5=false;
}
function goRest(){
  const n=P&&P.name? ', '+P.name : '';
  document.getElementById('rest-text').innerText=`Já brincaste muito hoje${n}. Amanhã há mais! 🌙`;
  showScreen('rest'); speak('Hora de descansar! Já brincaste muito hoje. Amanhã há mais.');
}

/* ---------- porta dos pais ---------- */
let gateMode='enter', gateBuf='', gateFirst='', gateNext=null, gateAns=null;
const keypad=document.getElementById('keypad');
keypad.innerHTML=[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''? '<span></span>' : `<button data-k="${k}">${k}</button>`).join('');
function openGate(then){
  gateNext=then; gateBuf=''; gateFirst='';
  gateMode= parental.pin? 'enter' : 'challenge';
  renderGate(); document.getElementById('gate').classList.add('show');
}
function newChallenge(){ const a=rint(13,29), b=rint(12,19); gateAns=String(a*b); return `${a} × ${b} = ?`; }
function renderGate(msg){
  const T={enter:['Só para adultos','Escreve o PIN dos pais.'],
    challenge:['Só para adultos', parental.pin? 'Para criar um PIN novo, resolve esta conta:' : 'Para entrar, resolve esta conta:'],
    create:['Cria um PIN','Escolhe 4 números para proteger a área dos pais.'],
    confirm:['Confirma o PIN','Escreve o mesmo PIN outra vez.']}[gateMode];
  document.getElementById('gate-title').innerText=T[0];
  document.getElementById('gate-text').innerText=msg||T[1];
  const q=document.getElementById('gate-q');
  if(gateMode==='challenge'){ if(!gateAns||!q.dataset.on) q.innerText=newChallenge(); q.dataset.on='1'; q.style.display=''; }
  else { q.style.display='none'; q.dataset.on=''; }
  const len= gateMode==='challenge'? gateAns.length : 4;
  document.getElementById('pin-dots').innerHTML=Array.from({length:len},(_,i)=>`<i class="${i<gateBuf.length?'on':''}"></i>`).join('');
  document.getElementById('gate-forgot').style.display= gateMode==='enter'? '' : 'none';
}
function gateFail(msg){
  const d=document.getElementById('pin-dots'); d.classList.add('shake'); setTimeout(()=>d.classList.remove('shake'),450);
  gateBuf=''; renderGate(msg);
}
function gateDone(){ hideSheets(); const f=gateNext; gateNext=null; if(f) f(); }
keypad.addEventListener('click', e=>{
  const b=e.target.closest('button'); if(!b) return;
  const k=b.dataset.k;
  if(k==='⌫'){ gateBuf=gateBuf.slice(0,-1); renderGate(); return; }
  const len= gateMode==='challenge'? gateAns.length : 4;
  if(gateBuf.length>=len) return;
  gateBuf+=k; renderGate();
  if(gateBuf.length<len) return;
  setTimeout(()=>{
    if(gateMode==='enter'){ gateBuf===parental.pin? gateDone() : gateFail('PIN errado. Tenta outra vez.'); return; }
    if(gateMode==='challenge'){
      if(gateBuf!==gateAns){ document.getElementById('gate-q').dataset.on=''; gateFail('Não está certo. Experimenta esta:'); return; }
      gateMode='create'; gateBuf=''; renderGate(); return;
    }
    if(gateMode==='create'){ gateFirst=gateBuf; gateMode='confirm'; gateBuf=''; renderGate(); return; }
    if(gateMode==='confirm'){
      if(gateBuf!==gateFirst){ gateMode='create'; gateFail('Os PIN não coincidem. Começa outra vez.'); return; }
      parental.pin=gateBuf; saveParental(); gateDone();
    }
  }, 160);
});
document.getElementById('gate-cancel').addEventListener('click', ()=>{ hideSheets(); gateNext=null; });
document.getElementById('gate-forgot').addEventListener('click', ()=>{ gateMode='challenge'; gateBuf=''; document.getElementById('gate-q').dataset.on=''; renderGate(); });
document.getElementById('gate').addEventListener('click', e=>{ if(e.target.id==='gate'){ hideSheets(); gateNext=null; } });

/* ---------- confirmação genérica ---------- */
let confirmYes=null;
function askConfirm(title,text,yesLabel,onYes){
  document.getElementById('confirm-title').innerText=title;
  document.getElementById('confirm-text').innerText=text;
  document.getElementById('confirm-yes').innerText=yesLabel;
  confirmYes=onYes; document.getElementById('confirm').classList.add('show');
}
document.getElementById('confirm-no').addEventListener('click', hideSheets);
document.getElementById('confirm-yes').addEventListener('click', ()=>{ hideSheets(); if(confirmYes) confirmYes(); });

/* ---------- ecrã da área dos pais ---------- */
let editId=null;                                   /* criança cujas regras/progresso se estão a ver */
function openParents(tab){
  stopSpeech();
  openGate(()=>{ showScreen('parents'); setTab(tab||'kids'); if(!profiles.length) openKidEditor(null); });
}
/* sair da área dos pais: volta à criança que está a jogar, ou ao login */
function leaveParents(){
  if(P){ if(limitLeftSec()<=0) return goRest(); return showScreen('menu'); }
  showScreen(profiles.length? 'who' : 'welcome');
}
document.getElementById('p-back').addEventListener('click', leaveParents);
function setTab(t){
  document.querySelectorAll('.tabs [data-tab]').forEach(b=>b.classList.toggle('on', b.dataset.tab===t));
  ['kids','ctrl','set','prog'].forEach(x=>document.getElementById('tab-'+x).hidden = x!==t);
  if(!profileById(editId)) editId= P? P.id : profiles[0]&&profiles[0].id;
  ({kids:renderKids, ctrl:renderCtrl, set:renderSet, prog:renderProg})[t]();
  document.getElementById('parents').scrollTop=0;
}
document.querySelectorAll('.tabs [data-tab]').forEach(b=>b.addEventListener('click', ()=>setTab(b.dataset.tab)));
const fmtMin=s=>{ const m=Math.round(s/60); return m<60? m+' min' : Math.floor(m/60)+' h '+String(m%60).padStart(2,'0'); };
const avHTML=(x,cls='av')=>`<span class="${cls}" style="background:${x.bg}">${art(x.av)}</span>`;
/* seletor de criança no topo de Regras e Progresso */
function renderWho(boxId, then){
  const box=document.getElementById(boxId);
  box.innerHTML = profiles.length>1? profiles.map(x=>`<button data-pid="${x.id}" class="${x.id===editId?'on':''}">${avHTML(x,'av sm')}${esc(pname(x))}</button>`).join('') : '';
  box.querySelectorAll('[data-pid]').forEach(b=>b.addEventListener('click', ()=>{ editId=b.dataset.pid; then(); }));
}
const noKids='<div class="box"><p class="note">Ainda não há perfis. Cria um no separador <b>Perfis</b>.</p></div>';

/* Perfis */
let kidDraft=null;
function renderKids(){
  const list=document.getElementById('kid-list');
  list.innerHTML = profiles.map(x=>`<div class="kid">
      ${avHTML(x)}<span class="kn">${esc(pname(x))}<small>${x.age} anos${x.limit? ' · '+x.limit+' min/dia' : ''}${P&&P.id===x.id? ' · <b class="live">a jogar agora</b>' : ''}</small></span>
      <button class="btn ghost small" data-kedit="${x.id}">Editar</button>
      <button class="btn primary small" data-kgo="${x.id}">▶ Entregar</button></div>`).join('')
    || '<p class="note">Ainda não há perfis.</p>';
  list.querySelectorAll('[data-kedit]').forEach(b=>b.addEventListener('click', ()=>openKidEditor(b.dataset.kedit)));
  list.querySelectorAll('[data-kgo]').forEach(b=>b.addEventListener('click', ()=>handTo(b.dataset.kgo)));
  if(P) list.insertAdjacentHTML('beforeend','<button class="btn ghost small" id="kid-end">Terminar sessão (voltar ao "Quem vai brincar?")</button>');
  const end=document.getElementById('kid-end'); if(end) end.addEventListener('click', ()=>{ usarPerfil(null); showScreen('who'); });
  document.getElementById('opt-safe').checked=!!parental.safe;
}
/* entregar o dispositivo a uma criança: abre já o perfil dela */
function handTo(id){
  usarPerfil(id);
  if(limitLeftSec()<=0) return goRest();
  showScreen('menu'); speak(`Olá, ${pname(P)}! Escolhe um jogo.`);
}
function openKidEditor(id){
  const x=profileById(id);
  kidDraft= x? {...x} : newProfile('', 4);
  kidDraft.isNew=!x;
  document.getElementById('kid-edit').hidden=false;
  document.getElementById('kid-edit-title').innerText= x? 'Editar perfil' : 'Novo perfil';
  document.getElementById('kid-name').value=kidDraft.name;
  document.getElementById('kid-del').style.display = x? '' : 'none';
  document.getElementById('kid-reset').style.display = x? '' : 'none';
  renderKidDraft();
  document.getElementById('kid-edit').scrollIntoView({block:'start'});
}
function renderKidDraft(){
  document.getElementById('kid-ages').innerHTML=AGES.map(a=>`<button class="age-btn mini band${bandOf(a)}${a===kidDraft.age?' sel':''}" data-ka="${a}">${a}</button>`).join('');
  document.getElementById('kid-avs').innerHTML=AVATARS.map(a=>`<button class="avpick${a===kidDraft.av?' sel':''}" data-kv="${a}" style="background:${kidDraft.bg}">${art(a)}</button>`).join('');
  document.querySelectorAll('[data-ka]').forEach(b=>b.addEventListener('click', ()=>{ kidDraft.age=+b.dataset.ka; renderKidDraft(); }));
  document.querySelectorAll('[data-kv]').forEach(b=>b.addEventListener('click', ()=>{ kidDraft.av=b.dataset.kv; renderKidDraft(); }));
}
document.getElementById('kid-add').addEventListener('click', ()=>openKidEditor(null));
document.getElementById('kid-cancel').addEventListener('click', ()=>{ document.getElementById('kid-edit').hidden=true; kidDraft=null; });
document.getElementById('kid-name').addEventListener('input', e=>{ if(kidDraft) kidDraft.name=e.target.value; });
document.getElementById('kid-save').addEventListener('click', ()=>{
  const name=kidDraft.name.trim().slice(0,20);
  if(!name){ const f=document.getElementById('kid-name'); f.focus(); f.classList.add('shake'); setTimeout(()=>f.classList.remove('shake'),450); return; }
  const isNew=kidDraft.isNew; delete kidDraft.isNew; kidDraft.name=name;
  if(isNew) profiles.push(kidDraft);
  else { const x=profileById(kidDraft.id), ageChanged=x.age!==kidDraft.age; Object.assign(x,{name,av:kidDraft.av}); if(ageChanged) setProfileAge(x,kidDraft.age); }
  saveProfiles(); editId=kidDraft.id; kidDraft=null;
  document.getElementById('kid-edit').hidden=true; renderKids();
});
document.getElementById('kid-reset').addEventListener('click', ()=>{ const x=profileById(kidDraft&&kidDraft.id); if(!x) return;
  askConfirm('Apagar progresso?', `Apaga as estrelas e os níveis de ${pname(x)}. O perfil e as regras mantêm-se.`, 'Apagar', ()=>{
    ['stars','lvl','lvlDone'].forEach(k=>pstore.set(k,{},x.id));
    if(P&&P.id===x.id){ usarPerfil(x.id); renderStars(); }
  }); });
document.getElementById('kid-del').addEventListener('click', ()=>{ const x=profileById(kidDraft&&kidDraft.id); if(!x) return;
  askConfirm('Eliminar perfil?', `O perfil de ${pname(x)} e todo o seu progresso são apagados deste dispositivo.`, 'Eliminar', ()=>{
    profiles.splice(profiles.indexOf(x),1); saveProfiles();
    Object.keys(localStorage).filter(k=>k.startsWith('ab.p.'+x.id+'.')).forEach(k=>localStorage.removeItem(k));
    if(P&&P.id===x.id) usarPerfil(null);
    kidDraft=null; document.getElementById('kid-edit').hidden=true; renderKids();
  }); });
document.getElementById('opt-safe').addEventListener('change', e=>{ parental.safe=e.target.checked; saveParental(); });

/* Regras (por criança) */
function renderCtrl(){
  const x=profileById(editId), body=document.getElementById('tab-ctrl');
  body.querySelectorAll('.box').forEach(b=>b.hidden=!x);
  body.querySelector('.nokids')?.remove();
  if(!x){ body.insertAdjacentHTML('beforeend', noKids.replace('class="box"','class="box nokids"')); return; }
  renderWho('ctrl-who', renderCtrl);
  document.querySelectorAll('#limit-seg button').forEach(b=>b.classList.toggle('on', +b.dataset.min===x.limit));
  const used=usedSec(today(),x.id), ex=extraMin(x.id);
  document.getElementById('limit-note').innerText = (profiles.length>1? pname(x)+' — ' : '') + (x.limit
    ? `hoje: ${fmtMin(used)} de ${x.limit+ex} min${ex? ` (inclui +${ex} extra)` : ''}. Aviso aos 5 minutos do fim; depois aparece o ecrã de descanso.`
    : `hoje: ${fmtMin(used)}. Sem limite definido.`);
  document.getElementById('limit-extra').style.display = x.limit? '' : 'none';
  document.getElementById('opt-other').checked=x.showOther;
  document.getElementById('game-toggles').innerHTML=CATS.map(c=>`<div class="tg-cat">${c.name}</div>`+
    GAMES.filter(g=>g.cat===c.id).map(g=>`<label class="sw game"><span><span class="gi">${art(g.art)}</span>${g.name}<small>${g.ages[0]}–${g.ages[1]} anos${x.age>=g.ages[0]&&x.age<=g.ages[1]? ' · da idade' : ''}</small></span>
      <input type="checkbox" data-gt="${g.id}" ${x.hidden[g.id]?'':'checked'}><i></i></label>`).join('')).join('');
  document.querySelectorAll('[data-gt]').forEach(i=>i.addEventListener('change', ()=>{
    if(i.checked) delete x.hidden[i.dataset.gt]; else x.hidden[i.dataset.gt]=1; saveProfiles();
  }));
}
const ctrlKid=()=>profileById(editId);
document.querySelectorAll('#limit-seg button').forEach(b=>b.addEventListener('click', ()=>{ const x=ctrlKid(); if(!x) return; x.limit=+b.dataset.min; saveProfiles(); renderCtrl(); }));
document.getElementById('limit-extra').addEventListener('click', ()=>{ const x=ctrlKid(); if(!x) return; pstore.set('extra',{day:today(), min:extraMin(x.id)+15},x.id); renderCtrl(); });
document.getElementById('opt-other').addEventListener('change', e=>{ const x=ctrlKid(); if(!x) return; x.showOther=e.target.checked; saveProfiles(); });

/* Definições (globais) */
document.getElementById('pin-change').addEventListener('click', ()=>{
  gateNext=()=>{ setTab('set'); }; gateMode='create'; gateBuf=''; renderGate(); document.getElementById('gate').classList.add('show');
});
function renderSet(){
  document.getElementById('opt-calm').checked=!!settings.calm;
  renderVoiceList();
}
document.getElementById('opt-calm').addEventListener('change', e=>{ settings.calm=e.target.checked; saveSettings(); });

/* Som e voz */
const SAMPLE='Olá. Eu vou brincar contigo e ajudar-te a aprender. Vamos começar?';
/* nomes legíveis: "Microsoft Raquel Online (Natural) - Portuguese (Portugal)" -> "Raquel" */
function voiceLabel(v){ return esc(v.name.replace(/^(Microsoft|Google|Apple)\s+/i,'').replace(/\s*-\s*(Portuguese|Português).*$/i,'').replace(/\s*Online\s*\(Natural\)/i,'')) || esc(v.name); }
function renderVoiceList(){
  document.getElementById('mute-toggle').innerText = muted? 'Desligado' : 'Ligado';
  document.querySelectorAll('#speed-seg button').forEach(b=>b.classList.toggle('on', b.dataset.speed===voicePref.speed));
  loadVoices();
  const list=voices.filter(v=>v.lang.toLowerCase().startsWith('pt'))
    .sort((a,b)=>(isPT(b)-isPT(a)) || (voiceQuality(b)-voiceQuality(a)));
  const cur=pickVoice('pt-PT'), box=document.getElementById('voice-list');
  if(!list.length){ box.innerHTML='<p class="note">Este dispositivo não tem nenhuma voz em português. Vejam as instruções abaixo.</p>'; document.getElementById('voice-tip').open=true; return; }
  box.innerHTML=list.map((v,i)=>`<button class="vrow${cur&&v.voiceURI===cur.voiceURI?' on':''}" data-i="${i}">
      <span class="vn">${voiceLabel(v)}<small>${v.localService===false?'Na Internet':'No dispositivo'}</small></span>
      ${voiceQuality(v)>=40?'<span class="tag q">Natural</span>':''}
      <span class="tag ${isPT(v)?'pt':'br'}">${isPT(v)?'Portugal':isBR(v)?'Brasil':esc(v.lang)}</span><span class="play">▶</span></button>`).join('');
  box.querySelectorAll('.vrow').forEach(r=>r.addEventListener('click',()=>{
    const v=list[+r.dataset.i]; voicePref.uri=v.voiceURI; localStorage.setItem('ab.voice',v.voiceURI);
    box.querySelectorAll('.vrow').forEach(x=>x.classList.toggle('on',x===r));
    if(muted) return; stopSpeech(); speak(SAMPLE,'pt-PT',0.9,null,v);
  }));
  if(!list.some(isPT)) document.getElementById('voice-tip').open=true;
}
document.getElementById('mute-toggle').addEventListener('click', ()=>{ setMuted(!muted); renderVoiceList(); if(!muted) speak('Som ligado.'); });
document.querySelectorAll('#speed-seg button').forEach(b=>b.addEventListener('click', ()=>{
  voicePref.speed=b.dataset.speed; localStorage.setItem('ab.speed',voicePref.speed); renderVoiceList(); stopSpeech(); speak(SAMPLE);
}));
if(synth && synth.addEventListener) synth.addEventListener('voiceschanged', ()=>{ if(onScreen('parents') && !document.getElementById('tab-set').hidden) renderVoiceList(); });

/* Progresso (por criança) */
function renderProg(){
  const x=profileById(editId), body=document.getElementById('tab-prog');
  body.querySelectorAll('.box').forEach(b=>b.hidden=!x);
  body.querySelector('.nokids')?.remove();
  if(!x){ body.insertAdjacentHTML('beforeend', noKids.replace('class="box"','class="box nokids"')); return; }
  renderWho('prog-who', renderProg);
  const u=usageOf(x.id), days=[], wd=['dom','seg','ter','qua','qui','sex','sáb'];
  for(let i=6;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i);
    const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    days.push({k, l: i===0? 'hoje' : wd[d.getDay()], s:u[k]||0}); }
  const max=Math.max(600, ...days.map(d=>d.s)), lim=x.limit*60;
  document.getElementById('time-bars').innerHTML=days.map(d=>`<div class="bar"><b style="height:${Math.round(d.s/max*100)}%" class="${lim&&d.s>=lim?'over':''}"></b><small>${d.l}</small><em>${Math.round(d.s/60)}</em></div>`).join('');
  const tot=days.reduce((a,d)=>a+d.s,0);
  document.getElementById('time-note').innerText=`${pname(x)} — últimos 7 dias: ${fmtMin(tot)} (média de ${fmtMin(tot/7)} por dia). Valores em minutos${lim? '; a vermelho, os dias em que se atingiu o limite' : ''}.`;
  const st=pstore.get('stars',{},x.id), done=pstore.get('lvlDone',{},x.id);
  const rows=GAMES.map(g=>({g, n:st[g.id]||0, lv:done[g.id]||null})).sort((a,b)=>b.n-a.n);
  document.getElementById('prog-list').innerHTML=rows.map(({g,n,lv})=>`<div class="prow${n?'':' zero'}">
      <span class="gi">${art(g.art)}</span><span class="pn">${g.name}<small>${lv? LVL_NAMES.map((y,i)=>lv[i]? `${y} ✓${lv[i]}` : '').filter(Boolean).join(' · ') : (n? '' : 'Ainda não jogado')}</small></span>
      <span class="ps">★ ${n}</span></div>`).join('');
}
