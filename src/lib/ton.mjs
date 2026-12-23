/** Dateiname für die Sprachnachricht zur ganzen Reise: ton/reise.m4a */
export const GANZE_REISE = 'reise';

/**
 * Ordnet eine Sprachnachricht zu:
 * …/reisen/<reise>/ton/<ort>.m4a gehört zum Aufenthalt, ton/reise.m4a zur ganzen Reise,
 * …/reisen/<reise>/bilder/<ort>/<foto>.m4a zum gleichnamigen Foto.
 */
export function tonAusPfad(pfad) {
  const p = pfad.normalize('NFC');
  if (!/\.(mp3|m4a)$/i.test(p)) {
    throw new Error(`Sprachnachricht "${pfad}": Dieses Format spielt nicht jedes Handy ab. Bitte in M4A oder MP3 umwandeln, siehe README.`);
  }
  const [, reise, ort] = p.match(/\/reisen\/([^/]+)\/ton\/([^/]+)\.[^.]+$/) ?? [];
  if (ort) return { reise, ort };
  const [, foto] = p.match(/^(.*\/bilder\/[^/]+\/[^/]+)\.[^.]+$/) ?? [];
  if (foto) return { foto };
  throw new Error(`Die Sprachnachricht "${pfad}" liegt am falschen Platz. Richtig: ton/<ort>.m4a oder neben dem Foto.`);
}

/** Pfad ohne Endung, damit Foto und Ton zusammenfinden. */
export const ohneEndung = (pfad) => pfad.normalize('NFC').replace(/\.[^.]+$/, '');

/** 75 → „1:15“ */
export const dauer = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '');
