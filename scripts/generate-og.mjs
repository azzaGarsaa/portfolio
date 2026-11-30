/**
 * Generates static brand assets into /public (run manually, commit the output):
 *   - og-image.png (1200×630) — Open Graph / LinkedIn preview, rendered with headless Chrome
 *   - favicon-32.png, apple-touch-icon.png — rasterized from favicon.svg with sharp
 *
 * Usage: npm run og   (requires Google Chrome or Chromium installed locally)
 * Set CHROME_PATH to override the browser binary.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const root = resolve(import.meta.dirname, '..');
const pub = join(root, 'public');

/* ── Favicons ── */
const favicon = readFileSync(join(pub, 'favicon.svg'));
await sharp(favicon, { density: 384 }).resize(32, 32).png().toFile(join(pub, 'favicon-32.png'));
await sharp(favicon, { density: 768 }).resize(180, 180).flatten({ background: '#18181b' }).png().toFile(join(pub, 'apple-touch-icon.png'));
console.log('✓ favicon-32.png, apple-touch-icon.png');

/* ── OG image ── */
const chrome =
  process.env.CHROME_PATH ??
  ['/usr/bin/google-chrome', '/usr/bin/chromium', '/snap/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(existsSync);
if (!chrome) {
  console.warn('⚠ Chrome not found — skipping og-image.png (set CHROME_PATH).');
  process.exit(0);
}

const font = (pkg, file) => pathToFileURL(join(root, 'node_modules', pkg, 'files', file)).href;
const inter = font('@fontsource-variable/inter', 'inter-latin-wght-normal.woff2');
const mono = font('@fontsource-variable/jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;src:url(${inter}) format('woff2');font-weight:100 900}
@font-face{font-family:Mono;src:url(${mono}) format('woff2');font-weight:100 900}
*{margin:0;box-sizing:border-box}
html,body{width:1200px;height:630px}
body{background:#09090b;color:#ededf0;font-family:Inter;position:relative;overflow:hidden;
  background-image:radial-gradient(rgba(255,255,255,.06) 1px,transparent 1px);background-size:24px 24px}
.wrap{position:absolute;inset:0;padding:72px 80px;display:flex;flex-direction:column}
.top{display:flex;align-items:center;gap:14px;font-family:Mono;font-size:20px;color:#8b8b95}
.dot{width:10px;height:10px;border-radius:50%;background:#4ade80}
h1{margin-top:auto;font-size:96px;font-weight:600;letter-spacing:-.04em;line-height:1}
.role{margin-top:22px;font-size:40px;font-weight:500;letter-spacing:-.02em;color:#a1a1aa}
.role b{color:#ededf0;font-weight:500}
.stack{margin-top:40px;display:flex;gap:12px;font-family:Mono;font-size:20px}
.stack span{border:1px solid #303038;border-radius:999px;padding:8px 18px;color:#c4c4cc;background:#111114}
.stack span.a{border-color:rgba(139,147,255,.5);color:#8b93ff}
.foot{margin-top:44px;padding-top:28px;border-top:1px solid #232329;font-size:22px;color:#8b8b95;display:flex;justify-content:space-between}
.mark{position:absolute;right:80px;top:64px}
</style></head><body><div class="wrap">
<div class="top"><span class="dot"></span>Available for freelance &amp; remote roles</div>
<h1>Azza Garsaa</h1>
<p class="role"><b>Senior Full Stack Engineer</b> · Web &amp; Mobile · Tech Lead</p>
<div class="stack"><span class="a">Angular</span><span class="a">NestJS</span><span class="a">Node.js</span><span class="a">Go</span><span>Docker</span><span>CI/CD</span></div>
<div class="foot"><span>8+ years · Clients in Germany &amp; France</span><span>Sousse, Tunisia · UTC+1</span></div>
</div>
<svg class="mark" width="72" height="72" viewBox="0 0 32 32">${readFileSync(join(pub, 'favicon.svg'), 'utf8').replace(/<\/?svg[^>]*>/g, '')}</svg>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), 'og-'));
const page = join(dir, 'og.html');
writeFileSync(page, html);
execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1200,630',
  '--virtual-time-budget=2000',
  `--user-data-dir=${join(dir, 'profile')}`,
  `--screenshot=${join(pub, 'og-image.png')}`,
  pathToFileURL(page).href,
], { stdio: 'ignore' });
rmSync(dir, { recursive: true, force: true });
await sharp(join(pub, 'og-image.png')).png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer().then((b) => writeFileSync(join(pub, 'og-image.png'), b));
console.log('✓ og-image.png');
