# Scripted SMP Website

Landingpage für einen Minecraft Scripted SMP mit Features, Regeln, FAQ und Bewerbungsformular.

## Dateien

- `index.html`: Aufbau der Seite
- `style.css`: Design (Hell- und Dunkelmodus)
- `script.js`: IP kopieren und Bewerbungstext erzeugen

## Lokal ansehen

Öffne `index.html` im Browser, eine Installation ist nicht nötig.

## Auf GitHub Pages veröffentlichen

1. Repository auf GitHub erstellen und alle Dateien hochladen
2. **Settings → Pages**
3. Bei **Source** den Branch `main` und den Ordner `/ (root)` wählen
4. Nach kurzer Zeit ist die Seite unter `https://DEIN-NAME.github.io/REPO-NAME/` erreichbar

## Anpassen

- Server-IP: in `index.html` bei `id="ipText"`
- Regeln, Features und FAQ: direkt in `index.html`
- Farben: Variablen am Anfang von `style.css`
- Bewerbungsfragen: Formular in `index.html` und `script.js`

## Hinweis

Das Formular sendet keine Daten an einen Server. Es erstellt einen Text, den Bewerber kopieren und per Discord schicken.
