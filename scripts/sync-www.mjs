// Copia a app web (fonte na raiz, usada também pelo GitHub Pages) para www/,
// que é a pasta que o Capacitor empacota dentro da app Android.
// Corre `npm run sync:web` depois de editares o index.html.
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const www = join(root, 'www');
for (const f of ['index.html', 'manifest.webmanifest', 'privacy.html']) {
  copyFileSync(join(root, f), join(www, f));
  console.log(`OK: ${f} -> www/${f}`);
}
for (const dir of ['icons', 'css', 'js']) {
  mkdirSync(join(www, dir), { recursive: true });
  for (const f of readdirSync(join(root, dir))) copyFileSync(join(root, dir, f), join(www, dir, f));
  console.log(`OK: ${dir}/ -> www/${dir}/`);
}
