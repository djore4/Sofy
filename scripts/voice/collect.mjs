// Recolhe TUDO o que a app pode dizer e divide em pedaços (os mesmos que a app usa).
//   node scripts/voice/collect.mjs      -> escreve scripts/voice/phrases.json
// Corre a própria app num browser sem cabeça: os geradores de perguntas são
// executados centenas de vezes por idade; os jogos fixos são percorridos por inteiro.
// Requer Playwright com Chromium.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const src = readFileSync(join(root, 'index.html'), 'utf8');
// frases literais: speak('...')
const literals = [...src.matchAll(/speak\('([^'\\]+)'\)/g)].map(m => m[1]);

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('file://' + join(root, 'index.html'));
const out = await page.evaluate((literals) => {
  const rec = [];
  const add = (l, t) => { if (t != null && String(t).trim()) rec.push([l || 'pt-PT', String(t)]); };
  window.speak = (t, l) => add(l, t);
  window.speakSeq = (items) => items.forEach(it => it && add(it.l, it.t));
  const dummy = () => document.createElement('div');

  literals.forEach(t => add('pt-PT', t));
  add('pt-PT', SAMPLE);
  AGES.forEach(a => add('pt-PT', a + ' anos! Escolhe um jogo.'));
  Object.keys(LETTER_NAME).forEach(L => add('pt-PT', sayLetter(L)));
  Object.entries(SYL_WORDS).forEach(([syl, ws]) => { add('pt-PT', saySyllable(syl)); ws.forEach(w => add('pt-PT', w.w.toLowerCase())); });
  ITEMS.forEach(it => {
    add('pt-PT', it.pt);                                   // memória
    letCur = it; letSolved = false; letterPrompt(); letSolved = true; letterPrompt();
    ABC.forEach(l => { letSolved = false; letBusy = false; chooseLetter(dummy(), l); });
    engCur = it; englishPrompt();
    engSolved = false; engBusy = false; chooseEnglish(dummy(), it);
    engSolved = false; engBusy = false; chooseEnglish(dummy(), ITEMS.find(x => x.k !== it.k));
  });
  for (let c = 1; c <= 20; c++) ['m', 'f'].forEach(g => add('pt-PT', numWord(c, g)));
  PRAISE.forEach(t => add('pt-PT', t));
  for (const id of Object.keys(QUIZ)) {
    for (let a = 2; a <= 10; a++) {
      AGE = a; qa = a;
      for (let i = 0; i < 700; i++) {
        const q = QUIZ[id]();
        q.say.forEach(x => add(x.l, x.t)); q.right.forEach(x => add(x.l, x.t));
        q.opts.forEach(o => (o.wrong || []).forEach(x => add(x.l, x.t)));
      }
    }
  }
  // pedaços únicos (com a função da própria app) + números 0–1000
  const seen = new Map(), sentences = new Set();
  const put = (lang, t) => { const key = chunkKey(lang, t); const id = clipId(key);
    if (!seen.has(id)) seen.set(id, { id, lang: clipLang(lang), text: t }); };
  rec.forEach(([l, t]) => { sentences.add(l + '|' + t); speechChunks(t).forEach(c => put(l, c.t)); });
  for (let n = 0; n <= 1000; n++) put('pt-PT', String(n));
  return { clips: [...seen.values()], sentences: sentences.size };
}, literals);
await browser.close();

out.clips.sort((a, b) => a.lang.localeCompare(b.lang) || a.text.localeCompare(b.text, 'pt'));
writeFileSync(join(root, 'scripts', 'voice', 'phrases.json'), JSON.stringify(out.clips, null, 1) + '\n');
const chars = out.clips.reduce((s, c) => s + c.text.length, 0);
console.log(`${out.sentences} frases diferentes -> ${out.clips.length} clips (${out.clips.filter(c => c.lang === 'en').length} em inglês), ${chars} caracteres`);
