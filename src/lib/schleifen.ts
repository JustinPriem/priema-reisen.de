import type { ImageMetadata } from 'astro';

/** Kurzes, stummes Video in Dauerschleife, das mitten zwischen den Fotos einer Station läuft. */
export interface Schleife { video: string; standbild: ImageMetadata; text: string }

const videos = import.meta.glob<string>('/src/content/reisen/*/schleifen/*.mp4', { eager: true, query: '?url', import: 'default' });
const standbilder = import.meta.glob<{ default: ImageMetadata }>('/src/content/reisen/*/schleifen/*.jpg', { eager: true });

/** `text` ist `schleife` bei der Station und beschreibt das Video. */
export function schleifeVon(reise: string, ort: string, text?: string): Schleife | undefined {
  if (!text) return undefined;
  const pfad = `/src/content/reisen/${reise}/schleifen/${ort}`;
  const video = videos[`${pfad}.mp4`];
  const standbild = standbilder[`${pfad}.jpg`]?.default;
  if (!video || !standbild) throw new Error(`Schleife bei "${ort}" in "${reise}": Es fehlt schleifen/${ort}.mp4 oder das Standbild schleifen/${ort}.jpg.`);
  return { video, standbild, text };
}
