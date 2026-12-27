/**
 * Ndërton faqet HTML të dy artifacts nga kodi i aplikacionit.
 * Përdorimi: npm run preview            (të dyja)
 *            npm run preview -- ios     (vetëm njërën)
 */
import { spawn } from 'node:child_process';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { KITS, SCREENS } from '../preview/notes.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT = path.join(ROOT, 'dist');
/** Direkt me node, sepse `npx` nuk niset kështu në Windows. */
const EXPO_CLI = path.join(ROOT, 'node_modules/expo/bin/cli');
const ACCENTS = [['cobalt', '#1f5eff', 'Blu'], ['coral', '#e64a25', 'Korale'], ['teal', '#009682', 'Gurkali'], ['violet', '#7343f5', 'Vjollcë']];

const exportWeb = (kit) =>
  new Promise((resolve, reject) => {
    const args = [EXPO_CLI, 'export', '-p', 'web', '--output-dir', path.join(OUT, `web-${kit}`)];
    const child = spawn(process.execPath, args, { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, EXPO_PUBLIC_PREVIEW_KIT: kit } });
    child.on('exit', (code) => (code ? reject(new Error(`expo export (${kit}) dështoi me kodin ${code}`)) : resolve()));
  });

const button = (data, value, label, before = '') => `<button type="button" data-${data}="${value}">${before}${label}</button>`;

const notes = ({ heading, lead, parts, note }) => `<h1>${heading}</h1><p>${lead}</p>
<h2>Hap një ekran</h2><div class="row">${SCREENS.map(([id, label]) => button('screen', id, label)).join('')}</div>
<h2>Provo ngjyrat</h2><div class="row">${ACCENTS.map(([id, color, label]) => button('accent', id, label, `<i style="background:${color}"></i>`)).join('')}</div>
<h2>Pamja</h2><div class="row">${button('mode', 'light', 'E çelët')}${button('mode', 'dark', 'E errët')}</div>
<h2>Si ndërtohet</h2><dl>${parts.map(([what, how]) => `<dt>${what}</dt><dd>${how}</dd>`).join('')}</dl>
<p>${note} Të dhënat janë shembuj.</p>`;

async function build(kit) {
  await exportWeb(kit);
  const jsDir = path.join(OUT, `web-${kit}`, '_expo/static/js/web');
  const files = (await readdir(jsDir)).filter((f) => f.endsWith('.js'));
  if (files.length !== 1) throw new Error(`Pritej një skedar i vetëm JS, u gjetën ${files.length}: ${files.join(', ')}`);
  const app = (await readFile(path.join(jsDir, files[0]), 'utf8')).replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
  const info = KITS[kit];
  const values = { TITLE: info.title, FONT_URL: info.fontUrl.replaceAll('&', '&amp;'), FONT: info.font, RADIUS: info.radius, NOTES: notes(info), APP: app };
  const shell = await readFile(path.join(ROOT, 'preview/shell.html'), 'utf8');
  const html = shell.replace(/%%(\w+)%%/g, (_, name) => values[name]);
  await writeFile(path.join(OUT, `${kit}.html`), html);
  console.log(`dist/${kit}.html  ${(html.length / 1e6).toFixed(1)} MB`);
}

await mkdir(OUT, { recursive: true });
const wanted = process.argv.slice(2);
await Promise.all((wanted.length ? wanted : Object.keys(KITS)).map(build));
