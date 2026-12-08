/* ================= DATEN ================= */
const TAU=Math.PI*2;
const RAR=[{n:'Gewöhnlich',c:'#8a91a8',p:14,dps:10,w:60,min:1},{n:'Selten',c:'#57c7ff',p:28,dps:14,w:28,min:2},{n:'Episch',c:'#c792ea',p:48,dps:19,w:11,min:5},{n:'Legendär',c:'#ffb86c',p:75,dps:26,w:4,min:9}];
const WC={
 dbg:{n:'Debugging',col:'#7cc4ff',sh:0},test:{n:'Testing',col:'#5af78e',sh:1},lint:{n:'Statische Analyse',col:'#f3f99d',sh:2},
 ops:{n:'DevOps',col:'#ff9f43',sh:3},ref:{n:'Refactoring',col:'#ff6ac1',sh:4},git:{n:'Git',col:'#c792ea',sh:2},
 caf:{n:'Koffein',col:'#d9a273',sh:0},sec:{n:'Security',col:'#9aedfe',sh:1},ai:{n:'KI-Tools',col:'#b3a1ff',sh:5},agile:{n:'Agile',col:'#ffd23f',sh:3},ult:{n:'Ultimativ',col:'#ff3b3b',sh:0}
};
// [Name, Klasse, Seltenheit, Archetyp, Cooldown, Reichweite, Optionen, Commit-Message, [Icon-Glyph, Badge]]
const WRAW=[
['Debugger','dbg',0,'shot',.9,340,{crit:.15},'fix: Breakpoint an der richtigen Stelle',['bug','DBG']],
['console.log','dbg',0,'shot',.32,280,{size:3,v:600},'debug: console.log("hier")',['term','log']],
['printf-Debugging','dbg',0,'shot',.8,300,{n:2,sp:.25},'debug: printf("WTF %d", x)',['term','%d']],
['Breakpoint','dbg',0,'shot',1.6,360,{slow:1.5,size:6,v:420},'chore: Ausführung angehalten',['target','BP']],
['Step Over','dbg',0,'shot',.7,320,{pierce:1},'debug: Zeile übersprungen, sah okay aus',['arrowR','F10']],
['Watch-Expression','dbg',1,'shot',1,380,{home:1},'debug: Variable beobachtet, sie hat zurückgeschaut',['eye','x=']],
['Stack Trace','dbg',1,'chain',1.3,300,{n:3},'fix: 47 Zeilen Stack Trace gelesen',['doc','ERR']],
['Remote Debugger','dbg',1,'shot',1.1,620,{v:800,crit:.2},'ops: an Prod angehängt (nicht weitersagen)',['cloud','RDB']],
['Step Into','dbg',2,'shot',.8,340,{pierce:3,crit:.1},'debug: tief in node_modules abgetaucht',['arrowD','F11']],
['Core Dump','dbg',2,'lob',2,360,{rad:80},'fix: 4 GB Core Dump analysiert',['mine','CORE']],
['Flame Graph','dbg',2,'beam',1.5,380,{burn:1,w:8},'perf: Hotspot gefunden, er brennt',['flame','PERF']],
['Time-Travel-Debugger','dbg',3,'revert',1.1,380,{n:3},'debug: zurückgespult und alles verstanden',['clock','TTD']],
['Unit-Tests','test',0,'shot',.75,300,{bounce:2},'test: 3 neue Asserts, 2 davon grün',['check','UT']],
['Assert','test',0,'shot',.5,280,{v:640},'test: expect(true).toBe(true)',['check','==']],
['Mock-Objekt','test',0,'orbit',.45,52,{n:2},'test: Datenbank gemockt, Tests jetzt grün',['box','MOCK']],
['Snapshot-Test','test',0,'nova',1.4,260,{n:8},'test: Snapshots aktualisiert, ohne hinzusehen',['camera','SNAP']],
['Smoke-Test','test',0,'aura',.6,70,{},'test: es raucht nicht, also passt',['smoke','SMK']],
['Integrationstest','test',1,'chain',1.2,300,{n:4},'test: zwei Services reden miteinander',['gear','INT']],
['Fuzzer','test',1,'shot',.9,300,{n:5,sp:1.2,jit:.5},'test: 10.000 Zufallseingaben, 1 Crash',['dice','FUZZ']],
['Property-Based Test','test',1,'shot',.9,300,{bounce:4},'test: für alle x gilt: kaputt',['flask','∀x']],
['E2E-Test','test',1,'boom',1.5,320,{},'test: klickt sich durchs ganze Frontend',['boomerang','E2E']],
['Mutation Testing','test',2,'shot',1,320,{n:3,sp:.5,bounce:3},'test: Mutanten erschaffen, alle überlebt',['flask','MUT']],
['Lasttest','test',2,'nova',1.6,300,{n:16},'perf: 10.000 virtuelle Nutzer losgelassen',['chart','LOAD']],
['100 % Coverage','test',3,'chain',1.1,340,{n:8,crit:.15},'test: jede Zeile getestet, auch Kommentare',['shield','100%']],
['Linter','lint',0,'aura',.5,85,{},'chore: 1.204 Warnungen behoben',['magnifier','LINT']],
['Prettier','lint',0,'aura',.7,95,{slow:1},'style: alles neu formatiert, Diff mit 9.000 Zeilen',['brush','PRT']],
['ESLint-Regel','lint',0,'zone',2.4,300,{rad:55,dur:3},'chore: eslint-disable-next-line entfernt',['ruler','ES']],
['Type-Checker','lint',0,'shot',.85,340,{pierce:1},'types: string ist nicht number, wer hätte das gedacht',['braces','TS']],
['Code-Formatter','lint',0,'nova',1.5,240,{n:6},'style: Tabs gegen Spaces getauscht',['brush','TAB']],
['SonarQube-Scan','lint',1,'aura',.8,110,{burn:1},'chore: Quality Gate rot, grün angemalt',['radar','SQ']],
['Compiler-Warnung','lint',1,'nova',1.4,280,{n:10,slow:1},'build: 312 Warnungen, 0 Fehler, passt',['warn','WARN']],
['Strict Mode','lint',1,'aura',.6,90,{knock:18,crit:.1},'chore: "use strict" eingeführt',['lock','STR']],
['Statische Analyse','lint',2,'beam',1.3,420,{w:7},'chore: Datenflussanalyse über alles',['magnifier','AST']],
['Borrow-Checker','lint',2,'orbit',.4,64,{n:4,size:7},'fix: Lifetime-Fehler, Lifetime-Fehler, Lifetime-Fehler',['key','RS']],
['tsc --strict','lint',1,'zone',2.2,340,{rad:70,dur:3.5,slow:1},'types: any verboten, Chaos ausgebrochen',['braces','TSC']],
['Format on Save','lint',3,'aura',.45,150,{slow:1,crit:.1},'style: Speichern formatiert die halbe Codebase',['disk','SAVE']],
['Hotfix','ops',0,'shot',.28,260,{self:.05,size:3,v:640,jit:.3},'hotfix: direkt auf main, was soll passieren',['wrench','FIX']],
['Bash-Skript','ops',0,'shot',.9,300,{n:3,sp:.5},'ops: deploy.sh (läuft nur auf Kevins Rechner)',['term','$_']],
['Cron-Mine','ops',0,'mine',1.6,140,{rad:55},'ops: läuft jede Minute, keiner weiß warum',['clock','CRON']],
['Docker-Container','ops',0,'mine',2.4,160,{rad:75},'ops: works in my container',['box','DKR']],
['YAML-Datei','ops',0,'zone',2.6,300,{rad:60,dur:3},'ci: Einrückung um ein Leerzeichen korrigiert',['doc','YML']],
['Kubernetes-Pod','ops',1,'orbit',.45,60,{n:3},'ops: Pod neu gestartet, Problem verschwunden',['wheel','K8S']],
['Load Balancer','ops',1,'nova',1.3,300,{n:10},'ops: Last gleichmäßig auf alle Bugs verteilt',['scale','LB']],
['Rollback','ops',1,'revert',1.6,300,{n:2},'ops: zurück auf gestern, gestern war gut',['arrowBack','RB']],
['Feature Flag','ops',1,'shot',.7,320,{rnd:1},'feat: hinter Flag versteckt, an oder aus, wer weiß',['flag','FF']],
['Terraform Apply','ops',2,'lob',1.8,360,{rad:70,zone:1,burn:1},'infra: 47 Ressourcen geändert, 3 zerstört',['cloud','TF']],
['Chaos Monkey','ops',2,'shot',.5,300,{n:4,jit:6,self:.03},'ops: zufällig Server abgeschossen',['dice','CM']],
['Canary Release','ops',3,'shot',1,420,{n:3,sp:.6,home:1,burn:1},'deploy: erst 1 %, dann alles',['bird','CAN']],
['Refactoring-Laser','ref',1,'beam',1.6,420,{w:6},'refactor: 4.000 Zeilen gelöscht, nichts kaputt (?)',['beam','REF']],
['Rename Symbol','ref',0,'shot',.8,320,{pierce:2},'refactor: data2 in dataNeu umbenannt',['pen','F2']],
['Extract Method','ref',0,'shot',.85,300,{n:2,sp:.2,pierce:1},'refactor: Funktion mit 800 Zeilen geteilt',['scissors','EXT']],
['Dead Code Removal','ref',0,'beam',1.1,260,{w:4},'refactor: Code gelöscht, den keiner aufruft (hoffentlich)',['trash','DEL']],
['Inline Variable','ref',0,'shot',.45,280,{v:700,size:3},'refactor: temp entfernt',['arrowR','INL']],
['Design Pattern','ref',1,'orbit',.45,58,{n:3},'refactor: AbstractSingletonProxyFactoryBean eingeführt',['blocks','GoF']],
['Clean-Code-Strahl','ref',1,'beam',1.4,400,{w:12},'refactor: Uncle Bob wäre stolz',['beam','CLN']],
['SOLID','ref',1,'nova',1.4,280,{n:5,pierce:2},'refactor: alle fünf Prinzipien gleichzeitig',['blocks','SOLID']],
['Strangler Fig','ref',2,'zone',2.2,320,{rad:80,dur:4,slow:1},'refactor: Altsystem langsam umwuchert',['leaf','FIG']],
['Big Rewrite','ref',2,'beam',3,480,{w:22},'refactor: alles neu, diesmal richtig',['hammer','V2']],
['Microservices','ref',2,'shot',1,320,{n:6,sp:1,bounce:1},'refactor: Monolith in 40 Services zerlegt',['hexes','MS']],
['Tech-Debt-Tilgung','ref',3,'beam',1.4,440,{n:3,w:9,burn:1},'refactor: Schulden von 2014 beglichen',['coin','DEBT']],
['Git Revert','git',0,'revert',1.8,280,{},'revert: Revert "Revert fix"',['arrowBack','REV']],
['git push --force','git',0,'shot',1,320,{knock:40,size:6},'git: Historie umgeschrieben, Kollegen weinen',['arrowUp','-f']],
['git stash','git',0,'mine',1.8,150,{rad:60},'git: WIP weggelegt, nie wieder gesehen',['box','STSH']],
['git blame','git',0,'shot',.9,360,{home:1,crit:.1},'git: es war ich selbst, vor drei Jahren',['magnifier','BLM']],
['git commit --amend','git',0,'shot',.6,300,{},'git: noch schnell was nachgeschoben',['pen','AMD']],
['Cherry-Pick','git',1,'shot',1.3,380,{crit:.25,size:5},'git: genau den einen Commit geholt',['cherry','CP']],
['Rebase','git',1,'boom',1.3,320,{},'git: interaktiv rebased, 30 Konflikte',['branch','RB']],
['git bisect','git',1,'chain',1.4,320,{n:2},'git: Bug in Commit 512 von 1.024 gefunden',['branch','BIS']],
['Merge-Commit','git',1,'nova',1.5,280,{n:8,knock:15},'git: Merge branch main into main',['merge','MRG']],
['git reset --hard','git',2,'nova',3.2,340,{n:22,pierce:1},'git: alles weg, auch das Gute',['mine','RST']],
['Submodule','git',2,'orbit',.4,66,{n:3,size:7},'git: Submodule im Submodule',['box','SUB']],
['git reflog','git',3,'revert',1,380,{n:4},'git: Rettung aus dem Reflog, Held des Tages',['clock','LOG']],
['Kaffeetasse','caf',0,'lob',1.4,320,{rad:48},'feat: Koffein als Projektil',['mug','']],
['Espresso-Shot','caf',0,'shot',.45,300,{v:620,size:3},'perf: doppelter Espresso',['mug','ESP']],
['Kaffeebohnen','caf',0,'shot',.9,280,{n:4,sp:.6},'chore: Bohnen frisch gemahlen',['bean','']],
['Tacker','caf',0,'shot',.6,300,{pierce:1,size:3},'chore: Ausdruck festgetackert',['stapler','']],
['Energy-Drink','caf',0,'lob',1.6,320,{rad:42,zone:1,slow:1},'perf: 3 Dosen, Herz rast',['can','NRG']],
['French Press','caf',1,'lob',2,360,{rad:72},'feat: 4 Minuten ziehen lassen',['pot','FP']],
['Thermoskanne','caf',1,'boom',1.4,320,{size:6},'chore: Kaffee bleibt 12 h heiß',['bottle','']],
['Ladekabel','caf',1,'orbit',.45,62,{n:2,size:6,knock:10},'fix: USB-C, aber das falsche',['cable','USB']],
['Kaffeefilter','caf',1,'aura',.7,95,{burn:1},'chore: Filter durchgebrannt',['filter','']],
['Rollender Bürostuhl','caf',2,'boom',1.6,360,{size:10,knock:30},'feat: quer durchs Büro gerollt',['chair','']],
['Siebträger','caf',2,'lob',1.5,360,{rad:60,burn:1},'feat: 9 bar Druck',['mug','9bar']],
['Kaffeevollautomat','caf',3,'nova',1.3,300,{n:14,burn:1},'feat: Entkalken nach 9.999 Tassen',['machine','']],
['Firewall','sec',0,'zone',2.4,300,{rad:60,dur:3,burn:1},'sec: Port 22 dicht, Port 80 offen',['wall','FW']],
['Passwort-Hash','sec',0,'shot',.75,320,{},'sec: bcrypt mit Kostenfaktor 12',['T:#','SHA']],
['2FA','sec',0,'shot',.9,320,{n:2,sp:.15},'sec: Code per SMS, Handy leer',['phone','2FA']],
['Captcha','sec',0,'mine',1.8,150,{rad:55,slow:1},'sec: bitte alle Ampeln markieren',['grid','BOT']],
['Rate Limiter','sec',1,'aura',.7,100,{slow:1},'sec: max. 100 Bugs pro Minute',['gauge','RL']],
['Penetrationstest','sec',1,'shot',1.1,380,{pierce:4},'sec: durch alle Schichten durch',['sword','PEN']],
['TLS-Zertifikat','sec',1,'orbit',.45,58,{n:3},'sec: Zertifikat erneuert (1 Tag vor Ablauf)',['doc','TLS']],
['Sandbox','sec',1,'zone',2.4,320,{rad:85,dur:3.5,slow:1},'sec: Bugs eingesperrt',['box','SBX']],
['Zero Trust','sec',2,'chain',1.2,320,{n:5},'sec: niemandem vertrauen, auch dir nicht',['shield','0']],
['DDoS-Schutz','sec',2,'nova',1.2,300,{n:12,knock:12},'sec: Traffic abgewehrt',['shield','DDoS']],
['Honeypot','sec',2,'mine',2,180,{rad:95,burn:1},'sec: Falle gestellt, sie kamen',['pot','HNY']],
['Kryptografie','sec',3,'beam',1.2,440,{w:9,burn:1,crit:.15},'sec: AES-256, Schlüssel im Repo',['key','AES']],
['Autocomplete','ai',0,'shot',.8,320,{home:1},'feat: Tab gedrückt, sah richtig aus',['cursor','TAB']],
['Copilot-Vorschlag','ai',0,'shot',1,320,{n:2,sp:.3,home:1},'feat: Vorschlag angenommen, ungelesen',['robot','PLT']],
['Prompt','ai',0,'shot',.7,300,{rnd:1},'feat: "mach es besser" eingegeben',['chat','>']],
['Embedding','ai',0,'zone',2.4,300,{rad:55,dur:3},'ml: Bugs im Vektorraum gefunden',['net','VEC']],
['Halluzination','ai',1,'shot',.6,320,{home:1,self:.04,rnd:1},'feat: API benutzt, die es nicht gibt',['cloud','???']],
['Code-Generator','ai',1,'shot',1.1,340,{n:4,sp:.8,home:1},'feat: 2.000 Zeilen generiert',['gear','GEN']],
['LLM-Agent','ai',1,'orbit',.45,70,{n:2,size:7},'feat: Agent hat sich selbst gemergt',['robot','AGT']],
['Vibe Coding','ai',1,'shot',.6,300,{n:3,jit:2,self:.03},'feat: einfach mal machen lassen',['music','VIBE']],
['Kontextfenster','ai',2,'aura',.6,130,{},'feat: ganze Codebase in den Prompt',['term','CTX']],
['Fine-Tuning','ai',2,'shot',.9,380,{home:1,crit:.25,pierce:1},'ml: auf unsere Bugs trainiert',['gauge','FT']],
['Neuronales Netz','ai',2,'chain',1,320,{n:6},'ml: 7 Schichten, keiner weiß, was passiert',['net','NN']],
['AGI','ai',3,'shot',1.1,420,{n:8,sp:6,home:1,pierce:1},'feat: Problem gelöst, Problem sind wir',['brain','AGI']],
['Code-Review','agile',0,'shot',1,300,{slow:2},'review: nit: hier fehlt ein Leerzeichen',['chat','NIT']],
['Jira-Ticket','agile',0,'shot',.8,320,{size:5},'chore: BUG-4711 erstellt',['ticket','BUG']],
['Kanban-Board','agile',0,'orbit',.45,56,{n:2},'chore: Ticket nach rechts geschoben',['board','KAN']],
['Post-it-Wand','agile',0,'mine',1.5,150,{rad:50},'chore: 300 Post-its, kein Plan',['postit','']],
['Burndown-Chart','agile',1,'beam',1.5,400,{w:7},'chore: Linie zeigt nach oben, falsche Richtung',['chart','BD']],
['Retrospektive','agile',1,'aura',.8,105,{slow:1,knock:10},'meeting: was lief gut? nichts.',['chat','RET']],
['Story Points','agile',1,'shot',.9,320,{n:3,sp:.5,fib:1},'chore: 1, 2, 3, 5, 8, 13, Kaffee',['cards','13']],
['Planning Poker','agile',1,'nova',1.4,280,{n:9},'meeting: alle zeigen 8, einer 100',['cards','?']],
['Sprint-Ziel','agile',2,'shot',1.1,400,{home:1,pierce:2},'chore: Ziel definiert, verfehlt, umdefiniert',['flag','GOAL']],
['Pflichtmeeting','agile',2,'aura',.9,140,{slow:1},'meeting: hätte auch eine E-Mail sein können',['calendar','MTG']],
['Stakeholder-Präsentation','agile',2,'lob',1.6,380,{rad:80,knock:25},'meeting: 40 Folien, 1 Frage',['board','PPT']],
['Tomatenbazooka','ult',3,'rocket',1.6,460,{rad:100,zone:1,slow:1,v:420},'feat: die ultimative Lösung (riecht nach Ketchup)',['bazooka','ULT']],
['Deadline-Verschiebung','agile',3,'zone',1.8,340,{rad:100,dur:4,slow:1,burn:1},'chore: Release auf Montag verschoben',['calendar','MO']]
];
const AF={rocket:2.2,shot:1,beam:.85,lob:.7,chain:.6,boom:.75,revert:1,nova:.4,aura:.5,mine:1.4,zone:1,orbit:.55};
const WD=WRAW.map((a,i)=>{const [n,c,r,k,cd,rng,o,m,ic]=a,d={id:i,n,c,r,k,cd,rng,o,m,ic,col:WC[c].col};
 const nn=k==='shot'?(o.n||1):1;
 const dp=RAR[0].dps*(1+.2*r);d.dmg=k==='zone'?dp*.4*.55:k==='orbit'?dp*cd*.9:dp*cd*AF[k]/Math.pow(nn,.6);
 d.dmg=Math.max(1,Math.round(d.dmg*10)/10);d.p=RAR[r].p;return d});
