import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { FARBEN } from './lib/farben.mjs';
import { KONTINENTE, LAENDER } from './lib/kontinente.mjs';
import { MOTIVE } from './lib/motive.mjs';
import { GRUPPEN } from './lib/tiere.mjs';

const orte = defineCollection({
  loader: file('src/content/orte.json'),
  schema: z.object({
    name: z.string(),
    // Neue Länder in src/lib/kontinente.mjs ergänzen
    land: z.enum(Object.keys(LAENDER) as [keyof typeof LAENDER]),
    info: z.string(),
    // Symbolbild, solange Fotos fehlen
    motiv: z.enum(MOTIVE as [string, ...string[]]).optional(),
    lat: z.number().min(-90).max(90),
    lon: z.number().min(-180).max(180),
  }),
});

const tiere = defineCollection({
  loader: file('src/content/tiere.json'),
  schema: z.object({
    name: z.string(),
    latein: z.string(),
    gruppe: z.enum(GRUPPEN.map((g) => g.id) as [string, ...string[]]),
    laender: z.array(z.enum(['Namibia', 'Botswana', 'Europa'])).min(1),
    text: z.string(),
    // Wie giftig? Steht auch unter jedem Foto des Tieres
    gift: z.string().optional(),
    // Foto für Medaille und Fenster, zum Beispiel „2024-kalahari/kalahari/wildlife-224“. Sonst das erste.
    hauptbild: z.string().optional(),
    // Gesehen, aber ohne Foto und ohne bestimmte Reise
    gesehen: z.boolean().default(false),
    // Von Wilderei bedroht: Fundort nie zeigen
    geheim: z.boolean().default(false),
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
    // Bestimmt, auf welcher Seite die Reise steht
    kontinent: z.enum(KONTINENTE.map((k) => k.id) as [string, ...string[]]).default('afrika'),
    // Symbolbilder der Reise, solange Fotos fehlen
    motive: z.array(z.enum(MOTIVE as [string, ...string[]])).optional(),
    // Bestimmt die Reihenfolge in der Timeline
    start: z.string().regex(/^\d{4}(-\d{2})?$/, 'Bitte als "JJJJ-MM" oder "JJJJ" in Anführungszeichen schreiben'),
    // Farbe des Urlaubs auf Karte und Timeline, siehe src/lib/farben.mjs
    farbe: z.enum(Object.keys(FARBEN) as [keyof typeof FARBEN]),
    zeitraum: z.string(),
    kurz: z.string(),
    // Die drei Bilder in der Timeline als "<ort>/<sammlung>-<nummer>", das erste groß. Ohne Angabe die ersten drei der Reise.
    vorschau: z.array(z.string()).max(3).default([]),
    videos: z.array(z.object({ id: z.string(), titel: z.string() })).default([]),
    stationen: z
      .array(z.object({ ort: z.string(), text: z.string().optional(), video: z.string().optional(), schleife: z.union([z.string(), z.array(z.string())]).optional(), camps: z.array(z.object({ name: z.string(), naechte: z.number().int().positive().optional(), abendessen: z.string().optional() })).default([]), wissen: z.array(z.object({ titel: z.string(), text: z.string() })).default([]), tiere: z.array(z.string()).default([]) }))
      .default([]),
    // Auf dieser Reise gesehene Tiere, Kürzel aus tiere.json
    tiere: z.array(z.string()).default([]),
  }),
});

export const collections = { orte, reisen, tiere };
