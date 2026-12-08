<div align="center">

# 🐞 Bugster

**Freitag, 16:47 Uhr. Release ist heute. Im Code wimmelt es von Bugs, und zwar ganz wörtlich.**

Ein Survivors-artiges Arena-Roguelite für den Browser, mit lokalem Multiplayer für bis zu vier Leute an einem Bildschirm.

### [▶ Jetzt im Browser spielen](https://damaurer.github.io/Bugster/)

![Plattform](https://img.shields.io/badge/Plattform-Browser-2ea44f)
![Spieler](https://img.shields.io/badge/Spieler-1–4_lokal-58a6ff)
![Klassen](https://img.shields.io/badge/Klassen-43-a371f7)
![Waffen](https://img.shields.io/badge/Waffen-121-f0883e)
![Offline](https://img.shields.io/badge/offline-eine_HTML--Datei-8b949e)
![Sprache](https://img.shields.io/badge/Sprache-Deutsch-ff5f56)

<img src="docs/screenshots/multiplayer.png" alt="Vier Spieler in Sprint 12" width="900">

</div>

---

## Inhalt

- [Worum geht's?](#worum-gehts)
- [Screenshots](#screenshots)
- [Steuerung](#steuerung)
- [Lokaler Multiplayer](#lokaler-multiplayer)
- [43 Klassen](#43-klassen)
- [121 Waffen](#121-waffen)
- [Bugs und Bosse](#bugs-und-bosse)
- [Schwierigkeitsgrade](#schwierigkeitsgrade)
- [Boss-Taste](#boss-taste-b)
- [Entwicklung](#entwicklung)

## Worum geht's?

Ihr spielt Developer und müsst **20 Sprints** überleben, bis das Deployment durch ist. Eure Tools feuern automatisch. Ihr bewegt euch nur, sammelt Commits ein und trefft zwischen den Sprints die Build-Entscheidungen.

- 🎮 **Lokaler Multiplayer** für 1 bis 4 Spieler an einem Bildschirm, mit Tastatur, Gamepads oder Touch
- 🧑‍💻 **43 Klassen** aus echten IT-Berufen, vom Praktikanten bis zum 10x-Engineer, freigeschaltet über Erfolge
- 🔫 **121 Waffen** in 11 Kategorien, jede mit eigenem Icon. Drei gleiche Waffen verschmelzen zur nächsten Seltenheit.
- 🍅 **Die Tomatenbazooka**, die ultimative Waffe mit Flächenschaden
- 🐛 **7 Bug-Arten und 3 Bosse**, jeweils mit eigenem Verhalten
- 🔥 **4 Schwierigkeitsgrade**, von „Praktikum“ bis „Freitag, 16:47“
- 🕶️ **Boss-Taste B** blendet eine täuschend echte IDE ein
- 📱 **Läuft überall**, auf dem Desktop und auf dem Handy, komplett offline als einzelne HTML-Datei

> **Regel Nr. 1:** Ein Sprint ist erst vorbei, wenn alle Bugs gefixt sind. Läuft der Timer ab, kommen keine neuen Bugs mehr, aber die verbleibenden müsst ihr trotzdem erledigen.

## Screenshots

<table>
<tr>
<td width="50%"><img src="docs/screenshots/menu.png" alt="Hauptmenü"><br><sub><b>Hauptmenü</b> mit Statistiken und Bestleistungen</sub></td>
<td width="50%"><img src="docs/screenshots/klassenwahl.png" alt="Klassenwahl"><br><sub><b>Team zusammenstellen:</b> Spielerzahl, Schwierigkeit und Klasse</sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/gameplay.png" alt="Gameplay"><br><sub><b>Sprint 9:</b> Waffen feuern automatisch, ihr weicht aus und sammelt Commits</sub></td>
<td><img src="docs/screenshots/boss.png" alt="Bosskampf"><br><sub><b>Sprint 10:</b> Boss „Scope Creep“ wird immer größer</sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/shop.png" alt="Shop"><br><sub><b>Sprint Review:</b> Waffen und Items kaufen, sperren, neu würfeln</sub></td>
<td><img src="docs/screenshots/levelup.png" alt="Level-up"><br><sub><b>Level-up:</b> Upgrades als Commit-Messages</sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/katalog.png" alt="Waffen-Katalog"><br><sub><b>Waffen-Katalog</b> mit Filtern nach Kategorie und Seltenheit</sub></td>
<td><img src="docs/screenshots/erfolge.png" alt="Erfolge"><br><sub><b>Erfolge:</b> jede Klasse hat ihre eigene Freischaltbedingung</sub></td>
</tr>
<tr>
<td><img src="docs/screenshots/game-over.png" alt="Game Over"><br><sub><b>Build failed:</b> der Game-Over-Screen als Stacktrace</sub></td>
<td><img src="docs/screenshots/boss-taste.png" alt="Boss-Taste"><br><sub><b>Boss-Taste B:</b> sieht nach Arbeit aus</sub></td>
</tr>
</table>

<p align="center"><img src="docs/screenshots/mobile.png" alt="Bugster auf dem Handy" width="260"><br><sub>Auf dem Handy im Hochformat: gesteuert wird durch Ziehen auf dem Spielfeld</sub></p>

## Steuerung

| Aktion | Tastatur | Gamepad | Touch |
|---|---|---|---|
| Bewegen | `WASD` oder Pfeiltasten | linker Stick | auf dem Spielfeld ziehen |
| Pause | `P`, `Esc` oder `F8` | Start | Pause-Knopf |
| Level-up wählen | `1` bis `4` oder Klick | – | antippen |
| Boss-Taste | `B` | Select | Knopf „Boss (B)“, raus mit Doppeltipp |

Zielen und Schießen erledigen eure Waffen selbst.

## Lokaler Multiplayer

Bis zu **vier Spieler** teilen sich einen Bildschirm. Jeder wählt in der Klassenwahl eine eigene Klasse und ein Eingabegerät:

| Spieler | Standard |
|---|---|
| P1 | WASD |
| P2 | Pfeiltasten |
| P3 | Gamepad 1 |
| P4 | Gamepad 2 |

Commits und Team-Level sind gemeinsam. Waffen, Items, Shop-Angebote und Level-ups hat jeder für sich. Wer auf 0 Motivation fällt, ist bis zum nächsten Sprint raus.

Mehr Mitspieler heißt auch mehr Gegenwehr:

| Spieler | Bugs | Bug-HP | Bug-Schaden |
|:-:|:-:|:-:|:-:|
| 1 | +0 % | +0 % | +0 % |
| 2 | +60 % | +30 % | +10 % |
| 3 | +120 % | +60 % | +20 % |
| 4 | +180 % | +90 % | +30 % |

## 43 Klassen

<p align="center"><img src="docs/screenshots/klassen.png" alt="Alle 43 Klassen"></p>

Bild-Prompts, um die Avatare mit einem KI-Bildgenerator neu zu zeichnen, stehen in [docs/avatar-prompts.md](docs/avatar-prompts.md).

Sechs Klassen sind von Anfang an spielbar: **Junior Dev, Senior Dev, DevOps Engineer, QA-Tester, Praktikant** und **Frontend-Entwickler**. Die übrigen 37 schaltet ihr über Erfolge frei. Jede Klasse hat eigene Stärken, eine Startwaffe und einen Bonus für eine Waffenkategorie.

<details>
<summary><b>Alle Klassen und wie man sie freischaltet</b> (Spoiler)</summary>

| Klasse | Freischaltung |
|---|---|
| Backend-Entwickler | Erreiche Sprint 3 |
| Fullstack-Entwickler | Erreiche Sprint 5 |
| Software-Architekt | Erreiche Sprint 10 |
| Scrum Master | Spiele 3 Runden |
| Product Owner | Besitze 150 Commits gleichzeitig |
| Data Scientist | Besiege insgesamt 1.000 Bugs |
| Data Engineer | Besiege insgesamt 3.000 Bugs |
| ML Engineer | Halte 3 KI-Tools gleichzeitig |
| Prompt Engineer | Kaufe ein KI-Tool |
| Security Engineer | Halte 3 Security-Waffen gleichzeitig |
| Penetration Tester | Besiege 50 Heisenbugs |
| Site Reliability Engineer | Überstehe einen Sprint ab Sprint 3 ohne Schaden |
| Cloud Architect | Verursache insgesamt 100.000 Schaden |
| Systemadministrator | Scheitere 5 Mal |
| Netzwerktechniker | Halte 3 DevOps-Waffen gleichzeitig |
| Datenbankadministrator | Besiege 100 Memory Leaks |
| Embedded-Entwickler | Erreiche Level 15 |
| Game Developer | Spiele eine Runde zu zweit oder mehr |
| Mobile-Entwickler | Erreiche Sprint 5 als Frontend-Entwickler |
| UX-Designer | Kaufe 10 Items in einer Runde |
| UI-Designer | Bringe eine Waffe auf v4 |
| Technical Writer | Kaufe „Gute Dokumentation“ |
| Release Manager | Besiege Scope Creep |
| Build Engineer | Halte 4 Waffen derselben Kategorie |
| 1st-Level-Support | Scheitere an einem Null Pointer |
| IT-Consultant | Würfle insgesamt 20 Mal neu |
| CTO | Gewinne eine Runde |
| Teamlead | Erreiche Sprint 15 |
| Agile Coach | Halte 3 Agile-Waffen gleichzeitig |
| Requirements Engineer | Besiege den Production Incident |
| Blockchain-Entwickler | Kaufe eine legendäre Waffe |
| Werkstudent | Erreiche Sprint 5 als Praktikant |
| Freelancer | Besitze 500 Commits gleichzeitig |
| Kernel-Hacker | Erreiche Sprint 20 |
| COBOL-Entwickler | Besiege 200 Legacy-Code-Bugs |
| On-Call-Engineer | Erreiche Sprint 8 als DevOps Engineer |
| 10x-Engineer | Gewinne mit 3 verschiedenen Klassen |

</details>

## 121 Waffen

<p align="center"><img src="docs/screenshots/waffen-icons.png" alt="Alle Waffen-Icons"></p>

Je **12 Waffen** in zehn Kategorien: **Debugging, Testing, Statische Analyse, DevOps, Refactoring, Git, Koffein, Security, KI-Tools** und **Agile**. Dazu kommt die Kategorie **Ultimativ**. Mehrere Waffen derselben Kategorie geben einen Set-Bonus (+8 % pro weiterer Waffe).

**Zusammenführen:** Drei gleiche Waffen derselben Seltenheit verschmelzen automatisch zur nächsten Stufe.

| Seltenheit | Schaden | Feuerrate |
|---|:-:|:-:|
| ⚪ Gewöhnlich | ×1 | ×1 |
| 🔵 Selten | ×2 | +6 % |
| 🟣 Episch | ×3,6 | +12 % |
| 🟠 Legendär | ×6,5 | +20 % |

### 🍅 Die Tomatenbazooka

Die ultimative Waffe. Sie verschießt eine Tomatenrakete mit großem Flächenschaden, die eine verlangsamende Ketchup-Pfütze hinterlässt. Sie ist immer legendär und taucht nur mit 20 % Chance bei legendären Shop-Angeboten auf.

> `feat: die ultimative Lösung (riecht nach Ketchup)`

## Bugs und Bosse

| Bug | ab Sprint | Verhalten |
|---|:-:|---|
| Null Pointer | 1 | schnell und zahlreich |
| Off-by-One | 2 | taucht immer ein Feld daneben auf |
| Merge Conflict | 3 | spaltet sich beim Tod in zwei Hälften |
| Memory Leak | 4 | wächst, je länger er lebt |
| Race Condition | 5 | kommt zu zweit und bewegt sich unvorhersehbar |
| Legacy Code | 6 | langsam, aber extrem zäh |
| Heisenbug | 7 | wird unsichtbar, sobald du ihn anvisierst |

| Boss | Sprint |
|---|:-:|
| 🟥 Scope Creep | 10 |
| 🟧 Production Incident | 15 |
| 💀 The Deadline | 20 |

## Schwierigkeitsgrade

| Stufe | Beschreibung |
|---|---|
| 🟢 Praktikum | Entspannt: Bugs haben weniger Motivation, treffen schwächer und kommen seltener. |
| 🔵 Festanstellung | Der normale Freitagnachmittag. So ist das Spiel gedacht. |
| 🟠 Crunch | Mehr und zähere Bugs, die härter zuschlagen. |
| 🔴 Freitag, 16:47 | Albtraum: alles schneller, zäher, tödlicher. Für Senior-Nerven. |

## Boss-Taste (B)

Chef kommt rein? **B** drücken. Das Spiel pausiert, und eine täuschend echte IDE mit TypeScript-Code, Dateibaum und grünen Tests erscheint. Der Code tippt sich sogar von selbst weiter, und der Tab-Titel ändert sich mit. Nochmal **B** oder **Esc**, und es geht weiter.

## Entwicklung

Bugster hat keine Abhängigkeiten und keinen Build-Server. Alles steckt in einer einzigen `index.html`, die auch offline läuft.

```
src/
├── 1_data.js   Klassen, Waffen, Items, Bugs, Bosse, Schwierigkeitsgrade
├── 2_art.js    prozedurale Grafik: Waffen-Icons und Avatare
├── 3_game.js   Spiellogik, Waffen, Gegner, Fortschritt
├── 4_draw.js   Rendering von Arena, Gegnern und HUD
├── 5_ui.js     Menüs, Klassenwahl, Shop, Eingabe, Game-Loop
├── 6_boss.js   die Fake-IDE hinter der Boss-Taste
└── shell.html  HTML und CSS
```

```bash
python3 build.py   # setzt src/ zu index.html zusammen
```

Danach `index.html` einfach im Browser öffnen. Der Fortschritt wird im `localStorage` des Browsers gespeichert.

### Balancing-Tests

```bash
node tests/balance.js 5   # 5 Läufe pro Szenario, braucht Playwright und Chrome
```

Ein Bot spielt komplette Runden mit verschiedenen Klassen, solo und im Multiplayer. Er weicht Bugs aus, ist aber bewusst nicht perfekt: Er reagiert verzögert und ist ab und zu unaufmerksam. Zwischen den Sprints kauft er im Shop ein und wählt Level-ups. Gemessen werden unter anderem Schaden pro Sekunde, wie lange jeder Boss durchhält, Commits pro Sprint und in welchem Sprint der Bot scheitert. Das Skript prüft diese Zielwerte und endet mit Fehlercode, wenn eines verfehlt wird:

| Ziel (Festanstellung) | |
|---|---|
| Scope Creep / Production Incident / The Deadline halten im Median mindestens | 15 s / 20 s / 30 s |
| Kein Boss stirbt in unter | 5 s |
| Der Praktikant kann beim Start höchstens | 1 Waffe kaufen |
| Siegquote des Bots solo | zwischen 15 % und 60 % |
| Sprint 5 / Sprint 10 erreicht in mindestens | 70 % / 50 % der Runden |
| Praktikum | leichter als Festanstellung |

Die Rohdaten jedes Laufs landen in `tests/last-results.json`.

---

<div align="center"><sub>Works on my machine. 🐞</sub></div>
