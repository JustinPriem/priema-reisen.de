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

const ALLGEMEIN = ['savanne', 'camp', 'elefanten', 'voegel', 'piste', 'giraffen', 'regenzeit'];

/** `anzahl` verschiedene Motive: zuerst die gewünschten, dann allgemeine. Gleicher Schlüssel, gleiche Auswahl. */
export function motivwahl(schluessel, gewuenscht = [], anzahl = 3) {
  const start = [...schluessel].reduce((s, b) => (s * 31 + b.charCodeAt(0)) % 9973, 7);
  const rest = ALLGEMEIN.map((_, i) => ALLGEMEIN[(start + i * 2) % ALLGEMEIN.length]);
  return [...new Set([...gewuenscht, ...rest])].slice(0, anzahl);
}

/** Motive einer Reise aus ihren Stationen, ohne Stationen aus den allgemeinen. */
export const reisemotive = (reise, ortNach, anzahl = 3) =>
  motivwahl(reise.id, reise.data.stationen.map((s) => ortNach.get(s.ort).data.motiv).filter(Boolean), anzahl);
