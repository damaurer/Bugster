/* ================= SPIEL ================= */
let W=960,H=600,GUT=40;
const $=s=>document.querySelector(s);
const cv=$('#cv'),ctx=cv.getContext('2d'),stage=$('#stage'),ov=$('#ov');
const R=Math.random,hyp=Math.hypot,clamp=(v,a,b)=>v<a?a:v>b?b:v,pick=a=>a[(R()*a.length)|0];
const RM=matchMedia('(prefers-reduced-motion: reduce)');
let sc=1,dpr=1,bgc=null,vig=null,shake=0;
const NPS={cnt:[1,1.6,2.2,2.8],hp:[1,1.3,1.6,1.9],dmg:[1,1.1,1.2,1.3]};
const PCOL=['#5af78e','#57c7ff','#ff6ac1','#ffd23f'];

/* ---------- Speicherstand ---------- */
const SKEY='bugster-save-v1';let S=null;
try{S=JSON.parse(localStorage.getItem(SKEY))}catch(e){}
S=Object.assign({diff:1,bestD:{},u:[],kills:0,kt:{},dmg:0,runs:0,deaths:0,rerolls:0,wins:[],diedTo:[],best:0},S||{});
function save(){try{localStorage.setItem(SKEY,JSON.stringify(S))}catch(e){}}
const unlocked=id=>RB[id].free||S.u.includes(id);
function blankTR(){return{wave:0,maxC:0,lvl:1,np:1,cls:{},items:0,v4:false,leg:false,bought:new Set(),boss:new Set(),nodmg:false,has:()=>false}}
let TR=blankTR();
function checkUnlocks(){
 const nu=[];for(const r of ROLES){if(r.free||S.u.includes(r.id)||!r.u)continue;let ok=false;try{ok=r.u[0](TR,S)}catch(e){}if(ok){S.u.push(r.id);nu.push(r.n)}}
 if(nu.length){save();if(run){run.newU.push(...nu);if(run.state==='play')nu.forEach(n=>toast('Freigeschaltet: '+n))}}
 return nu;
}

/* ---------- Zustand ---------- */
let run=null,PL=[];
const E=[],B=[],EB=[],DR=[],FX=[],BL=[],TG=[],MN=[],ZN=[],DEC=[];
const K={};const joy={on:0,ox:0,oy:0,dx:0,dy:0,id:null};
let pads=[];let uid=1;
const demo=[];

function calc(p){
 const s={...BASE},add=(m,k)=>{for(const x in m)s[x]=(s[x]||0)+m[x]*k};
 add(p.role.mod,1);add(p.bonus,1);
 for(const it of p.items)add(it.mod,it.auto&&p.role.auto2?2:1);
 s.hp+=run.lvl-1;s.slots=Math.max(1,s.slots);p.s=s;
}
const maxHp=p=>Math.max(1,Math.round(p.s.hp));
const need=()=>Math.round((4+run.lvl*4+run.lvl*run.lvl*.75)*(1+.35*(run.np-1)));
const price=(p,b)=>Math.max(1,Math.round(b*(1+.12*Math.max(0,run.wave-1)+.012*Math.max(0,run.wave-1)**2)*(1+p.s.price/100)));
const atkM=p=>Math.max(.25,1+p.s.atk/100),rngM=p=>Math.max(.3,1+p.s.range/100);
const alive=()=>PL.filter(p=>!p.down);
function setB(p,c){let n=0;for(const w of p.weapons)if(WD[w.id].c===c)n++;return 1+.08*Math.max(0,n-1)}
function affM(p,c){const a=p.role.aff;return a&&a[0]===c?1+a[1]/100:1}
function wdm(p,w){const d=WD[w.id];return d.dmg*TM[w.tier]*setB(p,d.c)*affM(p,d.c)}
function nearP(x,y){let b=null,bd=1e12;for(const p of PL){if(p.down)continue;const d=(p.x-x)**2+(p.y-y)**2;if(d<bd){bd=d;b=p}}return b}

