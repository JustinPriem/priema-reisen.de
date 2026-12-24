import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { STILE } from '../src/lib/stile.mjs';
import { BAENDER } from '../src/lib/baender.mjs';
import { KONTINENTE } from '../src/lib/kontinente.mjs';
import { FARBEN } from '../src/lib/farben.mjs';

const helligkeit = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const kontrast = (a, b) => { const [x, y] = [helligkeit(a), helligkeit(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

test('jeder Kontinent hat eine vollständige Farbwelt mit eigenem Band', () => {
  const schluessel = Object.keys(STILE.welt).sort();
  for (const id of ['welt', ...KONTINENTE.map((k) => k.id)]) {
    assert.deepEqual(Object.keys(STILE[id]).sort(), schluessel, id);
    assert.match(BAENDER[id](), /^<svg/, id);
    assert.doesNotMatch(BAENDER[id](), /undefined|NaN/, id);
  }
});
test('Texte bleiben in jeder Farbwelt gut lesbar', () => {
  for (const [id, s] of Object.entries(STILE)) {
    const paare = { text: ['text', 'sand'], leise: ['leise', 'sand'], leisePalme: ['leise', 'palme'], dunkel: ['palme', 'nacht'], leiseDunkel: ['leise-hell', 'nacht'], sonne: ['text', 'sonne'], gross: ['sonne', 'nacht'], land: ['land-rand', 'land1'], land2: ['land-rand', 'land2'], land3: ['land-rand', 'land3'] };
    for (const [name, [a, b]] of Object.entries(paare)) assert.ok(kontrast(s[a], s[b]) >= (name.startsWith('land') ? 3 : 4.5), `${id} ${name}: ${kontrast(s[a], s[b]).toFixed(2)}`);
    assert.ok(kontrast('#ffffff', s.duene) >= 4.5, `${id} Knopf`);
    // Jahreszahlen und Buchtitel sind groß geschrieben.
    for (const [f, hex] of Object.entries(FARBEN)) assert.ok(kontrast(hex, s.sand) >= 3, `${id} ${f}: ${kontrast(hex, s.sand).toFixed(2)}`);
  }
});
test('Seiten tragen den Stil ihres Kontinents, die Startseite den neutralen', { skip: !existsSync('dist/index.html') && 'erst "npm run build" ausführen' }, () => {
  const stil = (p) => readFileSync(`dist/${p}index.html`, 'utf8').match(/data-stil="([^"]+)"/)[1];
  assert.equal(stil(''), 'welt');
  for (const k of KONTINENTE) assert.equal(stil(`${k.id}/`), k.id);
  for (const r of readdirSync('src/content/reisen')) {
    const kontinent = readFileSync(`src/content/reisen/${r}/index.md`, 'utf8').match(/^kontinent:\s*(\w+)/m)?.[1] ?? 'afrika';
    assert.equal(stil(`reisen/${r}/`), kontinent, r);
    assert.equal(stil(`bilder/${r}/`), kontinent, r);
  }
});
