import { globSync, readFileSync, unlinkSync } from 'node:fs';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

/**
 * Astro legt neben den verkleinerten Bildern auch die Originale in den Build.
 * Die enthalten oft GPS-Daten und sind groß. Was keine Seite verwendet, fliegt raus.
 */
const originaleEntfernen = {
  name: 'originale-entfernen',
  hooks: {
    'astro:build:done': ({ dir, logger }) => {
      const dist = fileURLToPath(dir);
      const seiten = globSync('**/*.{html,css,js}', { cwd: dist })
        .map((d) => readFileSync(join(dist, d), 'utf8'))
        .join('\n');
      const verwendet = (name) => [name, encodeURI(name), encodeURIComponent(name)].some((n) => seiten.includes(n));
      const weg = globSync('_astro/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP}', { cwd: dist }).filter(
        (d) => !verwendet(basename(d)),
      );
      weg.forEach((d) => unlinkSync(join(dist, d)));
      logger.info(`${weg.length} Originalbilder entfernt`);
    },
  },
};

export default defineConfig({
  // Setzt der GitHub-Workflow, solange die Seite unter /<repo>/ liegt.
  base: process.env.BASE_PATH || '/',
  devToolbar: { enabled: false },
  integrations: [originaleEntfernen],
});
