import { kontinentNach } from './kontinente.mjs';

/** Gezeichnete Symbolbilder für Plätze, an denen noch Fotos fehlen. Fläche 1200 × 800, Wichtiges in der Mitte. */
const zufall = (start) => () => ((start = (start * 16807) % 2147483647) - 1) / 2147483646;
const r = Math.round;

/** Fläche von einer gewellten Oberkante bis zum unteren Rand. */
function welle(y, farbe, hub = 20, start = 1, schritt = 200) {
  const z = zufall(start * 7919);
  let d = `M0 ${r(y + (z() - 0.5) * hub)}`;
  for (let x = schritt; x <= 1200; x += schritt) d += `S${x - schritt / 2} ${r(y + (z() - 0.5) * hub * 2)} ${x} ${r(y + (z() - 0.5) * hub)}`;
  return `<path fill="${farbe}" d="${d}V800H0z"/>`;
}
const himmel = (farben, hub = 26) => farben.map((f, i) => (i ? welle((i * 560) / farben.length, f, hub, i + farben.length, 300) : `<path fill="${f}" d="M0 0h1200v800H0z"/>`)).join('');
const sonne = (x, y, radius, farbe = '#fbd27a') => `<circle cx="${x}" cy="${y}" r="${radius}" fill="${farbe}"/>`;

function gras(y, farbe, start = 1, hoehe = 60, von = 0, bis = 1200) {
  const z = zufall(start * 4241);
  let d = '';
  for (let x = von; x < bis; x += 9) {
    const h = hoehe * (0.35 + z() * 0.75);
    d += `M${r(x)} ${y}q${r((z() - 0.5) * 12)} ${r(-h * 0.6)} ${r((z() - 0.4) * 34)} ${r(-h)}q${r(-4 + z() * 4)} ${r(h * 0.5)} ${-2 + r(z() * 6)} ${r(h)}z`;
  }
  return `<path fill="${farbe}" d="${d}"/>`;
}
/** Schirmakazie, (x, y) ist der Fuß des Stamms. */
const akazie = (x, y, m = 1, farbe = '#2b1a14') => `<g fill="${farbe}" transform="translate(${x} ${y}) scale(${m})">
<path d="M-11 4C-6-60-12-100-46-150L-104-206l9-6 62 48C-16-150-4-130 0-108 4-140 14-160 40-178L98-214l6 8-58 44C22-140 8-110 9-60 9-30 10-10 13 4z"/>
<path d="M-4-120 2-222h9L6-116z"/>
<path d="M-196-200C-188-226-150-232-126-240-104-262-60-262-34-268-6-286 44-284 66-268 104-272 132-252 146-240 176-236 200-222 206-202 170-190 128-198 96-194 60-184 28-196-6-192-52-184-92-196-128-190-156-186-182-190-196-200z"/></g>`;
const kahlerBaum = (x, y, m = 1, farbe = '#2b1a14') => `<path transform="translate(${x} ${y}) scale(${m})" fill="none" stroke="${farbe}" stroke-linecap="round" stroke-linejoin="round" stroke-width="13" d="M0 4C-6-60 8-90-2-140M-1-90C-30-120-60-130-72-180M-2-138C-14-180-6-200-22-240M-2-138C22-170 40-180 46-226M2-70C36-92 62-96 84-140"/><path transform="translate(${x} ${y}) scale(${m})" fill="none" stroke="${farbe}" stroke-linecap="round" stroke-width="6" d="M-72-180-98-206M-72-180-66-216M-22-240-38-268M-22-240-8-272M46-226 34-262M46-226 70-254M84-140 112-152M84-140 90-176M-40-138-72-140M22-172 52-184"/>`;
const palme = (x, y, m = 1, farbe = '#2b1a14') => `<g transform="translate(${x} ${y}) scale(${m})" fill="${farbe}"><path d="M-9 4C-4-80-10-160-3-236h9C4-160 8-80 11 4z"/>${[-168, -140, -112, -90, -68, -40, -12, 14, 194].map((w) => `<path transform="translate(1 -236) rotate(${w})" d="M0 0C30-26 74-26 104-2 74-8 34-4 0 7z"/>`).join('')}</g>`;
const wasser = (y, farbe, hell, start = 1) => {
  const z = zufall(start * 1933);
  const streifen = Array.from({ length: 22 }, () => { const yy = y + 14 + z() * (780 - y); const l = 50 + z() * 190; return `M${r(z() * 1150)} ${r(yy)}h${r(l)}`; }).join('');
  return `<path fill="${farbe}" d="M0 ${y}h1200v${800 - y}H0z"/><path stroke="${hell}" stroke-width="6" stroke-linecap="round" d="${streifen}"/>`;
};
const schwarm = (x, y, n, farbe = '#2b1a14', start = 3) => {
  const z = zufall(start * 977);
  return `<path fill="none" stroke="${farbe}" stroke-width="6" stroke-linecap="round" d="${Array.from({ length: n }, () => { const s = 16 + z() * 16; return `M${r(x + z() * 330)} ${r(y + z() * 140)}q${r(s * 0.6)} ${r(-s * 0.7)} ${r(s)} 0q${r(s * 0.4)} ${r(-s * 0.7)} ${r(s)} 0`; }).join('')}"/>`;
};
const schilf = (von, bis, y, h, farbe = '#2b1a14', start = 5) => {
  const z = zufall(start * 613);
  let halme = ''; let kolben = '';
  for (let x = von; x < bis; x += 17) {
    const hoch = h * (0.55 + z() * 0.6); const neig = (z() - 0.5) * 34;
    halme += `M${r(x)} ${y}Q${r(x)} ${r(y - hoch * 0.6)} ${r(x + neig)} ${r(y - hoch)}`;
    if (z() > 0.5) kolben += `<ellipse cx="${r(x + neig)}" cy="${r(y - hoch)}" rx="6" ry="24" transform="rotate(${r(neig / 2)} ${r(x + neig)} ${r(y - hoch)})"/>`;
  }
  return `<path fill="none" stroke="${farbe}" stroke-width="5" d="${halme}"/><g fill="${farbe}">${kolben}</g>`;
};
const sterne = (n, start = 9) => { const z = zufall(start * 389); return `<g fill="#fbf0da">${Array.from({ length: n }, () => `<circle cx="${r(z() * 1200)}" cy="${r(z() * 430)}" r="${(1.5 + z() * 3).toFixed(1)}"/>`).join('')}</g>`; };
/** Geländewagen mit Dachzelt von der Seite, (x, y) ist der Boden. */
const wagen = (x, y, m = 1, zelt = '#a83a1a', farbe = '#efd0a0') => `<g transform="translate(${x} ${y}) scale(${m})">
<path fill="${zelt}" d="M-118-176-60-262H64L104-176z"/><path fill="#2b1a14" d="M-26-176v-44a17 17 0 0 1 34 0v44zM-128-178h242v14h-242z"/>
<path fill="${farbe}" d="M-150-36v-62q0-10 12-12l22-4 22-46q4-8 14-8H60q10 0 16 8l34 48 50 10q12 3 12 16v50z"/>
<path fill="#2d5a60" d="M-92-112l18-40h48v40zM-14-112v-40h56v40zM54-112v-40h6l28 40z"/>
<path fill="#2b1a14" d="M-160-44h340v16h-340z"/><circle cx="-88" cy="-32" r="36" fill="#2b1a14"/><circle cx="112" cy="-32" r="36" fill="#2b1a14"/><circle cx="-88" cy="-32" r="15" fill="#b48a68"/><circle cx="112" cy="-32" r="15" fill="#b48a68"/></g>`;
const feuer = (x, y, m = 1) => `<g transform="translate(${x} ${y}) scale(${m})"><path fill="#ee8a3a" d="M-34 0C-60-46-18-62-22-112 14-92 8-66 20-56 26-66 26-76 24-84 58-50 56-18 34 0z"/><path fill="#fbd27a" d="M-16 0C-28-26-4-36-6-62 20-42 28-18 16 0z"/><path stroke="#1b100c" stroke-width="13" stroke-linecap="round" d="M-52 8 52-6M-52-6 52 8"/></g>`;
const wolke = (x, y, m, farbe) => `<path transform="translate(${x} ${y}) scale(${m})" fill="${farbe}" d="M-250 40C-290 0-230-50-180-36-170-100-70-120-30-76 10-130 120-110 124-50 180-76 270-30 236 40z"/>`;

