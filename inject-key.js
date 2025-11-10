// Simple build-time injector: reads GOOGLE_MAPS_API_KEY from .env and writes a dist/ folder
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const ROOT = path.resolve(__dirname);
const DIST = path.join(ROOT, 'dist');
const API_KEY = process.env.GOOGLE_MAPS_API_KEY || '';

if (!API_KEY) {
  console.error('ERROR: Missing GOOGLE_MAPS_API_KEY in environment. Copy .env.example to .env and set the key.');
  process.exit(1);
}

if (!fs.existsSync(DIST)) fs.mkdirSync(DIST);

// Read index.html and replace two placeholder patterns
const indexIn = path.join(ROOT, 'index.html');
const indexOut = path.join(DIST, 'index.html');
let html = fs.readFileSync(indexIn, 'utf8');
html = html.replace(/__GOOGLE_API_KEY__/g, API_KEY);
html = html.replace(/key:\s*"KEY"/g, `key: "${API_KEY}"`);
fs.writeFileSync(indexOut, html);

// Copy other files (script.js, styles.css, images). Skip node_modules, dist, .env
const SKIP = new Set(['node_modules', 'dist', '.env', '.env.example']);
fs.readdirSync(ROOT, { withFileTypes: true }).forEach(ent => {
  const name = ent.name;
  if (SKIP.has(name)) return;
  if (name === 'index.html') return;
  const src = path.join(ROOT, name);
  const dest = path.join(DIST, name);
  try {
    if (ent.isDirectory()) {
      if (!fs.existsSync(dest)) fs.mkdirSync(dest);
      fs.readdirSync(src).forEach(f => {
        const s = path.join(src, f);
        const d = path.join(dest, f);
        if (fs.statSync(s).isFile()) fs.copyFileSync(s, d);
      });
    } else if (ent.isFile()) {
      fs.copyFileSync(src, dest);
    }
  } catch (err) {
    console.warn('skipping', name, err.message);
  }
});

console.log('Built dist/ with injected key. Serve with `npx serve dist` or `npm run start-static`.');
