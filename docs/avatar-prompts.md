# Bugster: Avatar-Prompts für alle 43 Klassen

Für jede Klasse gibt es einen Bild-Prompt, der das Aussehen aus dem Spiel beschreibt: Haut, Frisur und Haarfarbe, Kleidung, Accessoires und den Gegenstand in der Hand, ergänzt um Haltung und Ausstrahlung. Die Prompts sind auf Englisch, weil Bildgeneratoren (Midjourney, DALL·E, Stable Diffusion, Flux) damit am zuverlässigsten arbeiten.

## So verwendest du sie

1. Setze vor jeden Prompt den **gemeinsamen Stil-Block**, damit alle Figuren zusammenpassen. In den Prompts unten ist er bereits enthalten.
2. Gib den **Negativ-Prompt** an, wenn dein Tool das kann (Stable Diffusion, Flux). Bei Midjourney hängst du ihn mit `--no` an.
3. Für eine einheitliche Serie: erst eine Figur generieren, die dir gefällt, und sie dann als Stil-Referenz verwenden (Midjourney `--sref`, bei anderen Tools Image-Prompt oder IP-Adapter).
4. Empfohlenes Format: quadratisch, z. B. `--ar 1:1` oder 1024×1024.

**Gemeinsamer Stil-Block**

```
cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```

**Negativ-Prompt**

```
realistic, photo, 3d render, blurry, extra limbs, extra fingers, text, watermark, logo, signature, cropped, busy background, multiple characters
```

