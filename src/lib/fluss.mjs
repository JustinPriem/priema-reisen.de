/** Flussabschnitt einer Reise in einer 100 × 400 großen Fläche: Start, dann Kurven (je zwei Griffe und Ziel). */
const START = [50, 0];
const KURVEN = [
  [50, 60, 12, 80, 20, 150],
  [28, 220, 88, 230, 76, 300],
  [64, 370, 50, 350, 50, 400],
];

/** Verbindet die Abschnitte aller Felder zu einem Pfad. Ein Feld ist { x, y, breite, hoehe }. */
export function flussPfad(felder) {
  const r = (n) => Math.round(n * 10) / 10;
  return felder
    .map(({ x, y, breite, hoehe }, i) => {
      const punkte = (zahlen) => zahlen.map((n, j) => r(j % 2 ? y + (n / 400) * hoehe : x + (n / 100) * breite)).join(' ');
      return (i === 0 ? `M${punkte(START)}` : '') + KURVEN.map((k) => `C${punkte(k)}`).join('');
    })
    .join('');
}

export const ABSCHNITT = flussPfad([{ x: 0, y: 0, breite: 100, hoehe: 400 }]);

/**
 * Nächste Stelle des Wagens auf dem Weg zum Ziel, `dauer` in Millisekunden.
 * Er fährt weich nach, bleibt aber nie weiter als `grenze` zurück, sonst verschwindet er bei schnellem Scrollen aus dem Bild.
 */
export function folge(ort, ziel, dauer, grenze) {
  const nah = Math.max(ziel - grenze, Math.min(ziel + grenze, ort));
  return nah + (ziel - nah) * (1 - Math.exp(-dauer / 160));
}

/** Findet in nach y sortierten Punkten den ersten Eintrag ab der Höhe y. */
export function stelle(punkte, y) {
  let von = 0;
  let bis = punkte.length - 1;
  while (von < bis) {
    const mitte = (von + bis) >> 1;
    if (punkte[mitte].y < y) von = mitte + 1;
    else bis = mitte;
  }
  return von;
}
