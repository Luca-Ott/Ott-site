const fs = require('node:fs');
const path = require('node:path');

// Review the real exported pages in narrow browsing contexts even when the
// reviewer's browser has no device toolbar. Never emit this helper in production.
const destination = path.join(__dirname, '../dist/_layout-preview.html');
if (process.env.VERCEL_ENV !== 'preview') {
  fs.rmSync(destination, { force: true });
  process.exit(0);
}
fs.writeFileSync(destination, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>OTT responsive preview</title>
<style>body{margin:0;background:#e8edf5;font:14px system-ui;color:#17233a}header{padding:16px;display:flex;gap:20px;align-items:center;flex-wrap:wrap;background:white;border-bottom:1px solid #cbd5e1}label{display:flex;gap:8px;align-items:center}select{font:inherit;padding:8px;border:1px solid #64748b;border-radius:6px}main{overflow:auto;padding:20px;display:grid;justify-items:center}iframe{display:block;width:390px;height:844px;border:1px solid #64748b;background:#05060f;flex-shrink:0}p{margin:0;font-size:12px}</style></head>
<body><header><strong>OTT responsive preview</strong><label>Viewport <select id="width"><option value="320">320 px</option><option value="390" selected>390 px</option><option value="768">768 px</option><option value="1440">1440 px</option></select></label><label>Page <select id="page"><option value="/">Home</option><option value="/special-projects">Projects</option><option value="/privacy-policy">Privacy Policy</option><option value="/cookie-policy">Cookie Policy</option><option value="/contact">Contact</option><option value="/contact-success">Contact success</option></select></label><p>Preview only · not included in production</p></header>
<main><iframe id="preview" title="Website preview" src="/"></iframe></main>
<script>const frame=document.getElementById('preview');document.getElementById('width').addEventListener('change',event=>{frame.style.width=event.target.value+'px'});document.getElementById('page').addEventListener('change',event=>{frame.src=event.target.value});</script></body></html>`);
console.log('Responsive layout helper written for this preview deployment only.');
