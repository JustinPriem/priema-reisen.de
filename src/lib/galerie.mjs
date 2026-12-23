/** Sortierungen der Galerie. `folge` ist die Reihenfolge, in der die Bilder auf der Seite stehen. */
const VERGLEICH = {
  folge: (a, b) => a.nr - b.nr,
  rueckwaerts: (a, b) => b.nr - a.nr,
  thema: (a, b) => a.thema - b.thema || a.nr - b.nr,
  ort: (a, b) => a.ort.localeCompare(b.ort, 'de') || a.nr - b.nr,
};

/** Sortiert Einträge mit `nr`, `thema` (Platz in SAMMLUNGEN) und `ort` (Name), ohne die Liste zu verändern. */
export const sortiere = (liste, art) => [...liste].sort(VERGLEICH[art] ?? VERGLEICH.folge);

/** Ordnet die Bilder einer Reise nach ihrer Route. Bilder ohne Station stehen am Ende. */
export function nachRoute(bilder, stationen) {
  const platz = (b) => {
    const i = stationen.findIndex((s) => s.ort === b.ort);
    return i < 0 ? stationen.length : i;
  };
  return [...bilder].sort((a, b) => platz(a) - platz(b));
}
