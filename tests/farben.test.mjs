import test from 'node:test';
import assert from 'node:assert/strict';
import { fuellung } from '../src/lib/farben.mjs';

test('ein Urlaub ergibt eine einfache Farbe', () => {
  assert.equal(fuellung(['#a', '#a']), '#a');
});
test('mehrere Urlaube teilen den Kreis nach Häufigkeit', () => {
  assert.equal(fuellung(['#a', '#b']), 'conic-gradient(#a 0deg 180deg, #b 180deg 360deg)');
  assert.equal(fuellung(['#a', '#a', '#a', '#b']), 'conic-gradient(#a 0deg 270deg, #b 270deg 360deg)');
});