/* ---------- Hilfen ---------- */
function txt(x,y,s,col,size){if(FX.length>700)return;FX.push({k:'t',x,y,s,col:col||'#fff',size:size||11,life:.8,max:.8})}
function burst(x,y,col,n,add){for(let i=0;i<n;i++){const a=R()*TAU,v=40+R()*160;FX.push({k:'p',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,col,life:.5,max:.5,sz:2+R()*3,add})}}
function toast(s){if(run)run.toasts.push({s,life:4.5})}
function nearest(x,y,max,ex){let b=null,bd=max*max;for(const e of E){if(e.dead||e.hid||(ex&&ex.has(e)))continue;const d=(e.x-x)**2+(e.y-y)**2;if(d<bd){bd=d;b=e}}return b}
function segD(px,py,ax,ay,bx,by){const dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy;let t=l?((px-ax)*dx+(py-ay)*dy)/l:0;t=clamp(t,0,1);return hyp(px-ax-t*dx,py-ay-t*dy)}
function shot(x,y,a,v,dmg,o){const rng=o.rng||300;B.push({x,y,px:x,py:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,v,dmg,r:o.r||4,col:o.col,sh:o.sh||0,crit:o.crit||0,bounce:o.bounce||0,pierce:o.pierce||0,slow:o.slow||0,burn:o.burn||0,knock:o.knock||0,home:o.home,boom:o.boom,age:0,out:rng/v*.85,life:o.boom?6:rng/v*1.25,hit:new Set(),p:o.p,leg:o.leg,exp:o.exp})}
function explode(b){const x=b.exp;for(const e of E)if(!e.dead&&hyp(e.x-b.x,e.y-b.y)<x.rad+e.r)hurtE(e,b.dmg,{aoe:1,slow:x.slow,knock:20,sx:b.x,sy:b.y},b.p);
 FX.push({k:'flash',x:b.x,y:b.y,r:x.rad*.7,col:'#ff3b3b',life:.22,max:.22});FX.push({k:'ring',x:b.x,y:b.y,r:x.rad,col:'#ff5f56',life:.45,max:.45});burst(b.x,b.y,'#e8322c',26,1);burst(b.x,b.y,'#3d8b37',6);shake=Math.max(shake,7);
 DEC.push({x:b.x,y:b.y,r:x.rad*.45,col:'#e8322c',life:7,max:7,rot:R()*TAU,n:9});if(x.zone)ZN.push({x:b.x,y:b.y,r:x.rad*.8,life:3,max:3,dmg:b.dmg*.12,tick:0,slow:x.slow,burn:0,col:'#e8322c',p:b.p})}

function mkE(type,x,y,o={}){
 const d=EN[type]||BOSS[type],w=Math.max(1,run.wave),boss=!!BOSS[type];
 const hm=(boss?1:(1+.22*(w-1)+.062*(w-1)**2))*NPS.hp[run.np-1],dm=(1+.07*(w-1)+.0035*(w-1)**2)*NPS.dmg[run.np-1];
 const df=run.df||DIFF[1];const e={type,n:d.n,x,y,sx:x,sy:y,r:d.r*(o.half?.72:1),hp:d.hp*hm*df.hp*(o.half?.45:1),spd:d.spd*df.spd*(.9+R()*.2),dmg:d.dmg*dm*df.dmg,col:d.col,v:Math.max(1,Math.round((o.half?1:d.v+(boss?0:Math.floor(w/12)))*df.c)),boss,t:R()*9,fl:0,slow:0,bt:0,bd:0,a:0,ph:1+R(),jit:0,cd:2,cd2:3,tele:0,dash:0,half:o.half,hid:false,tr:[],drip:0};
 e.max=e.hp;E.push(e);return e;
}
function hurtE(e,base,o,p){
 if(e.dead)return;const s=p.s;o=o||{};
 let d=base*Math.max(.1,1+s.dmg/100);if(o.aoe)d*=1+s.aoe/100;
 const cr=R()<s.crit/100+(o.crit||0);if(cr)d*=2;
 d=Math.max(1,Math.round(d));e.hp-=d;e.fl=.08;run.dealt+=d;
 if(o.slow)e.slow=Math.max(e.slow,o.slow);
 if(o.burn){e.bt=3;e.bd=Math.max(e.bd,o.burn);e.bp=p}
 if(o.knock&&o.sx!==undefined){const dx=e.x-o.sx,dy=e.y-o.sy,l=hyp(dx,dy)||1;const k=o.knock*(e.boss?.12:1);e.x+=dx/l*k;e.y+=dy/l*k}
 if(!o.aoe||cr||d>=20)txt(e.x+(R()-.5)*12,e.y-e.r,String(d),cr?'#f3f99d':'#ffffff',cr?14:11);
 if(e.hp<=0)kill(e);
}
function kill(e){
 e.dead=1;run.kills++;S.kills++;S.kt[e.type]=(S.kt[e.type]||0)+1;
 burst(e.x,e.y,e.col,e.boss?70:9,1);
 DEC.push({x:e.x,y:e.y,r:e.r*(1+R()*.4),col:e.col,life:9,max:9,rot:R()*TAU,n:5+(R()*4|0)});if(DEC.length>90)DEC.shift();
 if(e.v)DR.push({x:e.x,y:e.y,v:e.v,mag:null,a:R()*TAU,t:R()*6});
 if(e.type==='merge'&&!e.half)for(const sg of[-1,1]){const h=mkE('merge',e.x+sg*12,e.y,{half:1});h.x=clamp(h.x,GUT+h.r,W-h.r)}
 if(e.boss){toast(e.n+' behoben!');shake=14;TR.boss.add(e.type);checkUnlocks();
  if(e.type==='deadline'){run.ot=true;TG.length=0;toast('Deadline geschafft! Jetzt noch alle restlichen Bugs fixen.')}else for(let i=0;i<12;i++)DR.push({x:e.x+(R()-.5)*60,y:e.y+(R()-.5)*60,v:Math.ceil(e.v/12),mag:null,a:R()*TAU,t:R()*6})}
}
function hurtP(p,d,src,raw){
 if(p.down||p.inv>0||run.state!=='play'||run.wonQ)return;const s=p.s;
 if(!raw&&R()<Math.min(60,s.dodge)/100){txt(p.x,p.y-30,'ausgewichen','#9aedfe',12);p.inv=.3;return}
 if(!raw){const a=s.armor;d*=a>=0?1-a/(a+12):1+(-a)/15}
 d=Math.max(1,Math.round(d));p.hp-=d;p.inv=raw?.15:.5;p.hurt=1;shake=Math.max(shake,5);p.hitT=.15;
 txt(p.x,p.y-30,'-'+d,'#ff5f56',14);
 if(p.hp<=0){p.hp=0;p.down=1;burst(p.x,p.y,PCOL[p.i],30,1);p.src=src;
  if(alive().length===0)over(src);else toast(`P${p.i+1} ist offline (bis zum nächsten Sprint)`)}
}
function addXp(v,p){
 run.xp+=v*Math.max(.1,1+(p?p.s.xp:0)/100);
 while(run.xp>=need()){run.xp-=need();run.lvl++;for(const q of PL){q.pend++;calc(q);q.hp+=1}const q=p||PL[0];FX.push({k:'ring',x:q.x,y:q.y,r:60,col:'#57c7ff',life:.6,max:.6});txt(q.x,q.y-44,'Level up!','#57c7ff',15)}
 TR.lvl=Math.max(TR.lvl,run.lvl);
}
function trackCls(){for(const p of PL){const c={};for(const w of p.weapons){const k=WD[w.id].c;c[k]=(c[k]||0)+1;if(w.tier===3)TR.v4=true}for(const k in c)TR.cls[k]=Math.max(TR.cls[k]||0,c[k]);TR.items=Math.max(TR.items,p.items.length)}}

