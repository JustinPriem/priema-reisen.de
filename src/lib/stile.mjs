/**
 * Farbwelten der Website. `welt` gilt für Startseite und allgemeine Seiten, die übrigen tragen
 * die Kennung ihres Kontinents. Jeder Schlüssel wird zur CSS-Variable (`sand` → `--sand`):
 * sand = Seitengrund, palme = helle Fläche, nacht/rinde = dunkle Flächen, duene = Knöpfe und Akzente,
 * himmel1 bis 3 = Verlauf im Seitenkopf, land1 bis 3 = bereiste Länder auf der Karte.
 */
export const STILE = {
  // Atlas und Luftpost: Nachtblau, Papierblau, Stempelrot
  welt: {
    sand: '#dfe9ef', palme: '#f6fafb', nacht: '#0f2238', rinde: '#28496a', duene: '#bd2f22', abend: '#e8563f', sonne: '#ffd166',
    text: '#12253a', leise: '#43586d', 'leise-hell': '#b9cddd', schatten: '8 18 32',
    himmel1: '#081426', himmel2: '#0f2f52', himmel3: '#1d5c86', fluss: '#2b74a3', trocken: '#aac3d3',
    meer: '#175075', nachbar: '#4f6f83', 'nachbar-rand': '#6d8a9b', 'name-klein': '#dbe8ef', land1: '#d8e6ec', land2: '#b9d3df', land3: '#c8dce6', 'land-rand': '#28496a',
  },
  // Namib und Okavango: Dünenrot, Palmstroh, dunkles Braun
  afrika: {
    sand: '#efd0a0', palme: '#fbf0da', nacht: '#2b1a14', rinde: '#5a3020', duene: '#a83a1a', abend: '#ee8a3a', sonne: '#f8c25c',
    text: '#2b1a14', leise: '#69402c', 'leise-hell': '#e6c9a2', schatten: '30 14 10',
    himmel1: '#35131f', himmel2: '#7a2420', himmel3: '#b5431f', fluss: '#2d7d80', trocken: '#cf9f64',
    meer: '#17565b', nachbar: '#4b2d20', 'nachbar-rand': '#6d4632', 'name-klein': '#c79f7c', land1: '#f0cf92', land2: '#e9a765', land3: '#f3b984', 'land-rand': '#7a3d22',
  },
  // Nordischer Winter und Ostsee: Tannengrün, Birkenweiß, Preiselbeere
  europa: {
    sand: '#e4ebe2', palme: '#f9fbf6', nacht: '#11302c', rinde: '#2d5750', duene: '#a4263a', abend: '#d9536a', sonne: '#f3d27c',
    text: '#132c29', leise: '#46605a', 'leise-hell': '#bcd3c8', schatten: '6 24 22',
    himmel1: '#0c2430', himmel2: '#17504f', himmel3: '#3c7d6b', fluss: '#3f86a0', trocken: '#b4c9c4',
    meer: '#1d5468', nachbar: '#4c6b62', 'nachbar-rand': '#6b8a7f', 'name-klein': '#dbe8df', land1: '#f1f0dc', land2: '#cfe0c2', land3: '#e2e6c8', 'land-rand': '#2d5750',
  },
  // Thailand: Tempelgold, Aubergine und Lotosrosa
  asien: {
    sand: '#f7dfe1', palme: '#fff6ef', nacht: '#34102f', rinde: '#6b2557', duene: '#a3195b', abend: '#e8772e', sonne: '#f7c548',
    text: '#33122e', leise: '#724060', 'leise-hell': '#e9c3d3', schatten: '30 6 28',
    himmel1: '#2c0c33', himmel2: '#7a1a5c', himmel3: '#c4502f', fluss: '#12827c', trocken: '#dfb3b4',
    meer: '#0f6a6c', nachbar: '#6f4a68', 'nachbar-rand': '#906a87', 'name-klein': '#f3dbe6', land1: '#f8d684', land2: '#f3b562', land3: '#f9c4a8', 'land-rand': '#6b2557',
  },
  // Mexiko: Ringelblume, Pink und Petrol
  nordamerika: {
    sand: '#ffeab0', palme: '#fffaea', nacht: '#0a383f', rinde: '#125a62', duene: '#c01654', abend: '#f0702c', sonne: '#ffd034',
    text: '#0c3238', leise: '#4a5a4c', 'leise-hell': '#b5dcd6', schatten: '4 30 34',
    himmel1: '#0a383f', himmel2: '#0d6a72', himmel3: '#c01654', fluss: '#0a8f98', trocken: '#e6c983',
    meer: '#0b7480', nachbar: '#3f6b63', 'nachbar-rand': '#64908a', 'name-klein': '#e0f0e4', land1: '#ffd97a', land2: '#ffb38a', land3: '#f8a9bd', 'land-rand': '#8c1444',
  },
};

/** CSS-Variablen einer Farbwelt für das style-Attribut. */
export const stilCss = (id) => Object.entries(STILE[id]).map(([k, v]) => `--${k}:${v}`).join(';');
