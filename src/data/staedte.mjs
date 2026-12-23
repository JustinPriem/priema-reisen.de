/**
 * Städte für die Detailkarte, die wichtigsten zuerst. `ab` = Vergrößerung, ab der sie erscheinen.
 * `ort` = gleicher Ort in orte.json, dann steht der Name nicht doppelt da. `aussen` = Nachbarland.
 */
export const STAEDTE = [
  { name: 'Windhoek', lon: 17.08, lat: -22.57, ort: 'windhoek', haupt: true },
  { name: 'Gaborone', lon: 25.91, lat: -24.65, haupt: true },
  { name: 'Maun', lon: 23.42, lat: -19.99 },
  { name: 'Swakopmund', lon: 14.54, lat: -22.67 },
  { name: 'Rundu', lon: 19.75, lat: -17.92 },
  { name: 'Francistown', lon: 27.5, lat: -21.17 },
  { name: 'Katima Mulilo', lon: 24.26, lat: -17.5 },
  { name: 'Lüderitz', lon: 15.16, lat: -26.65 },
  { name: 'Keetmanshoop', lon: 18.13, lat: -26.57 },
  { name: 'Ghanzi', lon: 21.64, lat: -21.7 },
  { name: 'Kasane', lon: 25.15, lat: -17.81 },
  { name: 'Grootfontein', lon: 18.12, lat: -19.57 },
  { name: 'Otjiwarongo', lon: 16.64, lat: -20.46, ort: 'otjiwarongo' },
  { name: 'Johannesburg', lon: 28.03, lat: -26.17, aussen: true },
  { name: 'Bulawayo', lon: 28.58, lat: -20.17, aussen: true },
  { name: 'Livingstone', lon: 25.86, lat: -17.86, aussen: true },
  { name: 'Upington', lon: 21.23, lat: -28.46, aussen: true },
  { name: 'Nata', lon: 26.19, lat: -20.21 },
  { name: 'Mariental', lon: 17.96, lat: -24.62 },
  { name: 'Gobabis', lon: 18.96, lat: -22.45 },
  { name: 'Ongwediva', lon: 15.77, lat: -17.78 },
  { name: 'Opuwo', lon: 13.82, lat: -18.06 },
  { name: 'Walvis Bay', lon: 14.51, lat: -22.96, ab: 1.8 },
  { name: 'Tsumeb', lon: 17.71, lat: -19.24, ab: 1.8 },
  { name: 'Okahandja', lon: 16.91, lat: -21.98, ort: 'okahandja', ab: 1.8 },
  { name: 'Rehoboth', lon: 17.08, lat: -23.32, ab: 1.8 },
  { name: 'Outjo', lon: 16.14, lat: -20.11, ab: 1.8 },
  { name: 'Serowe', lon: 26.71, lat: -22.39, ab: 1.8 },
  { name: 'Mahalapye', lon: 26.82, lat: -23.1, ab: 1.8 },
  { name: 'Tshabong', lon: 22.4, lat: -26.01, ab: 1.8 },
  { name: 'Lobatse', lon: 25.68, lat: -25.22, ab: 1.8 },
];

/** Straßennummern mit ungefährer Lage. Beim Bauen rutschen sie auf den nächsten Punkt der Straße. */
export const STRASSEN = [
  { name: 'B1', lon: 17.95, lat: -25.4 },
  { name: 'B8', lon: 18.9, lat: -18.75 },
  { name: 'A3', lon: 22.6, lat: -20.8 },
  { name: 'A2', lon: 23.2, lat: -23.9 },
  { name: 'A1', lon: 27.3, lat: -21.8 },
  { name: 'B8', lon: 22.6, lat: -17.95 },
  { name: 'B6', lon: 18.2, lat: -22.45 },
  { name: 'B2', lon: 15.2, lat: -22.4 },
  { name: 'A33', lon: 25.7, lat: -19.0 },
  { name: 'A3', lon: 24.9, lat: -20.2 },
  { name: 'B4', lon: 16.6, lat: -26.7 },
];
