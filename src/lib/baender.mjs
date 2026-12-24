/** Zierbänder je Farbwelt als nahtlos wiederholbare Kachel, immer 55 hoch. */
import { band } from './korb.mjs';
import { STILE } from './stile.mjs';

const svg = (breite, inhalt) => `<svg xmlns="http://www.w3.org/2000/svg" width="${breite}" height="55" viewBox="0 0 ${breite} 55">${inhalt}</svg>`;
const grund = (breite, farbe) => `<path d="M0 0H${breite}V55H0z" fill="${farbe}"/>`;

/** Korbgeflecht aus dem Okavango-Gebiet. */
function afrika() {
  const stiche = band().map(({ x, y, farbe }) => `<path d="M${x * 7 + 0.4} ${y * 5 + 1.1}l6.1 -.7v4l-6.1 .7z" fill="${farbe}"/>`).join('');
  return svg(112, grund(112, '#8a5a33') + stiche);
}
/** Reifenspur im Sand, versetzte Stollen links und rechts der Mitte. */
function welt() {
  const { nacht, rinde } = STILE.welt;
  const stollen = [0, 28].map((x) => `<path d="M${x + 4} 6h12l6 18h-12zM${x + 10} 31h12l-6 18h-12z"/><path d="M${x + 1} 0h9v3h-9zM${x + 15} 52h9v3h-9z"/>`).join('');
  return svg(56, grund(56, nacht) + `<g fill="${rinde}">${stollen}</g>`);
}
/** Strickmuster mit Schneeflocken, jede Masche ein kleines V. */
function europa() {
  const { palme, duene, nacht } = STILE.europa;
  let maschen = '';
  for (let y = 0; y < 11; y++) {
    for (let x = 0; x < 16; x++) {
      const [dx, dy] = [Math.abs(x - 5), Math.abs(y - 5)];
      const flocke = dx < 5 && dy < 4 && (dx === dy || (!dx || !dy) || (dx === 3 && dy === 1) || (dx === 1 && dy === 3));
      const raute = Math.abs(x - 13) + dy < 2;
      const rand = (y === 0 || y === 10) && x % 2 === 0;
      maschen += `<path d="M${x * 7} ${y * 5}l3.5 2.2 3.5-2.2v3.2l-3.5 2.2-3.5-2.2z" fill="${flocke || rand ? palme : raute ? '#f3d27c' : duene}"/>`;
    }
  }
  return svg(112, grund(112, nacht) + maschen);
}
/** Goldene Rauten wie auf thailändischer Seide und an Tempelwänden. */
function asien() {
  const { sonne, rinde, nacht, duene } = STILE.asien;
  const raute = (x, y, b, h, farbe) => `<path d="M${x} ${y - h}L${x + b} ${y}L${x} ${y + h}L${x - b} ${y}z" fill="${farbe}"/>`;
  const blatt = [0, 90, 180, 270].map((w) => `<path transform="rotate(${w} 28 27.5)" d="M28 27.5q-4-5 0-10q4 5 0 10z" fill="${nacht}"/>`).join('');
  const ecke = [0, 56].map((x) => raute(x, 27.5, 9, 7, sonne) + raute(x, 27.5, 5, 4, duene)).join('');
  const punkte = [4, 12, 20, 28, 36, 44, 52].map((x) => `<circle cx="${x}" cy="4" r="1.7"/><circle cx="${x}" cy="51" r="1.7"/>`).join('');
  return svg(56, grund(56, rinde) + raute(28, 27.5, 25, 19, sonne) + raute(28, 27.5, 21, 16, duene) + raute(28, 27.5, 16, 12.5, sonne) + blatt + ecke
    + `<path d="M0 0H56V8H0zM0 47H56V55H0z" fill="${nacht}"/><g fill="${sonne}">${punkte}</g>`);
}
/** Stufenmäander, wie er an Maya-Bauten in Stein vorkommt. */
function nordamerika() {
  const { duene, sonne, himmel2, nacht } = STILE.nordamerika;
  let felder = '';
  for (let y = 0; y < 11; y++) {
    for (let x = 0; x < 16; x++) {
      const stufe = Math.floor(Math.abs(x - 7.5) / 1.5);
      const unten = y - 2 - stufe;
      const farbe = y === 0 || y === 10 ? nacht : unten < 0 ? himmel2 : unten < 2 ? sonne : duene;
      felder += `<path d="M${x * 7} ${y * 5}h7v5h-7z" fill="${farbe}"/>`;
    }
  }
  return svg(112, `<g shape-rendering="crispEdges">${felder}</g>`);
}
export const BAENDER = { welt, afrika, europa, asien, nordamerika };
