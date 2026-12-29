/**
 * Teilt Bilder so in Reihen, dass jede Reihe die volle Breite füllt, auch die letzte.
 * `formen` sind die Seitenverhältnisse (Breite durch Höhe), `hoehe` ist die gewünschte Reihenhöhe in Pixeln.
 * Gesucht ist die Aufteilung, deren Reihenhöhen dem Wunsch insgesamt am nächsten kommen.
 * Ergebnis: Anzahl der Bilder je Reihe.
 */
export function teileReihen(formen, breite, hoehe, luecke = 0) {
  const kosten = [0];
  const beginn = [0];
  for (let ende = 1; ende <= formen.length; ende++) {
    kosten[ende] = Infinity;
    let summe = 0;
    for (let start = ende - 1; start >= 0; start--) {
      summe += formen[start];
      const platz = breite - (ende - start - 1) * luecke;
      const h = platz / summe;
      // Noch flachere Reihen lohnen sich nie, ein einzelnes Bild ist immer erlaubt.
      if (start < ende - 1 && h < hoehe / 3) break;
      const k = kosten[start] + Math.log(h / hoehe) ** 2;
      if (k < kosten[ende]) {
        kosten[ende] = k;
        beginn[ende] = start;
      }
    }
  }
  const reihen = [];
  for (let ende = formen.length; ende > 0; ende = beginn[ende]) reihen.unshift(ende - beginn[ende]);
  return reihen;
}

/**
 * Verteilt Bilder um ein Video in der Mitte: `links` und `rechts` stehen gestapelt daneben,
 * `davor` und `danach` als eigene Blöcke darüber und darunter. Ein oder zwei Bilder allein
 * würden keine Reihe füllen, deshalb haben `davor` und `danach` je keine oder mindestens drei.
 */
export function teileUmMitte(bilder) {
  const n = bilder.length;
  if (n < 4) return { davor: bilder, links: [], rechts: [], danach: [] };
  const je = n <= 6 ? Math.ceil(n / 2) : 2;
  const start = n <= 6 ? 0 : n < 10 ? n - 4 : Math.ceil(n / 2) - 2;
  return {
    davor: bilder.slice(0, start),
    links: bilder.slice(start, start + je),
    rechts: bilder.slice(start + je, start + 2 * je),
    danach: bilder.slice(start + 2 * je),
  };
}

/** Höchste Reihe in Pixeln, damit ein oder zwei Bilder allein nicht riesig werden. */
export const hoechstens = (hoehe) => Math.max(hoehe * 1.7, 230);

/** Ordnet die sichtbaren Kinder eines Blocks (siehe Block.astro) an. */
export function ordneBlock(block) {
  const breite = block.clientWidth;
  const kinder = [...block.children].filter((k) => !k.hidden);
  if (!breite || !kinder.length) return;
  const stil = getComputedStyle(block);
  const luecke = parseFloat(stil.columnGap) || 0;
  const hoehe = parseFloat(stil.getPropertyValue('--hoehe')) * parseFloat(getComputedStyle(document.documentElement).fontSize);
  const formen = kinder.map((k) => Number(k.style.getPropertyValue('--form')));
  const reihen = teileReihen(formen, breite, hoehe, luecke);
  let i = 0;
  for (const anzahl of reihen) {
    const summe = formen.slice(i, i + anzahl).reduce((a, b) => a + b, 0);
    const platz = breite - (anzahl - 1) * luecke;
    // Nur ein oder zwei Bilder allein dürfen schmaler als die Seite bleiben.
    const voll = formen.length > 2 ? 1 : Math.min(1, (hoechstens(hoehe) * summe) / platz);
    for (const ende = i + anzahl; i < ende; i++) {
      kinder[i].style.setProperty('--anteil', ((formen[i] / summe) * voll).toFixed(6));
      kinder[i].style.setProperty('--fugen', String(anzahl - 1));
    }
  }
  block.dataset.geordnet = '';
}
