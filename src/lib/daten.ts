import tierdatei from '../content/tiere.json';
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';
import { bildAusPfad, bildfolge, istTitelbild, UNTERWEGS } from './bilder.mjs';
import { LAENDER } from './kontinente.mjs';
import { schleifenVon, type Schleife } from './schleifen';
import { fundorte } from './tiere.mjs';
import { GANZE_REISE, ohneEndung, tonAusPfad } from './ton.mjs';

export interface Bild {
  src: ImageMetadata;
  alt: string;
  reise: string;
  ort: string;
  sammlung?: string;
  titelbild: boolean;
  pfad: string;
  tiere: string[];
  ton?: string;
  unterschrift: string;
}

export type Tier = Awaited<ReturnType<typeof ladeDaten>>['tiere'][number];

export interface Aufenthalt {
  reise: CollectionEntry<'reisen'>;
  text?: string;
  camps: { name: string; naechte?: number }[];
  video?: { id: string; titel: string };
  schleifen: Schleife[];
  bilder: Bild[];
  tiere: Tier[];
  ton?: string;
}

const dateien = import.meta.glob<{ default: ImageMetadata }>(
  '/src/content/reisen/*/bilder/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

const tondateien = import.meta.glob<string>(
  '/src/content/reisen/*/{ton,bilder/*}/*.{mp3,m4a,ogg,opus,oga,aac,wav,amr,MP3,M4A,OGG,OPUS,AAC,WAV}',
  { eager: true, query: '?url', import: 'default' },
);

/** Bilder einer Reise in der Timeline: die unter `vorschau` genannten, sonst die ersten drei. */
export function vorschauVon(bilder: Bild[], reise: CollectionEntry<'reisen'>) {
  const eigene = bilder.filter((b) => b.reise === reise.id);
  if (!reise.data.vorschau.length) return eigene.slice(0, 3);
  return reise.data.vorschau.map((name) => {
    const bild = eigene.find((b) => b.pfad.includes(`/bilder/${name}-`));
    if (!bild) throw new Error(`Vorschau der Reise "${reise.id}": Das Bild "${name}" fehlt.`);
    return bild;
  });
}

/** Titelbild einer Reise. Das Lagerfeuer in Xade trägt auch die 00, gehört aber dem Thema „Camps“. */
export function titelbildVon(bilder: Bild[], reise: string) {
  const bild = bilder.find((b) => b.reise === reise && b.titelbild && b.sammlung !== 'camps') ?? bilder.find((b) => b.reise === reise);
  if (!bild) throw new Error(`Startseite: Die Reise "${reise}" hat noch kein Foto. Bitte in src/lib/kontinente.mjs eine andere nennen.`);
  return bild;
}

export async function ladeDaten() {
  const orte = await getCollection('orte');
  const reisen = (await getCollection('reisen')).sort((a, b) => b.data.start.localeCompare(a.data.start));
  const ortNach = new Map(orte.map((o) => [o.id, o]));
  // Reihenfolge wie in der Datei, bekannte Arten zuerst
  const platz = new Map(tierdatei.map((t, i) => [t.id, i]));
  const tierliste = (await getCollection('tiere')).sort((a, b) => platz.get(a.id)! - platz.get(b.id)!);
  const tierNach = new Map(tierliste.map((t) => [t.id, t]));

  for (const reise of reisen) {
    for (const t of reise.data.tiere) {
      if (!tierNach.has(t)) throw new Error(`Reise "${reise.id}": Das Tier "${t}" fehlt in src/content/tiere.json.`);
    }
    for (const s of reise.data.stationen) {
      for (const t of s.tiere) {
        const tier = tierNach.get(t);
        if (!tier) throw new Error(`Reise "${reise.id}", "${s.ort}": Das Tier "${t}" fehlt in src/content/tiere.json.`);
        if (tier.data.geheim) {
          throw new Error(`Reise "${reise.id}", "${s.ort}": "${t}" zum Schutz vor Wilderei bitte nur bei der ganzen Reise eintragen, nicht bei einer Station.`);
        }
      }
      if (!ortNach.has(s.ort)) {
        throw new Error(`Reise "${reise.id}": Der Ort "${s.ort}" fehlt in src/content/orte.json.`);
      }
      const { land } = ortNach.get(s.ort)!.data;
      if (LAENDER[land].kontinent !== reise.data.kontinent) {
        throw new Error(`Reise "${reise.id}": "${s.ort}" liegt in ${land}, als Kontinent ist aber "${reise.data.kontinent}" eingetragen.`);
      }
      if (s.video && !reise.data.videos.some((v) => v.id === s.video)) {
        throw new Error(`Reise "${reise.id}": Das Video "${s.video}" bei "${s.ort}" fehlt in der Liste "videos".`);
      }
    }
  }

  const tonZuFoto = new Map<string, string>();
  const tonZuOrt = new Map<string, string>();
  for (const [pfad, url] of Object.entries(tondateien)) {
    const t = tonAusPfad(pfad);
    if (t.foto) {
      if (!Object.keys(dateien).some((d) => ohneEndung(d) === t.foto)) {
        throw new Error(`Sprachnachricht "${pfad}": Daneben fehlt ein Foto mit genau demselben Namen.`);
      }
      tonZuFoto.set(t.foto, url);
    } else {
      const reise = reisen.find((r) => r.id === t.reise);
      if (!reise || (t.ort !== GANZE_REISE && !reise.data.stationen.some((s) => s.ort === t.ort))) {
        throw new Error(`Sprachnachricht "${pfad}": "${t.ort}" ist keine Station der Reise. Für die ganze Reise bitte "${GANZE_REISE}" nennen.`);
      }
      tonZuOrt.set(`${t.reise}/${t.ort}`, url);
    }
  }

  const bilder: Bild[] = Object.entries(dateien)
    .sort(([a], [b]) => bildfolge(a, b))
    .map(([pfad, modul]) => {
      const info = bildAusPfad(pfad);
      const reise = reisen.find((r) => r.id === info.reise);
      if (!reise) throw new Error(`Zum Bild "${pfad}" fehlt die Datei index.md der Reise.`);
      if (info.ort !== UNTERWEGS && !reise.data.stationen.some((s) => s.ort === info.ort)) {
        throw new Error(`Bild "${pfad}": "${info.ort}" ist keine Station der Reise "${reise.id}".`);
      }
      for (const t of info.tiere) {
        const tier = tierNach.get(t);
        if (!tier) throw new Error(`Bild "${pfad}": Das Tier "+${t}" fehlt in src/content/tiere.json.`);
        if (tier.data.geheim && info.ort !== UNTERWEGS) {
          throw new Error(`Bild "${pfad}": Zum Schutz vor Wilderei bitte in den Ordner "${UNTERWEGS}" legen, damit der Fundort nicht erscheint.`);
        }
      }
      const ortName = ortNach.get(info.ort)?.data.name ?? 'Unterwegs';
      return {
        src: modul.default,
        alt: info.beschreibung || `Foto: ${ortName}, ${reise.data.zeitraum}`,
        reise: info.reise,
        ort: info.ort,
        sammlung: info.sammlung,
        titelbild: istTitelbild(pfad),
        pfad,
        tiere: info.tiere,
        ton: tonZuFoto.get(ohneEndung(pfad)),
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
          camps: s.camps,
          video: reise.data.videos.find((v) => v.id === s.video),
          schleifen: schleifenVon(reise.id, ortId, s.schleife),
          bilder: bilder.filter((b) => b.reise === reise.id && b.ort === ortId),
          tiere: tiere.filter((t) => t.fundorte.some((f) => f.reise === reise.id && f.ort === ortId)),
          ton: tonZuOrt.get(`${reise.id}/${ortId}`),
        })),
    );

  const reisedaten = reisen.map((r) => ({ id: r.id, tiere: r.data.tiere, stationen: r.data.stationen }));
  const tiere = tierliste.map((t) => {
    const fotos = bilder.filter((b) => b.tiere.includes(t.id));
    const auf = reisen.filter((r) => r.data.tiere.includes(t.id) || r.data.stationen.some((s) => s.tiere.includes(t.id)) || fotos.some((b) => b.reise === r.id));
    const { orte: gefunden, ohneOrt } = fundorte({ id: t.id, geheim: t.data.geheim }, reisedaten, bilder, UNTERWEGS);
    return { id: t.id, ...t.data, fundorte: gefunden, ohneOrt, bilder: fotos, reisen: auf, gesehen: t.data.gesehen || auf.length > 0 };
  });

  const reiseTon = (reiseId: string) => tonZuOrt.get(`${reiseId}/${GANZE_REISE}`);

  return { reiseTon, orte, reisen, bilder, ortNach, aufenthalte, tiere };
}
