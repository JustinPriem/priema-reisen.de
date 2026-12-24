/**
 * Kontinente mit eigener Seite. `karte` nennt Eckpunkte [Länge, Breite], die zu sehen sein müssen,
 * `namen` die Beschriftung der Karte. `motive` sind Symbolbilder, das erste ist auch das Startbild.
 * `fahrzeug` fährt die Timeline ab: 'bus', 'boot' oder ohne Angabe der Geländewagen.
 * Startseite: `startfoto` und `abzug` nennen Reisen, deren Titelbild den Hintergrund und den Fotoabzug liefert.
 * Ein Foto src/bilder/<id>.jpg ersetzt das Startbild.
 */
export const KONTINENTE = [
  {
    id: 'afrika', startfoto: '2023-roadtrip', abzug: '2024-kalahari', name: 'Afrika', in: 'in Afrika', farbe: '#f8b84e', mitte: [21, 4], blick: [21, -14],
    text: 'Mit Geländewagen und Kamera durch Namibia und Botswana, mitten in der Regenzeit.',
    ende: '2019 war der erste von bisher sechs Roadtrips durch Afrika.',
    // Länder, in denen wir waren, zu denen aber noch keine Reise angelegt ist
    folgt: ['Ägypten', 'Tunesien'],
    motive: ['savanne', 'camp', 'elefanten', 'voegel', 'piste', 'giraffen', 'regenzeit'],
    karte: [[11.4, -16.6], [29.8, -29]],
    namen: [
      { name: 'Namibia', lon: 16.4, lat: -23.7 }, { name: 'Botswana', lon: 23.6, lat: -22.75 },
      { name: 'Angola', lon: 16.5, lat: -16.95, klein: true }, { name: 'Sambia', lon: 26.2, lat: -16.95, klein: true },
      { name: 'Simbabwe', lon: 28.2, lat: -19.3, klein: true }, { name: 'Südafrika', lon: 23.4, lat: -28.3, klein: true },
    ],
  },
  {
    id: 'europa', startfoto: '2020-polen', abzug: '2022-darss', fahrzeug: 'bus', name: 'Europa', in: 'in Europa', farbe: '#a9e58c', mitte: [16, 52], blick: [12, 44],
    text: 'Vom verschneiten Lappland über die Ostsee bis zum Teide auf Teneriffa.',
    ende: 'Weiter zurück reicht unsere Sammlung in Europa noch nicht.',
    folgt: ['Großbritannien', 'Isle of Man'],
    motive: ['ostsee', 'see', 'kueste'],
    karte: [[-18, 26], [-12, 58], [32, 69.5], [34, 38]],
    kegel: true,
    namen: [
      { name: 'Deutschland', lon: 10.3, lat: 50.3 }, { name: 'Polen', lon: 19.6, lat: 52 }, { name: 'Finnland', lon: 26.3, lat: 63 },
      { name: 'Spanien', lon: -3.8, lat: 40 }, { name: 'Italien', lon: 12.6, lat: 43.2 }, { name: 'Niederlande', lon: 4.6, lat: 55.6, meer: true, klein: true }, { name: 'Großbritannien', lon: -11.5, lat: 49.4, meer: true },
      { name: 'Frankreich', lon: 2.4, lat: 46.6, klein: true }, { name: 'Schweden', lon: 15.2, lat: 61.5, klein: true },
      { name: 'Ukraine', lon: 30.5, lat: 49.2, klein: true },
    ],
  },
  {
    id: 'asien', startfoto: '2024-thailand', abzug: '2024-thailand', fahrzeug: 'boot', name: 'Asien', in: 'in Asien', farbe: '#ff8a6b', mitte: [92, 42], blick: [98, 16],
    text: 'Tropenwald, Tempel und die Strände der Andamanensee.',
    motive: ['strand', 'tempel', 'dschungel'],
    karte: [[91, 5], [109, 20.5]],
    namen: [
      { name: 'Thailand', lon: 101.2, lat: 15.6 }, { name: 'Myanmar', lon: 95.7, lat: 19.6, klein: true }, { name: 'Laos', lon: 103.6, lat: 18.6, klein: true },
      { name: 'Kambodscha', lon: 105, lat: 12.7, klein: true }, { name: 'Vietnam', lon: 108.2, lat: 14.2, klein: true }, { name: 'Malaysia', lon: 102.2, lat: 5.1, klein: true },
    ],
  },
  {
    id: 'nordamerika', startfoto: '2021-mexiko', abzug: '2021-mexiko', fahrzeug: 'boot', name: 'Nordamerika', in: 'in Nord- und Mittelamerika', farbe: '#f2a0dc', mitte: [-103, 47], blick: [-92, 24],
    text: 'Maya-Tempel, Mangroven und das türkisblaue Wasser der Karibik.',
    folgt: ['Costa Rica'],
    motive: ['pyramide', 'lagune', 'strand'],
    karte: [[-106, 7.6], [-80, 25.5]],
    namen: [
      { name: 'Mexiko', lon: -101, lat: 20.6 }, { name: 'Costa Rica', lon: -87.2, lat: 9.2, meer: true }, { name: 'Guatemala', lon: -90.5, lat: 15.5, klein: true },
      { name: 'Honduras', lon: -86.6, lat: 14.8, klein: true }, { name: 'Nicaragua', lon: -85, lat: 12.9, klein: true }, { name: 'Kuba', lon: -81.4, lat: 22.6, klein: true },
    ],
  },
];
export const kontinentNach = new Map(KONTINENTE.map((k) => [k.id, k]));

