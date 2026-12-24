/** `titelreise`: Das Titelbild dieser Reise steht auch vorn auf der Kachel des Themas. */
export const SAMMLUNGEN = [
  { id: 'wildlife', titelreise: '2019-roadtrip', name: 'Wildlife', text: 'Vom Löwen bis zum Rentier' },
  { id: 'voegel', titelreise: '2022-roadtrip', name: 'Vögel', text: 'Beobachtet an Küsten, Flüssen und in Bäumen' },
  { id: 'landschaft', titelreise: '2023-roadtrip', name: 'Landschaften', text: 'Wüste, Meer, Schnee und Himmel' },
  { id: 'camps', name: 'Camps', text: 'Zelt, Feuer und Geländewagen' },
];

/** Ordnername für Bilder, die zu keiner Station gehören. */
export const UNTERWEGS = 'unterwegs';

/**
 * Liest die Bildangaben aus dem Ablageort:
 * …/reisen/<reise>/bilder/<ort>/<sammlung>-<beschreibung> +<tier>.jpg
 */
export function bildAusPfad(pfad) {
  const treffer = pfad.normalize('NFC').match(/\/reisen\/([^/]+)\/bilder\/([^/]+)\/([^/]+)\.[a-z]+$/i);
  if (!treffer) {
    throw new Error(`Das Bild "${pfad}" liegt nicht in einem Ortsordner. Richtig: bilder/<ort>/<datei>.jpg`);
  }
  const [, reise, ort, datei] = treffer;
  // „+loewe“ ordnet das Foto einem Tier aus tiere.json zu, auch mehrfach und mit Umlaut.
  const umlaute = { ä: 'ae', ö: 'oe', ü: 'ue', ß: 'ss' };
  const tiere = [...datei.matchAll(/\+([\p{L}]+)/gu)].map((t) => t[1].toLowerCase().replace(/[äöüß]/g, (b) => umlaute[b]));
  const name = datei.replace(/\s*\+[\p{L}]+/gu, '').trim();
  const [erstes, ...rest] = name.split(/[-_\s]+/);
  const kuerzel = erstes.toLowerCase().replace('ö', 'oe');
  const sammlung = SAMMLUNGEN.find((s) => s.id === kuerzel)?.id;
  const worte = (sammlung ? rest : [erstes, ...rest]).join(' ');
  const text = worte.replace(/^\d+\s+|\s+\d+$/g, '').trim();
  // Kameranamen wie IMG_1234 oder P1040512 beschreiben nichts.
  const beschreibung = /^(img|dsc[nf]?|dji|gopr|pxl|p(?=\d))?\d*(\s|$)/i.test(text) ? '' : text;
  return { reise, ort, sammlung, tiere, beschreibung: beschreibung.charAt(0).toUpperCase() + beschreibung.slice(1) };
}

/** Fotos mit der Nummer 00 sind Titelbilder und stehen überall vorn. */
export const istTitelbild = (pfad) => /\/(?:[^/\d\s_-]+[-_\s])?00[-_\s][^/]*$/.test(pfad);

/** Reihenfolge der Fotos: Titelbilder zuerst, dann nach Ort und Dateiname, Campfotos je Ort zuletzt. */
export function bildfolge(a, b) {
  const name = (pfad) => pfad.replace(/\/(camps[-_\s][^/]*)$/i, '/zz-$1');
  return Number(istTitelbild(b)) - Number(istTitelbild(a)) || name(a).localeCompare(name(b), 'de', { numeric: true });
}

/** Anzahl für die Karten auf der Startseite. */
export const bildzahl = (n) => (n === 0 ? 'Fotos folgen' : n === 1 ? '1 Bild' : `${n} Bilder`);

/** Teilt Bilder in Reihen: das erste groß, danach zwei oder drei nebeneinander, nie eins allein am Ende. */
export function reihen(bilder) {
  if (bilder.length < 3) return bilder.length ? [bilder] : [];
  const ergebnis = [bilder.slice(0, 1)];
  for (let i = 1; i < bilder.length; ) {
    const rest = bilder.length - i;
    const anzahl = rest === 2 || rest === 4 ? 2 : 3;
    ergebnis.push(bilder.slice(i, i + anzahl));
    i += anzahl;
  }
  return ergebnis;
}
