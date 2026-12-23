import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { FARBEN } from './lib/farben.mjs';

const orte = defineCollection({
  loader: file('src/content/orte.json'),
  schema: z.object({
    name: z.string(),
    land: z.enum(['Namibia', 'Botswana', 'Simbabwe']),
    info: z.string(),
    lat: z.number().min(-29).max(-16.5),
    lon: z.number().min(11.5).max(29.5),
  }),
});

const reisen = defineCollection({
  loader: glob({
    base: './src/content/reisen',
    pattern: '*/index.md',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    titel: z.string(),
    // Bestimmt die Reihenfolge in der Timeline
    start: z.string().regex(/^\d{4}(-\d{2})?$/, 'Bitte als "JJJJ-MM" oder "JJJJ" in Anführungszeichen schreiben'),
    // Farbe des Urlaubs auf Karte und Timeline, siehe src/lib/farben.mjs
    farbe: z.enum(Object.keys(FARBEN) as [keyof typeof FARBEN]),
    zeitraum: z.string(),
    kurz: z.string(),
    videos: z.array(z.object({ id: z.string(), titel: z.string() })).default([]),
    stationen: z
      .array(z.object({ ort: z.string(), text: z.string().optional(), video: z.string().optional() }))
      .default([]),
  }),
});

export const collections = { orte, reisen };
