/**
 * Geflochtene Muster nach dem Vorbild der Körbe aus dem Okavango-Gebiet:
 * Palmstroh, in Spiralen gewickelt, mit braun und rot gefärbten Fasern.
 */
export const STROH = '#e6bd7c';
export const BRAUN = '#4a2618';
export const ROT = '#b0401f';

const RINGE = 17;
const FELDER = 96;
const zacke = (feld, breite) => Math.abs((feld % breite) - breite / 2);

const muster = {
  wildlife: (r, f) => { const v = (r + zacke(f, 16)) % 7; return r < 3 ? 0 : v < 2 ? 1 : v === 4 ? 2 : 0; },
  voegel: (r, f) => { const v = (f + r * 3) % 24; return r < 3 ? 0 : v < 7 ? 1 : v < 10 ? 2 : 0; },
  landschaft: (r, f) => { const weite = zacke(f, 24); const v = r - 3 - weite; return v < 0 ? 0 : v < 3 ? 2 : v < 7 ? 1 : v < 9 ? 0 : 2; },
  camps: (r, f) => (r < 3 ? 0 : (Math.floor(f / 8) + Math.floor(r / 3)) % 2 ? (r % 6 < 3 ? 1 : 2) : 0),
};

const punkt = (radius, feld) => {
  const w = (feld / FELDER) * Math.PI * 2;
  return `${(100 + radius * Math.sin(w)).toFixed(1)} ${(100 - radius * Math.cos(w)).toFixed(1)}`;
};

/** Pfade eines runden Korbs in einer 200 × 200 großen Fläche, je Farbe einer. */
function korb(name) {
  const farbe = muster[name];
  const pfade = { [BRAUN]: '', [ROT]: '' };
  for (let r = 1; r <= RINGE; r++) {
    const radius = r * 5.7;
    let start = 0;
    for (let f = 1; f <= FELDER; f++) {
      if (f < FELDER && farbe(r, f) === farbe(r, start)) continue;
      const art = farbe(r, start);
      if (art) {
        const gross = f - start > FELDER / 2 ? 1 : 0;
        pfade[art === 1 ? BRAUN : ROT] += `M${punkt(radius, start)}A${radius.toFixed(1)} ${radius.toFixed(1)} 0 ${gross} 1 ${punkt(radius, f)}`;
      }
      start = f;
    }
  }
  return pfade;
}

/** Runder Korb als vollständige SVG-Datei. */
export function korbSvg(name) {
  const farben = Object.entries(korb(name)).map(([farbe, d]) => `<path d="${d}" stroke="${farbe}"/>`).join('');
  const ringe = Array.from({ length: RINGE }, (_, i) => (i + 1) * 5.7);
  const stiche = ringe.map((r) => `<circle cx="100" cy="100" r="${r.toFixed(2)}" stroke-width="5.7" stroke-dasharray="0.45 1.9" opacity="0.28"/>`).join('');
  const rillen = ringe.map((r) => `<circle cx="100" cy="100" r="${(r + 2.85).toFixed(2)}" stroke-width="0.6" opacity="0.55"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="99.8" fill="${STROH}"/><g fill="none" stroke-width="5.9">${farben}</g><g fill="none" stroke="#2b1a14">${stiche}${rillen}</g></svg>`;
}

/** Stiche einer Kachel für das gerade Band: Zickzack zwischen zwei Randreihen. */
export function band() {
  const stiche = [];
  for (let y = 0; y < 11; y++) {
    for (let x = 0; x < 16; x++) {
      const v = (zacke(x, 16) + y) % 8;
      const rand = y === 0 || y === 10;
      stiche.push({ x, y, farbe: rand ? BRAUN : v < 3 ? BRAUN : v === 5 ? ROT : STROH });
    }
  }
  return stiche;
}
