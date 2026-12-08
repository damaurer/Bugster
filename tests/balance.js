#!/usr/bin/env node
// Balancing-Tests für Bugster: spielt komplette Runden mit einem Bot und prüft Zielwerte.
// Aufruf: node tests/balance.js [anzahl-seeds]   (braucht Playwright + Chrome)
const fs=require('fs'),path=require('path');
const PW=process.env.PLAYWRIGHT||'/opt/node22/lib/node_modules/playwright';
const {chromium}=require(PW);
const root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8').replace('const ro=new ResizeObserver(fit);','window.EV=s=>eval(s);const ro=new ResizeObserver(fit);');
if(!html.includes('window.EV'))throw new Error('Test-Hook konnte nicht eingesetzt werden');
const tmp=path.join(require('os').tmpdir(),'bugster-balance.html');fs.writeFileSync(tmp,html);
const core=fs.readFileSync(path.join(__dirname,'sim-core.js'),'utf8');
const SEEDS=+process.argv[2]||3;
const CASES=[
 {name:'Junior Dev, solo',roles:['junior']},
 {name:'Senior Dev, solo',roles:['senior']},
 {name:'DevOps, solo',roles:['devops']},
 {name:'QA-Tester, solo',roles:['qa']},
 {name:'Praktikant, solo',roles:['intern']},
 {name:'Frontend, solo',roles:['frontend']},
 {name:'2 Spieler',roles:['junior','devops']},
 {name:'4 Spieler',roles:['junior','devops','qa','frontend']},
 {name:'Praktikum, Junior',roles:['junior'],diff:0},
];
(async()=>{
 const br=await chromium.launch({executablePath:process.env.CHROME||'/usr/bin/google-chrome'});
 const results=[];
 for(const c of CASES)for(let s=1;s<=SEEDS;s++){
  const pg=await br.newPage();
  await pg.addInitScript(seed=>{let a=seed*2654435761>>>0;Math.random=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};window.requestAnimationFrame=()=>0},s*7919+c.roles.length);
  const errs=[];pg.on('pageerror',e=>errs.push(e.message));
  await pg.goto('file://'+tmp);
  const r=await pg.evaluate(([core,o])=>{if(!window.EV)throw new Error('kein Test-Hook');return window.EV(core)(o)},[core,{roles:c.roles,diff:c.diff??1,skill:c.skill??.85}]);
  r.name=c.name;r.seed=s;r.errors=errs;results.push(r);await pg.close();
  const b=r.bosses.map(x=>`${x.type}:${x.ttk??'–'}s`).join(' ');
  console.log(`${c.name.padEnd(18)} #${s}  ${r.result.padEnd(6)} Sprint ${String(r.lastWave).padStart(2)}  Bosse ${b||'–'}  Start-Waffen ${r.onboarding?r.onboarding.map(o=>o.weapons).join('/'):'-'}${errs.length?'  FEHLER '+errs[0]:''}`);
 }
 await br.close();
 fs.writeFileSync(path.join(__dirname,'last-results.json'),JSON.stringify(results,null,1));
 // ---- Zielwerte (Festanstellung) ----
 const fails=[];const chk=(ok,msg)=>{console.log((ok?'  ✓ ':'  ✗ ')+msg);if(!ok)fails.push(msg)};
 console.log('\nZielwerte');
 const solo=results.filter(r=>r.roles.length===1&&r.diff===1);
 const bt=t=>results.flatMap(r=>r.bosses.filter(b=>b.type===t&&b.ttk!=null).map(b=>b.ttk));
 const med=a=>{if(!a.length)return null;const s=[...a].sort((x,y)=>x-y);return s[s.length>>1]};
 const sc=bt('scope'),inc=bt('incident'),dl=bt('deadline');
 chk(sc.length===0||med(sc)>=15,`Scope Creep hält im Median mind. 15 s (ist ${med(sc)??'nie erreicht'} s, n=${sc.length})`);
 chk(inc.length===0||med(inc)>=20,`Production Incident hält im Median mind. 20 s (ist ${med(inc)??'nie erreicht'} s, n=${inc.length})`);
 chk(dl.length===0||med(dl)>=30,`The Deadline hält im Median mind. 30 s (ist ${med(dl)??'nie erreicht'} s, n=${dl.length})`);
 chk(results.every(r=>r.bosses.every(b=>b.ttk==null||b.ttk>=5)),'Kein Boss stirbt in unter 5 Sekunden');
 const intern=results.filter(r=>r.roles[0]==='intern'&&r.onboarding);
 chk(intern.every(r=>r.onboarding[0].weapons<=1),`Praktikant kauft beim Start höchstens 1 Waffe (ist ${intern.map(r=>r.onboarding[0].weapons).join(', ')})`);
 const winRate=solo.filter(r=>r.result==='sieg').length/solo.length;
 chk(winRate<=.6,`Bot gewinnt solo höchstens 60 % der Runden (ist ${Math.round(winRate*100)} %)`);
 const s10=solo.filter(r=>r.lastWave>=10).length/solo.length;
 const s5=solo.filter(r=>r.lastWave>=5).length/solo.length;
 chk(s5>=.7,`Bot erreicht solo in mind. 70 % der Runden Sprint 5 (ist ${Math.round(s5*100)} %)`);
 chk(s10>=.5,`Bot erreicht solo in mind. 50 % der Runden Sprint 10 (ist ${Math.round(s10*100)} %)`);
 chk(winRate>=.15,`Bot gewinnt solo mind. 15 % der Runden (ist ${Math.round(winRate*100)} %)`);
 const easy=results.filter(r=>r.diff===0),ew=easy.filter(r=>r.result==='sieg').length/Math.max(1,easy.length);
 chk(ew>=winRate,`Praktikum ist leichter: Siegquote ${Math.round(ew*100)} % gegenüber ${Math.round(winRate*100)} %`);
 chk(results.every(r=>!r.errors.length),'Keine JavaScript-Fehler');
 console.log(fails.length?`\n${fails.length} Ziel(e) verfehlt`:'\nAlle Ziele erreicht');
 process.exit(fails.length?1:0);
})();
