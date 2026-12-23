import test from 'node:test';
import assert from 'node:assert/strict';
import { reihen } from '../src/lib/bilder.mjs';

test('Bildreihen enthalten jedes Bild einmal und enden nie mit einem einzelnen', () => {
  assert.deepEqual(reihen([]), []);
  assert.deepEqual(reihen([1]), [[1]]);
  assert.deepEqual(reihen([1, 2]), [[1, 2]]);
  for (let n = 3; n < 40; n++) {
    const bilder = Array.from({ length: n }, (_, i) => i);
    const r = reihen(bilder);
    assert.deepEqual(r.flat(), bilder);
    assert.equal(r[0].length, 1);
    assert.ok(r.slice(1).every((x) => x.length === 2 || x.length === 3), `bei ${n} Bildern`);
  }
});
