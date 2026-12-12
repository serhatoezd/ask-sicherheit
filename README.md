# Website für eine Sicherheitsakademie (Beispielprojekt)

> **Hinweis:** Dies ist ein Übungs- und Portfolio-Projekt. Die „Muster-Akademie für Sicherheit“ ist eine fiktive Firma; Name, Logo, Adresse, Kontaktdaten und Bewertungen sind erfunden. Die Personenfotos sind KI-generiert.

Responsive Unternehmenswebseite für ein fiktives Weiterbildungsinstitut aus Duisburg. Das Institut bietet Kurse für die Sicherheitsbranche an, zum Beispiel die Vorbereitung auf die Sachkundeprüfung nach §34a GewO.

**Live-Demo:** https://serhatoezd.github.io/sicherheitsakademie-website/

![Startseite](docs/startseite.png)

## Funktionen

- **6 Seiten:** Startseite, Kurse, Über uns, Kontakt, Impressum und Datenschutz
- **Responsive Design** für Smartphone, Tablet und Desktop (Bootstrap 5)
- **Bild-Slider** auf der Startseite und **aufklappbare Kursdetails** auf der Kursseite
- **Kontaktformular** mit Prüfung der Pflichtfelder und Rückmeldung (im Beispiel wird nichts gesendet)
- **WhatsApp-Button** für die schnelle Kontaktaufnahme
- Rechtliche Pflichtseiten (Impressum, Datenschutzerklärung)

![Kursseite](docs/kurse.png)

## Technologien

| Bereich | Technologie |
|---|---|
| Struktur | HTML5 |
| Gestaltung | CSS3, Bootstrap 5 |
| Kontaktformular | Vanilla JavaScript (Validierung, Rückmeldung) |
| Hosting | GitHub Pages |

## Projektstruktur

```
sicherheitsakademie-website/
├── index.html          # Startseite
├── Kurse.html          # Kursübersicht
├── uber-uns.html       # Über das Institut
├── kontakt.html        # Kontaktformular
├── impressum.html
├── datenschutz.html
├── css/style.css       # Eigene Styles
├── js/kontakt.js       # Kontaktformular (Beispiel, sendet nichts)
├── assets/
│   └── images/         # Bilder (für das Web verkleinert)
└── docs/               # Screenshots für diese README
```

## Lokal ansehen

Die Seite ist rein statisch und braucht keinen Server:

```bash
git clone https://github.com/serhatoezd/sicherheitsakademie-website.git
cd sicherheitsakademie-website
# index.html im Browser öffnen
```

## Autor

**Serhat Özdemir**, Fachinformatiker für Anwendungsentwicklung (IHK)
GitHub: [@serhatoezd](https://github.com/serhatoezd)
