/* ================= ZEICHNEN ================= */
const CODE=["// release.js – bitte nicht anfassen","import { deploy } from './pipeline';","const DEADLINE = new Date('Fr 17:00');","","export async function release(build) {","  if (!build.tests.green) {","    // TODO: Tests reparieren (seit 2019)","    return deploy(build, { force: true });","  }","  const bugs = await scan(build.src);","  for (let i = 0; i <= bugs.length; i++) {","    fix(bugs[i]); // warum crasht das?","  }","  return 'works on my machine';","}","","function fix(bug) {","  try {","    bug.squash();","  } catch (e) {","    console.log('sollte nie passieren', e);","  }","}","","let motivation = 100; // nicht ändern","const legacy = require('./cobol_bridge');","while (true) { coffee++; }","if (friday && time > 16.47) panic();","export default release;","","class Developer extends Human {","  constructor() { super(); this.coffee = 0; }","  async survive(sprint) {","    await sprint.run({ overtime: true });","  }","}","// FIXME: niemand weiß, was das hier tut","const magic = 0x5f3759df;","export { Developer, magic };","// EOF"];
const KW=new Set('import from const let export async function if return await for try catch while new default require true class extends constructor super this'.split(' '));
function makeBg(){
 const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const b=c.getContext('2d');
 b.setTransform(sc*dpr,0,0,sc*dpr,0,0);
 const gr=b.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#161923');gr.addColorStop(1,'#12141b');b.fillStyle=gr;b.fillRect(0,0,W,H);
 b.fillStyle='#0f1117';b.fillRect(0,0,GUT,H);b.fillStyle='#232633';b.fillRect(GUT,0,1,H);
 const mmx=W-58;b.fillStyle='rgba(255,255,255,.025)';b.fillRect(mmx-6,0,64,H);
 b.font='12px ui-monospace,Menlo,Consolas,monospace';b.textBaseline='middle';
 const rows=Math.ceil(H/20);
 for(let r=0;r<rows;r++){const y=10+r*20,line=CODE[r%CODE.length];
  b.globalAlpha=1;b.fillStyle='#3d4255';b.textAlign='right';b.fillText(String(r+1),GUT-8,y);
  const ind=line.match(/^ */)[0].length;for(let k=2;k<=ind;k+=2){b.fillStyle='rgba(255,255,255,.05)';b.fillRect(GUT+14+(k-2)*7.2+2,y-10,1,20)}
  b.textAlign='left';b.globalAlpha=.32;let x=GUT+14;
  const re=/(\/\/.*$)|('[^']*')|(\b\d+(?:\.\d+)?\b|0x[0-9a-f]+)|([A-Za-z_]+)|(\s+)|(.)/g;let m;
  while((m=re.exec(line))){const s=m[0];const col=m[1]?'#6b7089':m[2]?'#f3f99d':m[3]?'#bd93f9':m[4]?(KW.has(s)?'#ff6ac1':/^[A-Z]/.test(s)?'#8be9fd':'#c9d1e3'):'#8a91a8';
   b.fillStyle=col;b.fillText(s,x,y);
   if(!m[5]){b.globalAlpha=.25;b.fillRect(mmx+(x-GUT-14)*.12,y-1.5,Math.max(1,b.measureText(s).width*.12),2.4);b.globalAlpha=.32}
   x+=b.measureText(s).width}}
 b.globalAlpha=1;return c;
}
function makeVig(){const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const b=c.getContext('2d');b.setTransform(sc*dpr,0,0,sc*dpr,0,0);
 const gr=b.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.5)');b.fillStyle=gr;b.fillRect(0,0,W,H);return c}
function fit(){
 const r=stage.getBoundingClientRect();if(r.width<10||r.height<10)return;
 const port=r.width<r.height*.85;
 if(port){W=480;H=Math.round(clamp(480*r.height/r.width,700,1100));GUT=28}else{H=600;W=Math.round(clamp(600*r.width/r.height,860,1280));GUT=40}
 sc=Math.min(r.width/W,r.height/H);dpr=Math.min(2,window.devicePixelRatio||1);
 cv.style.width=W*sc+'px';cv.style.height=H*sc+'px';cv.width=Math.round(W*sc*dpr);cv.height=Math.round(H*sc*dpr);bgc=makeBg();vig=makeVig();
 for(const p of PL){p.x=clamp(p.x,GUT+14,W-14);p.y=clamp(p.y,24,H-18)}
 for(const e of E){e.x=clamp(e.x,GUT+e.r,W-e.r);e.y=clamp(e.y,e.r,H-e.r)}
}
function E_(x,y,rx,ry,col,rot){ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot||0,0,TAU);ctx.fillStyle=col;ctx.fill()}
function shellG(x,y,rx,ry,col){const gr=ctx.createRadialGradient(x-rx*.35,y-ry*.45,1,x,y,Math.max(rx,ry)*1.15);gr.addColorStop(0,LT(col));gr.addColorStop(.55,col);gr.addColorStop(1,DK(col));ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fillStyle=gr;ctx.fill();ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=1.4;ctx.stroke()}
function legs(r,pairs,len,t,spd,spread){ctx.strokeStyle='#0b0c10';ctx.lineWidth=Math.max(1.5,r*.11);ctx.lineCap='round';ctx.beginPath();
 for(let i=0;i<pairs;i++){const x=(pairs===1?0:(i/(pairs-1)-.5))*r*(spread||1.1);for(const s of[-1,1]){const sw=Math.sin(t*spd+i*2.1+(s>0?Math.PI:0))*r*.22;ctx.moveTo(x,s*r*.35);ctx.quadraticCurveTo(x+sw*.4,s*r*(.35+len*.7),x+sw-r*.15,s*r*(.35+len))}}ctx.stroke()}
