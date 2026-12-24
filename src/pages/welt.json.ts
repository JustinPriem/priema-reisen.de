// Vereinfachte Weltkarte für den Globus. Datengrundlage: Natural Earth (gemeinfrei).
import { readFileSync } from 'node:fs';
import { geoArea, geoCentroid } from 'd3-geo';
import { feature } from 'topojson-client';
import { vereinfachen } from '../lib/karte.mjs';
import { kontinentVon } from '../lib/kontinente.mjs';

const FEIN = 100; // Raster: 1/100 Grad

export function GET() {
  const welt = JSON.parse(readFileSync('node_modules/world-atlas/countries-50m.json', 'utf8'));
  const { scale, translate } = welt.transform;
  welt.arcs = welt.arcs.map((bogen: number[][]) => {
    let [x, y] = [0, 0];
    const linie = bogen.map(([dx, dy]) => [(x += dx) * scale[0] + translate[0], (y += dy) * scale[1] + translate[1]]);
    let [vx, vy] = [0, 0];
    return vereinfachen(linie, 0.12).map(([lon, lat]: number[]) => {
      const [gx, gy] = [Math.round(lon * FEIN), Math.round(lat * FEIN)];
      const schritt = [gx - vx, gy - vy];
      [vx, vy] = [gx, gy];
      return schritt;
    });
  });
  welt.transform = { scale: [1 / FEIN, 1 / FEIN], translate: [0, 0] };
  // Winzige Inseln fallen weg. Ihr vereinfachter Umriss könnte sonst die ganze Kugel füllen.
  const gross = (arcs: number[][]) => {
    const f = geoArea(feature(welt, { type: 'Polygon', arcs } as any) as any);
    return f > 4e-6 && f < 6;
  };
  const laender = welt.objects.countries.geometries.flatMap((l: any) => {
    const kontinent = kontinentVon(l.id, l.properties.name);
    if (!kontinent) throw new Error(`Kein Kontinent für ${l.id} ${l.properties.name}, bitte in src/lib/kontinente.mjs ergänzen.`);
    const arcs = (l.type === 'Polygon' ? [l.arcs] : l.arcs).filter(gross);
    // Französisch-Guayana liegt in Südamerika, nicht in Europa.
    const fern = (a: number[][]) => l.id === '250' && geoCentroid(feature(welt, { type: 'Polygon', arcs: a } as any) as any)[0] < -30;
    const teil = (a: number[][][], k: string, id = l.id) => (a.length ? [{ type: 'MultiPolygon', arcs: a, id, properties: { k } }] : []);
    return [...teil(arcs.filter((a: number[][]) => !fern(a)), kontinent), ...teil(arcs.filter(fern), 'suedamerika', '254')];
  });
  return new Response(JSON.stringify({ type: 'Topology', transform: welt.transform, arcs: welt.arcs, objects: { laender: { type: 'GeometryCollection', geometries: laender } } }), {
    headers: { 'Content-Type': 'application/json' },
  });
}
