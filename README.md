# A.S.K. Akademie für Sicherheit & Kommunikation – Website

> Hinweis: Adresse, Telefonnummer und weitere Kontaktdaten auf der Seite sind Beispieldaten.

Responsive Unternehmenswebseite für ein Weiterbildungsinstitut aus Duisburg. Das Institut bietet Kurse für die Sicherheitsbranche an, zum Beispiel die Vorbereitung auf die Sachkundeprüfung nach §34a GewO.

**Live-Demo:** https://serhatoezd.github.io/ask-sicherheit/

![Startseite](docs/startseite.png)

## Funktionen

- **6 Seiten:** Startseite, Kurse, Über uns, Kontakt, Impressum und Datenschutz
- **Responsive Design** für Smartphone, Tablet und Desktop (Bootstrap 5)
- **Bild-Slider** auf der Startseite und **aufklappbare Kursdetails** auf der Kursseite
- **Kontaktformular**, das Anfragen per E-Mail weiterleitet, ohne eigenen Server
- **WhatsApp-Button** für die schnelle Kontaktaufnahme
- Rechtliche Pflichtseiten (Impressum, Datenschutzerklärung)

![Kursseite](docs/kurse.png)

## Technologien

| Bereich | Technologie |
|---|---|
| Struktur | HTML5 |
| Gestaltung | CSS3, Bootstrap 5 |
| Kontaktformular | Formspree |
| Hosting | GitHub Pages |

## Projektstruktur

```
ask-sicherheit/
├── index.html          # Startseite
├── Kurse.html          # Kursübersicht
├── uber-uns.html       # Über das Institut
├── kontakt.html        # Kontaktformular
├── impressum.html
├── datenschutz.html
├── css/style.css       # Eigene Styles
├── assets/
│   └── images/         # Bilder (für das Web verkleinert)
└── docs/               # Screenshots für diese README
```

## Lokal ansehen

Die Seite ist rein statisch und braucht keinen Server:

```bash
git clone https://github.com/serhatoezd/ask-sicherheit.git
cd ask-sicherheit
# index.html im Browser öffnen
```

## Autor

**Serhat Özdemir**, Fachinformatiker für Anwendungsentwicklung (IHK)
GitHub: [@serhatoezd](https://github.com/serhatoezd)