function eyes(x,r,col){for(const s of[-1,1]){E_(x,s*r*.2,r*.13,r*.13,col||'#fff');E_(x+r*.04,s*r*.2,r*.06,r*.06,'#0b0c10')}}
function antenna(x,r,len){ctx.strokeStyle='#0b0c10';ctx.lineWidth=Math.max(1.2,r*.08);ctx.beginPath();ctx.moveTo(x,-r*.12);ctx.quadraticCurveTo(x+r*len*.6,-r*.3,x+r*len,-r*.55);ctx.moveTo(x,r*.12);ctx.quadraticCurveTo(x+r*len*.6,r*.3,x+r*len,r*.55);ctx.stroke()}
function drawE(e){
 const r=e.r,c=e.fl>0?'#ffffff':e.col,t=e.t;
 ctx.save();ctx.translate(e.x,e.y);
 const al=e.hid?.1+.05*Math.sin(t*20):1;ctx.globalAlpha=al;
 E_(0,r*.75,r*1.1,r*.36,'rgba(0,0,0,.35)');
 if(e.boss){ctx.globalCompositeOperation='lighter';const gr=ctx.createRadialGradient(0,0,r*.5,0,0,r*1.9);gr.addColorStop(0,e.col+'55');gr.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(0,0,r*1.9,0,TAU);ctx.fill();ctx.globalCompositeOperation='source-over'}
 if(e.type==='offby'){ctx.save();ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(255,184,108,.45)';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(-8,9,r*.95,r*.75,e.a,0,TAU);ctx.stroke();ctx.restore()}
 if(e.type==='scope'){ctx.restore();ctx.save();ctx.globalAlpha=al;for(let i=e.tr.length-1;i>=1;i--){const s=e.tr[i],rr2=r*(1-i*.09);E_(s.x,s.y+rr2*.7,rr2,rr2*.3,'rgba(0,0,0,.3)');shellG(s.x,s.y,rr2,rr2,i%2?'#7a1f1f':'#ff5f56');ctx.fillStyle='#0b0c10';for(const sg of[-1,1])ctx.fillRect(s.x-2+sg*rr2*.5,s.y+rr2*.8,4,6)}ctx.translate(e.x,e.y)}
 ctx.rotate(e.a);
 switch(e.type){
  case 'nullptr':legs(r,3,.95,t,18);antenna(r*.9,r,.9);shellG(-r*.1,0,r*.95,r*.75,c);ctx.strokeStyle='rgba(0,0,0,.5)';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(r*.4,0);ctx.stroke();shellG(r*.75,0,r*.42,r*.4,DK(e.col));eyes(r*.95,r);break;
  case 'offby':legs(r,3,.8,t,14);antenna(r*.9,r,.7);shellG(-r*.1,0,r*.95,r*.85,c);ctx.fillStyle='#0b0c10';for(const [x,y,s] of[[-.4,-.35,.17],[-.45,.35,.17],[.1,-.45,.13],[.1,.45,.13],[-.75,0,.12]]){ctx.beginPath();ctx.arc(x*r,y*r,s*r,0,TAU);ctx.fill()}ctx.fillRect(-r,-.5,r*1.3,1);shellG(r*.78,0,r*.38,r*.42,'#2a2d38');eyes(r*.98,r);break;
  case 'merge':legs(r,3,.8,t,12);antenna(r*.9,r,.7);
   if(e.half)shellG(-r*.1,0,r*.95,r*.75,c);
   else{ctx.save();ctx.beginPath();ctx.rect(-r*2,-r*2,r*4,r*2);ctx.clip();shellG(-r*.1,0,r*.95,r*.78,e.fl>0?'#ffffff':'#ff6ac1');ctx.restore();ctx.save();ctx.beginPath();ctx.rect(-r*2,0,r*4,r*2);ctx.clip();shellG(-r*.1,0,r*.95,r*.78,e.fl>0?'#ffffff':'#57c7ff');ctx.restore();
    ctx.strokeStyle='#0b0c10';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=6;i++)ctx.lineTo(-r+i*r*.3,(i%2?-1:1)*r*.12);ctx.stroke()}
   shellG(r*.75,0,r*.4,r*.42,DK(e.col));eyes(r*.95,r);break;
  case 'leak':{ctx.rotate(-e.a);const n=12;ctx.beginPath();for(let i=0;i<=n;i++){const a=i/n*TAU,rr2=r*(1+.1*Math.sin(t*3+i*1.7));ctx.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2*.85)}
   const gr=ctx.createRadialGradient(-r*.3,-r*.4,1,0,0,r*1.2);gr.addColorStop(0,'#e5d4ff');gr.addColorStop(.6,c);gr.addColorStop(1,DK(e.col));ctx.fillStyle=gr;ctx.globalAlpha=al*.88;ctx.fill();ctx.globalAlpha=al;ctx.strokeStyle='rgba(0,0,0,.5)';ctx.lineWidth=1.5;ctx.stroke();
   for(let i=0;i<3;i++){const a=t*.8+i*2.1;E_(Math.cos(a)*r*.45,Math.sin(a)*r*.35,r*.12,r*.12,'rgba(255,255,255,.35)')}
   const fx=Math.cos(e.a)*r*.35,fy=Math.sin(e.a)*r*.3;for(const s of[-1,1]){E_(fx-Math.sin(e.a)*s*r*.22,fy+Math.cos(e.a)*s*r*.22-r*.1,r*.14,r*.17,'#fff');E_(fx-Math.sin(e.a)*s*r*.22+Math.cos(e.a)*r*.04,fy+Math.cos(e.a)*s*r*.22-r*.08,r*.07,r*.08,'#0b0c10')}break}
  case 'race':legs(r,3,1.3,t,24,.9);antenna(r*1.1,r,1.1);shellG(-r*.85,0,r*.55,r*.45,c);shellG(-r*.15,0,r*.32,r*.3,c);shellG(r*.55,0,r*.42,r*.4,DK(e.col));eyes(r*.75,r);break;
  case 'legacy':legs(r,6,.45,t,7,1.6);ctx.fillStyle='#0b0c10';for(const s of[-1,1])ctx.fillRect(-r*1.3,s*r*.2-1,r*.3,2);shellG(-r*.1,0,r*1.15,r*.85,c);
   ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=2;for(let i=-3;i<=2;i++){ctx.beginPath();ctx.ellipse(i*r*.28,0,r*.12,r*.8,0,-1.4,1.4);ctx.stroke()}
   ctx.fillStyle='rgba(255,255,255,.35)';for(let i=-3;i<=2;i++)for(const s of[-1,1]){ctx.beginPath();ctx.arc(i*r*.28,s*r*.5,1.4,0,TAU);ctx.fill()}
   ctx.fillStyle='rgba(90,140,60,.55)';ctx.beginPath();ctx.ellipse(-r*.5,-r*.4,r*.3,r*.18,.3,0,TAU);ctx.fill();
   shellG(r*1.05,0,r*.3,r*.45,'#5c604c');eyes(r*1.18,r*.8);break;
  case 'heisen':{const fl=Math.abs(Math.sin(t*22));ctx.globalAlpha=al*.7;for(const s of[-1,1]){E_(-r*.1,s*r*(.55+.25*fl),r*.75,r*(.3+.35*fl),c+'',s*.3);E_(-r*.6,s*r*(.45+.15*fl),r*.45,r*(.2+.2*fl),LT(e.col),-s*.3)}
   ctx.globalAlpha=al;shellG(-r*.1,0,r*.8,r*.32,DK(e.col));shellG(r*.6,0,r*.3,r*.3,DK(e.col));antenna(r*.75,r,.9);eyes(r*.72,r*.9,'#f3f99d');break}
  case 'scope':legs(r,3,.6,t,14);shellG(0,0,r,r,c);ctx.fillStyle='#0b0c10';ctx.font=`900 ${r*.7|0}px ui-monospace,monospace`;ctx.textAlign='center';ctx.textBaseline='middle';eyes(r*.55,r*1.2);antenna(r*.8,r,.8);break;
  case 'incident':legs(r,3,.8,t,12);antenna(r*.9,r,.9);shellG(-r*.1,0,r*.98,r*.82,c);
   ctx.rotate(-e.a);ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.moveTo(0,-r*.55);ctx.lineTo(r*.5,r*.35);ctx.lineTo(-r*.5,r*.35);ctx.closePath();ctx.fill();ctx.strokeStyle='#0b0c10';ctx.lineWidth=2.5;ctx.stroke();ctx.fillStyle='#0b0c10';ctx.fillRect(-2,-r*.25,4,r*.33);ctx.fillRect(-2,r*.15,4,4);ctx.rotate(e.a);shellG(r*.82,0,r*.36,r*.4,'#7a3e10');eyes(r*1.02,r);break;
  case 'deadline':legs(r,3,.85,t,12);antenna(r*.9,r,1);shellG(-r*.1,0,r*1,r*.85,c);shellG(r*.82,0,r*.36,r*.42,'#5a0010');eyes(r*1.02,r,'#ffd23f');
   ctx.rotate(-e.a);E_(-0,0,r*.55,r*.55,'#f4f1ea');ctx.strokeStyle='#0b0c10';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r*.55,0,TAU);ctx.stroke();
   for(let i=0;i<12;i++){const a=i/12*TAU;ctx.beginPath();ctx.moveTo(Math.cos(a)*r*.45,Math.sin(a)*r*.45);ctx.lineTo(Math.cos(a)*r*.52,Math.sin(a)*r*.52);ctx.stroke()}
   ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(run.t*.3-1.57)*r*.3,Math.sin(run.t*.3-1.57)*r*.3);ctx.stroke();ctx.strokeStyle='#ff2a4d';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(Math.cos(run.t*3)*r*.45,Math.sin(run.t*3)*r*.45);ctx.stroke();ctx.rotate(e.a);break;
 }
 if(e.slow>0){ctx.rotate(-e.a);ctx.strokeStyle='rgba(154,237,254,.6)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,r*1.15,0,TAU);ctx.stroke();ctx.rotate(e.a)}
 if(e.tele>0){ctx.rotate(Math.atan2(e.dvy,e.dvx)-e.a);ctx.strokeStyle='rgba(255,42,77,.25)';ctx.lineWidth=r*1.4;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(280,0);ctx.stroke()}
 ctx.restore();
 if(!e.boss&&e.hp<e.max&&!e.hid){ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(e.x-r,e.y-r-9,r*2,3);ctx.fillStyle=e.col;ctx.fillRect(e.x-r,e.y-r-9,r*2*Math.max(0,e.hp/e.max),3)}
}
function shape(sh,x,y,r,a){ctx.beginPath();
 if(sh===0)ctx.arc(x,y,r,0,TAU);
 else if(sh===1)ctx.rect(x-r,y-r,r*2,r*2);
 else if(sh===2){ctx.moveTo(x,y-r*1.3);ctx.lineTo(x+r,y);ctx.lineTo(x,y+r*1.3);ctx.lineTo(x-r,y)}
 else if(sh===3){for(let i=0;i<3;i++){const b=a+i/3*TAU;ctx.lineTo(x+Math.cos(b)*r*1.3,y+Math.sin(b)*r*1.3)}}
 else if(sh===4){ctx.ellipse(x,y,r*1.8,r*.7,a,0,TAU)}
 else{ctx.arc(x,y,r,0,TAU);ctx.moveTo(x+r*.5,y);ctx.arc(x,y,r*.5,0,TAU,true)}
 ctx.closePath();ctx.fill()}
