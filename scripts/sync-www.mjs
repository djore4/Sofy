// Copia a app web (fonte na raiz, usada também pelo GitHub Pages) para www/,
// que é a pasta que o Capacitor empacota dentro da app Android.
// Corre `npm run sync:web` depois de editares o index.html.
import { copyFileSync, mkdirSync, readdirSync, existsSync, cpSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const www = join(root, 'www');
mkdirSync(join(www, 'icons'), { recursive: true });
for (const f of ['index.html', 'manifest.webmanifest', 'privacy.html']) {
  copyFileSync(join(root, f), join(www, f));
  console.log(`OK: ${f} -> www/${f}`);
}
for (const f of readdirSync(join(root, 'icons'))) {
  copyFileSync(join(root, 'icons', f), join(www, 'icons', f));
}
console.log('OK: icons/ -> www/icons/');
// áudio da voz da app (gerado por scripts/voice/generate.mjs)
if (existsSync(join(root, 'audio'))) {
  rmSync(join(www, 'audio'), { recursive: true, force: true });
  cpSync(join(root, 'audio'), join(www, 'audio'), { recursive: true });
  console.log('OK: audio/ -> www/audio/');
}
