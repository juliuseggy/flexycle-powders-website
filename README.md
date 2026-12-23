# Website MIONA Powders

Quellcode von [www.miona-powders.com](https://www.miona-powders.com/). Statische
Seiten, gehostet mit GitHub Pages: Jeder Push auf `master` geht automatisch live.

> Dieses Repository ist öffentlich. Keine Passwörter, Zugangsdaten oder internen
> Informationen ablegen.

## Texte ändern

Die Seiten gibt es auf Englisch (Hauptordner) und Deutsch (`de/`).
**Dateien in `de/` nie von Hand bearbeiten**, sie werden automatisch erzeugt und
beim nächsten Lauf überschrieben.

1. **Neuesten Stand holen:** `git pull`
2. **Text in `assets/js/i18n.js` ändern**, im Block `en` und im Block `de`.
3. **Englischen Text auch in der HTML-Datei ändern**, z. B. in `index.html`. Die
   Stelle trägt denselben Schlüssel, etwa `data-i18n="home.lede"`. Suchmaschinen
   und KI-Bots lesen diesen Text direkt aus dem HTML.
4. **Versionsnummer erhöhen:** in allen HTML-Dateien im Hauptordner die Zahl hinter
   `i18n.js?v=` ändern, sonst sehen Besucher eventuell noch alte Texte. Dasselbe
   gilt für geänderte CSS- und andere JS-Dateien.
5. **Deutsche Seiten und Sitemap neu erzeugen** (benötigt [Node.js](https://nodejs.org/)):

   ```sh
   node tools/build-de.mjs
   ```

   Meldet das Skript „Nothing written“, wurde nichts geändert. Die Meldung nennt
   die Ursache, zum Beispiel einen fehlenden deutschen Text.
6. **Lokal ansehen:** `python3 -m http.server 8000`, dann
   <http://localhost:8000/> und <http://localhost:8000/de/> öffnen.
7. **Alles committen und pushen**, auch `de/` und `sitemap.xml`. Nach wenigen
   Minuten ist die Änderung live.

### Seitentitel und Beschreibung für Google

- Englisch: `<title>` und `<meta name="description">` in der jeweiligen HTML-Datei
- Deutsch: Block `META` in `tools/build-de.mjs`

Danach ebenfalls Schritt 5 bis 7 ausführen.

### Vorschaubilder und strukturierte Daten

Der Block zwischen `seo:start` und `seo:end` in jeder HTML-Datei wird vom Skript
erzeugt: Vorschau für LinkedIn & Co. und Angaben zu Firma, Pulvern und News für
Google und KI-Systeme. Die Angaben stehen in `tools/build-de.mjs`.

- **Nach der Gründung:** Firmierung und Adresse in `organization` anpassen.
- **Vorschaubilder:** `assets/img/og-en.jpg`, `og-de.jpg`, `og-news.jpg` (1200 × 630).

### Neuer Artikel oder neue Meldung

Artikel (Seite „Wissen“) liegen in `content/articles/`, Meldungen (Seite „Neuigkeiten“) in
`content/news/`. Jeder Beitrag hat einen eigenen Ordner:

| Datei | Inhalt |
| --- | --- |
| `article.json` | Datum, Bild, verknüpfte Produkte und je Sprache Adresse (`slug`), Thema, Titel, Kurztext |
| `de.html`, `en.html` | Artikeltext, nur der Inhalt: Absätze, `<h2>`, Listen, Tabellen |

1. Ordner eines bestehenden Artikels kopieren und anpassen. Links und Bilder im Text
   so schreiben, als läge die Datei im Hauptordner (`mp-am-copper-powder.html`,
   `assets/img/…`).
2. `node tools/build-de.mjs` ausführen. Das erzeugt die Seiten in `knowledge/`, `news/`,
   `de/wissen/` und `de/neuigkeiten/`, Inhaltsverzeichnis, Übersicht, Links auf den Produktseiten und Sitemap.
3. Bei größeren Änderungen `"updated": "JJJJ-MM-TT"` in `article.json` ergänzen.

Den `slug` nach der Veröffentlichung nicht mehr ändern, sonst laufen Links ins Leere.

### Produktseiten im Entwurf

Seiten mit `class="draft-note"` enthalten Werte, die das Team noch nicht freigegeben
hat. Zum Korrigieren die Tabelle im Block `prod` in `i18n.js` (`en` und `de`) und in
der HTML-Datei ändern: Wert eintragen und „Zu prüfen“ durch die Messmethode ersetzen.
Nach der Freigabe die Zeile mit `draft-note` in der HTML-Datei löschen.

Die Vergleichstabelle in `products.html` nutzt dieselben Texte aus `prod`. Bei geänderten
Werten dort auch den englischen Text anpassen und bei geprüften Werten das `*` entfernen.

## Neue Seite anlegen

1. Eine bestehende HTML-Datei im Hauptordner kopieren. Canonical, `hreflang`-Links
   und die Links im EN/DE-Schalter auf den neuen Dateinamen anpassen.
2. Texte in `assets/js/i18n.js` auf Englisch und Deutsch ergänzen.
3. Die Seite in `tools/build-de.mjs` unter `PAGES` und `META` eintragen.
4. Weiter mit Schritt 5 bis 7 oben.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `*.html` | Englische Seiten |
| `de/` | Deutsche Seiten, automatisch erzeugt |
| `content/articles/`, `content/news/` | Texte der Artikel und Meldungen |
| `knowledge/`, `news/`, `de/wissen/`, `de/neuigkeiten/` | Einzelseiten dazu, automatisch erzeugt |
| `assets/js/i18n.js` | Alle Texte, Englisch und Deutsch |
| `assets/css/`, `assets/js/` | Gestaltung und Funktionen |
| `assets/img/`, `assets/video/` | Bilder und Videos |
| `assets/pdf/` | Datenblätter. Bei neuer Version auch die Werte im Block `prod` in `i18n.js` und auf der Produktseite ändern |
| `tools/build-de.mjs` | Erzeugt `de/`, `sitemap.xml` und die `seo`-Blöcke |
| `sitemap.xml` | Seitenliste für Suchmaschinen, automatisch erzeugt |
| `CNAME` | Domain für GitHub Pages, nicht ändern |
| `_config.yml` | Dateien, die nicht auf der Website erscheinen (z. B. dieses README) |

`career.html` ist derzeit nicht in der Navigation und für Suchmaschinen gesperrt.