function drawPlayer(p){
 if(p.down){ctx.globalAlpha=.35;drawAv(ctx,p.role.L,p.x,p.y,1.15,0,p.face,run.t);ctx.globalAlpha=1;ctx.fillStyle='#ff5f56';ctx.font='bold 10px ui-monospace,monospace';ctx.textAlign='center';ctx.fillText('OFFLINE',p.x,p.y-34);return}
 const col=PCOL[p.i];
 ctx.strokeStyle=col;ctx.globalAlpha=.6;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(p.x,p.y+16,15,5,0,0,TAU);ctx.stroke();ctx.globalAlpha=1;
 if(p.inv>0&&Math.sin(run.t*40)>0)ctx.globalAlpha=.5;
 drawAv(ctx,p.role.L,p.x,p.y,1.15,p.walk,p.face,run.t);
 if(p.hitT>0){ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,80,80,.35)';ctx.beginPath();ctx.arc(p.x,p.y-6,18,0,TAU);ctx.fill();ctx.globalCompositeOperation='source-over'}
 ctx.globalAlpha=1;
 if(run.np>1){ctx.font='bold 11px ui-monospace,monospace';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#0b0d12';ctx.fillText('P'+(p.i+1),p.x+1,p.y-40);ctx.fillStyle=col;ctx.fillText('P'+(p.i+1),p.x,p.y-41)}
 else if(Math.sin(run.t*7)>0){ctx.fillStyle='#f3f99d';ctx.fillRect(p.x-1,p.y-46,2,10)}
 // Waffen-Icons im Orbit
 const n=p.weapons.length;p.weapons.forEach((w,i)=>{if(WD[w.id].k==='orbit')return;const a=i/n*TAU+run.t*.8,x=p.x+Math.cos(a)*26,y=p.y-4+Math.sin(a)*26;ctx.drawImage(iconC(w.id,w.tier),x-8,y-8,16,16)});
 for(const k of p.dk||[]){E_(k.x,k.y+8,7,2.5,'rgba(0,0,0,.35)');E_(k.x,k.y+1,7.5,6,'#ffd23f');ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(k.x+3,k.y-5,4.5,0,TAU);ctx.fill();ctx.fillStyle='#ff9f43';ctx.fillRect(k.x+6.5,k.y-5,4.5,2.6);ctx.fillStyle='#0b0d12';ctx.fillRect(k.x+4,k.y-7,1.6,1.6)}
}
function bar(x,y,w,h,f,col,label,al){ctx.fillStyle='rgba(8,9,13,.8)';ctx.beginPath();ctx.roundRect(x-2,y-2,w+4,h+4,4);ctx.fill();ctx.fillStyle='#2a2e3b';ctx.fillRect(x,y,w,h);
 const gr=ctx.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,LT(col));gr.addColorStop(1,col);ctx.fillStyle=gr;ctx.fillRect(x,y,w*clamp(f,0,1),h);
 if(label){ctx.fillStyle='#fff';ctx.font='bold 11px ui-monospace,Menlo,monospace';ctx.textAlign=al||'left';ctx.textBaseline='middle';ctx.fillText(label,al==='right'?x+w-6:x+6,y+h/2+1)}}
