// Gera o logótipo e todos os ícones da app a partir do LOGO definido no index.html.
//   node scripts/make-icons.mjs
// Saídas: icons/logo.svg, icons/icon-192.png, icons/icon-512.png, icons/icon-maskable-512.png,
//         icons/apple-touch-icon.png, resources/icon.png (1024) e resources/splash.png (2732)
// Requer Playwright com Chromium (npx playwright install chromium, se ainda não tiveres).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const html = readFileSync(join(root, 'index.html'), 'utf8');
const logo = html.match(/const LOGO = `([\s\S]*?)`;/)[1];

// variante "full-bleed": fundo a toda a área (ícones Android/iOS recortam a forma)
function fullBleed(scale) {
  const [, defs, rest] = logo.match(/^([\s\S]*?<\/defs>)([\s\S]*)<\/svg>$/);
  const body = rest.replace(/<rect x="6" y="6" width="188" height="188" rx="54" fill="url\(#lg\)"\/>/, '');
  return `${defs}<rect width="200" height="200" fill="url(#lg)"/>` +
    `<g transform="translate(100 100) scale(${scale}) translate(-100 -100)">${body}</g></svg>`;
}

mkdirSync(join(root, 'icons'), { recursive: true });
writeFileSync(join(root, 'icons', 'logo.svg'), logo + '\n');

const jobs = [
  ['icons/icon-192.png', 192, logo, 'transparent'],
  ['icons/icon-512.png', 512, logo, 'transparent'],
  ['icons/icon-maskable-512.png', 512, fullBleed(0.8), 'transparent'],
  ['icons/apple-touch-icon.png', 180, fullBleed(0.9), 'transparent'],
  ['resources/icon.png', 1024, fullBleed(0.82), 'transparent'],
];

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const [out, size, svg, bg] of jobs) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;background:${bg}">
    <div style="width:${size}px;height:${size}px">${svg.replace('<svg ', `<svg width="${size}" height="${size}" `)}</div></body></html>`);
  await page.screenshot({ path: join(root, out), omitBackground: true });
  console.log('OK', out);
}
// splash: fundo céu, logótipo ao centro e o nome por baixo
const S = 2732;
await page.setViewportSize({ width: S, height: S });
await page.setContent(`<html><body style="margin:0;width:${S}px;height:${S}px;display:flex;flex-direction:column;
  align-items:center;justify-content:center;background:linear-gradient(180deg,#CFEFFF,#E9F6FF 50%,#F5FBFF);
  font-family:'Baloo 2','Arial Rounded MT Bold','Nunito','Verdana',sans-serif">
  ${logo.replace('<svg ', '<svg width="720" height="720" ')}
  <div style="margin-top:70px;font-size:150px;font-weight:900;background:linear-gradient(90deg,#FF6B6B,#8E7CFF);
    -webkit-background-clip:text;color:transparent">Aprender a Brincar</div></body></html>`);
await page.screenshot({ path: join(root, 'resources/splash.png') });
console.log('OK resources/splash.png');
await browser.close();