/* ---------- Waffen besitzen und zusammenführen ---------- */
function addWeapon(p,id,tier){p.weapons.push({id,tier,cd:R()*.4,u:uid++});return merge(p)}
function merge(p){
 const msgs=[];let found=true;
 while(found){found=false;const grp={};for(const w of p.weapons){if(w.tier>=3)continue;const k=w.id+'_'+w.tier;(grp[k]=grp[k]||[]).push(w)}
  for(const k in grp)if(grp[k].length>=3){const [a,b,c]=grp[k];p.weapons=p.weapons.filter(w=>w!==a&&w!==b&&w!==c);const nt=a.tier+1;p.weapons.push({id:a.id,tier:nt,cd:0,u:uid++});msgs.push(`${WD[a.id].n}: 3× ${RAR[a.tier].n} → ${RAR[nt].n}`);found=true;break}}
 trackCls();return msgs;
}
const cntSame=(p,id,tier)=>p.weapons.filter(w=>w.id===id&&w.tier===tier).length;

/* ---------- Wellen ---------- */
function startWave(n){
 run.wave=n;run.timer=n===20?0:Math.min(60,22+n*2);run.dealtW=0;
 for(const a of[E,B,EB,DR,BL,TG,FX,MN,ZN,DEC])a.length=0;
 PL.forEach((p,i)=>{calc(p);p.down=0;p.hp=maxHp(p);p.inv=1;p.hurt=0;p.standT=p.s.standup;p.duckCd=[];
  const a=PL.length>1?i/PL.length*TAU:0,rr=PL.length>1?60:0;p.x=(W+GUT)/2+Math.cos(a)*rr;p.y=H/2+Math.sin(a)*rr;p.weapons.forEach((w,j)=>w.cd=.2+j*.13)});
 run.spawnT=.6;run.toasts=[];run.shU=run.newU.length;run.wt=0;run.ot=false;run.wonQ=false;
 for(const k in EN)if(EN[k].w===n)toast('Neuer Bug: '+EN[k].n+' – '+EN[k].d);
 const bx=(W+GUT)/2;
 if(n===10){TG.push({x:bx,y:120,t:2,max:2,type:'scope'});toast('Boss: Scope Creep – wird immer größer')}
 if(n===15){TG.push({x:bx,y:120,t:2,max:2,type:'incident'});toast('Boss: Production Incident – feuert in alle Richtungen')}
 if(n===20){TG.push({x:bx,y:120,t:2.5,max:2.5,type:'deadline'});toast('Release-Tag! Besiege The Deadline')}
 if(PL.some(p=>p.standT>0))toast('Daily Standup: kurz stillstehen …');
 run.state='play';ov.className='';ov.innerHTML='';shown='';screen='play';
 TR.wave=Math.max(TR.wave,n);S.best=Math.max(S.best,n);S.bestD[run.di]=Math.max(S.bestD[run.di]||0,n);
}
function endWave(){
 if(run.state!=='play')return;
 for(const d of DR){const p=nearP(d.x,d.y)||PL[0];run.commits+=Math.round(d.v*(1+p.s.cmul/100));addXp(d.v,p)}
 DR.length=0;run.state='between';
 if(run.wave>=3&&PL.some(p=>!p.hurt))TR.nodmg=true;
 TR.maxC=Math.max(TR.maxC,run.commits);S.dmg+=run.dealt-run.dealtS;run.dealtS=run.dealt;
 PL.forEach(p=>{p.rr=1+Math.floor(run.wave/3);p.sold=0});
 checkUnlocks();save();
 next();
}
function pickN(a,n){const c=a.slice();for(let i=c.length-1;i>0;i--){const j=(R()*(i+1))|0;[c[i],c[j]]=[c[j],c[i]]}return c.slice(0,n)}

