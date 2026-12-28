# JustCook

Rezepte-App: zeigt, was man mit den Zutaten zuhause kochen und backen kann.

- iPhone: https://xjustsmileee.github.io/JustCook/ in Safari öffnen, „Teilen“, dann „Zum Home-Bildschirm“
- `src/`: Quelltext, `src/bilder/`: Grafiken
- `docs/`: Web-App für iPhone und Browser, wird bei jedem Hochladen veröffentlicht
- `justcook.update`: unterschriebene Oberfläche, die sich die Android-App selbst holt
- `projekt/`: Android-App
- `src/lesen.js`: liest Rezepte vom Foto, direkt auf dem Gerät. `src/ocr/`: die Texterkennung dafür (Tesseract, Apache-2.0). Ändert sich dieser Ordner, braucht Android eine neue APK.

Eigene Rezepte, Zutaten und Favoriten bleiben auf dem Gerät.

## Neue Version veröffentlichen

1. In `src/` ändern und `app-version` in `src/index.html` erhöhen.
2. `python src/bauen.py` ausführen (braucht den Signaturschlüssel, der nicht hier liegt).
3. Hochladen.
