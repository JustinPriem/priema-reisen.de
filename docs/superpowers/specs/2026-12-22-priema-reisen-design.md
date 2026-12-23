# Priema Reisen: Entwurf

Freigegeben am 22.12.2026.

## Ziel
Private Reise-Website über die Afrika-Reisen: Timeline, interaktive Karte, Bildsammlungen. Sardinien und Costa Rica gehören nicht dazu.

## Entscheidungen
- **Karte:** Namibia und Botswana bis zu den Victoriafällen, eigenes SVG ohne externen Kartendienst.
- **Pflege:** über Dateien, eine Markdown-Datei und ein Bilderordner pro Reise. Kein Login.
- **Bilder:** Ordner = Ort, Anfang des Dateinamens = Sammlung, Rest = Bildbeschreibung. Bis Fotos da sind, stehen sichtbare Platzhalter.
- **Datenschutz:** Schriften liegen lokal, YouTube lädt erst nach Klick.
- **Inhalte:** nur belegte Angaben aus den Videotiteln und -beschreibungen, keine erfundenen Erlebnisse.

## Aufbau
- `/` Einstieg, Timeline (neueste zuerst), Karte, Sammlungen
- `/reisen/<reise>/` Stationen, Videos, Galerie
- `/sammlungen/<sammlung>/` Bilder eines Themas über alle Reisen
- `/impressum/`, `/datenschutz/`

## Module
- `src/lib/bilder.mjs` Dateipfad zu Bildangaben (reine Funktion, getestet)
- `src/lib/karte.mjs` Marker bündeln und Ausschnitt berechnen (reine Funktionen, getestet)
- `src/lib/daten.ts` verbindet Reisen, Orte und Bilder; bricht bei unbekannten Orten mit verständlicher Meldung ab

## Gestaltung
Namibia und Botswana: Dünenrot, Palmstroh, dunkle Rinde und das Türkis des Okavango. Startbild ist ein gezeichnetes Panorama von der Namib bis zum Delta. Die Muster folgen den geflochtenen Körben aus dem Okavango-Gebiet. Jeder Urlaub hat eine feste Farbe auf Karte, Liste, Pop-ups und Timeline. Die Timeline folgt einem Fluss, der wie der Okavango in einem Delta endet.