/** Noch nicht bereiste Kontinente, auf dem Globus nur beschriftet. */
export const OFFEN = [
  { id: 'suedamerika', name: 'Südamerika', mitte: [-60, -12] },
  { id: 'ozeanien', name: 'Australien', mitte: [134, -25] },
  { id: 'antarktis', name: 'Antarktis', mitte: [30, -80] },
];

/**
 * Länder, in denen Orte liegen dürfen. `nr` ist die ISO-Nummer in den Kartendaten.
 * Nur für `folgt`: `wo` ersetzt „in <Name>“ im Satz, `punkt` markiert sehr kleine Länder auf dem Globus.
 */
export const LAENDER = {
  Namibia: { nr: '516', kontinent: 'afrika' },
  Botswana: { nr: '072', kontinent: 'afrika' },
  Simbabwe: { nr: '716', kontinent: 'afrika' },
  Ägypten: { nr: '818', kontinent: 'afrika' },
  Tunesien: { nr: '788', kontinent: 'afrika' },
  Deutschland: { nr: '276', kontinent: 'europa' },
  Niederlande: { nr: '528', kontinent: 'europa' },
  Polen: { nr: '616', kontinent: 'europa' },
  Finnland: { nr: '246', kontinent: 'europa' },
  Spanien: { nr: '724', kontinent: 'europa' },
  Italien: { nr: '380', kontinent: 'europa' },
  Großbritannien: { nr: '826', kontinent: 'europa', wo: 'in England' },
  'Isle of Man': { nr: '833', kontinent: 'europa', wo: 'auf der Isle of Man', punkt: [-4.5, 54.2] },
  Thailand: { nr: '764', kontinent: 'asien' },
  Mexiko: { nr: '484', kontinent: 'nordamerika' },
  'Costa Rica': { nr: '188', kontinent: 'nordamerika' },
};

const NUMMERN = {
  afrika: '716 894 800 788 768 834 748 728 729 710 706 694 690 686 678 646 566 562 516 508 504 732 480 478 466 454 450 434 430 426 404 624 324 288 270 266 231 232 226 818 262 384 180 178 174 148 140 132 120 108 854 072 204 024 012 654',
  europa: '336 832 831 833 826 804 756 752 724 703 705 688 674 643 642 620 616 578 528 499 498 492 470 807 442 440 438 428 380 372 352 348 300 276 250 248 246 233 234 208 203 191 100 070 112 056 040 020 008',
  asien: '887 704 860 784 795 792 626 764 762 158 760 144 410 702 682 634 608 586 512 408 524 496 462 458 422 418 417 414 398 400 392 376 275 368 364 360 356 268 196 156 446 344 116 104 096 064 050 048 031 051 004 086',
  nordamerika: '850 630 840 660 136 060 092 796 500 780 670 662 659 591 558 533 531 484 388 340 332 320 308 666 663 652 222 214 212 304 192 188 124 084 052 044 028 534',
  suedamerika: '862 858 740 604 600 328 218 170 152 076 068 032 238 239',
  ozeanien: '548 583 584 580 316 016 612 776 090 882 598 585 554 570 184 520 296 876 258 540 242 036 574',
  antarktis: '010 260 334',
};
const OHNE_NUMMER = { Somaliland: 'afrika', Kosovo: 'europa', 'N. Cyprus': 'asien', 'Siachen Glacier': 'asien', 'Indian Ocean Ter.': 'asien' };
const kontinentZuNr = new Map(Object.entries(NUMMERN).flatMap(([id, nr]) => nr.split(' ').map((n) => [n, id])));
export const kontinentVon = (nr, name) => kontinentZuNr.get(nr) ?? OHNE_NUMMER[name];