/** Tanne, auf Wunsch mit Schnee. */
const tanne = (x, y, m = 1, farbe = '#1d3a3c', schnee) => `<g transform="translate(${x} ${y}) scale(${m})"><path fill="#2b1a14" d="M-8 0V-40H8V0z"/>${[0, 1, 2, 3].map((i) => { const b = 78 - i * 16; const u = -26 - i * 52; return `<path fill="${farbe}" d="M${-b} ${u}Q0 ${u + 14} ${b} ${u}L0 ${u - 92}z"/>${schnee ? `<path fill="${schnee}" d="M${-b} ${u}Q${-b * 0.4} ${u - 16} ${-b * 0.12} ${u - 6}T${b * 0.55} ${u - 30}L0 ${u - 92}z"/>` : ''}`; }).join('')}</g>`;
const wald = (y, m, farbe, schnee, start = 2, schritt = 95) => { const z = zufall(start * 811); let a = ''; for (let x = 20; x < 1200; x += schritt * (0.6 + z() * 0.8)) a += tanne(r(x), r(y + z() * 26), +(m * (0.75 + z() * 0.5)).toFixed(2), farbe, schnee); return a; };
/** Kokospalme, schräg über den Strand gelehnt. */
const kokos = (x, y, m = 1, neig = 90, farbe = '#2b1a14') => `<g transform="translate(${x} ${y}) scale(${m})" fill="${farbe}"><path d="M-14 4Q${neig * 0.2} -190 ${neig} -330l12 4Q${neig * 0.3 + 22} -180 14 4z"/>${[-168, -140, -105, -68, -35, -8, 18].map((w) => `<path transform="translate(${neig + 4} -330) rotate(${w})" d="M0-6Q80-46 172 26 120 6 96 22 84 2 64 14 50-2 30 8z"/>`).join('')}<circle cx="${neig - 6}" cy="-318" r="11"/><circle cx="${neig + 16}" cy="-314" r="11"/></g>`;
const brandung = (y, farbe = '#fbf0da') => `<path fill="none" stroke="${farbe}" stroke-width="9" stroke-linecap="round" d="M-20 ${y}q90-22 180 0t180 0 180 0 180 0 180 0 180 0 180 0"/>`;