const WN={};WD.forEach(d=>WN[d.n]=d.id);
function wdesc(d){const o=d.o,k=d.k,p=[];
 p.push({rocket:'Tomaten-Rakete mit riesigem Flächenschaden',shot:o.jit>2?`${o.n||1} ungezielte Geschosse`:(o.n>1?`${o.n} Geschosse`:'Einzelschuss'),nova:`Ring aus ${o.n} Geschossen`,aura:'Schaden im Umkreis',beam:o.n>1?`${o.n} Strahlen, durchdringen alles`:'Strahl, durchdringt alles',lob:'Wurf mit Flächenschaden',orbit:`${o.n} Objekte kreisen um dich`,mine:'legt Minen aus',chain:`Kettenblitz über ${o.n} Ziele`,boom:'Bumerang, kommt zurück',revert:o.n>1?`schickt ${o.n} Bugs zum Spawn zurück`:'schickt Bugs zum Spawn zurück',zone:'erzeugt eine Schadenszone'}[k]);
 if(o.pierce)p.push(`durchdringt ${o.pierce}`);if(o.bounce)p.push(`prallt ${o.bounce}× ab`);if(o.home)p.push('zielsuchend');if(o.burn)p.push('verbrennt');if(o.slow)p.push('verlangsamt');if(o.knock)p.push('stößt zurück');if(o.crit)p.push(`+${Math.round(o.crit*100)} % Krit`);if(o.rnd)p.push('zufälliger Schaden');if(o.fib)p.push('Schaden nach Fibonacci');if(o.zone)p.push('hinterlässt Pfütze');if(o.self)p.push('trifft manchmal dich');
 return p.join(' · ');}
