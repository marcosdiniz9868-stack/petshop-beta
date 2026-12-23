const fs = require('fs');
const assert = require('assert');
process.chdir(__dirname);
const html = fs.readFileSync('index.html', 'utf8');

for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) assert(html.includes(`id="${id}"`), `âncora sem destino: #${id}`);
for (const [, f] of html.matchAll(/(?:src|href)="((?:assets|css|js)\/[^"]+)"/g)) assert(fs.existsSync(f), `arquivo ausente: ${f}`);
assert.strictEqual(new Set(html.match(/wa\.me\/\d+/g)).size, 1, 'números de WhatsApp diferentes');
new Function(fs.readFileSync('js/main.js', 'utf8'));
console.log('ok');
if (html.includes('5500000000000')) console.log('aviso: o WhatsApp ainda é o número de exemplo');
