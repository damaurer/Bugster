// Läuft im Spiel-Closure (über window.EV). Spielt eine komplette Runde ohne Rendering.
// opts: {roles:[...], diff, dt, maxWave, skill}
(function(opts){
 const dt=opts.dt||1/30,skill=opts.skill??1;
 SEL.diff=opts.diff??1;SEL.np=opts.roles.length;opts.roles.forEach((r,i)=>{SEL.slots[i].role=r;SEL.slots[i].ctrl=i?'kb2':'all'});
 const out={roles:opts.roles,diff:SEL.diff,waves:[],bosses:[],onboarding:null,result:'?'};
 function shopBot(){
  for(let pi=0;pi<PL.length;pi++){SHA=pi;const p=PL[pi];let bought=0,boughtW=0;
   for(let guard=0;guard<20;guard++){
    let best=-1,bs=-1;
    p.offers.forEach((o,i)=>{const f=offerInfo(p,o);if(!f.ok)return;let s;
     if(o.k==='w'){const mg=cntSame(p,o.id,o.tier)===2;s=mg?100+o.tier:60+o.tier*10+(cntSame(p,o.id,o.tier)?8:0)}
     else{if(f.d.curse||f.d.rand)return;s=p.weapons.length?20:-1}
     if(s>bs){bs=s;best=i}});
    if(best<0||bs<0){if(run.commits>=Math.max(p.rr*4,25)&&guard<6){run.commits-=p.rr;p.rr++;rollOffers(p);continue}break}
    const isW=p.offers[best].k==='w';buy(best);bought++;if(isW)boughtW++;
   }
   if(run.wave===0)(out.onboarding=out.onboarding||[]).push({role:p.role.id,weapons:boughtW,left:run.commits});
  }
 }
 function lvBot(){let g=0;while(screen==='lvl'&&LVP&&g++<50)pickLv((R()*4)|0)}
 // Start
 newRun();lvBot();if(screen==='shop'){shopBot();startWave(1)}
 // Jeder Spieler bekommt eigene Bot-Steuerung
 moveOf=function(q){return q._st||[0,0]};
 let st=0;
 function steerAll(){
  for(const p of PL){if(p.down)continue;let vx=0,vy=0;
   const rng=Math.min(...p.weapons.map(x=>WD[x.id].rng),300)*rngM(p),pref=Math.max(70,rng*.55);
   let ne=null,nd=1e9;
   for(const e of E){const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy)+1;if(d<nd){nd=d;ne=e}
    const danger=e.r+40+(e.boss?60:0);if(d<danger+90){const k=((danger+90-d)/90)**2*(e.boss?3:1);vx+=dx/d*k;vy+=dy/d*k}}
   for(const b of EB){const dx=p.x-b.x,dy=p.y-b.y,d=Math.hypot(dx,dy)+1;if(d<90){vx+=dx/d*(90-d)/45;vy+=dy/d*(90-d)/45}}
   if(ne&&nd>pref){vx+=(ne.x-p.x)/nd*.6;vy+=(ne.y-p.y)/nd*.6}
   vx+=((W+GUT)/2-p.x)*.0015;vy+=(H/2-p.y)*.0015;
   vx+=(R()-.5)*(1-skill)*1.5;vy+=(R()-.5)*(1-skill)*1.5;
   const n=Math.hypot(vx,vy);p._st=n>.08?[vx/n,vy/n]:[0,0]}
 }
 for(;;){
  if(run.state!=='play'){out.result=run.state==='over'?'tot':run.state;break}
  const w=run.wave;let wt=0,minHp=1,bossSeen=null;
  const d0=run.dealt;
  while(run.state==='play'&&run.wave===w&&wt<240){
   // Mensch-ähnlich: Reaktionszeit und gelegentliche Unaufmerksamkeit (Blick auf den Shop, Kaffee, Slack ...)
   st-=dt;if(st<=0){st=.1+(1-skill)*.25;if(R()<(1-skill)*.35){st=.5+R()*.6;for(const p of PL)if(R()<.5)p._st=[0,0]}else steerAll()}
   update(dt);wt+=dt;
   for(const p of PL)if(!p.down)minHp=Math.min(minHp,p.hp/maxHp(p));
   const b=E.find(e=>e.boss);if(b&&!bossSeen)bossSeen={type:b.type,t0:wt,hp:Math.round(b.max)};
   if(bossSeen&&!bossSeen.done&&!E.some(e=>e.boss)&&wt>bossSeen.t0+.01&&run.state==='play'){bossSeen.done=1;bossSeen.ttk=+(wt-bossSeen.t0).toFixed(1)}
   if(run.wonQ&&bossSeen&&!bossSeen.done){bossSeen.done=1;bossSeen.ttk=+(wt-bossSeen.t0).toFixed(1)}
  }
  if(bossSeen){if(!bossSeen.done)bossSeen.ttk=null;out.bosses.push({wave:w,type:bossSeen.type,hp:bossSeen.hp,ttk:bossSeen.ttk})}
  const pl=PL[0];
  out.waves.push({w,t:+wt.toFixed(1),dps:Math.round((run.dealt-d0)/Math.max(1,wt)),minHp:+minHp.toFixed(2),commits:run.commits,lvl:run.lvl,weapons:pl.weapons.map(x=>x.tier).join(''),alive:PL.filter(p=>!p.down).length});
  if(run.state==='over'){out.result='tot';out.deathWave=w;break}
  if(run.wonQ||run.state==='win'||(w===20&&run.state!=='play')){out.result='sieg';break}
  if(wt>=240){out.result='timeout';break}
  if(run.state==='between'){lvBot();if(screen==='shop'){shopBot();startWave(run.wave+1)}else{out.result='screen:'+screen;break}}
  if(opts.maxWave&&run.wave>opts.maxWave){out.result='stop';break}
 }
 out.lastWave=run.wave;return out;
})
