// Builds one share page per product: p/<id>/index.html (title, description and picture for
// Telegram, Instagram, WhatsApp, X previews) plus p/<id>/og.png, then sends visitors to /#<id>.
// Run after changing products or prices:  node tools/build-share.js
// Needs Google Chrome (set CHROME=/path/to/chrome to use another one). No npm packages.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

// The public address of the site, ending in "/". Change it if you move to your own domain.
const SITE = process.env.SITE || 'https://shodmonkhujayev.github.io/tron-labs/';
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const cut = (a, b) => html.split(a)[1].split(b)[0];
const { products, types, money, cover } = new Function(
  cut('/*logic*/', '/*end*/') + cut('/*art: tools/build-share.js reuses this drawing code*/', '/*endart*/') +
  ';return {products,types,money,cover};')();

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plain = p => p.label || '$' + (Number.isInteger(p.price) ? p.price : p.price.toFixed(2));

const image = (p, i) => `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;800&display=swap" rel="stylesheet">
<style>
:root{--card:#ffffff;--brown:#a8551b;--sea:#bfe3ee;--ink:#13242e}
*{box-sizing:border-box}
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{display:grid;grid-template-columns:560px 1fr;background:#fbfbf2;color:#13242e;font-family:Overpass,system-ui,sans-serif}
.pic svg{width:560px;height:630px;display:block}
.txt{padding:56px 56px 52px 52px;display:flex;flex-direction:column;gap:18px}
.brand{font-weight:800;font-size:28px;letter-spacing:-.02em}
.kind{font-weight:600;font-size:24px;color:${types[p.type].c}}
h1{margin:0;font-size:58px;line-height:1.04;letter-spacing:-.025em}
.desc{font-size:24px;line-height:1.35;color:#5a6a72;margin:0}
.foot{margin-top:auto;display:flex;align-items:center;gap:22px}
.price{font-weight:800;font-size:64px;line-height:1;white-space:nowrap}
.price.lbl{font-size:50px}
.c{font-size:.6em;position:relative;top:-.55em;margin-left:2px}
.once{white-space:nowrap;background:#13242e;color:#fbfbf2;border-radius:99px;padding:10px 20px;font-size:22px;font-weight:600}
</style></head><body>
<div class="pic">${cover(p, i, '30 -50 240 270')}</div>
<div class="txt"><div class="brand">Tron Labs</div><div class="kind">${esc(types[p.type].name)}</div>
<h1>${esc(p.title)}</h1><p class="desc">${esc(p.desc)}</p>
<div class="foot"><div class="price${p.label ? ' lbl' : ''}">${p.label ? esc(p.label) : money(p.price)}</div><div class="once">Buy once, use forever</div></div></div>
</body></html>`;

const page = p => {
  const url = `${SITE}p/${p.id}/`, to = `../../#${p.id}`, t = `${p.title} – ${plain(p)}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(p.title)} – Tron Labs</title>
<meta name="description" content="${esc(p.desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tron Labs">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(p.desc)} Buy once, use forever.">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(url)}og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.title)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${esc(SITE)}#${p.id}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)})</script>
</head>
<body><p><a href="${to}">${esc(p.title)} – Tron Labs</a></p></body>
</html>
`;
};

if (!fs.existsSync(CHROME)) { console.error('Chrome not found at ' + CHROME + '. Set CHROME=/path/to/chrome.'); process.exit(1); }
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'tron-og-'));
try {
  products.forEach((p, i) => {
    if (p.hidden) return;
    const dir = path.join(root, 'p', p.id);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), page(p));
    const src = path.join(tmp, p.id + '.html');
    fs.writeFileSync(src, image(p, i));
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
      '--window-size=1200,630', '--virtual-time-budget=5000', `--user-data-dir=${path.join(tmp, 'profile')}`,
      `--screenshot=${path.join(dir, 'og.png')}`, 'file://' + src], { stdio: 'ignore' });
    if (!fs.existsSync(path.join(dir, 'og.png'))) throw new Error('No image made for ' + p.id);
    console.log('p/' + p.id + '/');
  });
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
