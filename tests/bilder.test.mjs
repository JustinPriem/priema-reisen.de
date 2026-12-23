import test from 'node:test';
import assert from 'node:assert/strict';
import { bildAusPfad, istTitelbild } from '../src/lib/bilder.mjs';

const pfad = (rest) => `/src/content/reisen/2025-x/bilder/${rest}`;

test('liest Reise, Ort, Sammlung und Beschreibung', () => {
  assert.deepEqual(bildAusPfad(pfad('khwai/wildlife-Löwin am Wasser.jpg')), {
    reise: '2025-x', ort: 'khwai', sammlung: 'wildlife', tiere: [], beschreibung: 'Löwin am Wasser',
  });
});
test('liest Tiere aus dem Dateinamen, auch mehrere und mit Umlaut', () => {
  const b = bildAusPfad(pfad('khwai/wildlife-02-Am Wasserloch +Löwe +steppenzebra.jpg'));
  assert.deepEqual([b.tiere, b.beschreibung, b.sammlung], [['loewe', 'steppenzebra'], 'Am Wasserloch', 'wildlife']);
  assert.deepEqual(bildAusPfad(pfad('khwai/IMG_1234+strauß.jpg')).tiere, ['strauss']);
});
test('akzeptiert Umlaut in Vögel, auch zerlegt gespeichert', () => {
  assert.equal(bildAusPfad(pfad('khwai/vögel-eisvogel.jpg'.normalize('NFD'))).sammlung, 'voegel');
});
test('entfernt Nummern', () => {
  assert.equal(bildAusPfad(pfad('khwai/camps-03-zelt-am-fluss-2.JPG')).beschreibung, 'Zelt am fluss');
});
test('Kameranamen ergeben keine Beschreibung und keine Sammlung', () => {
  for (const n of ['IMG_1234', 'DSC01234', 'P1040512', '20250226_101500', 'wildlife-IMG_99']) {
    assert.equal(bildAusPfad(pfad(`khwai/${n}.jpg`)).beschreibung, '', n);
  }
  assert.equal(bildAusPfad(pfad('khwai/IMG_1234.jpg')).sammlung, undefined);
});
test('Nummer 00 macht ein Foto zum Titelbild', () => {
  for (const n of ['wildlife-00-Leopard +leopard', '00-Zelt', 'vögel-00-Kranich']) assert.ok(istTitelbild(pfad(`etosha/${n}.jpg`)), n);
  for (const n of ['wildlife-01-Leopard', 'wildlife-Um 00 Uhr', 'IMG_2000-00-1', 'wildlife-100-Löwe']) assert.ok(!istTitelbild(pfad(`etosha/${n}.jpg`)), n);
  assert.equal(bildAusPfad(pfad('etosha/wildlife-00-Leopard.jpg')).beschreibung, 'Leopard');
});
test('meldet Bilder ohne Ortsordner', () => {
  assert.throws(() => bildAusPfad(pfad('foto.jpg')), /Ortsordner/);
});
