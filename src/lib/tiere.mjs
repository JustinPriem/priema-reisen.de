export const GRUPPEN = [
  { id: 'raubtiere', name: 'Raubtiere' },
  { id: 'riesen', name: 'Große Pflanzenfresser' },
  { id: 'antilopen', name: 'Antilopen' },
  { id: 'kleinsaeuger', name: 'Affen und kleine Säugetiere' },
  { id: 'voegel', name: 'Vögel' },
  { id: 'reptilien', name: 'Reptilien und Frösche' },
  { id: 'krabbeltiere', name: 'Krabbeltiere' },
];

/** Sammel-Abzeichen. Stehen mehrere Tiere in einer Klammer, genügt eines davon. */
export const ABZEICHEN = [
  { name: 'Big Five', text: 'Die fünf Großen der Safari', tiere: ['loewe', 'leopard', 'elefant', 'kaffernbueffel', ['breitmaulnashorn', 'spitzmaulnashorn']] },
  { name: 'Alle Katzen', text: 'Vom Löwen bis zur Schwarzfußkatze', tiere: ['loewe', 'leopard', 'gepard', 'karakal', 'serval', 'falbkatze', 'schwarzfusskatze'] },
  { name: 'Adlerauge', text: 'Fünf Greifvögel am Himmel', tiere: ['schreiseeadler', 'gaukler', 'kampfadler', 'raubadler', 'sekretaer'] },
  { name: 'Am großen Fluss', text: 'Unterwegs an Okavango und Chobe', tiere: ['flusspferd', 'nilkrokodil', 'letschwe', 'nilwaran', 'graufischer', 'klaffschnabel'] },
  { name: 'Prächtige Hörner', text: 'Die großen Antilopen', tiere: ['oryx', 'kudu', 'elenantilope', 'rappenantilope', 'pferdeantilope', 'streifengnu'] },
  { name: 'Nachtschicht', text: 'Nur mit Glück und Taschenlampe', tiere: ['erdferkel', 'stachelschwein', 'springhase', 'galago', 'schabrackenhyaene', 'schuppentier'] },
];

/** Welche Tiere eines Abzeichens gesehen wurden. `gesehen` ist ein Set mit Kürzeln. */
export function stand(abzeichen, gesehen) {
  const felder = abzeichen.tiere.map((t) => {
    const auswahl = [t].flat();
    const treffer = auswahl.find((id) => gesehen.has(id));
    return { id: treffer ?? auswahl[0], gesehen: Boolean(treffer) };
  });
  const anzahl = felder.filter((f) => f.gesehen).length;
  return { felder, anzahl, fertig: anzahl === felder.length };
}

const WORTTEILE = /(?<=\p{L}{3})(?<!Schab)(?=(?:nashorn|hyäne|schakal|männchen|adler|antilope|manguste|schwein|katze|büffel|krokodil|schildkröte|chamäleon|schnabel|storch|vogel|fischer|racke|geier|trappe|kranich|pavian|meerkatze|hörnchen|schlange|viper|otter|frosch|käfer|spinne|skorpion|reiher|pelikan|flamingo|zebra|böckchen|ducker|bock|gnu|hase|schliefer|fresser|weber|toko|perlhuhn|eule|kauz|uhu|gans|waran|python|mamba|kobra|gecko|agame)(?:s|n|en)?(?![\p{L}]*\u00AD))/gu;

/** Setzt weiche Trennstellen, damit lange Tiernamen am Handy sinnvoll umbrechen. */
export const trennbar = (name) => name.replace(WORTTEILE, '\u00AD').replace('Afrikanische', 'Afrika\u00ADnische');
