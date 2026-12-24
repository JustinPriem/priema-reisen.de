/**
 * Holt die Straßenverläufe zwischen den Stationen aller Reisen und speichert sie
 * in src/data/strecken.json. Aufruf nach geänderten Stationen: npm run strecken
 * Vorhandene Strecken bleiben, „npm run strecken -- --neu“ holt alle noch einmal.
 * Daten: © OpenStreetMap-Mitwirkende (ODbL), berechnet mit OSRM. Wo dessen Weg
 * unplausibel ist (Parkpisten gelten dort als gesperrt), rechnet Valhalla mit Pisten nach.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { vereinfachen } from '../src/lib/karte.mjs';

const orte = new Map(JSON.parse(readFileSync('src/content/orte.json', 'utf8')).map((o) => [o.id, o]));
const datei = 'src/data/strecken.json';
const strecken = existsSync(datei) && !process.argv.includes('--neu') ? JSON.parse(readFileSync(datei, 'utf8')) : {};
const gebraucht = new Set();
const warten = () => new Promise((weiter) => setTimeout(weiter, 1200));

// Etappen, die durch ein bestimmtes Parktor führen. Ohne Zwischenpunkt führe der Weg außen herum.
const okaukuejo = [15.918, -19.18];
const UEBER = { 'vingerklip>etosha': okaukuejo, 'sophienhof>etosha': okaukuejo, 'ondundu>etosha': [14.86, -18.973] /* Olifantsrus, durch das Galton Gate */ };

/** Entpackt die Liniencodierung von Valhalla (sechs Nachkommastellen). */
function entpacken(text) {
  const punkte = [];
  const lage = [0, 0];
  for (let i = 0; i < text.length;) {
    for (const achse of [0, 1]) {
      let wert = 0;
      let stelle = 0;
      let byte;
      do { byte = text.charCodeAt(i++) - 63; wert += (byte & 31) * 2 ** stelle; stelle += 5; } while (byte >= 32);
      lage[achse] += wert % 2 ? -(wert + 1) / 2 : wert / 2;
    }
    punkte.push([lage[1] / 1e6, lage[0] / 1e6]);
  }
  return punkte;
}

async function mitPisten(punkte) {
  await warten();
  const antwort = await fetch('https://valhalla1.openstreetmap.de/route', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ locations: punkte.map(([lon, lat]) => ({ lon, lat })), costing: 'auto', costing_options: { auto: { use_tracks: 1, ignore_access: true } }, units: 'kilometers' }),
    signal: AbortSignal.timeout(30000),
  });
  const { trip, error } = await antwort.json();
  if (!trip) throw new Error(`Valhalla: ${error}`);
  return { km: trip.summary.length, linie: trip.legs.flatMap((l) => entpacken(l.shape)) };
}
const km = (a, b) => 111.2 * Math.hypot(a[1] - b[1], (a[0] - b[0]) * Math.cos((a[1] * Math.PI) / 180));

for (const reise of readdirSync('src/content/reisen')) {
  const text = readFileSync(`src/content/reisen/${reise}/index.md`, 'utf8');
  const ids = [...text.matchAll(/^\s*-?\s*\{?\s*ort: *([\w-]+)/gm)].map((m) => m[1]);
  if (ids.length < 2) continue;
  const etappen = ids.slice(1).map((id, i) => [`${ids[i]}>${id}`, `${id}>${ids[i]}`]);
  etappen.flat().forEach((e) => gebraucht.add(e));
  if (etappen.every(([hin, her]) => strecken[hin] || strecken[her])) continue;
  const punkte = ids.map((id) => orte.get(id)).map((o) => [o.lon, o.lat]);
  const url = `https://router.project-osrm.org/route/v1/driving/${punkte.map((p) => p.join(',')).join(';')}?overview=false&steps=true&geometries=geojson`;
  const antwort = await fetch(url, { signal: AbortSignal.timeout(90000) });
  const daten = await antwort.json();
  if (daten.code !== 'Ok') throw new Error(`${reise}: ${antwort.status} ${daten.code} ${daten.message ?? ''}`);
  console.log(`\n${reise}`);
  for (const [i, leg] of daten.routes[0].legs.entries()) {
    const [a, b] = [ids[i], ids[i + 1]];
    const name = `${a}>${b}`;
    if (strecken[name] || strecken[`${b}>${a}`]) continue;
    const luft = km(punkte[i], punkte[i + 1]);
    const abseits = Math.max(daten.waypoints[i].distance, daten.waypoints[i + 1].distance) / 1000;
    let weg = { km: leg.distance / 1000, linie: leg.steps.flatMap((s) => s.geometry.coordinates) };
    let quelle = 'OSRM';
    if (UEBER[name] || weg.km > luft * 1.5 + 5 || abseits > 3) {
      // Autofreie Ziele wie der Darßer Ort: Dann bleibt der Weg von OSRM, der an der nächsten Straße endet.
      const pisten = await mitPisten([punkte[i], ...(UEBER[name] ? [UEBER[name]] : []), punkte[i + 1]]).catch((f) => {
        if (UEBER[name]) throw f;
        console.log(`  ${name}: ${f.message}, nehme OSRM`);
        return weg;
      });
      if (UEBER[name] || abseits > 3 || pisten.km < weg.km) [weg, quelle] = [pisten, 'Valhalla'];
    }
    const linie = vereinfachen(weg.linie, 0.003).map((p) => p.map((n) => Math.round(n * 1000) / 1000));
    strecken[name] = linie;
    console.log(`  ${name}: ${Math.round(weg.km)} km (${quelle}), Luftlinie ${Math.round(luft)} km${weg.km > luft * 2.2 + 5 ? '  <-- prüfen' : ''}`);
  }
  await warten();
}
const zeilen = Object.keys(strecken).filter((k) => gebraucht.has(k)).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(strecken[k])}`);
writeFileSync(datei, `{\n${zeilen.join(',\n')}\n}\n`);
console.log(`\n${zeilen.length} Strecken gespeichert.`);
