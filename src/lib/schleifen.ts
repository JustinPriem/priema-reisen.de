import type { ImageMetadata } from 'astro';

/** Kurzes, stummes Video in Dauerschleife, das mitten zwischen den Fotos einer Station läuft. */
export interface Schleife { video: string; standbild: ImageMetadata; text: string }

const videos = import.meta.glob<string>('/src/content/reisen/*/schleifen/*.mp4', { eager: true, query: '?url', import: 'default' });
const standbilder = import.meta.glob<{ default: ImageMetadata }>('/src/content/reisen/*/schleifen/*.jpg', { eager: true });

/**
 * `texte` ist `schleife` bei der Station: eine Beschreibung oder eine Liste davon.
 * Die Dateien heißen `<ort>`, ab dem zweiten Video `<ort>-2`, `<ort>-3` und so weiter.
 */
export function schleifenVon(reise: string, ort: string, texte: string | string[] = []): Schleife[] {
  return [texte].flat().map((text, i) => {
    const name = i ? `${ort}-${i + 1}` : ort;
    const pfad = `/src/content/reisen/${reise}/schleifen/${name}`;
    const video = videos[`${pfad}.mp4`];
    const standbild = standbilder[`${pfad}.jpg`]?.default;
    if (!video || !standbild) throw new Error(`Schleife bei "${ort}" in "${reise}": Es fehlt schleifen/${name}.mp4 oder das Standbild schleifen/${name}.jpg.`);
    return { video, standbild, text };
  });
}
