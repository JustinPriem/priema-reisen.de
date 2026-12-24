import test from 'node:test';
import assert from 'node:assert/strict';
import { flussPfad, folge, stelle } from '../src/lib/fluss.mjs';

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
test('Wagen bleibt bei schnellem Scrollen in der Nähe und schießt nicht übers Ziel', () => {
  assert.ok(Math.abs(folge(0, 900, 16, 50) - 900) < 50);
  assert.ok(Math.abs(folge(900, 0, 16, 50)) < 50);
  const sanft = folge(100, 110, 16, 50);
  assert.ok(sanft > 100 && sanft < 110);
  assert.equal(folge(40, 40, 16, 50), 40);
});