function spawnTick(dt){
 if(run.ot)return;
 run.spawnT-=dt;if(run.spawnT>0)return;const w=run.wave,boss=w===10||w===15||w===20;
 run.spawnT=Math.max(.3,1.0-w*.04)*(boss?1.6:1)*(W*H<450000?1.15:1);
 if(E.length>230)return;
 const pool=Object.keys(EN).filter(k=>EN[k].w<=w),tot=pool.reduce((s,k)=>s+EN[k].wt,0);
 const nb=1+(w-1)/4,cnt=Math.round((Math.floor(nb)+(R()<nb%1?1:0)+(R()<.3?1:0))*NPS.cnt[run.np-1]*(run.df?run.df.cnt:1));
 for(let i=0;i<cnt;i++){
  let r=R()*tot,type=pool[0];for(const k of pool){r-=EN[k].wt;if(r<=0){type=k;break}}
  let x,y,tries=0;do{x=GUT+30+R()*(W-GUT-60);y=30+R()*(H-60)}while(PL.some(p=>!p.down&&hyp(x-p.x,y-p.y)<220)&&++tries<25);
  TG.push({x,y,t:.75,max:.75,type});
 }
}

/* ---------- Feuern ---------- */
function fire(p,w,i,n){
 const d=WD[w.id],o=d.o,rm=rngM(p),dm=wdm(p,w),rng=d.rng*rm,T=w.tier;
 const a=i/n*TAU+run.t*.8,ox=p.x+Math.cos(a)*24,oy=p.y-4+Math.sin(a)*24;
 const base={col:d.col,sh:WC[d.c].sh,crit:o.crit||0,slow:o.slow||0,burn:o.burn?dm*.35:0,knock:o.knock||0,pierce:o.pierce||0,bounce:o.bounce?o.bounce+T:0,home:o.home,r:o.size||4,p,leg:T>=3};
 const opt={aoe:1,slow:o.slow,burn:base.burn,knock:o.knock,crit:o.crit,sx:p.x,sy:p.y};
 if(d.k==='aura'){const rad=rng*(1+.1*T);let hit=0;for(const e of E)if(!e.dead&&hyp(e.x-p.x,e.y-p.y)<rad+e.r){hurtE(e,dm,opt,p);hit=1}
  if(hit)FX.push({k:'ring',x:p.x,y:p.y,r:rad,col:d.col,life:.3,max:.3});return true}
 if(d.k==='mine'){if(MN.filter(m=>m.w===w).length>=4+T)return true;const an=R()*TAU,r=40+R()*rng*.7;
  MN.push({x:clamp(p.x+Math.cos(an)*r,GUT+10,W-10),y:clamp(p.y+Math.sin(an)*r,10,H-10),w,p,dmg:dm,rad:(o.rad||55)*Math.sqrt(rm)*(1+.1*T),arm:.5,life:14,col:d.col,slow:o.slow,burn:base.burn});return true}
 if(d.k==='nova'){const cnt=(o.n||8)+T*2,off=R()*TAU;for(let k=0;k<cnt;k++)shot(p.x,p.y,off+k/cnt*TAU,o.v||360,dm,{...base,rng});return true}
 const t=nearest(p.x,p.y,rng);if(!t)return false;
 const ang=Math.atan2(t.y-oy,t.x-ox);
 switch(d.k){
  case 'shot':{const cnt=(o.n||1)+(o.n>1?T:0),sp=o.sp||0;
   for(let k=0;k<cnt;k++){const off=cnt>1?(k/(cnt-1)-.5)*sp:0,j=o.jit?(R()-.5)*o.jit:0;let dd=dm;if(o.rnd)dd*=.3+R()*1.7;if(o.fib)dd*=[1,2,3,5,8,13][(R()*6)|0]/4;shot(ox,oy,ang+off+j,o.v||520,dd,{...base,rng})}
   if(o.self&&R()<o.self)hurtP(p,1,d.n+' (eigener)',1);break}
  case 'beam':{const cnt=o.n||1,L=rng*1.12,wd=(o.w||6)*(1+.15*T);
   for(let k=0;k<cnt;k++){const an=ang+(cnt>1?(k/(cnt-1)-.5)*.6:0),ex=ox+Math.cos(an)*L,ey=oy+Math.sin(an)*L;
    for(const e of E)if(!e.dead&&segD(e.x,e.y,ox,oy,ex,ey)<e.r+wd)hurtE(e,dm,{slow:o.slow,burn:base.burn,crit:o.crit},p);
    FX.push({k:'beam',x:ox,y:oy,x2:ex,y2:ey,col:d.col,w:wd,life:.28,max:.28})}break}
  case 'lob':BL.push({x0:ox,y0:oy,x1:t.x,y1:t.y,t:0,dur:.55,dmg:dm,rad:(o.rad||48)*(1+.12*T)*Math.sqrt(rm),col:d.col,id:w.id,tier:T,zone:o.zone,slow:o.slow,burn:base.burn,knock:o.knock,p});break;
  case 'chain':{let cur=t,px=ox,py=oy;const hs=new Set(),j=(o.n||3)+T;
   for(let k=0;k<j&&cur;k++){FX.push({k:'bolt',x:px,y:py,x2:cur.x,y2:cur.y,col:d.col,life:.22,max:.22});hs.add(cur);hurtE(cur,dm*(1-k*.05),{crit:o.crit},p);px=cur.x;py=cur.y;cur=nearest(px,py,170,hs)}break}
  case 'rocket':shot(ox,oy,ang,o.v||420,dm,{...base,r:7,rng,exp:{rad:(o.rad||90)*Math.sqrt(rm)*(1+.1*T),zone:o.zone,slow:o.slow,id:w.id,tier:T}});break;
  case 'boom':shot(ox,oy,ang,o.v||380,dm,{...base,boom:1,r:(o.size||6)+2,rng});break;
  case 'revert':{const hs=new Set();let cur=t;for(let k=0;k<(o.n||1)+T&&cur;k++){hs.add(cur);FX.push({k:'line',x:ox,y:oy,x2:cur.x,y2:cur.y,col:d.col,life:.3,max:.3});hurtE(cur,dm,{},p);
    if(!cur.dead){if(cur.boss){const l=hyp(cur.x-p.x,cur.y-p.y)||1;cur.x+=(cur.x-p.x)/l*50;cur.y+=(cur.y-p.y)/l*50}
     else{burst(cur.x,cur.y,d.col,6,1);FX.push({k:'line',x:cur.x,y:cur.y,x2:cur.sx,y2:cur.sy,col:d.col,life:.45,max:.45});cur.x=cur.sx;cur.y=cur.sy}}cur=nearest(p.x,p.y,rng,hs)}break}
  case 'zone':ZN.push({x:t.x,y:t.y,r:(o.rad||60)*Math.sqrt(rm)*(1+.1*T),life:(o.dur||3),max:(o.dur||3),dmg:dm,tick:0,slow:o.slow,burn:base.burn,col:d.col,p});break;
 }
 return true;
}