function draw(){
 ctx.setTransform(sc*dpr,0,0,sc*dpr,0,0);
 const sk=RM.matches?0:shake,sx=sk?(R()-.5)*sk:0,sy=sk?(R()-.5)*sk:0;ctx.translate(sx,sy);
 ctx.drawImage(bgc,0,0,W,H);
 if(!run||!PL.length){for(const e of demo)drawE(e);ctx.setTransform(sc*dpr,0,0,sc*dpr,0,0);ctx.drawImage(vig,0,0,W,H);return}
 for(const p of PL){if(p.down)continue;const row=clamp(Math.floor(p.y/20),0,Math.ceil(H/20)-1);ctx.fillStyle='rgba(255,255,255,.03)';ctx.fillRect(GUT,row*20,W-GUT,20);ctx.fillStyle=PCOL[p.i];ctx.font='12px ui-monospace,Menlo,monospace';ctx.textAlign='right';ctx.textBaseline='middle';ctx.fillText(String(row+1),GUT-8,row*20+10)}
 for(const d of DEC){const al=Math.min(1,d.life/d.max*2)*.5;ctx.globalAlpha=al;ctx.fillStyle=DK(d.col);ctx.beginPath();ctx.ellipse(d.x,d.y+2,d.r,d.r*.55,d.rot,0,TAU);ctx.fill();for(let i=0;i<d.n;i++){const a=d.rot+i*2.4;ctx.beginPath();ctx.arc(d.x+Math.cos(a)*d.r*1.3,d.y+Math.sin(a)*d.r*.8,d.r*.18,0,TAU);ctx.fill()}}ctx.globalAlpha=1;
 for(const z of ZN){const f=Math.min(1,z.life/.4,(z.max-z.life)/.2+.2);ctx.globalAlpha=.16*f;ctx.fillStyle=z.col;ctx.beginPath();ctx.arc(z.x,z.y,z.r,0,TAU);ctx.fill();ctx.globalAlpha=.6*f;ctx.strokeStyle=z.col;ctx.lineWidth=2;ctx.setLineDash([8,6]);ctx.lineDashOffset=-run.t*30;ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}
 for(const p of PL){if(p.down)continue;for(const w of p.weapons){const d=WD[w.id];if(d.k!=='aura')continue;const r=d.rng*rngM(p)*(1+.1*w.tier);ctx.fillStyle=d.col+'0d';ctx.strokeStyle=d.col+'44';ctx.setLineDash([4,6]);ctx.lineDashOffset=run.t*20;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(p.x,p.y,r,0,TAU);ctx.fill();ctx.stroke();ctx.setLineDash([])}}
 for(const g2 of TG){const f=g2.t/g2.max,big=BOSS[g2.type]?2.4:1,s=9*big*(1+.25*Math.sin(g2.t*20));ctx.strokeStyle=`rgba(255,95,86,${.4+.5*(1-f)})`;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(g2.x-s,g2.y-s);ctx.lineTo(g2.x+s,g2.y+s);ctx.moveTo(g2.x+s,g2.y-s);ctx.lineTo(g2.x-s,g2.y+s);ctx.stroke();ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(g2.x,g2.y,s*1.6*(1-f)+4,0,TAU);ctx.stroke()}
 for(const m of MN){const bl=m.arm<=0&&Math.sin(run.t*10+m.x)>0;E_(m.x,m.y+4,8,3,'rgba(0,0,0,.35)');E_(m.x,m.y,8,6,'#2a2d38');ctx.strokeStyle=m.col;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(m.x,m.y,8,6,0,0,TAU);ctx.stroke();E_(m.x,m.y-1,2.5,2.5,bl?'#ff5f56':'#55596a')}
 ctx.globalCompositeOperation='lighter';
 for(const d of DR){const s=3.5+Math.min(4,d.v*.6),bob=Math.sin(d.t*4)*2;ctx.fillStyle='rgba(90,247,142,.18)';ctx.beginPath();ctx.arc(d.x,d.y+bob,s*2.2,0,TAU);ctx.fill()}
 ctx.globalCompositeOperation='source-over';
 for(const d of DR){const s=3.5+Math.min(4,d.v*.6),bob=Math.sin(d.t*4)*2;ctx.save();ctx.translate(d.x,d.y+bob);ctx.rotate(Math.PI/4);ctx.fillStyle='#2fb866';ctx.fillRect(-s,-s,s*2,s*2);ctx.fillStyle='#5af78e';ctx.fillRect(-s,-s,s*1.6,s*1.6);ctx.fillStyle='#e6fff0';ctx.fillRect(-s,-s,s*.8,s*.5);ctx.restore()}
 const ents=[...E.map(e=>({y:e.y,e})),...PL.map(p=>({y:p.y,p}))].sort((a,b)=>a.y-b.y);
 for(const o of ents){if(o.e)drawE(o.e);else drawPlayer(o.p)}
 for(const p of PL)for(const w of p.weapons){if(!w.bl||p.down)continue;const d=WD[w.id],sz=(d.o.size||6)+2;for(const b of w.bl){ctx.globalCompositeOperation='lighter';ctx.fillStyle=d.col+'40';ctx.beginPath();ctx.arc(b.x,b.y,sz*1.8,0,TAU);ctx.fill();ctx.globalCompositeOperation='source-over';ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.a+1.57);ctx.drawImage(iconC(w.id,w.tier),-sz*1.3,-sz*1.3,sz*2.6,sz*2.6);ctx.restore()}}
 ctx.globalCompositeOperation='lighter';
 for(const b of B){const a=Math.atan2(b.vy,b.vx);ctx.strokeStyle=b.col+'66';ctx.lineWidth=b.r*1.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(b.x-b.vx*.035,b.y-b.vy*.035);ctx.lineTo(b.x,b.y);ctx.stroke();ctx.fillStyle=b.col+'40';ctx.beginPath();ctx.arc(b.x,b.y,b.r*2.4,0,TAU);ctx.fill()}
 ctx.globalCompositeOperation='source-over';
 for(const b of B){const a=Math.atan2(b.vy,b.vx);if(b.exp){ctx.fillStyle='rgba(200,200,200,.35)';for(let k=1;k<5;k++){ctx.beginPath();ctx.arc(b.x-b.vx*.012*k,b.y-b.vy*.012*k,3+k*1.5,0,TAU);ctx.fill()}E_(b.x,b.y,8,7.5,'#e8322c');E_(b.x-2.5,b.y-3,2.5,1.6,'rgba(255,255,255,.6)');ctx.fillStyle='#3d8b37';ctx.beginPath();ctx.moveTo(b.x,b.y-7);ctx.lineTo(b.x-5,b.y-10);ctx.lineTo(b.x,b.y-8.5);ctx.lineTo(b.x+5,b.y-10);ctx.closePath();ctx.fill();continue}
  if(b.boom){ctx.save();ctx.translate(b.x,b.y);ctx.rotate(b.age*14);ctx.fillStyle=b.col;ctx.beginPath();ctx.moveTo(-b.r,-b.r);ctx.lineTo(b.r*1.2,0);ctx.lineTo(-b.r,b.r);ctx.lineTo(-b.r*.3,0);ctx.closePath();ctx.fill();ctx.strokeStyle='#0b0d12';ctx.lineWidth=1.5;ctx.stroke();ctx.restore();continue}
  ctx.fillStyle=b.col;shape(b.sh,b.x,b.y,b.r,a);ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(b.x,b.y,b.r*.42,0,TAU);ctx.fill()}
 for(const c of BL){const f=c.t/c.dur,x=c.x0+(c.x1-c.x0)*f,y=c.y0+(c.y1-c.y0)*f-Math.sin(f*Math.PI)*70;E_(c.x1,c.y1,c.rad*.6*f,c.rad*.22*f,c.col+'33');ctx.save();ctx.translate(x,y);ctx.rotate(f*8);ctx.drawImage(iconC(c.id,c.tier),-10,-10,20,20);ctx.restore()}
 for(const b of EB){ctx.globalCompositeOperation='lighter';ctx.fillStyle='rgba(255,95,86,.35)';ctx.beginPath();ctx.arc(b.x,b.y,b.r+5,0,TAU);ctx.fill();ctx.globalCompositeOperation='source-over';ctx.fillStyle='#ff5f56';ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,TAU);ctx.fill();ctx.fillStyle='#ffe0de';ctx.beginPath();ctx.arc(b.x,b.y,b.r*.45,0,TAU);ctx.fill()}
 for(const f of FX){const al=f.life/f.max;ctx.globalAlpha=al;
  if(f.k==='p'){if(f.add)ctx.globalCompositeOperation='lighter';ctx.fillStyle=f.col;ctx.fillRect(f.x-f.sz/2,f.y-f.sz/2,f.sz,f.sz);ctx.globalCompositeOperation='source-over'}
  else if(f.k==='t'){const sz=f.size*(1+.4*Math.max(0,al-.75)*4);ctx.font=`900 ${sz|0}px ui-monospace,Menlo,monospace`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=3;ctx.strokeStyle='#0b0d12';ctx.strokeText(f.s,f.x,f.y);ctx.fillStyle=f.col;ctx.fillText(f.s,f.x,f.y)}
  else if(f.k==='ring'){ctx.strokeStyle=f.col;ctx.lineWidth=3*al;ctx.beginPath();ctx.arc(f.x,f.y,f.r*(1.05-.25*al),0,TAU);ctx.stroke()}
  else if(f.k==='flash'){ctx.globalCompositeOperation='lighter';ctx.fillStyle=f.col;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,TAU);ctx.fill();ctx.globalCompositeOperation='source-over'}
  else if(f.k==='beam'){ctx.globalCompositeOperation='lighter';ctx.strokeStyle=f.col;ctx.lineCap='round';ctx.lineWidth=f.w*2.2*al;ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x2,f.y2);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=f.w*.5*al;ctx.stroke();ctx.globalCompositeOperation='source-over'}
  else if(f.k==='bolt'){ctx.globalCompositeOperation='lighter';ctx.strokeStyle=f.col;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(f.x,f.y);const n=6;for(let i=1;i<n;i++){const q=i/n;ctx.lineTo(f.x+(f.x2-f.x)*q+(R()-.5)*14,f.y+(f.y2-f.y)*q+(R()-.5)*14)}ctx.lineTo(f.x2,f.y2);ctx.stroke();ctx.strokeStyle='#fff';ctx.lineWidth=1;ctx.stroke();ctx.globalCompositeOperation='source-over'}
  else if(f.k==='line'){ctx.strokeStyle=f.col;ctx.lineWidth=2;ctx.setLineDash([6,5]);ctx.beginPath();ctx.moveTo(f.x,f.y);ctx.lineTo(f.x2,f.y2);ctx.stroke();ctx.setLineDash([])}}
 ctx.globalAlpha=1;
 if(joy.on){ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(joy.ox,joy.oy,44,0,TAU);ctx.stroke();ctx.fillStyle='rgba(255,255,255,.28)';ctx.beginPath();ctx.arc(joy.ox+joy.dx*44,joy.oy+joy.dy*44,18,0,TAU);ctx.fill()}
 ctx.setTransform(sc*dpr,0,0,sc*dpr,0,0);ctx.drawImage(vig,0,0,W,H);
 const low=PL.some(p=>!p.down&&p.hp/maxHp(p)<.3);if(low){ctx.globalAlpha=.25+.15*Math.sin(run.t*6);const gr=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.4,W/2,H/2,Math.max(W,H)*.7);gr.addColorStop(0,'rgba(255,0,0,0)');gr.addColorStop(1,'rgba(255,40,40,.8)');ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1}
 hud();
}
function pPanel(p,x,y,right){
 const w=236,h=p.weapons.length?74:54,X=right?x-w:x;
 ctx.fillStyle='rgba(11,13,18,.72)';ctx.beginPath();ctx.roundRect(X,y,w,h,8);ctx.fill();ctx.strokeStyle=PCOL[p.i]+'66';ctx.lineWidth=1;ctx.stroke();
 ctx.fillStyle='#1b1e27';ctx.beginPath();ctx.roundRect(X+6,y+6,42,42,6);ctx.fill();
 ctx.save();ctx.beginPath();ctx.roundRect(X+6,y+6,42,42,6);ctx.clip();drawAv(ctx,p.role.L,X+27,y+38,1.35,0,1,run.t);ctx.restore();
 if(p.down){ctx.fillStyle='rgba(255,95,86,.6)';ctx.fillRect(X+6,y+6,42,42)}
 const mh=maxHp(p);bar(X+56,y+9,w-64,15,p.hp/mh,'#ff5f56',`${Math.ceil(p.hp)}/${mh}`);
 ctx.fillStyle=PCOL[p.i];ctx.font='bold 11px ui-monospace,Menlo,monospace';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText((run.np>1?`P${p.i+1} · `:'')+p.role.n,X+56,y+38,w-64);
 p.weapons.forEach((wp,i)=>{if(i<11)ctx.drawImage(iconC(wp.id,wp.tier),X+8+i*20,y+53,18,18)});
}
function hud(){
 const top=10,cx=W<800?W-16:(W+GUT)/2,al=W<800?'right':'center';
 pPanel(PL[0],GUT+8,top,false);
 if(PL[1])pPanel(PL[1],W-8,W<800?top+(PL[0].weapons.length?84:64):top,true);
 if(PL[2])pPanel(PL[2],GUT+8,H-86,false);
 if(PL[3])pPanel(PL[3],W-8,H-86,true);
 const ty0=W<800&&PL[1]?top+(PL[0].weapons.length?84:64)+(PL[1].weapons.length?84:64)+26:top;
 ctx.textAlign=al;ctx.textBaseline='middle';ctx.fillStyle='#8a91a8';ctx.font='bold 12px ui-monospace,Menlo,monospace';
 const bx=W<800?cx:(PL[1]?cx:cx);
 if(!(W<800&&PL[1])){ctx.fillText(`SPRINT ${run.wave}/20`,bx,ty0+6);
 ctx.font='900 32px ui-monospace,Menlo,monospace';ctx.fillStyle=run.ot||run.wave===20?'#ff2a4d':run.timer<=5?'#ff5f56':'#dde3ee';ctx.fillText(run.ot?`NOCH ${E.length+TG.length} BUGS`:run.wave===20?'RELEASE':String(Math.ceil(run.timer)),bx,ty0+32)}
 else{ctx.font='900 18px ui-monospace,Menlo,monospace';ctx.fillStyle='#dde3ee';ctx.fillText(`S${run.wave} · ${run.ot?'noch '+E.length+' Bugs':run.wave===20?'RELEASE':Math.ceil(run.timer)}`,bx,ty0)}
 const xw=150,xx=al==='right'?bx-xw:bx-xw/2,xy=W<800&&PL[1]?ty0+14:ty0+52;
 bar(xx,xy,xw,7,run.xp/need(),'#57c7ff');
 ctx.font='bold 12px ui-monospace,Menlo,monospace';ctx.textAlign=al;ctx.fillStyle='#57c7ff';ctx.fillText(`Lvl ${run.lvl}`,al==='right'?bx:bx-30,xy+19);
 ctx.fillStyle='#5af78e';ctx.fillText(`◆ ${run.commits}`,al==='right'?bx-60:bx+34,xy+19);
 const bo=E.find(e=>e.boss);let ty=xy+40;
 if(bo){const bw=Math.min(380,W-GUT-40),bxx=(W+GUT)/2-bw/2;bar(bxx,ty,bw,12,bo.hp/bo.max,bo.col);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='bold 12px ui-monospace,Menlo,monospace';ctx.fillText(bo.n,(W+GUT)/2,ty+24);ty+=42}
 const st=PL.find(p=>p.standT>0);if(st){ctx.textAlign='center';ctx.fillStyle='#f3f99d';ctx.font='bold 15px ui-monospace,Menlo,monospace';ctx.fillText(`Daily Standup … noch ${Math.ceil(st.standT)} s`,(W+GUT)/2,ty);ty+=24}
 ctx.font='13px ui-monospace,Menlo,monospace';ctx.textAlign='center';
 run.toasts.slice(-3).forEach((t,i)=>{const w=Math.min(W-GUT-20,ctx.measureText(t.s).width+24),y=ty+i*26,x=(W+GUT)/2;ctx.globalAlpha=Math.min(1,t.life);ctx.fillStyle='rgba(13,15,20,.88)';ctx.beginPath();ctx.roundRect(x-w/2,y-11,w,23,6);ctx.fill();ctx.fillStyle=t.s.startsWith('Freigeschaltet')?'#5af78e':'#ffb86c';ctx.fillText(t.s,x,y+1,W-GUT-30);ctx.globalAlpha=1});
}
