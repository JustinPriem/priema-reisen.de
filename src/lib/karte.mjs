/** Kartengröße in eigenen Einheiten. Alle Punkte sind darauf bezogen. */
export const BREITE = 1000;
export const HOEHE = 760;
export const MAX_ZOOM = 30;

export const START = { k: 1, x: 0, y: 0 };

/** Hält den Ausschnitt innerhalb der Karte. */
export function begrenzen({ k, x, y }) {
  const zoom = Math.min(MAX_ZOOM, Math.max(1, k));
  return {
    k: zoom,
    x: Math.min(0, Math.max(BREITE * (1 - zoom), x)),
    y: Math.min(0, Math.max(HOEHE * (1 - zoom), y)),
  };
}

/** Zoomt um den Faktor und behält die Mitte des Ausschnitts. */
export function zoomen({ k, x, y }, faktor) {
  const neu = Math.min(MAX_ZOOM, Math.max(1, k * faktor));
  const mx = (BREITE / 2 - x) / k;
  const my = (HOEHE / 2 - y) / k;
  return begrenzen({ k: neu, x: BREITE / 2 - mx * neu, y: HOEHE / 2 - my * neu });
}

/**
 * Ausschnitt, in dem alle Punkte sichtbar und getrennt sind, aber nicht näher als nötig.
 * `pixel` = Bildschirmpixel je Karteneinheit bei Zoom 1.
 */
export function ausschnitt(punkte, pixel) {
  const xs = punkte.map((p) => p.x);
  const ys = punkte.map((p) => p.y);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const genug = (90 * (punkte.length - 1)) / (Math.max(x1 - x0, y1 - y0, 0.01) * pixel);
  const k = Math.min(MAX_ZOOM, genug, (BREITE * 0.6) / Math.max(x1 - x0, 1), (HOEHE * 0.6) / Math.max(y1 - y0, 1));
  return begrenzen({ k, x: BREITE / 2 - ((x0 + x1) / 2) * k, y: HOEHE / 2 - ((y0 + y1) / 2) * k });
}

/**
 * Fasst Punkte zusammen, die auf dem Bildschirm näher als `abstand` Pixel liegen.
 * `pixel` = Bildschirmpixel je Karteneinheit bei Zoom 1.
 */
export function buendeln(punkte, k, pixel, abstand = 34) {
  const gruppen = punkte.map((p) => ({ x: p.x, y: p.y, punkte: [p] }));
  for (let i = 0; i < gruppen.length; i++) {
    for (let j = i + 1; j < gruppen.length; j++) {
      const a = gruppen[i];
      const b = gruppen[j];
      if (Math.hypot(a.x - b.x, a.y - b.y) * k * pixel >= abstand) continue;
      a.punkte.push(...b.punkte);
      a.x = a.punkte.reduce((s, p) => s + p.x, 0) / a.punkte.length;
      a.y = a.punkte.reduce((s, p) => s + p.y, 0) / a.punkte.length;
      gruppen.splice(j, 1);
      // Der Mittelpunkt hat sich verschoben, also von vorn prüfen.
      i = -1;
      break;
    }
  }
  return gruppen;
}

/**
 * Verbindet Punkte der Reihe nach mit leichten Bögen. Die Bögen zeigen die
 * Reihenfolge, nicht den Straßenverlauf. Lange Abschnitte bekommen einen Pfeil.
 */
export function route(punkte, mindestlaenge = 60) {
  const r = (n) => Math.round(n * 10) / 10;
  let d = '';
  const pfeile = [];
  punkte.forEach((p, i) => {
    if (i === 0) {
      d = `M${r(p.x)} ${r(p.y)}`;
      return;
    }
    const a = punkte[i - 1];
    const dx = p.x - a.x;
    const dy = p.y - a.y;
    const cx = (a.x + p.x) / 2 + dy * 0.14;
    const cy = (a.y + p.y) / 2 - dx * 0.14;
    d += `Q${r(cx)} ${r(cy)} ${r(p.x)} ${r(p.y)}`;
    if (Math.hypot(dx, dy) < mindestlaenge) return;
    pfeile.push({
      x: r((a.x + 2 * cx + p.x) / 4),
      y: r((a.y + 2 * cy + p.y) / 4),
      winkel: r((Math.atan2(dy, dx) * 180) / Math.PI),
    });
  });
  return { d, pfeile };
}