const TM=[1,2,3.6,6.5],TC=[1,.94,.88,.8];

const ITM=[
 {id:'kb',n:'Mechanische Tastatur',d:'+15 % Koffein, aber Bugs +6 % schneller, weil es so laut ist.',m:'feat: clicky Switches',p:14,mod:{atk:15,esp:6}},
 {id:'nc',n:'Noise-Cancelling-Kopfhörer',d:'+6 % Fokus (Krit-Chance).',m:'chore: Großraumbüro stummgeschaltet',p:12,mod:{crit:6}},
 {id:'duck',n:'Rubber Duck',d:'Begleiter, der Bugs aufspürt (auch Heisenbugs) und anpickt.',m:'docs: der Ente alles erklärt',p:20,mod:{duck:1},auto:1},
 {id:'mon',n:'Zweiter Monitor',d:'+1 Waffenslot (max. 2).',m:'feat: 50 % mehr Bildschirm, 100 % mehr Tabs',p:26,mod:{slots:1},max:2},
 {id:'so',n:'Uralte Forenantwort von 2011',d:'Zufälliger Effekt. Mal genial, mal fatal.',m:'fix: Lösung aus Thread von 2011',p:8,mod:{},rand:1},
 {id:'standup',n:'Daily Standup',d:'Verflucht: 3 s Stillstand pro Welle. Dafür +18 % Schaden (Teamwork).',m:'meeting: kurzes Sync (45 min)',p:10,mod:{dmg:18,standup:3},curse:1,max:1},
 {id:'ot',n:'Überstunden',d:'+20 % Erfahrung (Schaden), −2 Work-Life-Balance.',m:'wip: noch schnell vor Feierabend',p:12,mod:{dmg:20,regen:-2}},
 {id:'chair',n:'Ergonomischer Stuhl',d:'+6 Motivation (max. HP).',m:'feat: Lendenwirbelstütze',p:12,mod:{hp:6}},
 {id:'pomo',n:'Pomodoro-Timer',d:'+3 Work-Life-Balance (Regeneration).',m:'chore: 25 min Fokus, 5 min Pause',p:12,mod:{regen:3}},
 {id:'uw',n:'Ultrawide-Monitor',d:'+15 % Reichweite.',m:'feat: Bildschirmdiagonale erhöht',p:14,mod:{range:15}},
 {id:'desk',n:'Stehschreibtisch',d:'+10 % Lauftempo.',m:'feat: endlich aufgestanden',p:11,mod:{speed:10}},
 {id:'mate',n:'Club-Mate-Kiste',d:'+8 % Koffein, +3 Motivation.',m:'chore: Kühlschrank aufgefüllt',p:13,mod:{atk:8,hp:3}},
 {id:'ci',n:'CI/CD-Pipeline',d:'Automatisierung: +10 % Schaden, +5 % Koffein.',m:'ci: grüner Haken, endlich',p:18,mod:{dmg:10,atk:5},auto:1},
 {id:'cron',n:'Cronjob',d:'Automatisierung: +2 Regeneration, +15 Sammelradius.',m:'ops: läuft jede Minute, keiner weiß warum',p:14,mod:{regen:2,pickup:15},auto:1},
 {id:'ts',n:'Strenge Typisierung',d:'+2 Rüstung.',m:'refactor: any entfernt',p:13,mod:{armor:2}},
 {id:'docs',n:'Gute Dokumentation',d:'+15 % XP-Gewinn.',m:'docs: README aktualisiert (zum ersten Mal)',p:12,mod:{xp:15}},
 {id:'vpn',n:'VPN-Verbindung',d:'+6 % Ausweichen.',m:'chore: über drei Länder geroutet',p:13,mod:{dodge:6}}
];
const IB={};ITM.forEach(i=>IB[i.id]=i);
const RANDM=[['atk',10],['crit',5],['hp',5],['regen',2],['dmg',10],['range',15],['speed',8],['armor',2],['dodge',5]];
const LV=[
 {k:'atk',v:8,n:'+8 % Koffein',m:'perf: dritter Espresso'},{k:'crit',v:4,n:'+4 % Fokus',m:'chore: Slack auf stumm'},
 {k:'hp',v:4,n:'+4 Motivation',m:'feat: Lob im Retro bekommen'},{k:'regen',v:2,n:'+2 Work-Life-Balance',m:'chore: pünktlich Feierabend'},
 {k:'dmg',v:7,n:'+7 % Erfahrung',m:'docs: endlich die Doku gelesen'},{k:'range',v:12,n:'+12 % Reichweite',m:'feat: Schriftgröße verkleinert'},
 {k:'speed',v:6,n:'+6 % Tempo',m:'perf: Tastenkürzel gelernt'},{k:'armor',v:1,n:'+1 Rüstung',m:'test: Edge-Cases abgedeckt'},
 {k:'dodge',v:4,n:'+4 % Ausweichen',m:'chore: Kalender geblockt'}
];
const SN={hp:'Motivation',regen:'Work-Life-Balance',dmg:'Erfahrung (Schaden %)',atk:'Koffein (Tempo %)',crit:'Fokus (Krit %)',range:'Reichweite %',speed:'Lauftempo %',armor:'Rüstung',dodge:'Ausweichen %',pickup:'Sammelradius',xp:'XP-Gewinn %',aoe:'Flächenschaden %',price:'Shop-Preise %',slots:'Waffenslots',duck:'Rubber Ducks',cmul:'Commit-Bonus %'};
const EN={
 nullptr:{n:'Null Pointer',d:'schnell und zahlreich',hp:5,spd:105,dmg:3,r:9,col:'#ff5f56',v:1,w:1,wt:5},
 offby:{n:'Off-by-One',d:'taucht immer ein Feld daneben auf',hp:12,spd:70,dmg:4,r:12,col:'#ffb86c',v:1,w:2,wt:3},
 merge:{n:'Merge Conflict',d:'spaltet sich beim Tod in zwei Hälften',hp:18,spd:62,dmg:5,r:15,col:'#ff6ac1',v:2,w:3,wt:2},
 leak:{n:'Memory Leak',d:'wächst, je länger er lebt',hp:14,spd:50,dmg:5,r:12,col:'#bd93f9',v:2,w:4,wt:2},
 race:{n:'Race Condition',d:'kommt zu zweit und bewegt sich unvorhersehbar',hp:9,spd:120,dmg:4,r:10,col:'#57c7ff',v:1,w:5,wt:2},
 legacy:{n:'Legacy Code',d:'langsam, aber extrem zäh',hp:70,spd:34,dmg:9,r:20,col:'#9aa07f',v:4,w:6,wt:1},
 heisen:{n:'Heisenbug',d:'wird unsichtbar, sobald du ihn anvisierst',hp:16,spd:85,dmg:5,r:11,col:'#9aedfe',v:2,w:7,wt:2}
};
const BOSS={
 scope:{n:'Scope Creep',hp:9000,spd:42,dmg:12,r:30,col:'#ff5f56',v:40},
 incident:{n:'Production Incident',hp:30000,spd:55,dmg:15,r:32,col:'#ff9f43',v:60},
 deadline:{n:'The Deadline',hp:55000,spd:62,dmg:20,r:42,col:'#ff2a4d',v:0}
};
const DIFF=[
 {n:'Praktikum',d:'Entspannt: Bugs haben weniger Motivation, treffen schwächer und kommen seltener.',hp:.6,dmg:.5,spd:.9,cnt:.75,c:1.15,col:'#5af78e'},
 {n:'Festanstellung',d:'Der normale Freitagnachmittag. So ist das Spiel gedacht.',hp:1,dmg:1,spd:1,cnt:1,c:1,col:'#57c7ff'},
 {n:'Crunch',d:'Mehr und zähere Bugs, die härter zuschlagen.',hp:1.4,dmg:1.3,spd:1.07,cnt:1.2,c:1,col:'#ffb86c'},
 {n:'Freitag, 16:47',d:'Albtraum: alles schneller, zäher, tödlicher. Für Senior-Nerven.',hp:1.85,dmg:1.6,spd:1.15,cnt:1.4,c:.9,col:'#ff5f56'}
];
const BASE={hp:20,regen:0,dmg:0,atk:0,crit:5,range:0,speed:0,armor:0,dodge:0,pickup:70,xp:0,price:0,esp:0,duck:0,slots:6,standup:0,aoe:0,cmul:0,duckPow:1};

