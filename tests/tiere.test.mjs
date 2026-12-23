import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { ABZEICHEN, GRUPPEN, stand } from '../src/lib/tiere.mjs';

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
test('ein Nashorn genügt für die Big Five', () => {
  const s = stand(ABZEICHEN[0], new Set(['loewe', 'leopard', 'elefant', 'kaffernbueffel', 'spitzmaulnashorn']));
  assert.deepEqual([s.anzahl, s.fertig, s.felder[4].id], [5, true, 'spitzmaulnashorn']);
  assert.equal(stand(ABZEICHEN[0], new Set(['loewe'])).fertig, false);
});