| Hinweis | |
|---|---|
| Farben | entsprechen den Farben der Figur im Spiel |
| Hintergrund | dunkel wie der Editor im Spiel (#0d1117) |
| Pixel-Look | wer lieber glatte Vektorgrafik will, ersetzt im Stil-Block „pixel-art … nearest-neighbour“ durch „clean flat vector illustration“ |


## Inhalt

- **Entwicklung:** [Junior Dev](#junior), [Senior Dev](#senior), [Frontend-Entwickler](#frontend), [Backend-Entwickler](#backend), [Fullstack-Entwickler](#fullstack), [Software-Architekt](#architect), [Embedded-Entwickler](#embedded), [Game Developer](#gamedev), [Mobile-Entwickler](#mobile), [Kernel-Hacker](#kernel), [COBOL-Entwickler](#cobol), [10x-Engineer](#tenx)
- **Ops & Infrastruktur:** [DevOps Engineer](#devops), [Site Reliability Engineer](#sre), [Cloud Architect](#cloud), [Systemadministrator](#sysadmin), [Netzwerktechniker](#netz), [Datenbankadministrator](#dba), [Build Engineer](#build), [On-Call-Engineer](#oncall)
- **Qualität & Security:** [QA-Tester](#qa), [Security Engineer](#seceng), [Penetration Tester](#pentest)
- **Sonstige:** [Praktikant](#intern), [UX-Designer](#ux), [UI-Designer](#ui), [Technical Writer](#writer), [1st-Level-Support](#support), [Werkstudent](#werk), [Freelancer](#freelance)
- **Management & Agile:** [Scrum Master](#scrum), [Product Owner](#po), [Release Manager](#release), [IT-Consultant](#consult), [CTO](#cto), [Teamlead](#lead), [Agile Coach](#coach), [Requirements Engineer](#req)
- **Daten & KI:** [Data Scientist](#datasci), [Data Engineer](#dataeng), [ML Engineer](#mleng), [Prompt Engineer](#prompt), [Blockchain-Entwickler](#chain)


## Entwicklung


<a id="junior"></a>
### Junior Dev

<img src="screenshots/avatare/junior.png" width="72" align="right" alt="Junior Dev im Spiel">

*Lernt schnell, hält aber wenig aus.* · von Anfang an spielbar · Startwaffe: Debugger

```
a junior software developer, light skin, brown hair under a backwards baseball cap, wearing a teal hoodie and dark blue trousers, holding an open laptop covered in stickers; eager and a little nervous, big hopeful smile, stickers say "hello world". cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="senior"></a>
### Senior Dev

<img src="screenshots/avatare/senior.png" width="72" align="right" alt="Senior Dev im Spiel">

*Stark, aber teuer im Shop (Gehaltsverhandlung).* · von Anfang an spielbar · Startwaffe: git blame

```
a senior software developer, light-medium tan skin, short light grey hair, wearing a red checked flannel shirt and brown trousers, with round glasses and a full beard, holding a steaming coffee mug; calm, seen-it-all expression, slightly tired eyes, relaxed stance. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="frontend"></a>
### Frontend-Entwickler

<img src="screenshots/avatare/frontend.png" width="72" align="right" alt="Frontend-Entwickler im Spiel">

*Schnell und flink, aber etwas fragil.* · von Anfang an spielbar · Startwaffe: console.log

```
a frontend developer, light-medium tan skin, pink hair with a side-swept fringe, wearing a sky blue hoodie and dark blue trousers, with a small earring, holding a tablet; energetic, mid-step pose, small floating CSS brackets around the tablet. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="backend"></a>
### Backend-Entwickler

<img src="screenshots/avatare/backend.png" width="72" align="right" alt="Backend-Entwickler im Spiel">

*Robust wie eine gut indizierte Datenbank.* · freischaltbar · Startwaffe: Type-Checker

```
a backend developer, medium brown skin, short black hair, wearing a blue hoodie and dark blue trousers, with big over-ear headphones around the neck, holding an open laptop covered in stickers; stoic and solid, broad stance, tiny database cylinder icon on the hoodie. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="fullstack"></a>
### Fullstack-Entwickler

<img src="screenshots/avatare/fullstack.png" width="72" align="right" alt="Fullstack-Entwickler im Spiel">

*Kann alles ein bisschen.* · freischaltbar · Startwaffe: Extract Method

```
a full-stack developer, light skin, orange hair in a ponytail, wearing a green button-up shirt and dark blue trousers, with round glasses, holding an open laptop covered in stickers; cheerful generalist, laptop showing half UI and half terminal. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="architect"></a>
### Software-Architekt

<img src="screenshots/avatare/architect.png" width="72" align="right" alt="Software-Architekt im Spiel">

*Kann nur 3 Waffen tragen, die dafür riesig skalieren.* · freischaltbar · Startwaffe: Refactoring-Laser

```
a software architect, brown skin, a bald head, wearing a charcoal tailored suit jacket and black trousers, with round glasses and a tie, holding a clipboard; serious, visionary look, clipboard with a box-and-arrow diagram. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="embedded"></a>
### Embedded-Entwickler

<img src="screenshots/avatare/embedded.png" width="72" align="right" alt="Embedded-Entwickler im Spiel">

*Hardwarenah: viel Schaden, wenig Reichweite.* · freischaltbar · Startwaffe: printf-Debugging

```
an embedded systems developer, brown skin, short black hair, wearing a pale sky blue lab coat and dark blue trousers, with round glasses, holding a microchip with gold pins; precise engineer, tiny soldering iron behind the ear. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="gamedev"></a>
### Game Developer

<img src="screenshots/avatare/gamedev.png" width="72" align="right" alt="Game Developer im Spiel">

*Crunch-erprobt: schnell, aber kaum Erholung.* · freischaltbar · Startwaffe: Fuzzer

```
a game developer, light skin, curly red hair, wearing a violet t-shirt and dark blue trousers, with big over-ear headphones around the neck, holding a game controller; excited but sleep-deprived, slight dark circles under the eyes. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="mobile"></a>
### Mobile-Entwickler

<img src="screenshots/avatare/mobile.png" width="72" align="right" alt="Mobile-Entwickler im Spiel">

*Flink und sammelt alles ein.* · freischaltbar · Startwaffe: Assert

```
a mobile app developer, very light skin, black hair in a ponytail, wearing a green hoodie and dark blue trousers, holding a smartphone; light-footed and quick, phone with an app grid on screen. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="kernel"></a>
### Kernel-Hacker

<img src="screenshots/avatare/kernel.png" width="72" align="right" alt="Kernel-Hacker im Spiel">

*Rohe Kraft auf Ring 0.* · freischaltbar · Startwaffe: Step Into

```
a Linux kernel hacker, very light skin, long brown hair, wearing a black t-shirt and charcoal trousers, with a full beard and round glasses, holding a mechanical keyboard; intense, legendary nerd aura, faint green code glow on the glasses. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="cobol"></a>
### COBOL-Entwickler

<img src="screenshots/avatare/cobol.png" width="72" align="right" alt="COBOL-Entwickler im Spiel">

*Legacy-Veteran: extrem zäh, aber langsam.* · freischaltbar · Startwaffe: Git Revert

```
a veteran COBOL mainframe programmer, light skin, a bald head, wearing a grey knit sweater and brown trousers, with round glasses and a thick moustache, holding a thick manual; wise veteran, cardigan-grandparent energy, manual reads "COBOL 1974". cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="tenx"></a>
### 10x-Engineer

<img src="screenshots/avatare/tenx.png" width="72" align="right" alt="10x-Engineer im Spiel">

*Legende. Macht alles, nur keine Pausen.* · freischaltbar · Startwaffe: Remote Debugger

```
a mythical 10x engineer, medium brown skin, a red mohawk, wearing a black hoodie and black trousers, with dark sunglasses and big over-ear headphones around the neck, holding a mechanical keyboard; legendary, over-the-top cool, subtle golden aura. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


## Ops & Infrastruktur


<a id="devops"></a>
### DevOps Engineer

<img src="screenshots/avatare/devops.png" width="72" align="right" alt="DevOps Engineer im Spiel">

*Starke Flächenangriffe. Automatisierungs-Items wirken doppelt.* · von Anfang an spielbar · Startwaffe: Linter

```
a DevOps engineer, medium brown skin, a orange knit beanie, wearing a charcoal t-shirt and dark blue trousers, with a headset with microphone, holding a big wrench; confident, sleeves rolled up, a tiny server-rack pin on the beanie. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="sre"></a>
### Site Reliability Engineer

<img src="screenshots/avatare/sre.png" width="72" align="right" alt="Site Reliability Engineer im Spiel">

*Hält alles am Laufen: hohe Regeneration.* · freischaltbar · Startwaffe: Kubernetes-Pod

```
a site reliability engineer, light-medium tan skin, brown hair with a side-swept fringe, wearing a blue t-shirt and dark blue trousers, with a headset with microphone, holding a smartphone; alert and steady, phone showing a green uptime graph. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="cloud"></a>
### Cloud Architect

<img src="screenshots/avatare/cloud.png" width="72" align="right" alt="Cloud Architect im Spiel">

*Denkt in Regionen: riesige Reichweite.* · freischaltbar · Startwaffe: YAML-Datei

```
a cloud architect, very light skin, golden yellow hair with a side-swept fringe, wearing a blue tailored suit jacket and black trousers, with round glasses, holding a tablet; polished and visionary, tablet with a small cloud icon. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="sysadmin"></a>
### Systemadministrator

<img src="screenshots/avatare/sysadmin.png" width="72" align="right" alt="Systemadministrator im Spiel">

*Zäh und geduldig, aber nicht der Schnellste.* · freischaltbar · Startwaffe: Cron-Mine

```
a system administrator, light skin, long brown hair, wearing a charcoal t-shirt and charcoal trousers, with a full beard and round glasses, holding a steaming coffee mug; patient and unbothered, mug reads "have you tried turning it off". cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="netz"></a>
### Netzwerktechniker

<img src="screenshots/avatare/netz.png" width="72" align="right" alt="Netzwerktechniker im Spiel">

*Hat überall Reichweite.* · freischaltbar · Startwaffe: Load Balancer

```
a network technician, medium brown skin, black hair under a backwards baseball cap, wearing a orange high-visibility work vest over a dark shirt and dark blue trousers, holding a coiled network cable; hands-on technician, coiled blue cable over one shoulder. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="dba"></a>
### Datenbankadministrator

<img src="screenshots/avatare/dba.png" width="72" align="right" alt="Datenbankadministrator im Spiel">

*Sehr robust, aber langsam wie ein Full Table Scan.* · freischaltbar · Startwaffe: Rollback

```
a database administrator, light-medium tan skin, a bald head, wearing a sky blue button-up shirt and charcoal trousers, with a thick moustache and round glasses, holding a steaming coffee mug; meticulous and slow-moving, mug with a small table icon. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="build"></a>
### Build Engineer

<img src="screenshots/avatare/build.png" width="72" align="right" alt="Build Engineer im Spiel">

*Schnelle Pipelines, breite Treffer.* · freischaltbar · Startwaffe: Docker-Container

```
a build engineer, light-medium tan skin, black hair under a backwards baseball cap, wearing a sky blue t-shirt and charcoal trousers, holding a big wrench; busy and efficient, a small whale-container sticker on the cap. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="oncall"></a>
### On-Call-Engineer

<img src="screenshots/avatare/oncall.png" width="72" align="right" alt="On-Call-Engineer im Spiel">

*Nachts um drei hellwach: schnell, aber ausgelaugt.* · freischaltbar · Startwaffe: Kaffeetasse

```
an on-call engineer, light-medium tan skin, the hood of the hoodie pulled up, face in shadow, wearing a blue hoodie and dark blue trousers, holding a smartphone; exhausted at 3 a.m., phone buzzing with alerts, face lit by the screen. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


## Qualität & Security


<a id="qa"></a>
### QA-Tester

<img src="screenshots/avatare/qa.png" width="72" align="right" alt="QA-Tester im Spiel">

*Sieht Heisenbugs immer, macht aber weniger Schaden.* · von Anfang an spielbar · Startwaffe: Unit-Tests

```
a QA tester, very light skin, violet hair tied in a messy top bun, wearing a pale sky blue lab coat and violet trousers, with round glasses, holding a magnifying glass; focused squint, inspecting something closely, a tiny ladybug sitting on the coat. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="seceng"></a>
### Security Engineer

<img src="screenshots/avatare/seceng.png" width="72" align="right" alt="Security Engineer im Spiel">

*Gut gepanzert, stark mit Security-Waffen.* · freischaltbar · Startwaffe: Firewall

```
a security engineer, medium brown skin, short black hair, wearing a dark sky blue high-visibility work vest over a dark shirt and black trousers, with dark sunglasses and a headset with microphone, holding a glowing shield; guarded posture, shield with a lock symbol. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="pentest"></a>
### Penetration Tester

<img src="screenshots/avatare/pentest.png" width="72" align="right" alt="Penetration Tester im Spiel">

*Findet jede Schwachstelle, ist aber selbst verwundbar.* · freischaltbar · Startwaffe: Penetrationstest

```
a penetration tester, light skin, the hood of the hoodie pulled up, face in shadow, wearing a black hoodie and black trousers, with dark sunglasses, holding an open laptop covered in stickers; mysterious hacker vibe, green terminal glow on the face from the laptop. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


## Sonstige


<a id="intern"></a>
### Praktikant

<img src="screenshots/avatare/intern.png" width="72" align="right" alt="Praktikant im Spiel">

*Startet mit nichts, dafür ist alles im Shop billiger.* · von Anfang an spielbar

```
an IT intern, very light skin, curly brown hair, wearing a golden yellow t-shirt and blue trousers, with a company lanyard with badge, big over-ear headphones around the neck and a stuffed backpack, empty-handed, slightly lost; wide-eyed and overwhelmed, visitor badge, oversized backpack. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="ux"></a>
### UX-Designer

<img src="screenshots/avatare/ux.png" width="72" align="right" alt="UX-Designer im Spiel">

*Weicht geschickt aus, sammelt weit.* · freischaltbar · Startwaffe: Post-it-Wand

```
an UX designer, light-medium tan skin, orange hair tied in a messy top bun, wearing a black turtleneck and dark blue trousers, with round glasses, holding a stylus pen; creative and empathetic, sticky notes stuck on the sleeve. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="ui"></a>
### UI-Designer

<img src="screenshots/avatare/ui.png" width="72" align="right" alt="UI-Designer im Spiel">

*Pixelgenau: mehr Krit.* · freischaltbar · Startwaffe: Code-Formatter

```
an UI designer, light skin, sky blue hair with a side-swept fringe, wearing a pink t-shirt and dark blue trousers, with a small earring, holding a stylus pen; stylish, pixel-perfect pose, stylus drawing a tiny colour swatch. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="writer"></a>
### Technical Writer

<img src="screenshots/avatare/writer.png" width="72" align="right" alt="Technical Writer im Spiel">

*Dokumentiert alles und lernt dabei.* · freischaltbar · Startwaffe: Prettier

```
a technical writer, very light skin, long brown hair, wearing a sky blue knit sweater and brown trousers, with round glasses, holding a thick manual; calm and observant, a pencil tucked behind the ear. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="support"></a>
### 1st-Level-Support

<img src="screenshots/avatare/support.png" width="72" align="right" alt="1st-Level-Support im Spiel">

*Hat es aus- und wieder eingeschaltet. Sehr zäh.* · freischaltbar · Startwaffe: Breakpoint

```
a first-level IT support agent, light skin, short orange hair, wearing a sky blue button-up shirt and dark blue trousers, with a headset with microphone, holding a smartphone; patient, friendly smile, ready to ask if it is plugged in. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="werk"></a>
### Werkstudent

<img src="screenshots/avatare/werk.png" width="72" align="right" alt="Werkstudent im Spiel">

*Billiger und lernwillig, aber müde.* · freischaltbar · Startwaffe: Espresso-Shot

```
a working student, light-medium tan skin, curly black hair, wearing a red t-shirt and blue trousers, with a stuffed backpack, holding a steaming coffee mug; tired student, yawning slightly, textbook sticking out of the backpack. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="freelance"></a>
### Freelancer

<img src="screenshots/avatare/freelance.png" width="72" align="right" alt="Freelancer im Spiel">

*Startkapital und Commit-Bonus, keine Absicherung.* · freischaltbar · Startwaffe: Hotfix

```
a freelance developer, medium brown skin, long black hair, wearing a golden yellow button-up shirt and charcoal trousers, with dark sunglasses, holding an open laptop covered in stickers; independent and relaxed, laptop under one arm, coffee-shop vibe. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


## Management & Agile


<a id="scrum"></a>
### Scrum Master

<img src="screenshots/avatare/scrum.png" width="72" align="right" alt="Scrum Master im Spiel">

*Greift nicht selbst an, startet aber mit 2 starken Rubber Ducks.* · freischaltbar

```
a scrum master, light skin, long golden yellow hair, wearing a golden yellow knit sweater and dark blue trousers, with a company lanyard with badge, holding a small flag on a stick; friendly facilitator smile, raising the flag like a tour guide. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="po"></a>
### Product Owner

<img src="screenshots/avatare/po.png" width="72" align="right" alt="Product Owner im Spiel">

*Holt mehr Wert aus jedem Commit.* · freischaltbar · Startwaffe: Jira-Ticket

```
a product owner, light-medium tan skin, short brown hair, wearing a white button-up shirt and dark blue trousers, with a tie, holding a clipboard; business-casual, confident, clipboard with a prioritized backlog. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="release"></a>
### Release Manager

<img src="screenshots/avatare/release.png" width="72" align="right" alt="Release Manager im Spiel">

*Ein Slot mehr und mehr Commits.* · freischaltbar · Startwaffe: Merge-Commit

```
a release manager, medium brown skin, short brown hair, wearing a green button-up shirt and dark blue trousers, with a headset with microphone, holding a clipboard; organized and decisive, clipboard with a checklist. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="consult"></a>
### IT-Consultant

<img src="screenshots/avatare/consult.png" width="72" align="right" alt="IT-Consultant im Spiel">

*Verhandelt gute Preise, liefert wenig.* · freischaltbar · Startwaffe: Planning Poker

```
an IT consultant, very light skin, golden yellow hair with a side-swept fringe, wearing a dark sky blue tailored suit jacket and black trousers, with a tie, holding a tablet; smooth and polished, confident salesperson smile. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="cto"></a>
### CTO

<img src="screenshots/avatare/cto.png" width="72" align="right" alt="CTO im Spiel">

*Viel Macht, teures Budget.* · freischaltbar · Startwaffe: Big Rewrite

```
a chief technology officer, medium brown skin, short light grey hair, wearing a black tailored suit jacket and black trousers, with dark sunglasses, holding a smartphone; powerful, aloof, standing tall with arms slightly crossed around the phone. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="lead"></a>
### Teamlead

<img src="screenshots/avatare/lead.png" width="72" align="right" alt="Teamlead im Spiel">

*Startet mit einer Rubber Duck und Erfahrung.* · freischaltbar · Startwaffe: Code-Review

```
an engineering team lead, light-medium tan skin, short black hair, wearing a dark green knit sweater and dark blue trousers, with a full beard, holding a steaming coffee mug; supportive, warm smile, a small rubber duck peeking out of a pocket. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="coach"></a>
### Agile Coach

<img src="screenshots/avatare/coach.png" width="72" align="right" alt="Agile Coach im Spiel">

*Beweglich, Meister der Agile-Waffen.* · freischaltbar · Startwaffe: Retrospektive

```
an agile coach, light skin, curly red hair, wearing a orange knit sweater and dark blue trousers, with a company lanyard with badge, holding a stack of sticky notes; enthusiastic, mid-gesture, sticky notes in bright colours. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="req"></a>
### Requirements Engineer

<img src="screenshots/avatare/req.png" width="72" align="right" alt="Requirements Engineer im Spiel">

*Sieht weiter voraus als andere.* · freischaltbar · Startwaffe: Story Points

```
a requirements engineer, brown skin, black hair in a ponytail, wearing a violet button-up shirt and dark blue trousers, with round glasses, holding a clipboard; analytical, slightly raised eyebrow, clipboard full of user stories. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


## Daten & KI


<a id="datasci"></a>
### Data Scientist

<img src="screenshots/avatare/datasci.png" width="72" align="right" alt="Data Scientist im Spiel">

*Präzise Vorhersagen, große Reichweite.* · freischaltbar · Startwaffe: Embedding

```
a data scientist, brown skin, a big round black afro, wearing a violet knit sweater and dark blue trousers, with round glasses, holding a tablet; thoughtful, tablet showing a glowing scatter plot. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="dataeng"></a>
### Data Engineer

<img src="screenshots/avatare/dataeng.png" width="72" align="right" alt="Data Engineer im Spiel">

*Baut Pipelines, die alles erwischen.* · freischaltbar · Startwaffe: Bash-Skript

```
a data engineer, light skin, a blue knit beanie, wearing a dark green checked flannel shirt and charcoal trousers, with a full beard, holding an open laptop covered in stickers; practical, laptop showing a pipeline of connected boxes. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="mleng"></a>
### ML Engineer

<img src="screenshots/avatare/mleng.png" width="72" align="right" alt="ML Engineer im Spiel">

*KI-Tools machen deutlich mehr Schaden.* · freischaltbar · Startwaffe: Autocomplete

```
a machine learning engineer, very light skin, long black hair, wearing a pale violet hoodie and dark blue trousers, with big over-ear headphones around the neck, holding an open laptop covered in stickers; focused, laptop screen showing a tiny neural network graph. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="prompt"></a>
### Prompt Engineer

<img src="screenshots/avatare/prompt.png" width="72" align="right" alt="Prompt Engineer im Spiel">

*Lernt schnell, verlässt sich auf die KI.* · freischaltbar · Startwaffe: Prompt

```
a prompt engineer, light-medium tan skin, a green mohawk, wearing a black t-shirt and dark blue trousers, with dark sunglasses, holding a smartphone; cool and smug, phone showing a chat bubble. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```


<a id="chain"></a>
### Blockchain-Entwickler

<img src="screenshots/avatare/chain.png" width="72" align="right" alt="Blockchain-Entwickler im Spiel">

*Hohe Krit-Chance, teure Transaktionen.* · freischaltbar · Startwaffe: Passwort-Hash

```
a blockchain developer, light skin, a orange mohawk, wearing a charcoal hoodie and black trousers, with dark sunglasses, holding a shiny golden coin; flashy and over-confident, coin glinting. cute chibi pixel-art character, full body, front-facing three-quarter view, standing pose, big head and small body (about 2.5 heads tall), thick dark outline, flat cel shading with one highlight tone, limited palette, crisp 64x64 pixel-art look upscaled with nearest-neighbour, centered on a plain dark charcoal background (#0d1117) with a soft coloured rim light, no text, game avatar sprite, consistent character sheet style
```
