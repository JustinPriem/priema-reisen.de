import test from 'node:test';
import assert from 'node:assert/strict';
import { dauer, ohneEndung, tonAusPfad } from '../src/lib/ton.mjs';
import { fundorte } from '../src/lib/tiere.mjs';

const r = '/src/content/reisen/2025-x/';
test('ordnet Sprachnachrichten Reise, Ort oder Foto zu', () => {
  assert.deepEqual(tonAusPfad(`${r}ton/khwai.m4a`), { reise: '2025-x', ort: 'khwai' });
  const foto = `${r}bilder/khwai/wildlife-Löwin +loewe`;
  assert.equal(tonAusPfad(`${foto}.mp3`.normalize('NFD')).foto, ohneEndung(`${foto}.jpg`));
  assert.throws(() => tonAusPfad(`${r}ton/khwai.ogg`), /M4A oder MP3/);
});
test('zeigt die Dauer in Minuten und Sekunden', () => {
  assert.deepEqual([dauer(75.8), dauer(5), dauer(NaN), dauer(Infinity)], ['1:15', '0:05', '', '']);
});

const reise = (id, tiere, orte) => ({ id, tiere, stationen: orte.map((o) => ({ tiere: [], ...o })) });
test('Fundorte: Foto, Station, einzige Station oder nur die Reise', () => {
  const reisen = [
    reise('a', [], [{ ort: 'khwai' }, { ort: 'ihaha', tiere: ['loewe'] }]),
    reise('b', ['loewe'], [{ ort: 'ckgr' }]),
    reise('c', ['loewe'], [{ ort: 'khwai' }, { ort: 'ihaha' }]),
  ];
  const bilder = [{ reise: 'a', ort: 'khwai', tiere: ['loewe'] }, { reise: 'c', ort: 'unterwegs', tiere: ['loewe'] }];
  const f = fundorte({ id: 'loewe' }, reisen, bilder);
  assert.deepEqual(f.orte.map((o) => `${o.reise}/${o.ort}`).sort(), ['a/ihaha', 'a/khwai', 'b/ckgr']);
  assert.deepEqual(f.ohneOrt, ['c']);
});
test('Nashörner haben nie einen Fundort', () => {
  const f = fundorte({ id: 'nashorn', geheim: true }, [reise('b', ['nashorn'], [{ ort: 'ckgr' }])], []);
  assert.deepEqual(f, { orte: [], ohneOrt: [] });
});
