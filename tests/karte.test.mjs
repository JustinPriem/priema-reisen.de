import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ausschnitt, begrenzen, buendeln, route, vereinfachen, zoomen, BREITE, HOEHE, START } from '../src/lib/karte.mjs';

const a = { id: 'a', x: 500, y: 100 };
const b = { id: 'b', x: 506, y: 103 };
const c = { id: 'c', x: 800, y: 400 };

test('bündelt nahe Punkte und lässt entfernte einzeln', () => {
  assert.deepEqual(buendeln([a, b, c], 1, 1).map((g) => g.punkte.length), [2, 1]);
});
test('Klick auf ein Bündel trennt die Punkte, auch am Handy', () => {
  const { k } = ausschnitt([a, b], 0.34);
  assert.equal(buendeln([a, b], k, 0.34).length, 2);
});
test('Ausschnitt bleibt in der Karte und zeigt alle Punkte', () => {
  const v = ausschnitt([a, b, c], 1);
  assert.deepEqual(v, begrenzen(v));
  for (const p of [a, b, c]) {
    assert.ok(p.x * v.k + v.x >= 0 && p.x * v.k + v.x <= BREITE);
    assert.ok(p.y * v.k + v.y >= 0 && p.y * v.k + v.y <= HOEHE);
  }
});
test('Hinein- und Herauszoomen führt zum Anfang zurück', () => {
  assert.deepEqual(zoomen(zoomen(START, 2), 0.5), { k: 1, x: 0, y: 0 });
});
test('Route verbindet die Punkte der Reihe nach, Pfeile zeigen in Fahrtrichtung', () => {
  const { d, pfeile } = route([{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 20 }]);
  assert.equal(d, 'M0 0Q50 -14 100 0Q102.8 10 100 20');
  assert.deepEqual(pfeile, [{ x: 50, y: -7, winkel: 0 }]);
  assert.equal(route([{ x: 100, y: 0 }, { x: 0, y: 0 }]).pfeile[0].winkel, 180);
});
test('Route folgt dem Straßenverlauf, fehlende Abschnitte bleiben Bögen', () => {
  const { d, pfeile } = route([{ x: 0, y: 0 }, { x: 100, y: 0 }, { x: 100, y: 20 }], [[{ x: 0, y: 50 }, { x: 100, y: 50 }]]);
  assert.equal(d, 'M0 0L0 50L100 50L100 0Q102.8 10 100 20');
  assert.deepEqual(pfeile, [{ x: 50, y: 50, winkel: 0 }]);
});
test('Vereinfachen behält Kurven und lässt gerade Stücke weg', () => {
  assert.deepEqual(vereinfachen([[0, 0], [1, 0.001], [2, 0], [2, 2]], 0.01), [[0, 0], [2, 0], [2, 2]]);
});
test('jede gespeicherte Strecke beginnt und endet bei ihren Orten', () => {
  const orte = new Map(JSON.parse(readFileSync('src/content/orte.json', 'utf8')).map((o) => [o.id, o]));
  for (const [name, linie] of Object.entries(JSON.parse(readFileSync('src/data/strecken.json', 'utf8')))) {
    name.split('>').forEach((id, i) => {
      const [lon, lat] = linie.at(-i);
      assert.ok(Math.hypot(lon - orte.get(id).lon, lat - orte.get(id).lat) < 0.06, `${name} liegt zu weit von ${id}, bitte „npm run strecken -- --neu“ ausführen`);
    });
  }
});
test('eine einzelne Station ergibt keine Linie', () => {
  assert.deepEqual(route([{ x: 5, y: 5 }]), { d: 'M5 5', pfeile: [] });
});
