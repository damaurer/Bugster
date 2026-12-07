# Bugster

Freitag, 16:47 Uhr. Release ist heute. Im Code wimmelt es von Bugs, und zwar ganz wörtlich.

Bugster ist ein Survivors-artiges Arena-Roguelite für den Browser. Ihr spielt Developer, eure Tools feuern automatisch, ihr bewegt euch nur und trefft Build-Entscheidungen. Überlebt 20 Sprints bis zum Release.

**Spielen:** https://damaurer.github.io/bugster/

## Features

- Lokaler Multiplayer für 1 bis 4 Spieler an einem Bildschirm (WASD, Pfeiltasten, Gamepads, Touch)
- 43 Klassen aus IT-Berufen, freischaltbar über Erfolge
- 121 Waffen in 11 Kategorien, jede mit eigenem Icon; 3 gleiche Waffen werden zur nächsten Seltenheit zusammengeführt (Gewöhnlich, Selten, Episch, Legendär), dazu die Tomatenbazooka
- 4 Schwierigkeitsgrade, Bosse in Sprint 10, 15 und 20
- Ein Sprint endet erst, wenn alle Bugs gefixt sind; mehr Mitspieler bedeuten mehr und stärkere Bugs
- Boss-Taste **B**: blendet eine Arbeits-IDE ein
- Läuft offline als einzelne HTML-Datei, auch auf dem Handy

## Entwicklung

Der Code liegt in `src/`. `python3 build.py` setzt daraus `index.html` zusammen.
