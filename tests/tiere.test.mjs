import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { ABZEICHEN, fundorte, GRUPPEN, stand } from '../src/lib/tiere.mjs';

const tiere = JSON.parse(readFileSync('src/content/tiere.json', 'utf8'));
const ids = new Set(tiere.map((t) => t.id));

test('jedes Tier ist eindeutig, hat Gruppe, Silhouette und Bildnachweis', () => {
  const quellen = new Set(JSON.parse(readFileSync('src/data/silhouetten.json', 'utf8')).map((q) => q.id));
  assert.equal(ids.size, tiere.length);
  assert.equal(new Set(tiere.map((t) => t.name)).size, tiere.length);
  for (const t of tiere) {
    assert.match(t.id, /^[a-z]+$/);
    assert.ok(GRUPPEN.some((g) => g.id === t.gruppe), t.id);
    assert.ok(existsSync(`public/tiere/${t.id}.webp`) && quellen.has(t.id), t.id);
  }
});
test('Abzeichen nennen nur vorhandene Tiere', () => {
  for (const a of ABZEICHEN) for (const id of a.tiere.flat()) assert.ok(ids.has(id), `${a.name}: ${id}`);
});
test('bei Spinnen und Skorpionen steht, wie giftig sie sind', () => {
  for (const t of tiere.filter((t) => /spinne|skorpion/.test(t.id))) assert.ok(t.gift, t.id);
});
test('ein Nashorn genügt für die Big Five', () => {
  const s = stand(ABZEICHEN[0], new Set(['loewe', 'leopard', 'elefant', 'kaffernbueffel', 'spitzmaulnashorn']));
  assert.deepEqual([s.anzahl, s.fertig, s.felder[4].id], [5, true, 'spitzmaulnashorn']);
  assert.equal(stand(ABZEICHEN[0], new Set(['loewe'])).fertig, false);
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
