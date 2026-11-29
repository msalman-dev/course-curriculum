// Before/after sheets for changed screens: the screenshots of an earlier review pack next to the
// current one, one PNG per screen (left: before; right: after, every scene/model/state in order).
// Usage: node demo/app/scripts/before_after.mjs <before pack (.zip or folder)> <after pack folder>
//          --screens S02,S03,... --out <dir> [--title "A1-C01-L05"] [--before-label …] [--after-label …]
// Screenshots are matched by screen id (S02.png, S02-before.png, S02-morning.png, …).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { launchBrowser } from './lib/play.mjs';

const args = process.argv.slice(2);
const opt = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : null);
const [beforeArg, afterArg] = args.filter((a, i) => !a.startsWith('--') && !['--screens', '--out', '--title', '--before-label', '--after-label'].includes(args[i - 1]));
const screens = (opt('--screens') ?? '').split(',').filter(Boolean);
const OUT = path.resolve(opt('--out') ?? 'before-after');
const title = opt('--title') ?? '';
const beforeLabel = opt('--before-label') ?? 'before (audited version)';
const afterLabel = opt('--after-label') ?? 'after (Batch A)';
if (!beforeArg || !afterArg || !screens.length) {
  console.log('Usage: node before_after.mjs <before pack .zip|dir> <after pack dir> --screens S02,S03 --out <dir> [--title <text>]');
  process.exit(1);
}

/** Every PNG under a folder (or inside a zip, extracted to a temporary folder). */
function pngs(src) {
  let dir = path.resolve(src);
  if (dir.endsWith('.zip')) {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'pack-'));
    execFileSync('python3', ['-I', '-c', 'import zipfile,sys; zipfile.ZipFile(sys.argv[1]).extractall(sys.argv[2])', dir, tmp]);
    dir = tmp;
  }
  const out = [];
  const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => (e.isDirectory() ? (e.name !== 'attached' && walk(path.join(d, e.name))) : e.name.endsWith('.png') && out.push(path.join(d, e.name))));
  walk(dir);
  return out.filter((f) => f.includes(`${path.sep}screens${path.sep}`));
}
const forScreen = (files, id) => files.filter((f) => new RegExp(`^${id}(-[^.]+)?\\.png$`).test(path.basename(f))).sort((a, b) => order(a) - order(b) || a.localeCompare(b));
// Order: plain, before, answered; scenes/models keep their name order otherwise.
const order = (f) => (/-before\.png$/.test(f) ? 1 : /-answered\.png$/.test(f) ? 3 : /^S\d+\w?\.png$/.test(path.basename(f)) ? 0 : 2);
const uri = (f) => `data:image/png;base64,${fs.readFileSync(f).toString('base64')}`;

const before = pngs(beforeArg);
const after = pngs(afterArg);
fs.mkdirSync(OUT, { recursive: true });
const browser = await launchBrowser();
const page = await browser.newPage({ viewport: { width: 1400, height: 900 } });
const made = [];
for (const id of screens) {
  const b = forScreen(before, id);
  const a = forScreen(after, id);
  if (!b.length && !a.length) {
    console.log(`${id}: no screenshot in either pack (shown on the page of the first screen of its set)`);
    continue;
  }
  const col = (label, files) =>
    `<section><h2>${label}</h2><div class="shots">${files.length ? files.map((f) => `<figure><img src="${uri(f)}"><figcaption>${path.basename(f)}</figcaption></figure>`).join('') : '<p class="none">No screenshot</p>'}</div></section>`;
  const html = `<!doctype html><meta charset="utf-8"><style>
    body{margin:0;padding:20px;font:14px system-ui,sans-serif;background:#f3f4f8;color:#1b1d33}
    h1{font-size:18px;margin:0 0 12px} h2{font-size:15px;margin:0 0 8px}
    main{display:flex;gap:28px;align-items:flex-start} section{background:#fff;border-radius:12px;padding:12px}
    .shots{display:flex;gap:10px;align-items:flex-start} figure{margin:0;width:300px}
    img{width:300px;border:1px solid #d9dbe6;border-radius:8px} figcaption{font-size:11px;color:#667;margin-top:4px}
    .none{color:#999;width:300px}</style>
    <h1>${title ? `${title} · ` : ''}${id}: ${beforeLabel} → ${afterLabel}</h1>
    <main>${col('Before', b)}${col('After', a)}</main>`;
  await page.setContent(html, { waitUntil: 'load' });
  const width = await page.evaluate(() => document.querySelector('main').scrollWidth + 40);
  await page.setViewportSize({ width: Math.max(800, width), height: 900 });
  const file = path.join(OUT, `${id}-before-after.png`);
  await page.screenshot({ path: file, fullPage: true });
  made.push(file);
  console.log(`${id}: ${b.length} before, ${a.length} after → ${path.relative(process.cwd(), file)}`);
}
await browser.close();
console.log(`${made.length} sheets in ${OUT}`);