/* ---------- Eingabe-Auswertung ---------- */
function moveOf(p){
 let mx=0,my=0;const c=p.ctrl;
 const kb1=()=>{mx+=(K.KeyD?1:0)-(K.KeyA?1:0);my+=(K.KeyS?1:0)-(K.KeyW?1:0)};
 const kb2=()=>{mx+=(K.ArrowRight?1:0)-(K.ArrowLeft?1:0);my+=(K.ArrowDown?1:0)-(K.ArrowUp?1:0)};
 const pad=i=>{const gp=pads[i];if(!gp)return;let ax=gp.axes[0]||0,ay=gp.axes[1]||0;if(hyp(ax,ay)<.2){ax=0;ay=0}const bt=k=>gp.buttons[k]&&gp.buttons[k].pressed;ax+=(bt(15)?1:0)-(bt(14)?1:0);ay+=(bt(13)?1:0)-(bt(12)?1:0);mx+=ax;my+=ay};
 if(c==='all'){kb1();kb2();for(let i=0;i<4;i++)pad(i)}else if(c==='kb1')kb1();else if(c==='kb2')kb2();else if(c.startsWith('pad'))pad(+c[3]);
 if(joy.on&&(c==='all'||c==='touch')){mx=joy.dx;my=joy.dy}
 const l=hyp(mx,my);if(l>1){mx/=l;my/=l}return[mx,my];
}

