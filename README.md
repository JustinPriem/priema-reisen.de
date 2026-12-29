# Priema Reisen

Website über unsere Reisen: ein drehbarer Globus als Startseite, dahinter eine Seite je Kontinent. Gebaut mit [Astro](https://astro.build).

```powershell
npm install
npm run dev
```

`npm run dev` zeigt die Seite unter http://localhost:4321. `npm run build` erzeugt die fertige Website im Ordner `dist`, `npm test` prüft Bilderlogik und Karte. `npm run preview` zeigt die fertig gebaute Seite.

Erscheint eine Änderung am Aussehen nicht, `npm run dev` mit Strg+C beenden und neu starten.

## Reisen und Kontinente

Jede Reise ist ein Ordner `src/content/reisen/<reise>/` mit einer `index.md`. Am einfachsten eine vorhandene kopieren. Startseite, Globus, Kontinentseite und Fotobücher aktualisieren sich daraus selbst.

```yaml
titel: Winter in Lappland
kontinent: europa        # afrika, europa, asien oder nordamerika. Ohne Angabe: afrika
start: "2018-01"
farbe: pink
zeitraum: Januar und Februar 2018
kurz: Eine Woche im tiefen Schnee.
stationen:
  - ort: levi
```

- **Neuer Ort:** in `src/content/orte.json` mit Land und Koordinaten eintragen. Danach `npm run strecken` ausführen, dann folgt die Route den Straßen.
- **Neues Land:** in `src/lib/kontinente.mjs` unter `LAENDER` ergänzen, mit der dreistelligen ISO-Nummer. Es leuchtet auf dem Globus, sobald eine Reise dorthin führt.
- **Neuer Kontinent:** in derselben Datei unter `KONTINENTE` ergänzen und aus `OFFEN` streichen. `karte` legt den Kartenausschnitt fest. Für Kontinente ohne eigene Seite steht der Name nur auf dem Globus.
- **Land ohne eingetragene Reise:** steht beim Kontinent unter `folgt`, zurzeit Ägypten, Tunesien, Großbritannien, Isle of Man und Costa Rica. Sobald die Reise angelegt ist, dort streichen.
- **Stil:** Jeder Kontinent hat eigene Farben (`src/lib/stile.mjs`), ein eigenes Zierband (`src/lib/baender.mjs`) und ein Fahrzeug für die Timeline (`fahrzeug` in `src/lib/kontinente.mjs`). Startseite und allgemeine Seiten nutzen den Stil `welt`, das Expeditionstagebuch. Logo (`src/components/Logo.astro`) und Schriften (Shantell Sans, Atkinson Hyperlegible) gelten für alle Seiten.
- **Fotos der Startseite:** `startfoto` (Hintergrund) und `abzug` (Fotoabzug) in `src/lib/kontinente.mjs` nennen je Kontinent eine Reise, deren Titelbild dort erscheint.
- **Farben:** Jede Reise eines Kontinents braucht eine andere Farbe.

## Bilder hinzufügen

Ablage: `src/content/reisen/<reise>/bilder/<ort>/<sammlung>-<beschreibung>.jpg`

Beispiel: `src/content/reisen/2025-caprivi-moremi-chobe/bilder/khwai/wildlife-Löwin am Wasser.jpg`

- **Ortsordner:** heißt wie die `id` in `src/content/orte.json`, der Ort muss eine Station der Reise sein. Bilder ohne festen Ort kommen in den Ordner `unterwegs`.
- **Sammlung:** `wildlife`, `voegel`, `landschaft` oder `camps`. Ohne diesen Anfang erscheint das Bild nur bei der Reise und beim Ort.
- **Beschreibung:** wird zur Bildunterschrift. Kameranamen wie `IMG_1234` werden ignoriert.
- **Reihenfolge:** nach Dateiname. Nummern wie `wildlife-01-…` sortieren und erscheinen nicht im Text.
- **Vorschau in der Timeline:** `vorschau` in der `index.md` der Reise nennt bis zu drei Fotos, zum Beispiel `etosha/wildlife-145`. Das erste steht groß. Ohne Angabe sind es die ersten drei der Reise.
- **Titelbild:** Ein Foto mit der Nummer `00`, zum Beispiel `wildlife-00-Leopard.jpg`, steht bei Reise, Ort, Sammlung und Tier ganz vorn. Am besten nur eines pro Reise und Sammlung. Campfotos stehen bei jedem Ort nach den übrigen Bildern.
- **Standortdaten:** Vor dem Hochladen entfernen, denn das Repository ist öffentlich.
- **Formate:** JPG, PNG, WebP oder AVIF. iPhone-Fotos im Format HEIC vorher als JPG exportieren.

Das große Bild einer Kontinentseite ist `src/bilder/<kontinent>.jpg`, zum Beispiel `src/bilder/europa.jpg`. Ohne diese Datei erscheint eine Zeichnung, bei Afrika unser 360-Grad-Foto als Planet im Korb (`src/components/Planet.astro`, Bilder in `src/bilder/afrika-planet/`).

### Symbolbilder

Wo Fotos fehlen, erscheinen gezeichnete Symbolbilder. Sie verschwinden von selbst, sobald an der Stelle ein Foto liegt. Welches Motiv zu einem Ort gehört, steht als `motiv` in `src/content/orte.json`, zum Beispiel `"motiv": "delta"`. Die Zeichnungen stehen in `src/lib/motive.mjs`, zur Wahl stehen: `savanne`, `elefanten`, `giraffen`, `voegel`, `duenen`, `camp`, `delta`, `flusspferde`, `krokodil`, `steppe`, `regenzeit`, `piste`, `wasserfall`, `schnellen`, `stadt`, `meteorit`, `winter`, `polarlicht`, `huette`, `ostsee`, `see`, `kueste`, `vulkan`, `strand`, `tempel`, `dschungel`, `pyramide`, `lagune`. Mit `motive: [winter, polarlicht, huette]` in der `index.md` bekommt eine Reise eigene Symbolbilder.

## Tiere freischalten

Alle Arten stehen in `src/content/tiere.json`, jede mit einer `id` wie `loewe`. Ein Tier gilt als gesehen, sobald eines davon zutrifft:

- **Mit Foto:** `+id` an den Dateinamen hängen, zum Beispiel `wildlife-Löwin am Wasser +loewe.jpg`. Mehrere Tiere: `+steppenzebra +streifengnu`. Das erste Foto wird zum Hauptbild des Tieres.
- **Ohne Foto, Reise bekannt:** in der `index.md` der Reise eintragen, zum Beispiel `tiere: [loewe, elefant]`.
- **Ohne Foto, Reise unbekannt:** beim Tier in `tiere.json` `"gesehen": true` ergänzen.

Nashornfotos gehören in den Ordner `unterwegs`, damit kein Fundort erscheint. Sonst bricht der Bau mit einem Hinweis ab. Neue Arten brauchen eine Silhouette in `public/tiere/<id>.webp` und einen Eintrag in `src/data/silhouetten.json`. Die Abzeichen stehen in `src/lib/tiere.mjs`.

### Fundorte auf der Karte

Der Ort ist freiwillig. Er ergibt sich aus dem Ortsordner des Fotos oder aus `tiere` bei einer Station:

```yaml
stationen:
  - ort: khwai
    tiere: [wildhund, letschwe]
```

Wisst ihr den Ort nicht mehr, kommt das Foto in den Ordner `unterwegs` oder das Tier in die Liste `tiere` der ganzen Reise. Dann erscheint nur die Reise. Nashörner nie bei einer Station eintragen, sie haben auf der Karte keinen Fundort.

## Sprachnachrichten

Bis eine Aufnahme da ist, erscheint ein Platzhalter. Es gibt drei Plätze:

| Aufnahme zu | Ablage in `src/content/reisen/<reise>/` |
|---|---|
| ganzer Reise | `ton/reise.m4a` |
| einem Aufenthalt | `ton/<ort>.m4a`, zum Beispiel `ton/khwai.m4a` |
| einem Foto | neben dem Foto mit genau demselben Namen: `bilder/khwai/wildlife-Löwin +loewe.m4a` |

Erlaubt sind M4A und MP3. **Jede Aufnahme vorher umwandeln:** Handys schreiben oft den Aufnahmeort in die Datei, und das Repository ist öffentlich. Dieser Befehl entfernt die Angaben, verkleinert die Datei und wandelt auch WhatsApp-Sprachnachrichten um:

```powershell
ffmpeg -i "Aufnahme.ogg" -map 0:a:0 -map_metadata -1 -ac 1 -c:a aac -b:a 64k "khwai.m4a"
```

`npm test` meldet Aufnahmen, die noch solche Angaben enthalten.

## Neue Reise

1. Ordner `src/content/reisen/<jahr>-<name>/` anlegen und eine `index.md` aus einer anderen Reise hineinkopieren.
2. Angaben oben in der Datei anpassen. `start` (`"JJJJ-MM"` oder nur `"JJJJ"`) bestimmt die Reihenfolge in der Timeline. Ohne `stationen` erscheint die Reise in der Timeline, aber noch nicht auf der Karte. Ein Reisebericht kann unter dem zweiten `---` stehen.
3. Neue Orte in `src/content/orte.json` mit Koordinaten eintragen (Rechtsklick in Google Maps zeigt `lat, lon`).

4. Dem Urlaub mit `farbe` eine eigene Farbe geben: `rot`, `tuerkis`, `violett`, `gruen`, `blau`, `pink`, `schwarz`, `grau` oder `orange`. Sie gilt für Karte, Pop-ups und Timeline.

Die Reihenfolge unter `stationen` ist zugleich die Route auf der Karte. Ein Ort darf mehrfach vorkommen.

Die Linien folgen echten Straßen und Pisten. Nach neuen oder umgestellten Stationen einmal `npm run strecken` ausführen, das holt die fehlenden Verläufe von OpenStreetMap-Routendiensten nach `src/data/strecken.json`. Ohne diesen Schritt zeigt die Karte dort einen einfachen Bogen. Haben sich Koordinaten in `orte.json` geändert, holt `npm run strecken -- --neu` alle Strecken noch einmal. Führt eine Etappe durch das falsche Parktor, hilft ein Zwischenpunkt unter `UEBER` in `scripts/strecken.mjs`. Google Maps ist keine Quelle, weil Google seine Routen nur auf eigenen Karten erlaubt.

Timeline, Karte, „Bilder nach Themen“ und „Bilder nach Reisen“ aktualisieren sich selbst.

## Fotobücher und Galerie

Jede Reise ist auf der Startseite ein Fotobuch in ihrer `farbe`. Vorn ist das Titelbild (Nummer `00`), mit mehr Fotos wird das Buch dicker. Die Seite dahinter zeigt alle Fotos der Reise, `/bilder/` die Fotos aller Reisen. Filter und Sortierung entstehen aus Sammlung, Ortsordner und Reihenfolge der `stationen`. Ab 1024 Pixeln Breite (`min-width: 64rem`) sind Schrift, Bilder und Bücher dort kleiner, die Reihenhöhe der Galerie steht als `DESKTOP` in `src/components/Galerie.astro`.

## Detailkarte

Über der Karte lässt sich zwischen „Übersicht“ und „Städte und Straßen“ umschalten. Städte und Straßennummern stehen in `src/data/staedte.mjs`, Straßen und Flüsse in `src/data/kartendetails.json` (Natural Earth, gemeinfrei). Namen erscheinen nur, wo Platz ist, beim Vergrößern kommen weitere dazu.

## Pop-ups der Karte

Jeder Ort hat ein eigenes Pop-up. Es füllt sich aus diesen Angaben:

- **Kurzinfo zum Ort:** `info` in `src/content/orte.json`.
- **Text zum Aufenthalt:** `text` bei der Station in der `index.md` der Reise. Für mehrere Absätze `text: |` schreiben und den Text eingerückt darunter setzen.
- **Unterkünfte:** `camps` bei der Station, zum Beispiel `camps: [{ name: Mukolo Camp, naechte: 3 }]`. `naechte` darf fehlen. Preise und Telefonnummern gehören nicht hinein, das Repository ist öffentlich.
- **Video:** `video` bei der Station, die Kennung muss auch oben unter `videos` stehen.
- **Fotos:** aus dem Ordner `bilder/<ort>/`. Sie stehen als geschlossener Block, ab zwei Fotos ist das erste auch das Titelbild.
- **Schleife:** ein kurzes, stummes Video in Dauerschleife, groß in der Mitte der Fotos. Die Dateien heißen `schleifen/<ort>.mp4` und `schleifen/<ort>.jpg` (Standbild) im Ordner der Reise, dazu bei der Station `schleife: Kurze Beschreibung`. Für mehrere Videos ist `schleife` eine Liste, das zweite heißt `<ort>-2`. Am besten 1280 × 720 Pixel, ohne Ton und unter 4 MB.

## Bewegung

Globus, Afrika-Startbild, Geländewagen und Routen bewegen sich, außer das Gerät des Besuchers wünscht reduzierte Bewegung. Der Knopf unten rechts am Globus und im Afrika-Startbild schaltet alles an oder aus. Die Zeltfarbe des Wagens folgt der `farbe` der Reise.

## Veröffentlichen

Jeder Push auf `main` baut die Seite und veröffentlicht sie über GitHub Pages: https://justinpriem.github.io/priema-reisen.de/

Interne Links im Code immer mit `intern('/…')` aus `src/lib/intern.ts` schreiben, sonst fehlt auf GitHub Pages der Basispfad. Nach dem Eintragen einer eigenen Domain den Workflow einmal neu starten.

## Noch offen

- Impressum und Datenschutz ausfüllen (gelb markiert)
- Kommentare in den `index.md` von 2024 und 2025 klären
