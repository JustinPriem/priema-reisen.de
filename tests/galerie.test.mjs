import test from 'node:test';
import assert from 'node:assert/strict';
import { nachRoute, sortiere } from '../src/lib/galerie.mjs';

const liste = [
  { nr: 0, thema: 2, ort: 'Windhoek' },
  { nr: 1, thema: 0, ort: 'Etosha' },
  { nr: 2, thema: 0, ort: 'Ai-Ais' },
  { nr: 3, thema: 1, ort: 'Etosha' },
];
const nummern = (art) => sortiere(liste, art).map((b) => b.nr);

test('Galerie sortiert nach Verlauf, Thema und Ort', () => {
  assert.deepEqual(nummern('folge'), [0, 1, 2, 3]);
  assert.deepEqual(nummern('rueckwaerts'), [3, 2, 1, 0]);
  assert.deepEqual(nummern('thema'), [1, 2, 3, 0]);
  assert.deepEqual(nummern('ort'), [2, 1, 3, 0]);
});

test('Bilder folgen der Route, Bilder ohne Station stehen am Ende', () => {
  const bilder = ['unterwegs', 'etosha', 'windhoek', 'etosha'].map((ort, id) => ({ ort, id }));
  const stationen = [{ ort: 'windhoek' }, { ort: 'etosha' }, { ort: 'windhoek' }];
  assert.deepEqual(nachRoute(bilder, stationen).map((b) => b.id), [2, 1, 3, 0]);
});
