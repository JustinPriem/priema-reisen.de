import test from 'node:test';
import assert from 'node:assert/strict';
import { teileReihen, teileUmMitte } from '../src/lib/block.mjs';

const FORMEN = [1.5, 1.5, 0.667, 1.333, 1.5, 2.057, 1.5, 0.75];

test('Bilderblock enthält jedes Bild einmal und füllt auch die letzte Reihe ähnlich hoch', () => {
  assert.deepEqual(teileReihen([], 1200, 190), []);
  assert.deepEqual(teileReihen([1.5], 1200, 190), [1]);
  for (const [breite, hoehe] of [[330, 106], [700, 150], [1300, 190], [1760, 136], [2200, 190]]) {
    for (let n = 1; n < 80; n++) {
      const formen = Array.from({ length: n }, (_, i) => FORMEN[(i * 5) % FORMEN.length]);
      const reihen = teileReihen(formen, breite, hoehe, 6);
      assert.equal(reihen.reduce((a, b) => a + b, 0), n);
      if (n < 25) continue;
      let i = 0;
      for (const anzahl of reihen) {
        const summe = formen.slice(i, (i += anzahl)).reduce((a, b) => a + b, 0);
        const h = (breite - (anzahl - 1) * 6) / summe;
        assert.ok(h > hoehe * 0.55 && h < hoehe * 1.8, `${n} Bilder bei ${breite}: Reihe ${Math.round(h)} statt ${hoehe} hoch`);
      }
    }
  }
});

test('Um ein Video herum bleibt kein Bild allein in einer Reihe', () => {
  for (let n = 4; n < 60; n++) {
    const bilder = Array.from({ length: n }, (_, i) => i);
    const { davor, links, rechts, danach } = teileUmMitte(bilder);
    assert.deepEqual([...davor, ...links, ...rechts, ...danach], bilder);
    assert.ok(links.length >= 2 && rechts.length >= 2, `${n} Bilder`);
    for (const teil of [davor, danach]) assert.ok(teil.length === 0 || teil.length >= 3, `${n} Bilder`);
  }
});
