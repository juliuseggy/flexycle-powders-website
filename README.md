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

- **Neuer News-Beitrag:** zusätzlich in der Funktion `news` eintragen.
- **Nach der Gründung:** Firmierung und Adresse in `organization` anpassen.
- **Vorschaubilder:** `assets/img/og-en.jpg`, `og-de.jpg`, `og-news.jpg` (1200 × 630).

### Produktseiten im Entwurf

Seiten mit `class="draft-note"` enthalten Werte, die das Team noch nicht freigegeben
hat. Zum Korrigieren die Tabelle im Block `prod` in `i18n.js` (`en` und `de`) und in
der HTML-Datei ändern: Wert eintragen und „Zu prüfen“ durch die Messmethode ersetzen.
Nach der Freigabe die Zeile mit `draft-note` in der HTML-Datei löschen.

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
| `assets/js/i18n.js` | Alle Texte, Englisch und Deutsch |
| `assets/css/`, `assets/js/` | Gestaltung und Funktionen |
| `assets/img/`, `assets/video/` | Bilder und Videos |
| `assets/pdf/` | Datenblätter. Bei neuer Version auch die Werte im Block `prod` in `i18n.js` und auf der Produktseite ändern |
| `tools/build-de.mjs` | Erzeugt `de/`, `sitemap.xml` und die `seo`-Blöcke |
| `sitemap.xml` | Seitenliste für Suchmaschinen, automatisch erzeugt |
| `CNAME` | Domain für GitHub Pages, nicht ändern |
| `_config.yml` | Dateien, die nicht auf der Website erscheinen (z. B. dieses README) |

`career.html` ist derzeit nicht in der Navigation und für Suchmaschinen gesperrt.