const ABEND = ['#6d2436', '#a83a2a', '#d9622c', '#ee8a3a', '#f6b35a'];
const TAG = ['#5fa3a4', '#8bbcb0', '#bdd3b6', '#ead9ac'];
const NACHT = ['#141c33', '#1d2b48', '#2b3f5c', '#4a5468'];
const GEWITTER = ['#2c3a52', '#40506a', '#6c6f80', '#b98a6c', '#e6ab62'];
const DUNKEL = '#2b1a14';

/** tier(id, x, y, breite, höhe, gespiegelt?) setzt eine Silhouette aus public/tiere, (x, y) ist die Mitte unten. */
const szenen = {
  savanne: (tier) => himmel(ABEND) + sonne(660, 470, 120) + welle(545, '#8f3a22', 24, 4) + akazie(330, 640, 1.25) + welle(620, '#5a2a1a', 22, 8) + tier('loewe', 640, 672, 330, 210) + welle(664, DUNKEL, 14, 12) + gras(690, DUNKEL, 3, 70),
  elefanten: (tier) => himmel(['#8f3a3a', '#c75f3a', '#ec9550', '#f8c983']) + sonne(420, 400, 95, '#fff0c4') + welle(535, '#a65a34', 16, 5) + palme(960, 600, 1.1, '#5a2a1a') + palme(1040, 604, 0.85, '#5a2a1a') + wasser(590, '#2d7d80', '#7fb8ae', 3) + welle(700, DUNKEL, 14, 6) + tier('elefant', 620, 716, 400, 330) + tier('elefant', 340, 712, 190, 150) + gras(730, DUNKEL, 8, 46),
  giraffen: (tier) => himmel(['#e58b3c', '#f0a551', '#f6c071', '#fbdb9b']) + sonne(780, 300, 105, '#fff3d0') + welle(560, '#c77436', 18, 7) + akazie(850, 640, 1.35, '#4c2618') + welle(630, '#7a3d20', 18, 9) + tier('giraffe', 560, 700, 330, 460) + tier('giraffe', 330, 690, 200, 270) + welle(684, DUNKEL, 14, 2) + gras(706, DUNKEL, 5, 60),
  voegel: (tier) => himmel(['#e4a35c', '#f0bd7c', '#f7d59f', '#fbe8c4']) + sonne(430, 330, 110, '#ee7a3a') + schwarm(690, 130, 9, '#5a3020') + wasser(600, '#3a8a8a', '#a5cfc0', 6) + `<path fill="none" stroke="${DUNKEL}" stroke-linecap="round" stroke-width="22" d="M1210 420C1000 440 830 540 560 530"/><path fill="none" stroke="${DUNKEL}" stroke-linecap="round" stroke-width="11" d="M560 530 470 508M760 520 700 452M900 478 880 400M900 478 1010 370M640 532 590 580"/>` + tier('graufischer', 650, 528, 210, 220) + schilf(0, 420, 800, 330) + schilf(960, 1200, 800, 250, DUNKEL, 8),
  duenen: () => himmel(['#3f8f98', '#74aeac', '#a9cbbb', '#e2dcb8']) + `<path fill="#d9622c" d="M0 560C220 440 420 250 610 220 760 330 980 480 1200 540V800H0z"/><path fill="#9c3a1c" d="M610 220C640 330 560 420 640 520 700 600 640 680 700 800H1200V540C980 480 760 330 610 220z"/><path fill="#ee8a3a" d="M0 640C180 560 330 560 470 640L560 800H0z"/>` + welle(676, '#f3dcae', 16, 5) + kahlerBaum(430, 730, 1.15) + kahlerBaum(790, 700, 0.7),
  camp: () => himmel(NACHT) + sterne(80) + sonne(880, 170, 52, '#fbf0da') + akazie(300, 660, 1.3, '#0f1524') + welle(610, '#1b2234', 18, 3) + welle(662, '#3a2219', 12, 9) + `<ellipse cx="800" cy="726" rx="250" ry="44" fill="#8a4a22" opacity=".55"/>` + wagen(540, 722, 1.2) + feuer(830, 728, 1.05) + `<path fill="none" stroke="#efd0a0" stroke-width="9" stroke-linecap="round" d="M930 738l46-56M976 738l-46-56M968 684l22-62"/>`,
  delta: (tier) => himmel(TAG) + schwarm(520, 120, 8, '#2d5a60', 6) + welle(520, '#5d8a4a', 26, 4) + palme(260, 560, 1.1, '#2f5230') + palme(350, 566, 0.8, '#2f5230') + akazie(940, 566, 0.7, '#2f5230') + wasser(556, '#2d7d80', '#82bdb2', 9) + `<path fill="${DUNKEL}" d="M330 640C460 672 740 672 880 632 850 690 780 700 600 700 440 700 370 690 330 640z"/>` + `<path fill="${DUNKEL}" d="M742 650c-8-50-6-90 0-122 4-18 36-18 42 0 8 40 6 80 2 122z"/><circle cx="764" cy="490" r="23" fill="${DUNKEL}"/><path stroke="${DUNKEL}" stroke-width="8" stroke-linecap="round" d="M828 360 868 720M770 556l72-26"/><path fill="#5a3020" d="M470 660c-6-40 4-72 26-78 26 4 34 42 26 80zM572 664c-6-40 4-72 26-78 26 4 34 42 26 78z"/><circle cx="496" cy="560" r="21" fill="#5a3020"/><circle cx="598" cy="564" r="21" fill="#5a3020"/>` + `<g fill="#8fb35a"><ellipse cx="250" cy="730" rx="74" ry="17"/><ellipse cx="960" cy="746" rx="86" ry="19"/><ellipse cx="1060" cy="704" rx="50" ry="12"/></g>` + schilf(0, 190, 800, 260, '#2f5230') + schilf(1070, 1200, 800, 300, '#2f5230', 7),
  flusspferde: (tier) => himmel(['#d97a4a', '#e99a60', '#f3bb82', '#f8d7a8']) + sonne(610, 330, 100, '#fff0c4') + welle(500, '#6f7a45', 20, 6) + akazie(230, 540, 0.8, '#3f4a2a') + wasser(540, '#33787c', '#e0a878', 4) + `<g fill="${DUNKEL}"><path d="M420 640c10-50 60-74 118-70 26-24 40-14 44 4 30 4 70 26 78 66z"/><circle cx="452" cy="592" r="13"/><path d="M750 610c6-30 40-44 76-40 18-16 28-8 30 4 24 4 44 18 48 36z"/></g>` + `<path stroke="#e0a878" stroke-width="7" stroke-linecap="round" d="M390 652h300M730 622h196"/>` + tier('flusspferd', 850, 780, 330, 190) + welle(760, '#3a2c1c', 14, 3) + schilf(0, 300, 800, 300, '#3a2c1c'),
  krokodil: (tier) => himmel(TAG) + sonne(780, 200, 80, '#fff3d0') + welle(500, '#7d9a4e', 24, 8) + palme(300, 550, 1, '#3f5a34') + wasser(540, '#3a8a86', '#a5cfb8', 8) + welle(655, '#d9a566', 26, 5) + tier('nilkrokodil', 610, 740, 520, 230) + gras(800, '#5a3020', 7, 60),
  steppe: (tier) => himmel(GEWITTER) + wolke(420, 190, 1.35, '#24304a') + wolke(800, 150, 1.1, '#2f3d58') + `<path stroke="#4d5c78" stroke-width="5" opacity=".8" d="${Array.from({ length: 15 }, (_, i) => `M${250 + i * 32} 262l-44 260`).join('')}"/><path fill="none" stroke="#fbe8a8" stroke-width="8" stroke-linejoin="round" d="M846 200l-34 92 44-6-46 120 28-4-30 110"/>` + welle(520, '#c98a42', 12, 5) + welle(580, '#e0a850', 16, 9) + akazie(910, 610, 0.65, '#4c2618') + tier('oryx', 560, 716, 330, 300) + tier('springbock', 800, 700, 170, 150) + gras(800, '#8a5524', 6, 130),
  regenzeit: (tier) => himmel(['#3b5a68', '#5d8288', '#94aa98', '#d8c890']) + wolke(700, 180, 1.4, '#2f4a58') + `<path fill="none" stroke-width="20" d="M170 560A430 430 0 0 1 1030 560" stroke="#d9622c" opacity=".75"/><path fill="none" stroke-width="20" d="M190 560A410 410 0 0 1 1010 560" stroke="#f8c25c" opacity=".75"/><path fill="none" stroke-width="20" d="M210 560A390 390 0 0 1 990 560" stroke="#7fb8ae" opacity=".75"/>` + welle(530, '#6d9a4a', 20, 4) + akazie(330, 600, 1, '#2f4a28') + welle(610, '#4f7d3a', 18, 8) + tier('steppenzebra', 620, 716, 290, 230) + tier('steppenzebra', 850, 700, 190, 150) + gras(800, '#2f5230', 9, 120),
  piste: () => himmel(['#4f98a0', '#86b9b2', '#c4d6b8', '#f0dcae']) + welle(480, '#9c6a4a', 60, 11) + welle(540, '#d98a4a', 14, 5) + `<path fill="#f3d3a0" d="M580 545h40L880 800H250z"/><path fill="none" stroke="#c98a5a" stroke-width="15" d="M592 548 400 800M608 548 720 800"/>` + akazie(230, 640, 0.9, '#4c3018') + akazie(980, 600, 0.6, '#4c3018') + `<g><path fill="#e9b887" opacity=".7" d="M470 700c-20-60 60-80 90-50 40-40 120-20 120 30 40 0 40 40 10 40H490z"/></g>` + wagen(590, 700, 0.95, '#a83a1a', '#fbf0da') + gras(800, '#8a5524', 4, 70, 0, 260) + gras(800, '#8a5524', 5, 70, 890),
  wasserfall: () => himmel(['#5fa3a4', '#96c4b8', '#cfe0c8', '#f3e3b8']) + `<path fill="none" stroke-width="16" d="M260 470A360 360 0 0 1 980 470" stroke="#e2703a" opacity=".7"/><path fill="none" stroke-width="16" d="M276 470A344 344 0 0 1 964 470" stroke="#f8c25c" opacity=".7"/>` + `<path fill="#3f6b3a" d="M0 300C140 270 260 300 360 290H1200V420H0z"/><path fill="#7fb8ae" d="M0 330h1200v60H0z"/><path fill="#3a2c22" d="M0 380h1200v420H0z"/>` + Array.from({ length: 12 }, (_, i) => { const x = i * 104 - 20; const b = 66 + ((i * 37) % 34); return `<path fill="#dcebe2" d="M${x} 372h${b}l8 360h${-b - 16}z"/><path stroke="#a5cfc4" stroke-width="7" d="M${x + 18} 390v320M${x + 44} 400v330"/>`; }).join('') + `<g fill="#f4f6ea"><ellipse cx="180" cy="740" rx="260" ry="80"/><ellipse cx="560" cy="760" rx="300" ry="100"/><ellipse cx="960" cy="740" rx="320" ry="86"/></g><path fill="#2f5230" d="M0 640c90-30 170 20 200 160H0zM1200 610c-110-10-170 60-190 190h190z"/>` + palme(1080, 690, 1.15, '#23401f'),
  schnellen: () => himmel(TAG) + welle(400, '#4f7d3a', 40, 5) + palme(300, 450, 1, '#2f5230') + palme(870, 456, 1.2, '#2f5230') + akazie(1040, 460, 0.7, '#2f5230') + wasser(440, '#2d7d80', '#8cc4b8', 2) + `<path fill="none" stroke="#f4f6ea" stroke-width="15" stroke-linecap="round" d="M60 560q60-30 120 0t120 0 120 0 120 0 120 0 120 0 120 0M160 640q60-34 120 0t120 0 120 0 120 0 120 0 120 0M20 726q60-34 120 0t120 0 120 0 120 0 120 0 120 0 120 0"/><g fill="#5a4032"><path d="M330 610c20-60 110-66 140-10l14 20H322zM620 570c30-54 130-44 150 14l6 14H610zM500 716c30-66 150-66 180 6l6 14H490zM820 690c20-50 110-46 126 10l4 10H812zM140 690c16-44 90-46 106 8H134z"/></g>`,
  stadt: () => himmel(['#e58b3c', '#efa656', '#f6c27c', '#fbdfae']) + sonne(330, 300, 90, '#fff3d0') + welle(470, '#b5673a', 90, 4) + welle(540, '#8f4a2a', 50, 7) + `<g fill="#efd0a0"><path d="M110 520h120v180H110zM250 470h90v230h-90zM830 450h110v250H830zM960 520h140v180H960z"/></g><path fill="#8a5a3a" d="${[130, 165, 200, 272, 306, 852, 890, 984, 1022, 1060].flatMap((x, i) => [500, 545, 590, 635].filter((y) => y > (i < 3 || i > 6 ? 530 : 480)).map((y) => `M${x} ${y}h18v24h-18z`)).join('')}"/>` + `<path fill="#a83a1a" d="M450 700V480l90-70 90 70v220z"/><path fill="#a83a1a" d="M600 700V390h96v310z"/><path fill="#5a3020" d="M588 392 648 190l60 202zM430 486l110-92 110 92-14 12-96-78-96 78z"/><path stroke="#5a3020" stroke-width="9" d="M648 200v-46M632 172h32"/><path fill="#fbe8c4" d="M516 700v-70a26 26 0 0 1 52 0v70zM520 540a22 22 0 1 1 44 0 22 22 0 0 1-44 0zM632 470a16 16 0 0 1 32 0v50h-32z"/>` + welle(694, DUNKEL, 8, 4) + palme(390, 710, 0.75) + palme(770, 712, 0.95),
  meteorit: () => himmel(['#4f98a0', '#86b9b2', '#c4d6b8', '#f0dcae']) + welle(470, '#6d8a4a', 30, 5) + akazie(260, 540, 0.95, '#3f5230') + akazie(960, 540, 0.8, '#3f5230') + `<path fill="#d9a566" d="M60 800C140 580 340 520 600 520s470 60 540 280z"/><path fill="#c08a50" d="M170 800C230 640 390 590 600 590s380 50 430 210z"/><path fill="#a87440" d="M290 800C330 700 450 660 600 660s280 40 320 140z"/>` + `<path fill="#4a3630" d="M400 700 430 560 520 530 700 536 790 580 806 700 760 730H440z"/><path fill="#6b5046" d="M430 560 520 530 700 536 790 580 690 610 500 606z"/><path fill="#86685a" d="M520 530 700 536 640 562 540 556z"/><path fill="#382722" d="M470 650l40-14 26 24-34 20zM640 640l44 4 6 30-44 4zM570 690l30-8 14 20-34 8z"/>`,
};

