export const GRUPPEN = [
  { id: 'raubtiere', name: 'Raubtiere' },
  { id: 'riesen', name: 'Große Pflanzenfresser' },
  { id: 'antilopen', name: 'Antilopen' },
  { id: 'kleinsaeuger', name: 'Affen und kleine Säugetiere' },
  { id: 'voegel', name: 'Vögel' },
  { id: 'reptilien', name: 'Reptilien und Frösche' },
  { id: 'insekten', name: 'Insekten' },
  { id: 'krabbeltiere', name: 'Spinnen und Krabbeltiere' },
];

/** Sammel-Abzeichen. Stehen mehrere Tiere in einer Klammer, genügt eines davon. */
export const ABZEICHEN = [
  { name: 'Big Five', text: 'Die fünf Großen der Safari', tiere: ['loewe', 'leopard', 'elefant', 'kaffernbueffel', ['breitmaulnashorn', 'spitzmaulnashorn']] },
  { name: 'Little Five', text: 'Die kleinen Namensvettern der Big Five', tiere: ['ameisenloewe', 'pantherschildkroete', 'elefantenspitzmaus', 'bueffelweber', 'nashornkaefer'] },
  { name: 'Alle Katzen', text: 'Vom Löwen bis zur Schwarzfußkatze', tiere: ['loewe', 'leopard', 'gepard', 'karakal', 'serval', 'falbkatze', 'schwarzfusskatze'] },
  { name: 'Adlerauge', text: 'Fünf Greifvögel am Himmel', tiere: ['schreiseeadler', 'gaukler', 'kampfadler', 'raubadler', 'sekretaer'] },
  { name: 'Nachteulen', text: 'Sieben Eulen aus Namibia und Botswana', tiere: ['blassuhu', 'fleckenuhu', 'suedbuescheleule', 'zwergohreule', 'perlkauz', 'schleiereule', 'fischeule'] },
  { name: 'Am großen Fluss', text: 'Unterwegs an Okavango und Chobe', tiere: ['flusspferd', 'nilkrokodil', 'letschwe', 'nilwaran', 'graufischer', 'klaffschnabel'] },
  { name: 'Prächtige Hörner', text: 'Die großen Antilopen', tiere: ['oryx', 'kudu', 'elenantilope', 'rappenantilope', 'pferdeantilope', 'streifengnu'] },
  { name: 'Nachtschicht', text: 'Nur mit Glück und Taschenlampe', tiere: ['erdferkel', 'stachelschwein', 'springhase', 'galago', 'schabrackenhyaene', 'schuppentier'] },
  { name: 'Krabbelkiste', text: 'Von der Gottesanbeterin bis zur Spinne', tiere: ['gottesanbeterin', 'stabheuschrecke', 'heuschrecke', 'nachtfalter', 'pillendreher', 'radspinne', 'tausendfuesser'] },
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

const WORTTEILE = /(?<=\p{L}{3})(?<!Schab)(?=(?:nashorn|hyäne|schakal|männchen|adler|antilope|manguste|schwein|katze|büffel|krokodil|schildkröte|chamäleon|schnabel|storch|vogel|fischer|racke|geier|trappe|kranich|pavian|meerkatze|hörnchen|schlange|viper|otter|spitzmaus|frosch|käfer|heuschrecke|anbeterin|falter|raupe|wespe|füßer|spinne|skorpion|reiher|pelikan|flamingo|zebra|böckchen|ducker|bock|gnu|hase|schliefer|fresser|weber|toko|perlhuhn|eule|kauz|uhu|gans|waran|python|mamba|kobra|gecko|agame)(?:s|n|en)?(?![\p{L}]*\u00AD))/gu;

/** Setzt weiche Trennstellen, damit lange Tiernamen am Handy sinnvoll umbrechen. */
export const trennbar = (name) => name.replace(WORTTEILE, '\u00AD').replace('Afrikanische', 'Afrika\u00ADnische');

/**
 * Wo wurde ein Tier gesehen? `orte` sind belegte Fundorte, `ohneOrt` Reisen, bei denen der Ort offen ist.
 * reisen: [{ id, tiere, stationen: [{ ort, tiere }] }], bilder: [{ reise, ort, tiere }]
 */
export function fundorte(tier, reisen, bilder, unterwegs = 'unterwegs') {
  const orte = [];
  const ohneOrt = [];
  if (tier.geheim) return { orte, ohneOrt };
  for (const r of reisen) {
    const fotos = bilder.filter((b) => b.reise === r.id && b.tiere.includes(tier.id));
    const hier = new Set([
      ...r.stationen.filter((s) => s.tiere.includes(tier.id)).map((s) => s.ort),
      ...fotos.map((b) => b.ort).filter((o) => o !== unterwegs),
    ]);
    // Hatte die Reise nur eine Station, steht der Ort auch ohne weitere Angabe fest.
    const stationen = new Set(r.stationen.map((s) => s.ort));
    if (!hier.size && r.tiere.includes(tier.id) && stationen.size === 1) hier.add([...stationen][0]);
    if (hier.size) orte.push(...[...hier].map((ort) => ({ ort, reise: r.id })));
    else if (fotos.length || r.tiere.includes(tier.id)) ohneOrt.push(r.id);
  }
  return { orte, ohneOrt };
}
