const basis = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Interner Link mit Basispfad: GitHub Pages liefert die Seite unter /<repo>/ aus, lokal ist es /. */
export const intern = (ziel: string) => basis + ziel;