Object.assign(szenen, {
  winter: () => himmel(['#4a5d8a', '#8a8bb0', '#d9a9a8', '#f6d2b0']) + sonne(620, 430, 70, '#fff0d8') + welle(440, '#a9b8d0', 70, 6) + wald(560, 0.8, '#3b5a6e', '#dfe8f0', 3, 70) + welle(560, '#dfe8f0', 22, 4) + wald(700, 1.5, '#1f3f4c', '#ffffff', 8, 260) + welle(690, '#ffffff', 26, 9),
  polarlicht: () => himmel(['#0d1630', '#14264a', '#1b3a5c', '#28506a']) + sterne(90) + `<g fill="none" stroke-linecap="round"><path stroke="#3fae8c" stroke-opacity=".55" stroke-width="120" d="M-60 330C200 90 420 400 700 210S1060 60 1280 190"/><path stroke="#7fe0a8" stroke-opacity=".6" stroke-width="42" d="M-60 350C200 120 420 420 700 235S1060 90 1280 215"/><path stroke="#b58ad0" stroke-opacity=".4" stroke-width="46" d="M-60 250C200 20 420 320 700 130S1060-10 1280 110"/></g>` + wald(600, 1, '#0d1c2c', undefined, 5, 75) + welle(590, '#8fb0c8', 20, 3) + wald(730, 1.7, '#0a1420', '#a8c4d8', 6, 340) + welle(715, '#c8dbe8', 24, 5),
  huette: () => himmel(['#3a4a78', '#6d72a0', '#b594a8', '#eab99a']) + wald(540, 1, '#2c4a5c', '#dfe8f0', 9, 80) + welle(530, '#dfe8f0', 18, 6) + `<path fill="#7a3220" d="M410 430h380v190H410z"/><path stroke="#5a2418" stroke-width="6" d="M410 468h380M410 506h380M410 544h380M410 582h380"/><path fill="#fff" d="M360 452 600 292l240 160-14 26q-226-150-226-150T374 478z"/><path fill="#f8c25c" d="M460 490h84v70h-84zM656 490h84v70h-84z"/><path stroke="#5a2418" stroke-width="7" d="M502 490v70M460 525h84M698 490v70M656 525h84"/><path fill="#3a1a12" d="M568 510h64v110h-64z"/>` + tanne(270, 680, 1.7, '#1f3f4c', '#fff') + tanne(960, 700, 2, '#1f3f4c', '#fff') + welle(618, '#fff', 14, 7),
  ostsee: () => himmel(['#5b8fae', '#93b8bf', '#d8d5b8', '#f6d9a0']) + sonne(420, 330, 72, '#fff3d0') + schwarm(700, 130, 10, '#3a4a58', 8) + wasser(400, '#3f7f92', '#9cc7c8', 4) + brandung(590) + welle(600, '#e8d3a0', 14, 5) + `<path fill="#a83a1a" d="M846 560 862 250h56l16 310z"/><path fill="#fbf0da" d="M857 340h66l3 60h-72zM851 460h78l3 60h-84z"/><path fill="#2b1a14" d="M850 238h80v16h-80zM864 196h52v44h-52zM856 200l34-34 34 34z"/><path fill="#f8c25c" d="M874 206h32v28h-32z"/>` + `<path fill="#c9ab6c" d="M560 800C680 600 820 520 960 540S1160 580 1200 560V800z"/>` + gras(640, '#6d7a3c', 4, 90, 760, 1200) + gras(800, '#59682f', 7, 150, 0, 340),
  see: () => himmel(['#6aa0a8', '#a5c6b8', '#e3d9ae', '#f3c98a']) + sonne(690, 330, 70, '#fff3d0') + wald(450, 0.75, '#4d7468', undefined, 4, 48) + welle(440, '#5f8468', 12, 3) + wasser(470, '#4f949c', '#a8d0c8', 9) + schwarm(420, 170, 7, '#2f4a48', 5) + `<g fill="none" stroke="#4a5458" stroke-width="7" stroke-linecap="round"><path d="M520 690V600M556 690V604"/></g><path fill="#7d8a90" d="M470 580C490 530 560 520 610 556L650 592C600 600 560 616 510 612z"/><path fill="none" stroke="#7d8a90" stroke-width="15" stroke-linecap="round" d="M482 580C440 540 470 490 452 452"/><path fill="#2b3438" d="M462 440q-24-16-30 6l-34 12 38 6q20 4 26-24"/><path fill="#c0392b" d="M438 438q12-12 24 0z"/>` + schilf(0, 300, 800, 250, '#33502f', 4) + schilf(860, 1200, 800, 290, '#33502f', 6),
  kueste: () => himmel(['#4f9ab4', '#8fc3c4', '#d3dfc0', '#f5dca8']) + sonne(560, 280, 66, '#fff3d0') + wasser(400, '#1f8a9c', '#8fd6d0', 6) + `<path fill="#b0714a" d="M1200 210C1100 200 1050 250 980 262S880 360 860 430 800 520 790 600L770 800H1200z"/><path fill="#d2976a" d="M1200 300C1120 300 1080 350 1010 372S930 470 910 540 860 640 850 800H1200z"/><path fill="#8a5236" d="M0 420C80 400 150 440 190 500S290 570 310 640 380 730 390 800H0z"/><path fill="#c48a60" d="M0 520C70 510 130 560 160 620S240 720 250 800H0z"/><path fill="#b0714a" d="M560 520q40-70 84-30t60 50q-70 14-144-20z"/>` + `<path fill="none" stroke="#e8fbf4" stroke-width="8" stroke-linecap="round" d="M300 650q30 16 60 4M740 620q26 12 52-2M556 532q70 26 156 10M380 760q30 14 60 2"/><g fill="#3f6a3a"><ellipse cx="1080" cy="232" rx="90" ry="34"/><ellipse cx="1170" cy="214" rx="70" ry="40"/><ellipse cx="70" cy="424" rx="80" ry="28"/></g><path fill="#fbf0da" d="M480 610V500l66 110zM470 610V530l-44 80z"/><path fill="#a83a1a" d="M410 618h150l-26 28h-98z"/>`,
  vulkan: () => himmel(['#3a7fae', '#79aec4', '#c3d6cc', '#f0d9a8']) + `<path fill="#7a5a5c" d="M120 620 500 210q30-22 60-8l40-22q30-6 50 20L1090 620z"/><path fill="#f3efe6" d="M500 210q30-22 60-8l40-22q30-6 50 20l70 78-46-14-30 34-40-44-44 40-34-38-60 24z"/>` + wolke(300, 500, 1.2, '#f7f2e6') + wolke(860, 520, 1.5, '#fffaf0') + welle(570, '#a8643c', 40, 5) + welle(640, '#5a3a34', 50, 9) + `<g fill="#2f4a34"><path d="M170 760q-60-90-20-170 16 70 40 90-10-90 30-130 10 90 6 130 30-50 70-60-10 90-60 140zM960 770q-70-100-30-190 20 80 46 100-12-100 34-146 12 100 8 146 34-56 80-68-12 100-70 158z"/></g>` + welle(740, '#3a2622', 24, 3),
  strand: () => himmel(['#2f8fae', '#6cbcc4', '#b9dfcc', '#fbe3ae']) + sonne(470, 330, 74, '#fff6da') + wasser(400, '#17949c', '#a5e6dc', 7) + `<path fill="#4a7a5a" d="M640 408q10-120 60-150 40-14 60 30 24-60 70-40 40 30 46 160z"/><path fill="#2f5a44" d="M640 408q8-60 40-70 50 30 90-6 60 10 106 76z"/>` + brandung(610) + brandung(585, '#c9f0e6') + welle(615, '#f6dfae', 12, 3) + `<path fill="#7a3220" d="M330 566q140 40 300-10l30-30q-10 60-60 74H400q-54-8-70-34z"/><path fill="none" stroke="#7a3220" stroke-width="6" d="M430 566v-60h130v50"/><path fill="#a83a1a" d="M420 510q75-34 150 0z"/>` + kokos(1010, 770, 1.6, -150) + kokos(120, 790, 1.35, 130) + kokos(1120, 790, 1.2, 40),
  tempel: () => himmel(['#e58b4c', '#f0ab62', '#f7ca86', '#fce6b4']) + sonne(600, 330, 170, '#fff1c8') + welle(520, '#7a9a5a', 60, 4) + kokos(190, 640, 1.15, 70, '#33502f') + kokos(1040, 640, 1.15, -80, '#33502f') + `<g fill="#a83a1a"><path d="M330 470Q470 440 600 330 730 440 870 470l-14 26Q720 470 600 396 480 470 344 496z"/><path d="M396 370Q510 340 600 226 690 340 804 370l-12 24Q684 368 600 292 516 368 408 394z"/></g><path fill="none" stroke="#f8c25c" stroke-width="10" stroke-linecap="round" d="M330 470q-26-4-34-34M870 470q26-4 34-34M396 370q-22-4-28-30M804 370q22-4 28-30M600 226v-70"/><path fill="#fbf0da" d="M400 484h400v136H400z"/><path fill="#d9a441" d="M420 484h22v136h-22zM500 484h22v136h-22zM678 484h22v136h-22zM758 484h22v136h-22z"/><path fill="#7a2420" d="M556 620V530q44-50 88 0v90z"/><path fill="#c9ab6c" d="M360 620h480v24H360zM330 644h540v28H330z"/>` + welle(670, '#b98a52', 10, 5),
  dschungel: () => himmel(['#6fa8a0', '#a4cbb0', '#d9e2b8', '#f6e6b4']) + `<path fill="#6d9a86" d="M80 520q10-240 90-270 60-10 80 90 40-190 120-200 80 10 100 230 40-80 90-60 50 40 60 210zM700 520q0-200 70-240 60 0 80 110 40-160 110-150 80 40 90 280z"/><path fill="#3f7458" d="M80 520q6-120 60-150 60 60 100-10 60-40 110 30 60-30 120 20 70 0 150 110zM700 520q10-110 70-120 60 40 110-10 80 10 170 130z"/>` + wasser(510, '#2f9a8c', '#a0e0c8', 5) + `<path fill="#7a3220" d="M430 640q170 44 340-14l40-40q-10 76-70 92H510q-60-8-80-38z"/><path fill="#a83a1a" d="M520 566q90-36 180 0z"/><path fill="none" stroke="#5a2418" stroke-width="7" d="M530 566v80M690 566v70"/>` + [[60, 830, -20], [180, 840, 10], [1010, 840, -14], [1150, 830, 16]].map(([x, y, w]) => `<g fill="#1f4a34" transform="translate(${x} ${y}) rotate(${w})">${[-70, -45, -20, 5, 30, 55].map((g) => `<path transform="rotate(${g})" d="M0 0Q-46-150 0-330 46-150 0 0"/>`).join('')}</g>`).join(''),
  pyramide: () => himmel(['#3f98b0', '#83c0c0', '#cfe0c0', '#fbe2a8']) + sonne(800, 210, 76, '#fff3d0') + welle(500, '#4f8a54', 50, 7) + `<g fill="#e0c596">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${300 + i * 42} ${620 - i * 56}h${600 - i * 84}l-14-56H${314 + i * 42}z"/>`).join('')}</g><g fill="#c4a472">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M${300 + i * 42} ${620 - i * 56}h${600 - i * 84}v-10H${300 + i * 42}z"/>`).join('')}</g><path fill="#f3dfb4" d="M556 620 570 284h60l14 336z"/><path stroke="#c4a472" stroke-width="5" d="${Array.from({ length: 15 }, (_, i) => `M560 ${606 - i * 22}h80`).join('')}"/><path fill="#d2b27e" d="M536 212h128v72H536z"/><path fill="#5a3a24" d="M578 234h44v50h-44z"/><path fill="#f3dfb4" d="M526 200h148v16H526z"/>` + kokos(150, 720, 1.2, 60, '#234a34') + kokos(1080, 740, 1.4, -70, '#234a34') + welle(620, '#79a050', 14, 4) + gras(800, '#4a6e34', 6, 80),
  lagune: () => himmel(['#3f9ab0', '#8acbc4', '#d8e6c4', '#fbe0b0']) + wolke(820, 180, 0.9, '#fffaf0') + welle(400, '#3f7a56', 26, 5) + wasser(430, '#1fa39c', '#b0f0de', 8) + `<g fill="#2f6a4a"><path d="M0 470q60-90 150-60 60-40 110 20 60 10 60 60zM900 480q40-80 120-60 70-50 180 10v60z"/></g><path fill="none" stroke="#5a3a24" stroke-width="8" stroke-linecap="round" d="M40 480q-6 40-20 60M100 484v54M170 486q8 30 30 50M250 486v44M940 488q-10 30-30 44M1010 488v52M1080 488q12 30 30 54M1160 488v50"/>` + [[470, 640, 1], [620, 690, 1.25], [780, 630, 0.9]].map(([x, y, m]) => `<g transform="translate(${x} ${y}) scale(${m})"><path stroke="#d9607a" stroke-width="7" stroke-linecap="round" d="M-8 0V-92M14 0V-92"/><path fill="#f08a9a" d="M-52-104q20-50 74-40 30 6 44 32-30 20-66 22-36 0-52-14z"/><path fill="none" stroke="#f08a9a" stroke-width="13" stroke-linecap="round" d="M-44-108q-34-30-6-62 26-28 2-50-20-14-30 6"/><path fill="#2b1a14" d="M-88-222l12 4-8 26q-14-14-4-30z"/></g>`).join('') + kokos(1110, 800, 1.5, -80, '#234a34'),
});

