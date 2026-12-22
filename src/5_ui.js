/* ================= MENÜS ================= */
const CTRL={all:'Alle Eingaben',kb1:'WASD',kb2:'Pfeiltasten',pad0:'Gamepad 1',pad1:'Gamepad 2',pad2:'Gamepad 3',pad3:'Gamepad 4',touch:'Touch'};
const CTRLS=['kb1','kb2','pad0','pad1','pad2','pad3','touch'];
const SEL={diff:S.diff??1,np:1,act:0,cat:-1,view:'junior',slots:[{role:'junior',ctrl:'kb1'},{role:'frontend',ctrl:'kb2'},{role:'qa',ctrl:'pad0'},{role:'devops',ctrl:'pad1'}]};
const CAT={c:'all',r:-1,back:null};let BACK='menu';let SHA=0,LVP=null,screen='sel';
const sgn=v=>v>0?'+'+v:String(v);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function modChips(m){return Object.entries(m).filter(([k,v])=>SN[k]&&v&&k!=='duckPow').map(([k,v])=>{const good=k==='price'?v<0:v>0;return `<span class="chip ${good?'pos':'neg'}">${sgn(v)}${k==='hp'||k==='armor'||k==='regen'||k==='slots'||k==='duck'||k==='pickup'?'':' %'} ${SN[k].replace(/ %$/,'')}</span>`}).join('')}
let shown='';function show(h){const same=shown===screen,st=ov.scrollTop,tl=$('.tiles'),ts=tl?tl.scrollTop:0;ov.innerHTML=h;ov.className='on';shown=screen;if(same){ov.scrollTop=st;const t2=$('.tiles');if(t2)t2.scrollTop=ts}else ov.scrollTop=0}
function wImg(id,tier,sz){return `<img class="wic" src="${iconURL(id,tier)}" width="${sz||48}" height="${sz||48}" alt="">`}

