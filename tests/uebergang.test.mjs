import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { KONTINENTE } from '../src/lib/kontinente.mjs';
import { STILE } from '../src/lib/stile.mjs';

const seite = (pfad) => readFileSync(new URL(`../dist/${pfad}index.html`, import.meta.url), 'utf8');

test('Globus und Kontinentseiten treffen sich in derselben Himmelsfarbe', () => {
  const start = seite('').replaceAll('&quot;', '"').replaceAll('&#34;', '"');
  for (const k of KONTINENTE) {
    const farbe = STILE[k.id].himmel2;
    assert.match(farbe, /^#[0-9a-f]{6}$/, 'Seite.astro nimmt nur sechsstellige Farben an');
    assert.ok(start.includes(`"himmel":"${farbe}"`), `${k.name} fehlt im Globus`);
    assert.ok(seite(`${k.id}/`).includes(`himmel = "${farbe}"`), `${k.name} fliegt nicht zurück`);
  }
});
