import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { bildAusPfad, UNTERWEGS } from './bilder.mjs';

export interface Bild {
  src: ImageMetadata;
  alt: string;
  reise: string;
  ort: string;
  sammlung?: string;
  unterschrift: string;
}

export interface Aufenthalt {
  reise: CollectionEntry<'reisen'>;
  text?: string;
  video?: { id: string; titel: string };
  bilder: Bild[];
}

const dateien = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/reisen/*/bilder/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export async function ladeDaten() {
  const orte = await getCollection('orte');
  const reisen = (await getCollection('reisen')).sort((a, b) => b.data.start.localeCompare(a.data.start));
  const ortNach = new Map(orte.map((o) => [o.id, o]));

  for (const reise of reisen) {
    for (const s of reise.data.stationen) {
      if (!ortNach.has(s.ort)) {
        throw new Error(`Reise "${reise.id}": Der Ort "${s.ort}" fehlt in src/content/orte.json.`);
      }
      if (s.video && !reise.data.videos.some((v) => v.id === s.video)) {
        throw new Error(`Reise "${reise.id}": Das Video "${s.video}" bei "${s.ort}" fehlt in der Liste "videos".`);
      }
    }
  }

  const bilder: Bild[] = Object.entries(dateien)
    .sort(([a], [b]) => a.localeCompare(b, 'de', { numeric: true }))
    .map(([pfad, modul]) => {
      const info = bildAusPfad(pfad);
      const reise = reisen.find((r) => r.id === info.reise);
      if (!reise) throw new Error(`Zum Bild "${pfad}" fehlt die Datei index.md der Reise.`);
      if (info.ort !== UNTERWEGS && !reise.data.stationen.some((s) => s.ort === info.ort)) {
        throw new Error(`Bild "${pfad}": "${info.ort}" ist keine Station der Reise "${reise.id}".`);
      }
      const ortName = ortNach.get(info.ort)?.data.name ?? 'Unterwegs';
      return {
        src: modul.default,
        alt: info.beschreibung || `Foto: ${ortName}, ${reise.data.zeitraum}`,
        reise: info.reise,
        ort: info.ort,
        sammlung: info.sammlung,
        unterschrift: `${info.beschreibung ? `${info.beschreibung}. ` : ''}${ortName}, ${reise.data.zeitraum}`,
      };
    });

  const aufenthalte = (ortId: string): Aufenthalt[] =>
    reisen.flatMap((reise) =>
      reise.data.stationen
        .filter((s) => s.ort === ortId)
        .map((s) => ({
          reise,
          text: s.text,
          video: reise.data.videos.find((v) => v.id === s.video),
          bilder: bilder.filter((b) => b.reise === reise.id && b.ort === ortId),
        })),
    );

  return { orte, reisen, bilder, ortNach, aufenthalte };
}
