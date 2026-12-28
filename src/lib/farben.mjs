/** Farben für die Urlaube. In index.md steht der Name, z. B. `farbe: rot`. */
export const FARBEN = {
  rot: '#b3261e',
  tuerkis: '#0b7a80',
  violett: '#6a3d9a',
  gruen: '#47761e',
  blau: '#1f55a5',
  pink: '#c02a78',
  schwarz: '#2b1a14',
  grau: '#6f6a66',
  orange: '#a8500f',
};

/** Hintergrund für einen Punkt: jede Farbe bekommt so viel Fläche, wie sie vorkommt. */
export function fuellung(farben) {
  const einzeln = [...new Set(farben)];
  if (einzeln.length === 1) return einzeln[0];
  let bis = 0;
  const teile = einzeln.map((farbe) => {
    const von = bis;
    bis += (farben.filter((f) => f === farbe).length / farben.length) * 360;
    return `${farbe} ${Math.round(von)}deg ${Math.round(bis)}deg`;
  });
  return `conic-gradient(${teile.join(', ')})`;
}