export const MOTIVE = Object.keys(szenen);

/** Fertige SVG-Datei. `tierbild(id)` liefert die Silhouette als Daten-Adresse. */
export function motivSvg(name, tierbild) {
  const tier = (id, x, y, b, h) => `<image href="${tierbild(id)}" x="${x - b / 2}" y="${y - h}" width="${b}" height="${h}" preserveAspectRatio="xMidYMax meet"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800" preserveAspectRatio="xMidYMid slice">${szenen[name](tier)}</svg>`;
}

const JE_SAMMLUNG = {
  wildlife: ['savanne', 'elefanten', 'giraffen', 'flusspferde', 'regenzeit', 'steppe'],
  voegel: ['voegel', 'delta', 'schnellen'],
  landschaft: ['duenen', 'delta', 'wasserfall', 'steppe', 'schnellen', 'regenzeit'],
  camps: ['camp', 'piste', 'savanne'],
};
export const motiveDerSammlung = (id) => JE_SAMMLUNG[id];

const ALLGEMEIN = kontinentNach.get('afrika').motive;

/** `anzahl` verschiedene Motive: zuerst die gewünschten, dann allgemeine des Kontinents. Gleicher Schlüssel, gleiche Auswahl. */
export function motivwahl(schluessel, gewuenscht = [], anzahl = 3, allgemein = ALLGEMEIN) {
  const start = [...schluessel].reduce((s, b) => (s * 31 + b.charCodeAt(0)) % 9973, 7);
  const rest = allgemein.map((_, i) => allgemein[(start + i) % allgemein.length]);
  return [...new Set([...gewuenscht, ...rest])].slice(0, anzahl);
}

/** Allgemeine Motive einer Reise: eigene oder die des Kontinents. */
const allgemeine = (reise) => reise.data.motive ?? kontinentNach.get(reise.data.kontinent).motive;

/** Motive einer Reise aus ihren Stationen, ohne Stationen aus den allgemeinen. */
export const reisemotive = (reise, ortNach, anzahl = 3) =>
  motivwahl(reise.id, reise.data.stationen.map((s) => ortNach.get(s.ort).data.motiv).filter(Boolean), anzahl, allgemeine(reise));

/** Motive einer Station: das des Ortes, dann allgemeine der Reise. */
export const ortsmotive = (ort, reise, anzahl = 3) =>
  motivwahl(`${ort.id}-${reise.id}`, [ort.data.motiv].filter(Boolean), anzahl, allgemeine(reise));
