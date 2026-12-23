import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import sharp from 'sharp';

const basis = (process.env.BASE_PATH ?? '').replace(/\/$/, '');
const skip = !existsSync('dist/index.html') && 'erst "npm run build" ausführen';

test('kein veröffentlichtes Bild enthält Metadaten wie GPS', { skip }, async () => {
  const bilder = globSync('dist/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}');
  const mitExif = await Promise.all(bilder.map(async (b) => ((await sharp(b).metadata()).exif ? b : null)));
  assert.deepEqual(mitExif.filter(Boolean), []);
});

test('alle internen Links und Bilder führen zu vorhandenen Dateien und Sprungzielen', { skip }, () => {
  const fehlt = [];
  for (const seite of globSync('dist/**/*.html')) {
    const html = readFileSync(seite, 'utf8');
    const ziele = [...html.matchAll(/\s(?:href|src|data-gross|data-ton|data-fototon)="([^"]+)"/g)].map((m) => m[1]);
    for (const m of html.matchAll(/srcset="([^"]+)"/g)) ziele.push(...m[1].split(/,\s+/).map((t) => t.replace(/\s+\d+w$/, '')));
    for (const ziel of ziele.filter((z) => z.startsWith('/'))) {
      if (!ziel.startsWith(`${basis}/`)) { fehlt.push(`${seite}: ${ziel} ohne Basispfad`); continue; }
      const [pfad, anker] = decodeURI(ziel.slice(basis.length)).split('#');
      const datei = `dist${pfad}${pfad.endsWith('/') ? 'index.html' : ''}`;
      if (!existsSync(datei) || (anker && !readFileSync(datei, 'utf8').includes(`id="${anker}"`))) fehlt.push(`${seite}: ${ziel}`);
    }
  }
  assert.deepEqual(fehlt, []);
});

test('keine Sprachnachricht verrät Titel oder Aufnahmeort', () => {
  const verdaechtig = ['©nam', '©xyz', 'TIT2', 'TXXX', 'loci'].map((t) => Buffer.from(t, 'latin1'));
  const funde = globSync('src/content/reisen/**/*.{mp3,m4a,MP3,M4A}').filter((d) => {
    const inhalt = readFileSync(d);
    return verdaechtig.some((v) => inhalt.includes(v));
  });
  assert.deepEqual(funde, [], 'Bitte mit dem ffmpeg-Befehl aus der README umwandeln');
});