/* ---------- Klassenwahl ---------- */
function showMenu(){
 screen='menu';run=null;PL=[];
 const nU=ROLES.filter(r=>unlocked(r.id)).length,bd=S.bestD||{};
 show(`<div class="panel menu"><div class="mhead"><div class="mlogo"><h1 class="big"><b>Bug</b>ster<span>_</span></h1><p class="lede">Freitag, 16:47 Uhr. Release ist heute. Im Code wimmelt es von Bugs, und zwar ganz wörtlich. Überlebt 20 Sprints, bis das Deployment durch ist.</p></div>
 <div class="mcast">${['junior','senior','devops','qa','intern'].map((id,i)=>`<img src="${avURL(id)}" alt="" style="--d:${i}">`).join('')}</div></div>
 <div class="mbtns"><button type="button" class="btn big" data-act="play">Spielen</button><button type="button" class="btn gh" data-act="ach">Erfolge <small>${nU}/${ROLES.length}</small></button><button type="button" class="btn gh" data-act="cata">Waffen-Katalog <small>${WD.length}</small></button><button type="button" class="btn gh" data-act="help">Anleitung</button></div>
 <div class="mstats"><div><b>${S.best||'–'}</b><span>bester Sprint</span></div><div><b>${S.kills.toLocaleString('de-DE')}</b><span>Bugs gefixt</span></div><div><b>${S.wins.length}</b><span>Klassen mit Sieg</span></div><div><b>${S.runs}</b><span>Runden gespielt</span></div></div>
 <div class="mdiff">${DIFF.map((d,i)=>`<span style="--sc:${d.col}"><i></i>${d.n}: ${bd[i]?'Sprint '+bd[i]:'–'}</span>`).join('')}</div>
 <p class="hint">Bis zu 4 Spieler an einem Bildschirm · B: Boss-Taste · Fortschritt wird in diesem Browser gespeichert</p></div>`);
}
function showHelp(){
 screen='help';
 show(`<div class="panel"><h2>Anleitung</h2>
 <div class="help"><div><h3>Ziel</h3><p>Überlebe 20 Sprints. Jeder Sprint dauert 24 bis 60 Sekunden. In Sprint 20 wartet The Deadline, die du besiegen musst.</p></div>
 <div><h3>Steuerung</h3><p>Du steuerst nur die Bewegung, alle Waffen feuern automatisch. Allein: WASD, Pfeiltasten, Gamepad oder Ziehen auf dem Spielfeld. Mit mehreren Spielern hat jeder seine eigene Steuerung. P oder Esc pausiert, B zeigt die Boss-IDE.</p></div>
 <div><h3>Commits</h3><p>Besiegte Bugs lassen Commits fallen. Sie sind XP und Währung zugleich. Jedes Team-Level bringt jedem Spieler ein Upgrade.</p></div>
 <div><h3>Sprint Review</h3><p>Zwischen den Sprints kaufst du Waffen und Items. Gute Angebote kannst du sperren, den Rest neu würfeln. Waffen lassen sich auch verkaufen.</p></div>
 <div><h3>Zusammenführen</h3><p>Hast du 3 gleiche Waffen derselben Seltenheit, werden sie zu einer Waffe der nächsten Stufe: Gewöhnlich, Selten, Episch, Legendär.</p></div>
 <div><h3>Klassen</h3><p>Es gibt 43 IT-Berufe mit eigenen Stärken. Die meisten schaltest du über Erfolge frei. Jede Klasse hat einen Bonus auf eine Waffenkategorie, und mehrere Waffen derselben Kategorie verstärken sich gegenseitig.</p></div></div>
 <div class="row"><button type="button" class="btn" data-act="back">Zurück</button></div></div>`);
}
function showSel(){
 screen='sel';run=null;PL=[];
 const nU=ROLES.filter(r=>unlocked(r.id)).length;
 const slots=SEL.slots.slice(0,SEL.np);
 const roster=ROLES.filter(r=>SEL.cat<0||r.cat===SEL.cat).map(r=>{const lk=!unlocked(r.id),who=slots.map((s,i)=>s.role===r.id?`<i style="background:${PCOL[i]}">P${i+1}</i>`:'').join('');
  return `<button type="button" class="tile ${SEL.view===r.id?'on':''} ${lk?'lock':''}" data-act="pick" data-id="${r.id}" aria-label="${esc(r.n)}"><img src="${avURL(r.id,lk)}" alt=""><span>${lk?'???':esc(r.n)}</span>${who?`<em>${who}</em>`:''}</button>`}).join('');
 const v=RB[SEL.view],lk=!unlocked(v.id),wd=v.w?WD[WN[v.w]]:null;
 show(`<div class="panel wide sel">
 <div class="selhead"><div><button type="button" class="btn gh sm0" data-act="menu">← Hauptmenü</button><h2 style="margin-top:10px">Team zusammenstellen</h2></div>
  <div class="np"><span class="mut">Spieler</span>${[1,2,3,4].map(n=>`<button type="button" class="seg ${SEL.np===n?'on':''}" data-act="np" data-i="${n}">${n}</button>`).join('')}</div></div>
 <div class="diff"><span class="mut">Schwierigkeit</span>${DIFF.map((d,i)=>`<button type="button" class="seg ${SEL.diff===i?'on':''}" data-act="diff" data-i="${i}" style="--sc:${d.col}">${d.n}</button>`).join('')}<span class="sm mut dd">${DIFF[SEL.diff].d}</span></div>
 ${SEL.np>1?`<p class="hint" style="margin-top:6px">Mit ${SEL.np} Spielern kommen ${Math.round((NPS.cnt[SEL.np-1]-1)*100)} % mehr Bugs. Sie haben ${Math.round((NPS.hp[SEL.np-1]-1)*100)} % mehr Motivation und treffen ${Math.round((NPS.dmg[SEL.np-1]-1)*100)} % härter.</p>`:''}
 ${SEL.np>1?`<div class="slots">${slots.map((s,i)=>`<div class="slot ${SEL.act===i?'on':''}" style="--pc:${PCOL[i]}"><button type="button" class="slotb" data-act="slot" data-i="${i}"><img src="${avURL(s.role)}" alt=""><span><b>P${i+1}</b> ${esc(RB[s.role].n)}</span></button><button type="button" class="ctrlb" data-act="ctrl" data-i="${i}" title="Steuerung wechseln">${CTRL[s.ctrl]}</button></div>`).join('')}</div><p class="hint" style="margin-top:4px">Wähle oben einen Spieler aus und klicke dann eine Klasse an. Steuerung per Klick wechseln.</p>`:''}
 <div class="selgrid">
  <div class="roster"><div class="cats"><button type="button" class="seg ${SEL.cat<0?'on':''}" data-act="cat" data-i="-1">Alle</button>${CATS.map((c,i)=>`<button type="button" class="seg ${SEL.cat===i?'on':''}" data-act="cat" data-i="${i}">${c}</button>`).join('')}</div>
   <div class="tiles">${roster}</div><p class="hint">${nU} von ${ROLES.length} Klassen freigeschaltet</p></div>
  <div class="detail">
   <canvas id="avc" width="320" height="300"></canvas>
   <div class="kind">${CATS[v.cat]}</div><h2>${lk?'Gesperrt':esc(v.n)}</h2>
   ${lk?`<div class="lockbox"><b>Freischalten:</b> ${esc(v.u[1])}</div><p class="mut">${esc(v.n)}: ${esc(v.d)}</p>`:`<p>${esc(v.d)}</p>`}
   <div class="chips">${modChips(v.mod)}${v.aff?`<span class="chip pos">+${v.aff[1]} % Schaden mit ${WC[v.aff[0]].n}</span>`:''}${v.see?'<span class="chip pos">sieht Heisenbugs</span>':''}${v.auto2?'<span class="chip pos">Automatisierung ×2</span>':''}${v.cash?`<span class="chip pos">+${v.cash} Start-Commits</span>`:''}</div>
   <h3>Startwaffe</h3>${wd?`<div class="wrow">${wImg(wd.id,wd.r,44)}<div><b>${esc(wd.n)}</b><br><span class="mut sm">${wdesc(wd)}</span></div></div>`:'<p class="mut">keine (Einkauf vor Sprint 1)</p>'}
  </div></div>
 <div class="row"><button type="button" class="btn gh" data-act="ach">Erfolge</button><button type="button" class="btn gh" data-act="cata">Waffen-Katalog (${WD.length})</button><span class="sp"></span><button type="button" class="btn" data-act="start">Deployment starten</button></div>
 <p class="hint">${SEL.np>1?'Steuerung: P1 WASD, P2 Pfeiltasten, P3/P4 Gamepads (änderbar).':'Bewegen: WASD, Pfeiltasten, Gamepad oder auf dem Spielfeld ziehen.'} Waffen feuern automatisch. P, Esc oder Start: Pause.</p></div>`);
}
function avcDraw(){const c=$('#avc');if(!c)return;const x=c.getContext('2d');x.clearRect(0,0,320,300);const t=performance.now()/1000;
 const gr=x.createRadialGradient(160,170,10,160,170,150);gr.addColorStop(0,'rgba(87,199,255,.18)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,320,300);
 const v=RB[SEL.view],lk=!unlocked(v.id);x.save();if(lk)x.filter='brightness(0) opacity(.6)';drawAv(x,v.L,160,190+Math.sin(t*2)*3,5.4,t*4*(lk?0:1),1,t);x.restore();
 if(lk){x.font='900 64px ui-monospace,monospace';x.textAlign='center';x.fillStyle='#8a91a8';x.fillText('?',160,150)}}

/* ---------- Erfolge & Katalog ---------- */
function showAch(){
 screen='ach';
 const L=ROLES.filter(r=>r.u).map(r=>{const ok=unlocked(r.id);return `<div class="ach ${ok?'ok':''}"><img src="${avURL(r.id,!ok)}" alt=""><div><b>${ok?esc(r.n):'???'}</b><br><span class="sm">${esc(r.u[1])}</span></div><span class="st">${ok?'✓':'○'}</span></div>`}).join('');
 show(`<div class="panel wide"><div class="top"><h2>Erfolge</h2><span class="mut">${S.u.length} von ${ROLES.filter(r=>r.u).length} · Bestleistung: Sprint ${S.best} · ${S.kills.toLocaleString('de-DE')} Bugs</span></div>
 <div class="achs">${L}</div>
 <div class="row"><button type="button" class="btn" data-act="back">Zurück</button><span class="sp"></span><button type="button" class="btn gh sm0" data-act="unlockall">Testmodus: alles freischalten</button><button type="button" class="btn gh sm0" data-act="reset">Fortschritt zurücksetzen</button></div></div>`);
}
function showCat(){
 screen='cat';
 const list=WD.filter(d=>(CAT.c==='all'||d.c===CAT.c)&&(CAT.r<0||d.r===CAT.r));
 show(`<div class="panel wide"><div class="top"><h2>Waffen-Katalog</h2><span class="mut">${list.length} von ${WD.length} Waffen · 3 gleiche Waffen gleicher Seltenheit werden automatisch zur nächsten Stufe zusammengeführt</span></div>
 <div class="cats"><button type="button" class="seg ${CAT.c==='all'?'on':''}" data-act="cc" data-id="all">Alle</button>${Object.entries(WC).map(([k,c])=>`<button type="button" class="seg ${CAT.c===k?'on':''}" data-act="cc" data-id="${k}" style="--sc:${c.col}">${c.n}</button>`).join('')}</div>
 <div class="cats"><button type="button" class="seg ${CAT.r<0?'on':''}" data-act="cr" data-i="-1">Jede Seltenheit</button>${RAR.map((r,i)=>`<button type="button" class="seg ${CAT.r===i?'on':''}" data-act="cr" data-i="${i}" style="--sc:${r.c}">${r.n}</button>`).join('')}</div>
 <div class="wgrid">${list.map(d=>`<div class="wcard" style="--rc:${RAR[d.r].c}">${wImg(d.id,d.r,56)}<div><b>${esc(d.n)}</b><div class="kind"><span style="color:${WC[d.c].col}">${WC[d.c].n}</span> · <span style="color:${RAR[d.r].c}">ab ${RAR[d.r].n}</span></div><p>${wdesc(d)}</p><p class="sm mut">Schaden ${d.dmg} · alle ${d.k==='orbit'?d.cd+' s pro Treffer':d.k==='zone'?'0.4 s in der Zone':d.cd+' s'}</p><code>git commit -m "${esc(d.m)}"</code></div></div>`).join('')}</div>
 <div class="row"><button type="button" class="btn" data-act="back">Zurück</button></div></div>`);
}

/* ---------- Spielstart ---------- */
function mkPlayer(i,slot){
 const role=RB[slot.role];
 return{i,role,ctrl:SEL.np===1?'all':slot.ctrl,x:W/2,y:H/2,r:12,hp:20,inv:0,face:1,walk:0,down:0,weapons:[],items:[],bonus:{},pend:0,offers:[],rr:1,duckCd:[],dk:[],standT:0,hitT:0,sold:0};
}
function newRun(){
 PL=SEL.slots.slice(0,SEL.np).map((s,i)=>mkPlayer(i,s));
 run={di:SEL.diff,df:DIFF[SEL.diff],np:PL.length,wave:0,timer:0,commits:0,xp:0,lvl:1,kills:0,dealt:0,dealtS:0,dealtW:0,t:0,wt:0,state:'between',toasts:[],winT:0,newU:[],shU:0,spawnT:1};
 TR=blankTR();TR.np=run.np;TR.has=id=>PL.some(p=>p.role.id===id);
 for(const p of PL){calc(p);p.hp=maxHp(p);run.commits+=p.role.cash||0;if(p.role.w){const d=WD[WN[p.role.w]];addWeapon(p,d.id,d.r)}}
 S.runs++;save();checkUnlocks();
 if(PL.some(p=>!p.weapons.length)){PL.forEach(rollOffers);SHA=PL.findIndex(p=>!p.weapons.length);showShop()}else startWave(1);
}
function next(){const p=PL.find(q=>q.pend>0);if(p){LVP=p;p.lvOpts=pickN(LV,4);showLevel()}else{PL.forEach(rollOffers);SHA=0;showShop()}}
function showLevel(){
 const p=LVP;screen='lvl';
 show(`<div class="panel"><div class="top"><div class="who">${run.np>1?`<img src="${avURL(p.role.id)}" alt=""><b style="color:${PCOL[p.i]}">P${p.i+1}</b>`:''}<h2>Level-up: Upgrade wählen</h2></div><span class="mut">${p.pend>1?`noch ${p.pend} Level-ups`:'letztes Level-up'}</span></div>
 <div class="grid">${p.lvOpts.map((o,i)=>`<button type="button" class="card" data-act="lv" data-i="${i}"><span class="kind">Taste ${i+1}</span><h4>${o.n}</h4><code>git commit -m "${o.m}"</code></button>`).join('')}</div></div>`);
}
function pickLv(i){const p=LVP;if(!p||!p.lvOpts)return;const o=p.lvOpts[i];p.bonus[o.k]=(p.bonus[o.k]||0)+o.v;p.pend--;p.lvOpts=null;calc(p);next()}

/* ---------- Shop ---------- */
function rollOffers(p){
 const used=new Set();
 for(let i=0;i<4;i++){const o=p.offers[i];if(o&&o.lock&&!o.sold){used.add(o.k+o.id);continue}
  let g2,t=0;do{g2=gen(p,i)}while(used.has(g2.k+g2.id)&&++t<10);used.add(g2.k+g2.id);p.offers[i]=g2}
}
function gen(p,i){
 const starter=p.weapons.length===0&&i<2;
 if(starter||R()<.52){
  if(!starter&&p.weapons.length&&R()<.33){const c=p.weapons.filter(w=>w.tier<3);if(c.length){const w=pick(c);return{k:'w',id:w.id,tier:w.tier}}}
  let tier=0;if(!starter){const nw=run.wave+1,ws=RAR.map(r=>r.min<=nw?r.w:0);let s=ws.reduce((a,b)=>a+b,0)*R();for(let k=0;k<4;k++){s-=ws[k];if(s<=0){tier=k;break}}}
  if(tier===3&&R()<.2)return{k:'w',id:WN['Tomatenbazooka'],tier:3};
  const c=WD.filter(d=>d.r<=tier&&d.c!=='ult'&&(!starter||d.k==='shot'&&!d.o.self));return{k:'w',id:pick(c).id,tier};
 }
 const ids=ITM.filter(it=>!it.max||p.items.filter(x=>x.id===it.id).length<it.max).map(it=>it.id);return{k:'i',id:pick(ids)};
}
function offerInfo(p,o){
 if(o.k==='w'){const d=WD[o.id],pr=price(p,RAR[o.tier].p*(1+.25*d.r)),same=cntSame(p,o.id,o.tier),mg=same===2&&o.tier<3,free=p.weapons.length<p.s.slots;
  let ok=run.commits>=pr&&!o.sold&&(free||mg),note=mg?`Mit deinen 2 Exemplaren → ${RAR[o.tier+1].n}`:same?`Du hast ${same}× davon (3 = Zusammenführen)`:'';if(!free&&!mg)note='Keine freien Waffenslots';
  if(run.wave===0&&p.role.id==='intern'&&p.weapons.length>=1){ok=false;note='Praktikanten bekommen erst mal nur ein Tool'}return{d,pr,ok,note,isW:1}}
 const d=IB[o.id],pr=price(p,d.p);let ok=run.commits>=pr&&!o.sold,note='';if(d.max&&p.items.filter(x=>x.id===d.id).length>=d.max){ok=false;note='Maximum erreicht'}return{d,pr,ok,note,isW:0};
}
function showShop(){
 screen='shop';const p=PL[SHA],nw=run.wave+1,intro=Object.values(EN).find(e=>e.w===nw),bossN=nw===10?'Scope Creep':nw===15?'Production Incident':nw===20?'The Deadline':'';
 calc(p);
 const cards=p.offers.map((o,i)=>{const f=offerInfo(p,o),d=f.d;
  if(f.isW)return `<div class="card offer ${o.lock?'locked':''} ${o.sold?'sold':''}" style="--rc:${RAR[o.tier].c}"><div class="ohead">${wImg(d.id,o.tier,52)}<div><span class="kind"><span style="color:${RAR[o.tier].c}">${RAR[o.tier].n}</span> · <span style="color:${WC[d.c].col}">${WC[d.c].n}</span></span><h4>${esc(d.n)}</h4></div></div>
   <p>${wdesc(d)}</p><p class="sm">Schaden ${Math.round(d.dmg*TM[o.tier]*10)/10} · ${d.k==='orbit'?'Treffer alle '+d.cd+' s':d.k==='zone'?'Tick 0,4 s':'alle '+(d.cd*TC[o.tier]).toFixed(2)+' s'}</p>${f.note?`<p class="note">${f.note}</p>`:''}<code>git commit -m "${esc(d.m)}"</code>
   <div class="btns">${o.sold?'<span class="mut">Gemergt</span>':`<button type="button" class="btn sm" data-act="buy" data-i="${i}" ${f.ok?'':'disabled'}>◆ ${f.pr}</button><button type="button" class="btn gh sm" data-act="lock" data-i="${i}">${o.lock?'Entsperren':'Sperren'}</button>`}</div></div>`;
  return `<div class="card offer ${o.lock?'locked':''} ${o.sold?'sold':''}"><div class="ohead"><div class="iic ${d.curse?'c':''}">${d.curse?'!':d.auto?'⚙':'+'}</div><div><span class="kind ${d.curse?'c':''}">${d.curse?'Item · verflucht':d.auto?'Item · Automatisierung':'Item'}</span><h4>${esc(d.n)}</h4></div></div><p>${esc(d.d)}</p>${f.note?`<p class="note">${f.note}</p>`:''}<code>git commit -m "${esc(d.m)}"</code>
   <div class="btns">${o.sold?'<span class="mut">Gemergt</span>':`<button type="button" class="btn sm" data-act="buy" data-i="${i}" ${f.ok?'':'disabled'}>◆ ${f.pr}</button><button type="button" class="btn gh sm" data-act="lock" data-i="${i}">${o.lock?'Entsperren':'Sperren'}</button>`}</div></div>`}).join('');
 const s=p.s;
 const stats=Object.keys(SN).filter(k=>!['price','duck','cmul','slots'].includes(k)||s[k]!==BASE[k]).map(k=>{const v=k==='hp'?maxHp(p):Math.round(s[k]*10)/10;const good=k==='price'?v<0:v>0;const cls=k==='hp'||k==='pickup'||k==='slots'?'':v===0?'':good?'pos':'neg';return `<span>${SN[k]}</span><span class="${cls}">${v}</span>`}).join('');
 const cnt={};p.items.forEach(it=>cnt[it.n]=(cnt[it.n]||0)+1);
 const tabs=run.np>1?`<div class="ptabs">${PL.map((q,i)=>`<button type="button" class="ptab ${i===SHA?'on':''}" data-act="ptab" data-i="${i}" style="--pc:${PCOL[i]}"><img src="${avURL(q.role.id)}" alt=""><span><b>P${i+1}</b> ${esc(q.role.n)}</span></button>`).join('')}</div>`:'';
 const sell=w=>Math.max(1,Math.round(price(p,RAR[w.tier].p*(1+.25*WD[w.id].r))*.4));
 show(`<div class="panel wide"><div class="top"><div><h2>Sprint Review</h2><span class="mut">${run.wave?`Sprint ${run.wave} überlebt.`:'Onboarding.'} Als Nächstes: Sprint ${nw}/20${intro?` · neu: ${intro.n}`:''}${bossN?` · Boss: ${bossN}`:''}</span></div><span class="cash">◆ ${run.commits} Commits</span></div>
 ${tabs}${run.newU.length>run.shU?`<div class="lockbox ok"><b>Neu freigeschaltet:</b> ${run.newU.slice(run.shU).map(esc).join(', ')}</div>`:''}${p.note?`<p class="note">${esc(p.note)}</p>`:''}
 <div class="grid offers">${cards}</div>
 <div class="row"><button type="button" class="btn gh" data-act="reroll" ${run.commits>=p.rr?'':'disabled'}>Neu würfeln ◆ ${p.rr}</button><button type="button" class="btn gh" data-act="cata">Katalog</button><span class="sp"></span><button type="button" class="btn" data-act="next">Sprint ${nw} starten</button></div>
 <div class="cols"><div><h3>Waffen (${p.weapons.length}/${s.slots}) · zum Verkaufen antippen</h3><div class="inv">${p.weapons.map((w,i)=>`<button type="button" class="invw" data-act="sell" data-i="${i}" style="--rc:${RAR[w.tier].c}" title="Verkaufen für ◆ ${sell(w)}">${wImg(w.id,w.tier,40)}<span>${esc(WD[w.id].n)}<br><small style="color:${RAR[w.tier].c}">${RAR[w.tier].n}</small> <small>· ◆ ${sell(w)}</small></span></button>`).join('')||'<span class="mut">keine Waffe. Kauf eine!</span>'}</div>
 <h3>Items</h3><div class="chips">${Object.entries(cnt).map(([n,c])=>`<span class="chip">${esc(n)}${c>1?' ×'+c:''}</span>`).join('')||'<span class="mut">noch keine</span>'}</div></div>
 <div><h3>Stats · Team-Level ${run.lvl}</h3><div class="stats">${stats}</div>${p.role.aff?`<p class="sm mut" style="margin-top:8px">Klassenbonus: +${p.role.aff[1]} % Schaden mit ${WC[p.role.aff[0]].n}. Set-Bonus: +8 % je weiterer Waffe derselben Kategorie.</p>`:'<p class="sm mut" style="margin-top:8px">Set-Bonus: +8 % Schaden je weiterer Waffe derselben Kategorie.</p>'}</div></div></div>`);
}
function buy(i){
 const p=PL[SHA],o=p.offers[i],f=offerInfo(p,o);if(!f.ok)return;run.commits-=f.pr;p.note='';
 if(o.k==='w'){const m=addWeapon(p,o.id,o.tier);if(m.length)p.note='Zusammengeführt: '+m.join(' · ');if(o.tier===3)TR.leg=true;if(p.weapons.some(w=>w.tier===3))TR.v4=true}
 else{const d=f.d,it={id:d.id,n:d.n,mod:{...d.mod},auto:d.auto};
  if(d.rand){const[k,v]=pick(RANDM),good=R()<.55;it.mod={[k]:good?Math.round(v*1.6):-v};p.note=`Forenantwort von 2011: ${good?'genial':'fatal'}! ${sgn(it.mod[k])} ${SN[k]}`}
  p.items.push(it);TR.bought.add(d.id)}
 o.sold=1;o.lock=0;calc(p);trackCls();checkUnlocks();showShop();
}
function showPause(){
 if(!run||run.state!=='play')return;run.state='pause';screen='pause';
 show(`<div class="panel" style="width:min(520px,100%)"><h2>Debugger angehalten</h2><p class="mut" style="margin-top:8px">Breakpoint in Sprint ${run.wave}, Zeile ${Math.floor(PL[0].y/20)+1}. Die Bugs warten. Leider.</p>
 <div class="row"><button type="button" class="btn" data-act="resume">Weiter (F8)</button><button type="button" class="btn gh" data-act="menu">Aufgeben</button></div></div>`);
}
function resume(){run.state='play';screen='play';shown='';ov.className='';ov.innerHTML=''}
function newUHtml(){return run.newU.length?`<div class="lockbox ok"><b>Neu freigeschaltet:</b> ${run.newU.map(esc).join(', ')}</div>`:''}
function over(src){
 run.state='over';S.deaths++;if(!S.diedTo.includes(src))S.diedTo.push(src);S.dmg+=run.dealt-run.dealtS;run.dealtS=run.dealt;checkUnlocks();save();
 const cls=src.replace(/[^A-Za-z]/g,'')||'Bug',r0=run;
 setTimeout(()=>{if(run!==r0||run.state!=='over')return;screen='over';show(`<div class="panel" style="width:min(760px,100%)"><h2>Build failed</h2>
 <pre class="trace"><b>Uncaught MotivationError: Motivation ist auf 0 gefallen</b>
    at ${cls}.attack (bugs/${cls.toLowerCase()}.js:${run.wave}:${(R()*80|0)+1})
    at Sprint.run (sprint_${String(run.wave).padStart(2,'0')}.ts:${Math.ceil(run.timer)}:3)
${PL.map(p=>`    at ${p.role.n.replace(/[^A-Za-z0-9]/g,'')}.survive (you.js:${run.lvl}:${p.i+1})`).join('\n')}
    at Friday.afternoon (calendar.js:16:47)
    at Release.deploy (release.js:20:1)</pre>
 <p>Ausgelöst von <b>${esc(src)}</b> · Sprint ${run.wave}/20 auf ${run.df.n} · ${run.kills.toLocaleString('de-DE')} Bugs gefixt · Team-Level ${run.lvl} · ${Math.round(run.dealt).toLocaleString('de-DE')} Schaden</p>${newUHtml()}
 <div class="row"><button type="button" class="btn" data-act="again">git reset --hard (nochmal)</button><button type="button" class="btn gh" data-act="sel">Klassenwahl</button><button type="button" class="btn gh" data-act="menu">Hauptmenü</button></div></div>`)},600);
}
function win(){
 run.state='win';screen='win';for(const p of PL)if(!S.wins.includes(p.role.id))S.wins.push(p.role.id);S.dmg+=run.dealt-run.dealtS;run.dealtS=run.dealt;checkUnlocks();save();
 show(`<div class="panel" style="width:min(760px,100%)"><h2>Deployment erfolgreich</h2>
 <pre class="trace ok"><b>✓ Build #2047 passed</b>
  ✓ 20/20 Sprints überlebt
  ✓ The Deadline: behoben
  ✓ ${run.kills.toLocaleString('de-DE')} Bugs gefixt, ${Math.round(run.dealt).toLocaleString('de-DE')} Schaden
  → production: live um 16:59</pre>
 <p>Schönes Wochenende. Handy bitte trotzdem anlassen.</p>${newUHtml()}
 <div class="row"><button type="button" class="btn" data-act="again">Nächster Release</button><button type="button" class="btn gh" data-act="sel">Klassenwahl</button><button type="button" class="btn gh" data-act="menu">Hauptmenü</button></div></div>`);
}

/* ---------- Klicks ---------- */
ov.addEventListener('click',ev=>{const b=ev.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act,i=+b.dataset.i,id=b.dataset.id;
 switch(a){
  case 'np':SEL.np=i;SEL.act=Math.min(SEL.act,i-1);showSel();break;
  case 'slot':SEL.act=i;SEL.view=SEL.slots[i].role;showSel();break;
  case 'ctrl':{const s=SEL.slots[i];s.ctrl=CTRLS[(CTRLS.indexOf(s.ctrl)+1)%CTRLS.length];showSel();break}
  case 'cat':SEL.cat=i;showSel();break;
  case 'pick':SEL.view=id;if(unlocked(id))SEL.slots[SEL.np>1?SEL.act:0].role=id;showSel();if(innerWidth<860){const d=$('.detail');if(d)d.scrollIntoView({behavior:RM.matches?'auto':'smooth',block:'start'})}break;
  case 'start':newRun();break;
  case 'ach':BACK=screen;showAch();break;
  case 'help':BACK=screen;showHelp();break;
  case 'play':case 'sel':showSel();break;
  case 'diff':SEL.diff=i;S.diff=i;save();showSel();break;
  case 'cata':CAT.back=screen;if(screen!=='shop')BACK=screen;showCat();break;
  case 'cc':CAT.c=id;showCat();break;
  case 'cr':CAT.r=i;showCat();break;
  case 'back':if(screen==='cat'&&CAT.back==='shop')showShop();else if(BACK==='menu')showMenu();else showSel();break;
  case 'unlockall':ROLES.forEach(r=>{if(r.u&&!S.u.includes(r.id))S.u.push(r.id)});save();showAch();break;
  case 'reset':S.u=[];S.kills=0;S.kt={};S.dmg=0;S.runs=0;S.deaths=0;S.rerolls=0;S.wins=[];S.diedTo=[];S.best=0;S.bestD={};save();SEL.slots.forEach((s,k)=>{if(!unlocked(s.role))s.role=['junior','frontend','qa','devops'][k]});showAch();break;
  case 'lv':pickLv(i);break;
  case 'ptab':SHA=i;showShop();break;
  case 'buy':buy(i);break;
  case 'lock':{const o=PL[SHA].offers[i];o.lock=!o.lock;showShop();break}
  case 'reroll':{const p=PL[SHA];if(run.commits<p.rr)return;run.commits-=p.rr;p.rr++;p.note='';S.rerolls++;rollOffers(p);checkUnlocks();showShop();break}
  case 'sell':{const p=PL[SHA],w=p.weapons[i];if(!w)return;const v=Math.max(1,Math.round(price(p,RAR[w.tier].p*(1+.25*WD[w.id].r))*.4));p.weapons.splice(i,1);run.commits+=v;p.note=`${WD[w.id].n} verkauft: +◆ ${v}`;trackCls();showShop();break}
  case 'next':startWave(run.wave+1);screen='play';break;
  case 'resume':resume();break;
  case 'again':newRun();break;
  case 'menu':showMenu();break;
 }});

/* ---------- Eingabe ---------- */
addEventListener('keydown',e=>{
 K[e.code]=1;
 if(run&&run.state==='play'&&/^(Arrow|Space)/.test(e.code))e.preventDefault();
 if(e.code==='KeyP'||e.code==='Escape'||e.code==='F8'){if(e.repeat);else if(run&&run.state==='play')showPause();else if(run&&run.state==='pause')resume();e.preventDefault()}
 if(screen==='lvl'&&!e.repeat&&/^Digit[1-4]$/.test(e.code))pickLv(+e.code.slice(5)-1);
});
addEventListener('keyup',e=>{K[e.code]=0});
addEventListener('blur',()=>{for(const k in K)K[k]=0});
$('#pbtn').addEventListener('click',()=>{if(!run)return;if(run.state==='play')showPause();else if(run.state==='pause')resume()});
document.addEventListener('visibilitychange',()=>{if(document.hidden)showPause()});
const toL=e=>{const r=cv.getBoundingClientRect();return{x:(e.clientX-r.left)/sc,y:(e.clientY-r.top)/sc}};
cv.addEventListener('pointerdown',e=>{if(!run||run.state!=='play'||!PL.some(p=>p.ctrl==='all'||p.ctrl==='touch'))return;const p=toL(e);Object.assign(joy,{on:1,ox:p.x,oy:p.y,dx:0,dy:0,id:e.pointerId});try{cv.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
cv.addEventListener('pointermove',e=>{if(!joy.on||e.pointerId!==joy.id)return;const p=toL(e);let dx=(p.x-joy.ox)/44,dy=(p.y-joy.oy)/44;const l=hyp(dx,dy);if(l>1){dx/=l;dy/=l}joy.dx=dx;joy.dy=dy});
const jEnd=e=>{if(e.pointerId===joy.id){joy.on=0;joy.dx=joy.dy=0}};
cv.addEventListener('pointerup',jEnd);cv.addEventListener('pointercancel',jEnd);
let padStart=[];

/* ---------- Loop ---------- */
for(let i=0;i<10;i++){const k=Object.keys(EN)[i%7],d=EN[k];demo.push({type:k,x:0,y:0,r:d.r*1.3,col:d.col,a:R()*TAU,t:R()*9,fl:0,hp:1,max:1,tr:[],slow:0,tele:0})}
let last=performance.now(),stT=0;
function loop(now){
 const dt=Math.min(.05,(now-last)/1000);last=now;
 try{pads=navigator.getGamepads?[...navigator.getGamepads()]:[]}catch(_){pads=[]}
 pads.forEach((gp,i)=>{const st=!!(gp&&gp.buttons[9]&&gp.buttons[9].pressed);if(st&&!padStart[i]&&run){if(run.state==='play')showPause();else if(run.state==='pause')resume()}padStart[i]=st});
 if(run&&run.state==='play'){update(dt);if(run.state==='play'&&run.winT>0){run.winT-=dt;if(run.winT<=0)win()}}
 else if(shake>0)shake=Math.max(0,shake-dt*30);
 else if(!run)for(const e of demo){if(!e.x){e.x=GUT+60+R()*(W-GUT-120);e.y=60+R()*(H-120)}e.t+=dt;e.x+=Math.cos(e.a)*30*dt;e.y+=Math.sin(e.a)*30*dt;if(e.x<GUT+20||e.x>W-20)e.a=Math.PI-e.a;if(e.y<20||e.y>H-20)e.a=-e.a;e.x=clamp(e.x,GUT+20,W-20);e.y=clamp(e.y,20,H-20);if(R()<dt*.5)e.a+=(R()-.5)*1.5}
 draw();avcDraw();
 stT-=dt;if(stT<=0){stT=.25;const st=$('#status');
  if(run&&run.wave){st.className='status'+(run.state==='win'?' ok':'');$('#st1').textContent=run.state==='win'?'Build passing':`Sprint ${run.wave}/20 · ${run.df.n} · ${E.length} Bugs offen`;$('#st2').textContent=`Ln ${Math.floor(PL[0].y/20)+1}, Col ${Math.floor((PL[0].x-GUT)/8)+1}`;$('#st3').textContent=`◆ ${run.commits} Commits`;$('#tabname').lastChild.textContent=`sprint_${String(run.wave).padStart(2,'0')}.ts`}
  else{st.className='status';$('#st1').textContent='Build failing · 16:47';$('#st2').textContent=`${ROLES.filter(r=>unlocked(r.id)).length}/${ROLES.length} Klassen`;$('#st3').textContent='Release: heute';$('#tabname').lastChild.textContent='release.js'}}
 requestAnimationFrame(loop);
}
const ro=new ResizeObserver(fit);ro.observe(stage);fit();checkUnlocks();showMenu();requestAnimationFrame(loop);
