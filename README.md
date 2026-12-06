# Website Arno Soltau – PC Schulung zu Hause

Statische Seite ohne Build-Schritt. Alles Ausgelieferte liegt in `public/`.

- `public/index.html` Startseite (One-Pager)
- `public/impressum.html`, `public/datenschutz.html` Pflichtseiten
- `public/style.css` Gestaltung nach dem Design System „Arno Soltau“
- `public/script.js` lädt die Google-Karte erst nach Klick
- `public/CNAME` Domain für GitHub Pages

## Lokal ansehen

```powershell
python -m http.server 8080 --directory public
```

Dann http://localhost:8080 öffnen.

## Veröffentlichen

Ein Push auf `main` startet `.github/workflows/pages.yml` und veröffentlicht den Ordner `public/` über GitHub Pages.
Einmalig: Im Repo unter Settings → Pages als Source „GitHub Actions“ wählen.

## Regeln

- Nur Arial, nur Farben aus `style.css`, keine runden Ecken, keine Schatten, keine Icons.
- Keine externen Schriften, Skripte oder Tracker einbinden (Datenschutz, Content-Security-Policy).
- Ändern sich Adresse, Telefon oder Preise: `index.html`, `impressum.html`, `datenschutz.html`, `script.js` prüfen.
