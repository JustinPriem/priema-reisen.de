import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { geoArea } from 'd3-geo';
import { feature } from 'topojson-client';
import { KONTINENTE, LAENDER, kontinentVon } from '../src/lib/kontinente.mjs';
import { MOTIVE } from '../src/lib/motive.mjs';

test('Länder und Kontinente passen zur Weltkarte', () => {
  const welt = JSON.parse(readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'));
  const nummern = new Set(welt.objects.countries.geometries.map((l) => l.id));
  for (const [name, { nr, kontinent }] of Object.entries(LAENDER)) {
    assert.ok(nummern.has(nr), name);
    assert.equal(kontinentVon(nr), kontinent, name);
  }
  for (const k of KONTINENTE) {
    for (const m of k.motive) assert.ok(MOTIVE.includes(m), m);
    for (const l of k.folgt ?? []) assert.equal(LAENDER[l].kontinent, k.id, l);
  }
});
test('der Globus zeigt jedes bereiste Land, keines füllt die ganze Kugel', { skip: !existsSync('dist/welt.json') && 'erst "npm run build" ausführen' }, () => {
  const topo = JSON.parse(readFileSync('dist/welt.json', 'utf8'));
  const laender = feature(topo, topo.objects.laender).features;
  for (const { nr } of Object.values(LAENDER)) assert.ok(laender.some((l) => l.id === nr), nr);
  for (const l of laender) assert.ok(geoArea(l) < 1.5, `${l.id}: ${geoArea(l)}`);
});
test('auf keiner Karte verdeckt ein Land das Meer', { skip: !existsSync('dist/asien/index.html') && 'erst "npm run build" ausführen' }, () => {
  for (const { id } of KONTINENTE) {
    const html = readFileSync(`dist/${id}/index.html`, 'utf8');
    for (const [, d] of html.matchAll(/<path d="([^"]+)" class="(?:nachbar|besucht)/g)) {
      const ecken = ['-20,-20', '1020,-20', '1020,780', '-20,780'].filter((e) => d.includes(e));
      assert.ok(ecken.length < 4, id);
    }
  }
});
