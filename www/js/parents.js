/* =========================================================
   ÁREA DOS PAIS
   - Porta com PIN de 4 dígitos (criado no 1.º acesso).
     Esqueci-me do PIN -> conta de adulto (2 algarismos x 2 algarismos)
     para criar um novo. Uma conta simples não chega: a app tem
     tabuada, portanto as crianças mais velhas resolvê-la-iam.
   - Controlos: tempo diário, idade bloqueada, jogos visíveis.
   - Definições: perfil, som e voz, animações, apagar progresso.
   - Progresso: tempo dos últimos 7 dias e estrelas/níveis por jogo.
   ========================================================= */

/* ---------- tempo de jogo (conta só com a app visível e fora da área dos pais) ---------- */
const today=()=>{ const d=new Date(); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); };
const usage=store.get('usage',{});
function usedSec(day=today()){ return usage[day]||0; }
function extraMin(){ const e=store.get('extra',null); return e&&e.day===today()? e.min : 0; }
function limitLeftSec(){ return parental.limit? (parental.limit+extraMin())*60 - usedSec() : Infinity; }
const UNTIMED={start:1, parents:1, rest:1, age:1};
let tickLast=Date.now();
setInterval(()=>{
  const now=Date.now(), dt=Math.min(30,(now-tickLast)/1000); tickLast=now;
  const cur=document.querySelector('.screen.active');
  if(document.visibilityState!=='visible' || !cur || UNTIMED[cur.id]) return;
  const d=today(); usage[d]=(usage[d]||0)+dt;
  /* guarda só as últimas 3 semanas */
  const keys=Object.keys(usage).sort(); while(keys.length>21) delete usage[keys.shift()];
  store.set('usage',usage);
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
  const n=profile.name? ', '+profile.name : '';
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
let parentsFrom='menu';
function openParents(tab){
  stopSpeech();
  const cur=document.querySelector('.screen.active');
  parentsFrom= cur && cur.id!=='parents' ? cur.id : parentsFrom;
  openGate(()=>{ showScreen('parents'); setTab(tab||'ctrl'); });
}
function leaveParents(){
  /* depois de mexer nas definições volta-se sempre ao menu (ou à pausa, se o tempo acabou) */
  if(limitLeftSec()<=0) return goRest();
  showScreen(AGE? 'menu' : 'age');
}
document.getElementById('p-back').addEventListener('click', leaveParents);
function setTab(t){
  document.querySelectorAll('.tabs [data-tab]').forEach(b=>b.classList.toggle('on', b.dataset.tab===t));
  ['ctrl','set','prog'].forEach(x=>document.getElementById('tab-'+x).hidden = x!==t);
  ({ctrl:renderCtrl, set:renderSet, prog:renderProg})[t]();
  document.getElementById('parents').scrollTop=0;
}
document.querySelectorAll('.tabs [data-tab]').forEach(b=>b.addEventListener('click', ()=>setTab(b.dataset.tab)));
const fmtMin=s=>{ const m=Math.round(s/60); return m<60? m+' min' : Math.floor(m/60)+' h '+String(m%60).padStart(2,'0'); };

/* Controlos */
function renderCtrl(){
  document.querySelectorAll('#limit-seg button').forEach(b=>b.classList.toggle('on', +b.dataset.min===parental.limit));
  const used=usedSec(), ex=extraMin();
  document.getElementById('limit-note').innerText = parental.limit
    ? `Hoje: ${fmtMin(used)} de ${parental.limit+ex} min${ex? ` (inclui +${ex} extra)` : ''}. Aviso aos 5 minutos do fim; depois aparece o ecrã de descanso.`
    : `Hoje: ${fmtMin(used)}. Sem limite definido.`;
  document.getElementById('limit-extra').style.display = parental.limit? '' : 'none';
  document.getElementById('opt-lockage').checked=parental.lockAge;
  document.getElementById('opt-other').checked=parental.showOther;
  document.getElementById('game-toggles').innerHTML=CATS.map(c=>`<div class="tg-cat">${c.name}</div>`+
    GAMES.filter(g=>g.cat===c.id).map(g=>`<label class="sw game"><span><span class="gi">${art(g.art)}</span>${g.name}<small>${g.ages[0]}–${g.ages[1]} anos</small></span>
      <input type="checkbox" data-gt="${g.id}" ${parental.hidden[g.id]?'':'checked'}><i></i></label>`).join('')).join('');
  document.querySelectorAll('[data-gt]').forEach(x=>x.addEventListener('change', ()=>{
    if(x.checked) delete parental.hidden[x.dataset.gt]; else parental.hidden[x.dataset.gt]=1; saveParental();
  }));
}
document.querySelectorAll('#limit-seg button').forEach(b=>b.addEventListener('click', ()=>{ parental.limit=+b.dataset.min; saveParental(); renderCtrl(); }));
document.getElementById('limit-extra').addEventListener('click', ()=>{ store.set('extra',{day:today(), min:extraMin()+15}); renderCtrl(); });
document.getElementById('opt-lockage').addEventListener('change', e=>{ parental.lockAge=e.target.checked; saveParental(); });
document.getElementById('opt-other').addEventListener('change', e=>{ parental.showOther=e.target.checked; saveParental(); });
document.getElementById('pin-change').addEventListener('click', ()=>{
  gateNext=()=>{ setTab('ctrl'); }; gateMode='create'; gateBuf=''; renderGate(); document.getElementById('gate').classList.add('show');
});

/* Definições */
function renderSet(){
  document.getElementById('opt-name').value=profile.name||'';
  document.getElementById('opt-ages').innerHTML=AGES.map(a=>`<button class="age-btn mini band${bandOf(a)}${a===AGE?' sel':''}" data-setage="${a}">${a}</button>`).join('');
  document.querySelectorAll('[data-setage]').forEach(b=>b.addEventListener('click', ()=>{ setAge(+b.dataset.setage); renderSet(); }));
  document.getElementById('opt-calm').checked=!!settings.calm;
  renderVoiceList();
}
document.getElementById('opt-name').addEventListener('input', e=>{ profile.name=e.target.value.trim().slice(0,20); saveProfile(); });
document.getElementById('opt-calm').addEventListener('change', e=>{ settings.calm=e.target.checked; saveSettings(); });
document.getElementById('reset-progress').addEventListener('click', ()=>askConfirm('Apagar progresso?',
  'Apaga as estrelas e os níveis ganhos em todos os jogos. As definições e os controlos parentais mantêm-se.', 'Apagar', ()=>{
    Object.keys(stars).forEach(k=>delete stars[k]); store.set('stars',{}); store.set('lvlDone',{}); store.set('lvl',{});
    Object.keys(meter).forEach(k=>delete meter[k]); renderStars();
  }));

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

/* Progresso */
function renderProg(){
  const days=[], wd=['dom','seg','ter','qua','qui','sex','sáb'];
  for(let i=6;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i);
    const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
    days.push({k, l: i===0? 'hoje' : wd[d.getDay()], s:usage[k]||0}); }
  const max=Math.max(600, ...days.map(d=>d.s)), lim=parental.limit*60;
  document.getElementById('time-bars').innerHTML=days.map(d=>`<div class="bar"><b style="height:${Math.round(d.s/max*100)}%" class="${lim&&d.s>=lim?'over':''}"></b><small>${d.l}</small><em>${Math.round(d.s/60)}</em></div>`).join('')
;
  const tot=days.reduce((a,d)=>a+d.s,0);
  document.getElementById('time-note').innerText=`Últimos 7 dias: ${fmtMin(tot)} (média de ${fmtMin(tot/7)} por dia). Valores em minutos${lim? '; a vermelho, os dias em que se atingiu o limite' : ''}.`;
  const done=store.get('lvlDone',{});
  const rows=GAMES.map(g=>({g, n:stars[g.id]||0, lv:done[g.id]||null})).sort((a,b)=>b.n-a.n);
  document.getElementById('prog-list').innerHTML=rows.map(({g,n,lv})=>`<div class="prow${n?'':' zero'}">
      <span class="gi">${art(g.art)}</span><span class="pn">${g.name}<small>${lv? LVL_NAMES.map((x,i)=>lv[i]? `${x} ✓${lv[i]}` : '').filter(Boolean).join(' · ') : (n? '' : 'Ainda não jogado')}</small></span>
      <span class="ps">★ ${n}</span></div>`).join('');
}
