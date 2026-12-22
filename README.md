# JustCook

Rezepte-App: zeigt, was man mit den Zutaten zuhause kochen und backen kann.

- `src/`: Quelltext, `src/bilder/`: Grafiken
- `docs/`: Web-Version (noch nicht veröffentlicht)
- `justcook.update`: unterschriebene Oberfläche, die sich die Android-App selbst holt
- `projekt/`: Android-App

Eigene Rezepte, Zutaten und Favoriten bleiben auf dem Gerät.

## Neue Version veröffentlichen

1. In `src/` ändern und `app-version` in `src/index.html` erhöhen.
2. `python src/bauen.py` ausführen (braucht den Signaturschlüssel, der nicht hier liegt).
3. Hochladen.
