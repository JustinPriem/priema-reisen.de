import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import sharp from 'sharp';
import { MOTIVE, motivSvg, motivwahl, motiveDerSammlung } from '../src/lib/motive.mjs';
import { SAMMLUNGEN } from '../src/lib/bilder.mjs';

test('jedes Motiv ist ein gültiges Bild mit vorhandenen Silhouetten', async () => {
  for (const m of MOTIVE) {
    const svg = motivSvg(m, (id) => { assert.ok(existsSync(`public/tiere/${id}.webp`), id); return ''; });
    assert.ok(!/NaN|undefined/.test(svg), m);
    assert.equal((await sharp(Buffer.from(svg)).metadata()).width, 1200, m);
  }
});
test('Motivwahl: gewünschte zuerst, keine doppelten, immer gleich', () => {
  const w = motivwahl('khwai-2025', ['delta', 'delta', 'camp'], 6);
  assert.deepEqual(w.slice(0, 2), ['delta', 'camp']);
  assert.equal(new Set(w).size, 6);
  assert.deepEqual(w, motivwahl('khwai-2025', ['delta', 'delta', 'camp'], 6));
  for (const m of [...w, ...SAMMLUNGEN.flatMap((s) => motiveDerSammlung(s.id))]) assert.ok(MOTIVE.includes(m), m);
});
