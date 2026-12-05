// Gera o áudio da app com o Azure Speech (voz neural), a partir de scripts/voice/phrases.json.
//   AZURE_SPEECH_REGION=westeurope AZURE_SPEECH_KEY=... node scripts/voice/generate.mjs
// Só gera os clips que faltam (podes correr outra vez depois de mudar frases).
// Escreve audio/pt/*.mp3, audio/en/*.mp3 e audio/index.json.
// Opcional: VOICE_PT (pt-PT-RaquelNeural), VOICE_EN (en-GB-SoniaNeural), CONCURRENCY (4).
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, unlinkSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const region = process.env.AZURE_SPEECH_REGION;
if (!region) { console.error('Falta AZURE_SPEECH_REGION (ex.: westeurope)'); process.exit(1); }
const key = process.env.AZURE_SPEECH_KEY || 'injected-by-proxy';
const VOICES = { pt: process.env.VOICE_PT || 'pt-PT-RaquelNeural', en: process.env.VOICE_EN || 'en-GB-SoniaNeural' };
// ritmo calmo e tom ligeiramente mais baixo (tranquilo, sem soar lento)
const PROSODY = { pt: { rate: '-6%', pitch: '-2%' }, en: { rate: '-12%', pitch: '-2%' } };
const LOCALE = { pt: 'pt-PT', en: 'en-GB' };
const url = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;
const phrases = JSON.parse(readFileSync(join(root, 'scripts', 'voice', 'phrases.json'), 'utf8'));
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const sleep = ms => new Promise(r => setTimeout(r, ms));

for (const l of ['pt', 'en']) mkdirSync(join(root, 'audio', l), { recursive: true });
const todo = phrases.filter(p => !existsSync(join(root, 'audio', p.lang, p.id + '.mp3')));
console.log(`${phrases.length} clips no total, ${todo.length} por gerar (voz ${VOICES.pt} / ${VOICES.en})`);

async function synth(p) {
  const pr = PROSODY[p.lang];
  const ssml = `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="${LOCALE[p.lang]}">` +
    `<voice name="${VOICES[p.lang]}"><prosody rate="${pr.rate}" pitch="${pr.pitch}">${esc(p.text)}</prosody></voice></speak>`;
  for (let attempt = 1; attempt <= 8; attempt++) {
    const r = await fetch(url, { method: 'POST', body: ssml, headers: {
      'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml',
      'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'aprender-a-brincar-voice' } });
    if (r.ok) { writeFileSync(join(root, 'audio', p.lang, p.id + '.mp3'), Buffer.from(await r.arrayBuffer())); return; }
    if (r.status === 429 || r.status >= 500) { await sleep((+r.headers.get('retry-after') || 3 * attempt) * 1000); continue; }
    throw new Error(`HTTP ${r.status} em "${p.text}": ${(await r.text()).slice(0, 200)}`);
  }
  throw new Error(`Desisti de "${p.text}" depois de várias tentativas`);
}

let done = 0, next = 0;
const workers = Array.from({ length: +(process.env.CONCURRENCY || 4) }, async () => {
  while (next < todo.length) {
    const p = todo[next++];
    await synth(p);
    if (++done % 50 === 0 || done === todo.length) console.log(`  ${done}/${todo.length}`);
  }
});
await Promise.all(workers);

// índice: só os clips que existem e fazem parte da lista atual; apaga os órfãos
const wanted = new Set(phrases.map(p => p.lang + '/' + p.id));
const ids = [];
for (const l of ['pt', 'en']) for (const f of readdirSync(join(root, 'audio', l))) {
  const id = f.replace(/\.mp3$/, '');
  if (wanted.has(l + '/' + id)) ids.push(id); else unlinkSync(join(root, 'audio', l, f));
}
writeFileSync(join(root, 'audio', 'index.json'), JSON.stringify({ voice: VOICES.pt, voiceEn: VOICES.en, ids }) + '\n');
console.log(`OK: audio/index.json com ${ids.length} clips`);