/* ---------- Klassen (IT-Berufe) ---------- */
const SK=['#ffdbb5','#f2c48d','#d9a066','#b87a4b','#8d5a3b','#5c3a24'];
const CATS=['Entwicklung','Ops & Infrastruktur','Daten & KI','Qualität & Security','Management & Agile','Sonstige'];
// look: s=Haut, h=Frisur, hc=Haarfarbe, t=Oberteil, tc=Farbe, pc=Hose, a=Accessoires, i=Gegenstand
const ROLES=[
 {id:'junior',n:'Junior Dev',cat:0,free:1,d:'Lernt schnell, hält aber wenig aus.',w:'Debugger',mod:{xp:40,hp:-5},L:{s:1,h:'cap',hc:'#3a2a20',t:'hoodie',tc:'#2bd4b5',pc:'#2f3b56',a:[],i:'laptop'}},
 {id:'senior',n:'Senior Dev',cat:0,free:1,d:'Stark, aber teuer im Shop (Gehaltsverhandlung).',w:'git blame',mod:{dmg:25,armor:2,price:25},aff:['git',15],L:{s:2,h:'short',hc:'#b9bcc4',t:'flannel',tc:'#9b2f2f',pc:'#3a3226',a:['glasses','beard'],i:'mug'}},
 {id:'devops',n:'DevOps Engineer',cat:1,free:1,d:'Starke Flächenangriffe. Automatisierungs-Items wirken doppelt.',w:'Linter',mod:{aoe:40},auto2:1,aff:['ops',20],L:{s:3,h:'beanie',hc:'#ff9f43',t:'tee',tc:'#262a33',pc:'#1f2a44',a:['headset'],i:'wrench'}},
 {id:'qa',n:'QA-Tester',cat:3,free:1,d:'Sieht Heisenbugs immer, macht aber weniger Schaden.',w:'Unit-Tests',mod:{crit:10,dmg:-15},see:1,aff:['test',20],L:{s:0,h:'bun',hc:'#9b6bd6',t:'coat',tc:'#e9edf2',pc:'#4a3a6a',a:['glasses'],i:'magnifier'}},
 {id:'intern',n:'Praktikant',cat:5,free:1,d:'Startet mit nichts, dafür ist alles im Shop billiger.',w:null,cash:20,mod:{price:-25},L:{s:0,h:'curly',hc:'#7a4a2a',t:'tee',tc:'#ffd23f',pc:'#5b6b8a',a:['lanyard','phones','backpack'],i:'none'}},
 {id:'frontend',n:'Frontend-Entwickler',cat:0,free:1,d:'Schnell und flink, aber etwas fragil.',w:'console.log',mod:{speed:10,atk:10,hp:-2},aff:['dbg',10],L:{s:2,h:'side',hc:'#ff6ac1',t:'hoodie',tc:'#57c7ff',pc:'#22293a',a:['earring'],i:'tablet'}},
 {id:'backend',n:'Backend-Entwickler',cat:0,d:'Robust wie eine gut indizierte Datenbank.',w:'Type-Checker',mod:{hp:8,armor:1,speed:-5},aff:['lint',15],L:{s:3,h:'short',hc:'#1b1b1b',t:'hoodie',tc:'#3c4a5e',pc:'#1d2230',a:['phones'],i:'laptop'},u:[r=>r.wave>=3,'Erreiche Sprint 3']},
 {id:'fullstack',n:'Fullstack-Entwickler',cat:0,d:'Kann alles ein bisschen.',w:'Extract Method',mod:{dmg:6,atk:6,hp:3,speed:4},aff:['ref',10],L:{s:1,h:'pony',hc:'#c47a2c',t:'shirt',tc:'#5af78e',pc:'#2a3550',a:['glasses'],i:'laptop'},u:[r=>r.wave>=5,'Erreiche Sprint 5']},
 {id:'architect',n:'Software-Architekt',cat:0,d:'Kann nur 3 Waffen tragen, die dafür riesig skalieren.',w:'Refactoring-Laser',mod:{slots:-3,dmg:60,range:20},aff:['ref',25],L:{s:4,h:'bald',hc:'#222',t:'suit',tc:'#2c2f3a',pc:'#1b1d24',a:['glasses','tie'],i:'clipboard'},u:[r=>r.wave>=10,'Erreiche Sprint 10']},
 {id:'scrum',n:'Scrum Master',cat:4,d:'Greift nicht selbst an, startet aber mit 2 starken Rubber Ducks.',w:null,cash:15,mod:{duck:2,duckPow:3,dmg:-40},L:{s:1,h:'long',hc:'#e0b04a',t:'sweater',tc:'#ffd23f',pc:'#3a3f55',a:['lanyard'],i:'flag'},u:[(r,S)=>S.runs>=3,'Spiele 3 Runden']},
 {id:'po',n:'Product Owner',cat:4,d:'Holt mehr Wert aus jedem Commit.',w:'Jira-Ticket',mod:{cmul:20,price:-10,dmg:-10},aff:['agile',20],L:{s:2,h:'short',hc:'#6b3e1f',t:'shirt',tc:'#f4f4f4',pc:'#2f3b56',a:['tie'],i:'clipboard'},u:[r=>r.maxC>=150,'Besitze 150 Commits gleichzeitig']},
 {id:'datasci',n:'Data Scientist',cat:2,d:'Präzise Vorhersagen, große Reichweite.',w:'Embedding',mod:{crit:8,range:15,hp:-3},aff:['ai',15],L:{s:4,h:'afro',hc:'#1b1b1b',t:'sweater',tc:'#bd93f9',pc:'#2a2f40',a:['glasses'],i:'tablet'},u:[(r,S)=>S.kills>=1000,'Besiege insgesamt 1.000 Bugs']},
 {id:'dataeng',n:'Data Engineer',cat:2,d:'Baut Pipelines, die alles erwischen.',w:'Bash-Skript',mod:{aoe:20,regen:2},aff:['ops',10],L:{s:1,h:'beanie',hc:'#2d4a7a',t:'flannel',tc:'#2d6a4f',pc:'#2b2b2b',a:['beard'],i:'laptop'},u:[(r,S)=>S.kills>=3000,'Besiege insgesamt 3.000 Bugs']},
 {id:'mleng',n:'ML Engineer',cat:2,d:'KI-Tools machen deutlich mehr Schaden.',w:'Autocomplete',mod:{atk:-10},aff:['ai',30],L:{s:0,h:'long',hc:'#2a1a12',t:'hoodie',tc:'#b3a1ff',pc:'#22293a',a:['phones'],i:'laptop'},u:[r=>r.cls.ai>=3,'Halte 3 KI-Tools gleichzeitig']},
 {id:'prompt',n:'Prompt Engineer',cat:2,d:'Lernt schnell, verlässt sich auf die KI.',w:'Prompt',mod:{xp:20,armor:-1},aff:['ai',20],L:{s:2,h:'mohawk',hc:'#5af78e',t:'tee',tc:'#1c1c24',pc:'#3a3f55',a:['shades'],i:'phone'},u:[r=>r.cls.ai>=1,'Kaufe ein KI-Tool']},
 {id:'seceng',n:'Security Engineer',cat:3,d:'Gut gepanzert, stark mit Security-Waffen.',w:'Firewall',mod:{armor:3},aff:['sec',25],L:{s:3,h:'short',hc:'#1b1b1b',t:'vest',tc:'#2a3a4a',pc:'#1b1d24',a:['shades','headset'],i:'shield'},u:[r=>r.cls.sec>=3,'Halte 3 Security-Waffen gleichzeitig']},
 {id:'pentest',n:'Penetration Tester',cat:3,d:'Findet jede Schwachstelle, ist aber selbst verwundbar.',w:'Penetrationstest',mod:{crit:12,dodge:5,hp:-4},aff:['sec',15],L:{s:1,h:'hood',hc:'#222',t:'hoodie',tc:'#1a1a1a',pc:'#1a1a1a',a:['shades'],i:'laptop'},u:[(r,S)=>(S.kt.heisen||0)>=50,'Besiege 50 Heisenbugs']},
 {id:'sre',n:'Site Reliability Engineer',cat:1,d:'Hält alles am Laufen: hohe Regeneration.',w:'Kubernetes-Pod',mod:{regen:4,hp:5},aff:['ops',15],L:{s:2,h:'side',hc:'#3a2a20',t:'tee',tc:'#326ce5',pc:'#22293a',a:['headset'],i:'phone'},u:[r=>r.nodmg,'Überstehe einen Sprint ab Sprint 3 ohne Schaden']},
 {id:'cloud',n:'Cloud Architect',cat:1,d:'Denkt in Regionen: riesige Reichweite.',w:'YAML-Datei',mod:{range:25,aoe:15,price:10},aff:['ops',10],L:{s:0,h:'side',hc:'#e0b04a',t:'suit',tc:'#3b4f7a',pc:'#1b1d24',a:['glasses'],i:'tablet'},u:[(r,S)=>S.dmg>=100000,'Verursache insgesamt 100.000 Schaden']},
 {id:'sysadmin',n:'Systemadministrator',cat:1,d:'Zäh und geduldig, aber nicht der Schnellste.',w:'Cron-Mine',mod:{armor:2,regen:2,speed:-5},aff:['ops',15],L:{s:1,h:'long',hc:'#5a4636',t:'tee',tc:'#3a3a3a',pc:'#2b2b2b',a:['beard','glasses'],i:'mug'},u:[(r,S)=>S.deaths>=5,'Scheitere 5 Mal']},
 {id:'netz',n:'Netzwerktechniker',cat:1,d:'Hat überall Reichweite.',w:'Load Balancer',mod:{range:20,atk:5},aff:['sec',10],L:{s:3,h:'cap',hc:'#1b1b1b',t:'vest',tc:'#ff9f43',pc:'#2f3b56',a:[],i:'cable'},u:[r=>r.cls.ops>=3,'Halte 3 DevOps-Waffen gleichzeitig']},
 {id:'dba',n:'Datenbankadministrator',cat:1,d:'Sehr robust, aber langsam wie ein Full Table Scan.',w:'Rollback',mod:{hp:12,speed:-10,armor:1},aff:['git',10],L:{s:2,h:'bald',hc:'#333',t:'shirt',tc:'#8aa1b1',pc:'#2b2b2b',a:['stache','glasses'],i:'mug'},u:[(r,S)=>(S.kt.leak||0)>=100,'Besiege 100 Memory Leaks']},
 {id:'embedded',n:'Embedded-Entwickler',cat:0,d:'Hardwarenah: viel Schaden, wenig Reichweite.',w:'printf-Debugging',mod:{dmg:15,range:-15,atk:10},aff:['dbg',20],L:{s:4,h:'short',hc:'#1b1b1b',t:'coat',tc:'#d0d6de',pc:'#2f3b56',a:['glasses'],i:'chip'},u:[r=>r.lvl>=15,'Erreiche Level 15']},
 {id:'gamedev',n:'Game Developer',cat:0,d:'Crunch-erprobt: schnell, aber kaum Erholung.',w:'Fuzzer',mod:{atk:15,crit:5,regen:-2},aff:['test',10],L:{s:1,h:'curly',hc:'#c0392b',t:'tee',tc:'#6c3fd1',pc:'#22293a',a:['phones'],i:'gamepad'},u:[r=>r.np>=2,'Spiele eine Runde zu zweit oder mehr']},
 {id:'mobile',n:'Mobile-Entwickler',cat:0,d:'Flink und sammelt alles ein.',w:'Assert',mod:{speed:15,pickup:30,hp:-3},aff:['test',10],L:{s:0,h:'pony',hc:'#2a1a12',t:'hoodie',tc:'#3ddc84',pc:'#2f3b56',a:[],i:'phone'},u:[r=>r.wave>=5&&r.has('frontend'),'Erreiche Sprint 5 als Frontend-Entwickler']},
 {id:'ux',n:'UX-Designer',cat:5,d:'Weicht geschickt aus, sammelt weit.',w:'Post-it-Wand',mod:{dodge:8,pickup:20,dmg:-5},aff:['agile',15],L:{s:2,h:'bun',hc:'#ff9f43',t:'turtle',tc:'#1c1c24',pc:'#3a3f55',a:['glasses'],i:'pen'},u:[r=>r.items>=10,'Kaufe 10 Items in einer Runde']},
 {id:'ui',n:'UI-Designer',cat:5,d:'Pixelgenau: mehr Krit.',w:'Code-Formatter',mod:{crit:6,speed:5},aff:['lint',15],L:{s:1,h:'side',hc:'#57c7ff',t:'tee',tc:'#ff6ac1',pc:'#22293a',a:['earring'],i:'pen'},u:[r=>r.v4,'Bringe eine Waffe auf v4']},
 {id:'writer',n:'Technical Writer',cat:5,d:'Dokumentiert alles und lernt dabei.',w:'Prettier',mod:{xp:30,regen:2,dmg:-10},aff:['lint',10],L:{s:0,h:'long',hc:'#8b5a2b',t:'sweater',tc:'#8aa1b1',pc:'#3a3226',a:['glasses'],i:'book'},u:[r=>r.bought.has('docs'),'Kaufe „Gute Dokumentation“']},
 {id:'release',n:'Release Manager',cat:4,d:'Ein Slot mehr und mehr Commits.',w:'Merge-Commit',mod:{cmul:15,slots:1,atk:-5},aff:['git',15],L:{s:3,h:'short',hc:'#3a2a20',t:'shirt',tc:'#5af78e',pc:'#1d2230',a:['headset'],i:'clipboard'},u:[r=>r.boss.has('scope'),'Besiege Scope Creep']},
 {id:'build',n:'Build Engineer',cat:1,d:'Schnelle Pipelines, breite Treffer.',w:'Docker-Container',mod:{atk:12,aoe:10},aff:['ops',15],L:{s:2,h:'cap',hc:'#2a1a12',t:'tee',tc:'#2496ed',pc:'#2b2b2b',a:[],i:'wrench'},u:[r=>Object.values(r.cls).some(v=>v>=4),'Halte 4 Waffen derselben Kategorie']},
 {id:'support',n:'1st-Level-Support',cat:5,d:'Hat es aus- und wieder eingeschaltet. Sehr zäh.',w:'Breakpoint',mod:{hp:10,regen:3,dmg:-15},aff:['dbg',10],L:{s:1,h:'short',hc:'#c47a2c',t:'shirt',tc:'#57c7ff',pc:'#2f3b56',a:['headset'],i:'phone'},u:[(r,S)=>S.diedTo.includes('Null Pointer'),'Scheitere an einem Null Pointer']},
 {id:'consult',n:'IT-Consultant',cat:4,d:'Verhandelt gute Preise, liefert wenig.',w:'Planning Poker',cash:20,mod:{price:-20,dmg:-10,hp:-2},aff:['agile',15],L:{s:0,h:'side',hc:'#e0b04a',t:'suit',tc:'#1f3a5f',pc:'#1b1d24',a:['tie'],i:'tablet'},u:[(r,S)=>S.rerolls>=20,'Würfle insgesamt 20 Mal neu']},
 {id:'cto',n:'CTO',cat:4,d:'Viel Macht, teures Budget.',w:'Big Rewrite',mod:{dmg:20,range:10,price:40,slots:1},aff:['ref',15],L:{s:3,h:'short',hc:'#9a9a9a',t:'suit',tc:'#111',pc:'#111',a:['shades'],i:'phone'},u:[(r,S)=>S.wins.length>=1,'Gewinne eine Runde']},
 {id:'lead',n:'Teamlead',cat:4,d:'Startet mit einer Rubber Duck und Erfahrung.',w:'Code-Review',mod:{duck:1,armor:1,xp:10},aff:['agile',20],L:{s:2,h:'short',hc:'#2a1a12',t:'sweater',tc:'#2d6a4f',pc:'#2f3b56',a:['beard'],i:'mug'},u:[r=>r.wave>=15,'Erreiche Sprint 15']},
 {id:'coach',n:'Agile Coach',cat:4,d:'Beweglich, Meister der Agile-Waffen.',w:'Retrospektive',mod:{speed:10,dodge:5,dmg:-5},aff:['agile',25],L:{s:1,h:'curly',hc:'#c0392b',t:'sweater',tc:'#ff9f43',pc:'#3a3f55',a:['lanyard'],i:'postit'},u:[r=>r.cls.agile>=3,'Halte 3 Agile-Waffen gleichzeitig']},
 {id:'req',n:'Requirements Engineer',cat:4,d:'Sieht weiter voraus als andere.',w:'Story Points',mod:{range:15,crit:4},aff:['agile',10],L:{s:4,h:'pony',hc:'#1b1b1b',t:'shirt',tc:'#c792ea',pc:'#2a2f40',a:['glasses'],i:'clipboard'},u:[r=>r.boss.has('incident'),'Besiege den Production Incident']},
 {id:'chain',n:'Blockchain-Entwickler',cat:2,d:'Hohe Krit-Chance, teure Transaktionen.',w:'Passwort-Hash',mod:{crit:15,price:20},aff:['sec',15],L:{s:1,h:'mohawk',hc:'#f7931a',t:'hoodie',tc:'#2b2b2b',pc:'#1a1a1a',a:['shades'],i:'coin'},u:[r=>r.leg,'Kaufe eine legendäre Waffe']},
 {id:'werk',n:'Werkstudent',cat:5,d:'Billiger und lernwillig, aber müde.',w:'Espresso-Shot',mod:{xp:25,price:-15,hp:-3},aff:['caf',15],L:{s:2,h:'curly',hc:'#2a1a12',t:'tee',tc:'#e74c3c',pc:'#5b6b8a',a:['backpack'],i:'mug'},u:[r=>r.wave>=5&&r.has('intern'),'Erreiche Sprint 5 als Praktikant']},
 {id:'freelance',n:'Freelancer',cat:5,d:'Startkapital und Commit-Bonus, keine Absicherung.',w:'Hotfix',cash:25,mod:{cmul:10,armor:-1},aff:['ops',10],L:{s:3,h:'long',hc:'#1b1b1b',t:'shirt',tc:'#e9c46a',pc:'#2b2b2b',a:['shades'],i:'laptop'},u:[r=>r.maxC>=500,'Besitze 500 Commits gleichzeitig']},
 {id:'kernel',n:'Kernel-Hacker',cat:0,d:'Rohe Kraft auf Ring 0.',w:'Step Into',mod:{dmg:20,crit:5,hp:-5},aff:['dbg',15],L:{s:0,h:'long',hc:'#3a2a20',t:'tee',tc:'#111',pc:'#2b2b2b',a:['beard','glasses'],i:'keyboard'},u:[r=>r.wave>=20,'Erreiche Sprint 20']},
 {id:'cobol',n:'COBOL-Entwickler',cat:0,d:'Legacy-Veteran: extrem zäh, aber langsam.',w:'Git Revert',mod:{hp:15,armor:4,speed:-15,atk:-10},aff:['git',20],L:{s:1,h:'bald',hc:'#ddd',t:'sweater',tc:'#6b705c',pc:'#3a3226',a:['glasses','stache'],i:'book'},u:[(r,S)=>(S.kt.legacy||0)>=200,'Besiege 200 Legacy-Code-Bugs']},
 {id:'oncall',n:'On-Call-Engineer',cat:1,d:'Nachts um drei hellwach: schnell, aber ausgelaugt.',w:'Kaffeetasse',mod:{atk:20,dodge:5,regen:-2},aff:['caf',25],L:{s:2,h:'hood',hc:'#2a1a12',t:'hoodie',tc:'#4a4e69',pc:'#22293a',a:[],i:'phone'},u:[r=>r.wave>=8&&r.has('devops'),'Erreiche Sprint 8 als DevOps Engineer']},
 {id:'tenx',n:'10x-Engineer',cat:0,d:'Legende. Macht alles, nur keine Pausen.',w:'Remote Debugger',mod:{dmg:30,atk:20,crit:10,hp:-8,regen:-3},L:{s:3,h:'mohawk',hc:'#ff5f56',t:'hoodie',tc:'#111',pc:'#111',a:['shades','phones'],i:'keyboard'},u:[(r,S)=>S.wins.length>=3,'Gewinne mit 3 verschiedenen Klassen']}
];
const RB={};ROLES.forEach(r=>RB[r.id]=r);
