/* Writes the current page.txt into index.html, so the page reads without scripts.
   Run from this folder after editing page.txt: node bake.js */
const fs = require('fs');
const { html } = require('./render.js');
const A = '<!-- baked -->', B = '<!-- /baked -->';
const page = fs.readFileSync('index.html', 'utf8');
const from = page.indexOf(A), to = page.indexOf(B);
if (from < 0 || to < 0) throw new Error('markers are missing in index.html');
fs.writeFileSync('index.html', page.slice(0, from + A.length) + html(fs.readFileSync('page.txt', 'utf8')) + page.slice(to));
