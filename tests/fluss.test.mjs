import test from 'node:test';
import assert from 'node:assert/strict';
import { flussPfad, stelle } from '../src/lib/fluss.mjs';

test('Abschnitte schließen ohne Lücke aneinander an', () => {
  const d = flussPfad([
    { x: 0, y: 0, breite: 100, hoehe: 400 },
    { x: 0, y: 400, breite: 100, hoehe: 800 },
  ]);
  assert.equal(d.match(/M/g).length, 1);
  assert.ok(d.includes('50 400C50 520'));
  assert.ok(d.endsWith('50 1200'));
});
test('findet die Stelle am Fluss, auch außerhalb der Enden', () => {
  const punkte = [0, 10, 20, 30].map((y) => ({ y }));
  assert.equal(stelle(punkte, -5), 0);
  assert.equal(stelle(punkte, 11), 2);
  assert.equal(stelle(punkte, 99), 3);
});