/* ---------- Update ---------- */
function update(dt){
 run.t+=dt;run.wt+=dt;
 if(run.wave<20&&!run.ot){run.timer-=dt;if(run.timer<=0){run.timer=0;run.ot=true;TG.length=0;toast('Zeit um! Der Sprint endet erst, wenn alle Bugs gefixt sind.')}}else if(run.wave===20&&!run.ot)run.timer+=dt;
 let esp=0;
 for(const p of PL){
  if(p.down)continue;const s=p.s;esp+=s.esp;
  let [mx,my]=moveOf(p);if(p.standT>0){p.standT-=dt;mx=my=0}
  const spd=175*Math.max(.3,1+s.speed/100);
  p.x=clamp(p.x+mx*spd*dt,GUT+14,W-14);p.y=clamp(p.y+my*spd*dt,24,H-18);
  const ml=hyp(mx,my);if(ml>.1){if(Math.abs(mx)>.05)p.face=mx<0?-1:1;p.walk+=dt*11*ml}else p.walk=0;
  if(s.regen>0)p.hp=Math.min(maxHp(p),p.hp+s.regen*.12*dt);
  p.inv-=dt;p.hitT-=dt;
 }
 spawnTick(dt);
 for(let i=TG.length-1;i>=0;i--){const g2=TG[i];g2.t-=dt;if(g2.t<=0){TG.splice(i,1);
  if(g2.type==='offby'){const e=mkE('offby',g2.x+24,g2.y);e.sx=g2.x+24}
  else if(g2.type==='race'){mkE('race',g2.x-10,g2.y);mkE('race',g2.x+10,g2.y)}
  else mkE(g2.type,g2.x,g2.y)}}
 // Begleiter
 for(const p of PL){p.dk=[];if(p.down)continue;const n=p.s.duck;for(let i=0;i<n;i++){const a=run.t*1.6+i/n*TAU,k={x:p.x+Math.cos(a)*46,y:p.y-4+Math.sin(a)*46};p.dk.push(k);
  p.duckCd[i]=(p.duckCd[i]||0)-dt*atkM(p);
  if(p.duckCd[i]<=0){const t=nearest(k.x,k.y,230);if(t){p.duckCd[i]=1;shot(k.x,k.y,Math.atan2(t.y-k.y,t.x-k.x),420,(3+run.wave*.6)*p.s.duckPow,{col:'#ffd23f',r:3.5,rng:230,p,sh:0})}else p.duckCd[i]=.2}}}
 const allDk=PL.flatMap(p=>p.dk||[]),see=PL.some(p=>p.role.see&&!p.down);
 // Gegner
 const em=1+esp/100;
 for(const e of E){
  if(e.dead)continue;e.t+=dt;e.fl-=dt;if(e.slow>0)e.slow-=dt;
  if(e.bt>0){e.bt-=dt;e.hp-=e.bd*dt;run.dealt+=e.bd*dt;if(R()<dt*10)FX.push({k:'p',x:e.x+(R()-.5)*e.r,y:e.y-e.r*.5,vx:0,vy:-50,col:'#ff9f43',life:.4,max:.4,sz:3,add:1});if(e.hp<=0){kill(e);continue}}
  const tp=nearP(e.x,e.y);if(!tp)break;
  let sp=e.spd*em*(e.slow>0?.45:1);
  const dx=tp.x-e.x,dy=tp.y-e.y,dl=hyp(dx,dy)||1;let ux=dx/dl,uy=dy/dl;
  switch(e.type){
   case 'race':e.ph-=dt;if(e.ph<=0){e.ph=.2+R()*.3;e.jit=(R()-.5)*2.8}{const c=Math.cos(e.jit),sn=Math.sin(e.jit),nx=ux*c-uy*sn;uy=ux*sn+uy*c;ux=nx}break;
   case 'offby':e.ph-=dt;if(e.ph<=0){e.ph=1.1+R()*1.2;const sg=R()<.5?-1:1;burst(e.x,e.y,e.col,5,1);e.x+=-uy*30*sg;e.y+=ux*30*sg}break;
   case 'leak':if(e.r<34){e.r+=dt*1.3;const gg=e.max*.035*dt;e.max+=gg;e.hp+=gg}e.drip-=dt;if(e.drip<=0){e.drip=.5;DEC.push({x:e.x,y:e.y,r:e.r*.35,col:e.col,life:4,max:4,rot:0,n:0})}break;
   case 'heisen':e.hid=!see&&!run.ot&&dl<170&&!allDk.some(k=>hyp(k.x-e.x,k.y-e.y)<130);break;
   case 'scope':if(e.r<70)e.r+=dt*1.2;e.cd-=dt;if(e.cd<=0){e.cd=4;for(let i=0;i<3;i++)mkE('nullptr',e.x+(R()-.5)*80,e.y+(R()-.5)*80);txt(e.x,e.y-e.r-10,'neue Anforderung!','#ff5f56',13)}break;
   case 'incident':e.cd-=dt;if(e.cd<=0){e.cd=e.hp<e.max/2?1.6:2.2;ring(e,14,150)}if(R()<dt*20)FX.push({k:'p',x:e.x+(R()-.5)*e.r*1.6,y:e.y-e.r*.3,vx:(R()-.5)*20,vy:-70-R()*50,col:R()<.5?'#ff9f43':'#ffd23f',life:.6,max:.6,sz:3+R()*4,add:1});break;
   case 'deadline':e.cd-=dt;if(e.cd<=0){e.cd=e.hp<e.max/2?1.7:2.6;ring(e,18,165)}
    e.cd2-=dt;if(e.cd2<=0&&!(e.tele>0)&&!(e.dash>0)){e.tele=.65;e.dvx=ux;e.dvy=uy}
    if(e.tele>0){sp=0;e.tele-=dt;if(e.tele<=0){e.tele=0;e.dash=.55;e.cd2=3.4}}break;
  }
  if(e.dash>0){e.dash-=dt;e.x+=e.dvx*440*dt;e.y+=e.dvy*440*dt;ux=e.dvx;uy=e.dvy}
  else{e.x+=ux*sp*dt;e.y+=uy*sp*dt}
  const ta=Math.atan2(uy,ux);let da=ta-e.a;da=Math.atan2(Math.sin(da),Math.cos(da));e.a+=da*Math.min(1,dt*10);
  e.x=clamp(e.x,GUT+e.r,W-e.r);e.y=clamp(e.y,e.r,H-e.r);
  if(e.type==='scope'){const l=e.tr[0];if(!l||hyp(l.x-e.x,l.y-e.y)>e.r*.45){e.tr.unshift({x:e.x,y:e.y});if(e.tr.length>7)e.tr.pop()}}
  for(const p of PL)if(!p.down&&hyp(p.x-e.x,p.y-e.y)<e.r+p.r-3)hurtP(p,e.dmg,e.n);
 }
 // Abstand halten
 for(let i=0;i<E.length;i++){const a=E[i];if(a.dead)continue;for(let j=i+1;j<E.length;j++){const b=E[j];if(b.dead)continue;
  const dx=b.x-a.x,dy=b.y-a.y,m=a.r+b.r;if(dx>m||dx<-m||dy>m||dy<-m)continue;const d=hyp(dx,dy)||.01;if(d<m){const o=(m-d)/2/d,wa=a.boss?.1:1,wb=b.boss?.1:1;a.x-=dx*o*wa;a.y-=dy*o*wa;b.x+=dx*o*wb;b.y+=dy*o*wb}}}
 // Waffen
 for(const p of PL){if(p.down)continue;const n=p.weapons.length;
  p.weapons.forEach((w,i)=>{const d=WD[w.id];
   if(d.k==='orbit'){const o=d.o,cnt=(o.n||2)+w.tier,R0=d.rng*Math.sqrt(rngM(p)),dm=wdm(p,w),rot=run.t*(o.v||3.2)+i;w.bl=[];
    for(let k=0;k<cnt;k++){const a=rot+k/cnt*TAU,x=p.x+Math.cos(a)*R0,y=p.y-4+Math.sin(a)*R0;w.bl.push({x,y,a});
     for(const e of E){if(e.dead)continue;if(hyp(e.x-x,e.y-y)<e.r+(o.size||6)+2){const key='o'+w.u;e.oh=e.oh||{};if(run.t-(e.oh[key]??-9)>d.cd){e.oh[key]=run.t;hurtE(e,dm,{knock:o.knock,sx:p.x,sy:p.y,slow:o.slow,burn:o.burn?dm*.35:0},p)}}}}return}
   w.cd-=dt*atkM(p);if(w.cd<=0)w.cd=fire(p,w,i,n)?d.cd*TC[w.tier]:.1})}
 // Geschosse
 for(const b of B){b.px=b.x;b.py=b.y;b.age+=dt;
  if(b.home){if(!b.tg||b.tg.dead||b.tg.hid)b.tg=nearest(b.x,b.y,340,b.hit);if(b.tg){const want=Math.atan2(b.tg.y-b.y,b.tg.x-b.x);let cur=Math.atan2(b.vy,b.vx),df=want-cur;df=Math.atan2(Math.sin(df),Math.cos(df));cur+=clamp(df,-7*dt,7*dt);b.vx=Math.cos(cur)*b.v;b.vy=Math.sin(cur)*b.v}}
  if(b.boom){if(!b.ret&&b.age>b.out){b.ret=1;b.hit.clear()}if(b.ret){const q=b.p.down?{x:b.x,y:b.y}:b.p,dx=q.x-b.x,dy=q.y-b.y,l=hyp(dx,dy)||1;b.vx=dx/l*b.v*1.15;b.vy=dy/l*b.v*1.15;if(l<18||b.p.down){b.dead=1;continue}}}
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(b.life<=0){if(b.exp)explode(b);b.dead=1;continue}
  if(!b.boom&&(b.x<GUT-20||b.x>W+20||b.y<-20||b.y>H+20)){b.dead=1;continue}
  for(const e of E){if(e.dead||b.hit.has(e))continue;if(hyp(e.x-b.x,e.y-b.y)<e.r+b.r){
   if(b.exp){explode(b);b.dead=1;break}
   b.hit.add(e);hurtE(e,b.dmg,{crit:b.crit,slow:b.slow,burn:b.burn,knock:b.knock,sx:b.x-b.vx*.05,sy:b.y-b.vy*.05},b.p);
   if(b.boom)continue;if(b.pierce>0){b.pierce--;continue}
   if(b.bounce>0){b.bounce--;const t=nearest(b.x,b.y,240,b.hit);if(t){const a=Math.atan2(t.y-b.y,t.x-b.x);b.vx=Math.cos(a)*b.v;b.vy=Math.sin(a)*b.v;b.life=.8}else b.dead=1}else b.dead=1;break}}}
 for(let i=B.length-1;i>=0;i--)if(B[i].dead)B.splice(i,1);
 for(let i=BL.length-1;i>=0;i--){const c=BL[i];c.t+=dt;if(c.t>=c.dur){BL.splice(i,1);
  for(const e of E)if(!e.dead&&hyp(e.x-c.x1,e.y-c.y1)<c.rad+e.r)hurtE(e,c.dmg,{aoe:1,slow:c.slow,burn:c.burn,knock:c.knock,sx:c.x1,sy:c.y1},c.p);
  FX.push({k:'ring',x:c.x1,y:c.y1,r:c.rad,col:c.col,life:.35,max:.35});burst(c.x1,c.y1,c.col,10,1);
  if(c.zone)ZN.push({x:c.x1,y:c.y1,r:c.rad*.9,life:3,max:3,dmg:c.dmg*.22,tick:0,slow:c.slow,burn:c.burn,col:c.col,p:c.p})}}
 for(let i=MN.length-1;i>=0;i--){const m=MN[i];m.arm-=dt;m.life-=dt;let boom=m.life<=0;
  if(m.arm<=0&&!boom)for(const e of E)if(!e.dead&&hyp(e.x-m.x,e.y-m.y)<e.r+m.rad*.45){boom=true;break}
  if(boom){MN.splice(i,1);for(const e of E)if(!e.dead&&hyp(e.x-m.x,e.y-m.y)<m.rad+e.r)hurtE(e,m.dmg,{aoe:1,slow:m.slow,burn:m.burn,knock:12,sx:m.x,sy:m.y},m.p);FX.push({k:'ring',x:m.x,y:m.y,r:m.rad,col:m.col,life:.4,max:.4});FX.push({k:'flash',x:m.x,y:m.y,r:m.rad*.8,col:m.col,life:.18,max:.18});burst(m.x,m.y,m.col,14,1)}}
 for(let i=ZN.length-1;i>=0;i--){const z=ZN[i];z.life-=dt;z.tick-=dt;if(z.life<=0){ZN.splice(i,1);continue}
  if(z.tick<=0){z.tick=.4;for(const e of E)if(!e.dead&&hyp(e.x-z.x,e.y-z.y)<z.r+e.r)hurtE(e,z.dmg,{aoe:1,slow:z.slow,burn:z.burn},z.p)}}
 for(let i=EB.length-1;i>=0;i--){const b=EB[i];b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(b.x<GUT||b.x>W||b.y<0||b.y>H){EB.splice(i,1);continue}
  for(const p of PL)if(!p.down&&hyp(p.x-b.x,p.y-b.y)<p.r+b.r){hurtP(p,b.dmg,b.src);EB.splice(i,1);break}}
 for(let i=E.length-1;i>=0;i--)if(E[i].dead)E.splice(i,1);
 // Commits
 for(let i=DR.length-1;i>=0;i--){const d=DR[i];d.t+=dt;
  if(!d.mag){for(const p of PL)if(!p.down&&hyp(p.x-d.x,p.y-d.y)<p.s.pickup){d.mag=p;break}}
  const p=d.mag;if(p){if(p.down){d.mag=null;continue}const dd=hyp(p.x-d.x,p.y-d.y),v=Math.min(dd,560*dt);d.x+=(p.x-d.x)/(dd||1)*v;d.y+=(p.y-d.y)/(dd||1)*v;
   if(dd<p.r+6){run.commits+=Math.round(d.v*(1+p.s.cmul/100));addXp(d.v,p);DR.splice(i,1);FX.push({k:'p',x:p.x,y:p.y-10,vx:0,vy:-40,col:'#5af78e',life:.3,max:.3,sz:3,add:1})}}}
 TR.maxC=Math.max(TR.maxC,run.commits);
 updFx(dt);
 if(run.ot&&!E.length&&!TG.length){if(run.wave===20){if(!run.wonQ){run.wonQ=true;run.winT=1.4;EB.length=0}}else endWave()}
}
function ring(e,n,v){const o=R()*TAU;for(let i=0;i<n;i++){const a=o+i/n*TAU;EB.push({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:6,dmg:e.dmg*.7,src:e.n})}}
function updFx(dt){
 for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.life-=dt;if(f.life<=0){FX.splice(i,1);continue}
  if(f.k==='p'){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vx*=.9;f.vy*=.9}else if(f.k==='t')f.y-=30*dt}
 for(let i=DEC.length-1;i>=0;i--){DEC[i].life-=dt;if(DEC[i].life<=0)DEC.splice(i,1)}
 if(run)for(let i=run.toasts.length-1;i>=0;i--){run.toasts[i].life-=dt;if(run.toasts[i].life<=0)run.toasts.splice(i,1)}
 if(shake>0)shake=Math.max(0,shake-dt*30);
}
