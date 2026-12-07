/* ================= ICONS & AVATARE ================= */
const CC={};
function rgbOf(s){if(s[0]==='#')return[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));return s.match(/\d+/g).slice(0,3).map(Number)}
function mix(h,t,a){const k=h+t+a;if(CC[k])return CC[k];const A=rgbOf(h),Bc=rgbOf(t);const c=A.map((v,i)=>Math.round(v*(1-a)+Bc[i]*a));return CC[k]=`rgb(${c})`}
const LT=c=>mix(c,'#ffffff',.45),DK=c=>mix(c,'#000000',.45);
let g=null;const OL='#0b0d12';
function pth(f,o){g.beginPath();f();if(o!==0){g.lineWidth=o||3;g.strokeStyle=OL;g.lineJoin='round';g.lineCap='round'}}
function rr(x,y,w,h,r,c,o){pth(()=>g.roundRect(x,y,w,h,r));g.fillStyle=c;g.fill();if(o!==0)g.stroke()}
function ci(x,y,r,c,o){pth(()=>g.arc(x,y,r,0,TAU));g.fillStyle=c;g.fill();if(o!==0)g.stroke()}
function el(x,y,rx,ry,c,o,rot){pth(()=>g.ellipse(x,y,rx,ry,rot||0,0,TAU));g.fillStyle=c;g.fill();if(o!==0)g.stroke()}
function pl(pts,c,o){pth(()=>{g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.closePath()});g.fillStyle=c;g.fill();if(o!==0)g.stroke()}
function ln(pts,c,w){g.beginPath();g.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);g.strokeStyle=c;g.lineWidth=w||3;g.lineCap='round';g.lineJoin='round';g.stroke()}
function tx(s,x,y,sz,c,al){g.font=`900 ${sz}px ui-monospace,Menlo,Consolas,monospace`;g.textAlign=al||'center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle=OL;g.strokeText(s,x,y);g.fillStyle=c;g.fillText(s,x,y)}
function arcS(x,y,r,a0,a1,c,w){g.beginPath();g.arc(x,y,r,a0,a1);g.strokeStyle=c;g.lineWidth=w||3;g.lineCap='round';g.stroke()}

/* Glyphen im 64er-Raster, c = Hauptfarbe */
const GL={
 bug:c=>{ln([20,22,12,14,],OL,3);ln([44,22,52,14],OL,3);for(const y of[30,38,46]){ln([18,y,8,y+4],OL,3);ln([46,y,56,y+4],OL,3)}el(32,40,14,16,c);ln([32,26,32,55],OL,2.5);ci(32,22,9,DK(c));ci(28,20,2.5,'#fff',0);ci(36,20,2.5,'#fff',0)},
 term:c=>{rr(8,12,48,38,6,'#1b1e27');rr(8,12,48,9,[6,6,0,0],c);ci(14,16.5,2,'#ff5f56',0);ci(20,16.5,2,'#f3f99d',0);tx('>_',22,35,16,c,'center')},
 target:c=>{ci(32,32,22,'#f4f4f4');ci(32,32,15,c);ci(32,32,8,'#f4f4f4');ci(32,32,4,'#ff2a4d',0);ln([32,4,32,14],OL,3);ln([32,50,32,60],OL,3);ln([4,32,14,32],OL,3);ln([50,32,60,32],OL,3)},
 arrowR:c=>{pl([8,26,34,26,34,14,56,32,34,50,34,38,8,38],c)},
 arrowD:c=>{pl([26,6,38,6,38,30,50,30,32,54,14,30,26,30],c)},
 arrowUp:c=>{pl([26,56,38,56,38,32,50,32,32,8,14,32,26,32],c);ln([16,58,48,58],OL,3)},
 arrowBack:c=>{arcS(34,34,16,-2.6,1.9,OL,11);arcS(34,34,16,-2.6,1.9,c,6);pl([6,20,22,8,24,26],c)},
 eye:c=>{el(32,32,25,15,'#f4f4f4');ci(32,32,10,c);ci(32,32,4.5,OL,0);ci(35,29,2,'#fff',0)},
 doc:c=>{pl([14,6,40,6,52,18,52,58,14,58],'#eef1f6');pl([40,6,40,18,52,18],'#c9ced8');for(let y=26;y<=48;y+=7)ln([20,y,46-(y%3)*3,y],c,3.5)},
 cloud:c=>{pth(()=>{g.arc(22,36,11,Math.PI*.5,Math.PI*1.5);g.arc(32,24,13,Math.PI,0);g.arc(44,34,10,Math.PI*1.4,Math.PI*.5);g.closePath()});g.fillStyle=c;g.fill();g.stroke();el(28,24,6,3,'rgba(255,255,255,.45)',0)},
 mine:c=>{ci(32,36,19,'#2a2d38');el(26,30,6,4,'rgba(255,255,255,.25)',0,-.6);rr(27,12,10,7,2,'#55596a');ln([32,12,38,5],'#c8865a',3);ci(40,4,3.5,c,0);ci(40,4,1.5,'#fff',0)},
 flame:c=>{pth(()=>{g.moveTo(32,6);g.bezierCurveTo(48,22,54,34,46,48);g.bezierCurveTo(40,58,24,58,18,48);g.bezierCurveTo(12,36,22,28,24,18);g.bezierCurveTo(28,26,30,26,32,6)});g.fillStyle=c;g.fill();g.stroke();pth(()=>{g.moveTo(32,30);g.bezierCurveTo(40,38,42,46,36,52);g.lineTo(28,52);g.bezierCurveTo(24,46,28,38,32,30)},0);g.fillStyle='#fff4b0';g.fill()},
 clock:c=>{ci(32,32,24,'#f4f4f4');ci(32,32,24,'rgba(0,0,0,0)');for(let i=0;i<12;i++){const a=i/12*TAU;ln([32+Math.cos(a)*18,32+Math.sin(a)*18,32+Math.cos(a)*21,32+Math.sin(a)*21],c,2.5)}ln([32,32,32,16],OL,3.5);ln([32,32,44,36],c,3.5);ci(32,32,3,OL,0)},
 check:c=>{ci(32,32,24,c);ln([20,33,29,42,45,22],OL,9);ln([20,33,29,42,45,22],'#fff',5)},
 box:c=>{pl([32,8,54,19,54,45,32,56,10,45,10,19],c);pl([32,8,54,19,32,30,10,19],LT(c));pl([32,30,54,19,54,45,32,56],DK(c))},
 camera:c=>{rr(8,20,48,32,6,'#2a2d38');rr(22,13,16,9,3,'#2a2d38');ci(32,36,12,c);ci(32,36,6,'#1b1e27');ci(30,34,2,'#fff',0);ci(48,26,2.5,'#ff5f56',0)},
 smoke:c=>{ci(22,40,11,'#8a91a8');ci(36,34,13,'#a5abbd');ci(44,44,9,'#8a91a8');ci(30,22,8,'#c3c8d6');ln([18,56,46,56],c,4)},
 gear:c=>{g.save();g.translate(32,32);pth(()=>{for(let i=0;i<16;i++){const a=i/16*TAU,r=i%2?24:18;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath()});g.fillStyle=c;g.fill();g.stroke();g.restore();ci(32,32,8,'#1b1e27')},
 dice:c=>{rr(10,10,44,44,9,'#f4f4f4');for(const [x,y] of[[21,21],[43,21],[32,32],[21,43],[43,43]])ci(x,y,4,c,0)},
 flask:c=>{pl([26,6,38,6,38,24,54,54,10,54,26,24],'#eef1f6');pl([18,40,46,40,54,54,10,54],c,0);ln([26,6,38,6],OL,3);ci(28,46,2.5,'#fff',0);ci(36,49,2,'#fff',0)},
 boomerang:c=>{pl([10,48,30,12,40,12,26,40,54,40,50,50],c);ln([30,16,22,40],LT(c),2)},
 chart:c=>{rr(8,8,48,48,5,'#1b1e27');ln([14,46,26,34,34,40,50,16],c,5);ln([14,50,52,50],'#55596a',2)},
 shield:c=>{pl([32,6,54,14,52,36,32,58,12,36,10,14],c);pl([32,6,54,14,52,36,32,58],DK(c),0);ln([32,6,54,14,52,36,32,58,12,36,10,14,32,6],OL,3)},
 magnifier:c=>{ln([40,40,56,56],OL,10);ln([40,40,55,55],'#8b5a2b',6);ci(28,28,18,'#cfefff');ci(28,28,18,'rgba(0,0,0,0)');arcS(28,28,13,-2.8,-1.6,'#fff',3);ci(28,28,20,'rgba(0,0,0,0)',0);g.strokeStyle=c;g.lineWidth=5;g.beginPath();g.arc(28,28,18,0,TAU);g.stroke()},
 brush:c=>{ln([46,8,30,34],OL,9);ln([46,8,30,34],'#c8865a',5);rr(22,32,14,8,2,'#c9ced8',3);pl([22,40,36,40,38,56,18,56],c)},
 ruler:c=>{g.save();g.translate(32,32);g.rotate(-.6);rr(-28,-9,56,18,3,c);for(let i=-22;i<=22;i+=7)ln([i,-9,i,i%2?-2:1],OL,2);g.restore()},
 braces:c=>{tx('{ }',32,33,36,c)},
 radar:c=>{ci(32,32,24,'#123b2a');arcS(32,32,16,0,TAU,'#2f7a52',2);arcS(32,32,8,0,TAU,'#2f7a52',2);pth(()=>{g.moveTo(32,32);g.arc(32,32,23,-1.2,-.3);g.closePath()},0);g.fillStyle=c;g.globalAlpha=.7;g.fill();g.globalAlpha=1;ci(44,24,3,'#ff5f56',0)},
 warn:c=>{pl([32,6,58,54,6,54],c);rr(29,20,6,20,3,OL,0);ci(32,46,3.5,OL,0)},
 lock:c=>{arcS(32,26,12,Math.PI,0,OL,10);arcS(32,26,12,Math.PI,0,'#c9ced8',5);rr(14,26,36,30,6,c);ci(32,38,4,OL,0);rr(30,38,4,9,2,OL,0)},
 key:c=>{ci(20,24,13,c);ci(20,24,5,'#1b1e27');ln([28,32,54,58],OL,9);ln([28,32,54,58],c,5);ln([44,48,50,42],OL,6);ln([50,54,56,48],OL,6)},
 disk:c=>{rr(8,8,48,48,5,c);rr(18,8,28,16,2,'#e9edf2');rr(36,10,6,11,1,OL,0);rr(16,34,32,18,3,'#eef1f6')},
 wrench:c=>{g.save();g.translate(32,32);g.rotate(.8);rr(-5,-6,10,34,4,c);ci(0,-14,12,c);rr(-5,-30,10,14,1,'#1b1e27',0);g.restore()},
 wheel:c=>{ci(32,32,22,c);ci(32,32,9,'#fff');for(let i=0;i<7;i++){const a=i/7*TAU-1.57;ln([32+Math.cos(a)*10,32+Math.sin(a)*10,32+Math.cos(a)*19,32+Math.sin(a)*19],'#fff',4)}},
 scale:c=>{ln([32,10,32,54],OL,4);ln([12,20,52,20],OL,4);ln([12,20,6,38],OL,2);ln([12,20,18,38],OL,2);ln([52,20,46,38],OL,2);ln([52,20,58,38],OL,2);el(12,40,9,4,c);el(52,40,9,4,c);rr(22,52,20,6,2,c)},
 flag:c=>{ln([14,6,14,58],OL,5);ln([14,6,14,58],'#c9ced8',3);pl([15,8,52,16,15,34],c)},
 bird:c=>{el(30,36,18,13,c);ci(44,22,9,c);pl([52,20,60,24,52,27],'#ff9f43');ci(46,20,2,OL,0);pl([16,32,30,30,22,46],DK(c))},
 beam:c=>{rr(6,24,34,16,4,'#55596a');rr(14,36,10,14,2,'#3a3e4d');rr(38,27,10,10,2,'#8a91a8');ln([48,32,62,32],c,7);ln([48,32,62,32],'#fff',2)},
 pen:c=>{g.save();g.translate(32,32);g.rotate(.8);rr(-6,-26,12,40,3,c);pl([-6,14,6,14,0,28],'#f2c48d');pl([-2,22,2,22,0,28],OL,0);rr(-6,-26,12,8,2,'#ff6ac1');g.restore()},
 scissors:c=>{ln([20,8,42,46],'#c9ced8',6);ln([44,8,22,46],'#c9ced8',6);ln([20,8,42,46],OL,2);ln([44,8,22,46],OL,2);ci(18,50,8,c);ci(46,50,8,c);ci(18,50,3,'#1b1e27',0);ci(46,50,3,'#1b1e27',0)},
 trash:c=>{rr(14,18,36,38,4,c);rr(10,12,44,7,2,'#c9ced8');rr(26,6,12,6,2,'#c9ced8');for(const x of[24,32,40])ln([x,26,x,48],DK(c),3)},
 blocks:c=>{rr(8,34,22,22,3,c);rr(34,34,22,22,3,LT(c));rr(21,10,22,22,3,DK(c))},
 leaf:c=>{pth(()=>{g.moveTo(10,54);g.quadraticCurveTo(8,12,54,10);g.quadraticCurveTo(52,52,10,54)});g.fillStyle='#5af78e';g.fill();g.stroke();ln([12,52,44,20],c,3)},
 hammer:c=>{g.save();g.translate(32,32);g.rotate(-.7);rr(-4,-6,8,34,3,'#c8865a');rr(-18,-20,36,14,3,c);g.restore()},
 hexes:c=>{const hx=(x,y,cc)=>{const p=[];for(let i=0;i<6;i++){const a=i/6*TAU;p.push(x+Math.cos(a)*11,y+Math.sin(a)*11)}pl(p,cc)};hx(20,22,c);hx(42,22,LT(c));hx(31,42,DK(c))},
 coin:c=>{el(32,36,22,20,DK('#ffd23f'));el(32,32,22,20,'#ffd23f');tx('$',32,33,24,c)},
 cherry:c=>{ln([22,42,34,12,44,38],'#3d8b37',3);el(36,12,8,4,'#5af78e',3,-.5);ci(20,44,11,'#e0303d');ci(44,42,11,'#e0303d');ci(17,40,3,'#fff',0);ci(41,38,3,'#fff',0)},
 branch:c=>{ln([20,10,20,54],c,5);ln([20,40,44,26,44,16],c,5);ci(20,10,6,'#1b1e27');ci(20,54,6,'#1b1e27');ci(44,14,6,'#1b1e27');g.strokeStyle=c;g.lineWidth=3;for(const [x,y] of[[20,10],[20,54],[44,14]]){g.beginPath();g.arc(x,y,6,0,TAU);g.stroke()}},
 merge:c=>{ln([16,10,16,30,32,44,32,56],c,5);ln([48,10,48,30,32,44],c,5);for(const [x,y] of[[16,10],[48,10],[32,56]])ci(x,y,6,'#1b1e27')},
 mug:c=>{arcS(46,34,9,-1.4,1.4,OL,8);arcS(46,34,9,-1.4,1.4,'#f4f1ea',4);rr(12,18,32,36,6,'#f4f1ea');rr(12,18,32,8,[6,6,0,0],'#6b3e1f',0);rr(16,34,24,8,2,c,0);ln([20,12,22,6],'#c9ced8',2);ln([30,12,32,4],'#c9ced8',2)},
 bean:c=>{el(24,32,12,18,'#6b3e1f',3,.4);arcS(24,32,10,-1.2,1.2,'#3a2012',3);el(42,36,10,15,'#7a4a2a',3,-.3);ln([42,24,40,48],'#3a2012',2.5)},
 stapler:c=>{rr(8,40,48,12,3,'#3a3e4d');pl([10,40,50,26,56,30,56,40],c);rr(10,34,6,8,2,'#8a91a8')},
 can:c=>{rr(18,8,28,48,6,c);rr(18,8,28,6,[6,6,0,0],'#c9ced8');rr(18,50,28,6,[0,0,6,6],'#c9ced8');ln([24,24,40,40],'#fff',4);ln([40,24,24,40],'#fff',4)},
 pot:c=>{el(32,40,22,16,c);rr(18,18,28,10,4,DK(c));ln([10,36,4,30],OL,4);ln([54,36,60,30],OL,4);el(28,36,6,3,'rgba(255,255,255,.35)',0)},
 bottle:c=>{rr(20,16,24,42,7,c);rr(24,6,16,12,3,'#c9ced8');rr(20,30,24,10,0,DK(c),0)},
 cable:c=>{ln([8,50,20,30,38,44,48,20],OL,8);ln([8,50,20,30,38,44,48,20],c,4);rr(42,6,14,16,3,'#c9ced8');rr(45,2,8,6,1,'#8a91a8')},
 filter:c=>{pl([8,12,56,12,38,50,26,50],'#f4f1ea');pl([14,20,50,20,40,40,24,40],c,0);ln([8,12,56,12],OL,3)},
 chair:c=>{rr(18,6,28,26,6,c);rr(14,30,36,8,3,DK(c));ln([32,38,32,48],OL,5);ln([16,54,48,54],OL,4);ci(16,56,3,'#55596a');ci(48,56,3,'#55596a');ci(32,56,3,'#55596a')},
 machine:c=>{rr(10,6,44,52,5,'#3a3e4d');rr(16,12,32,10,2,c);ci(22,30,3,'#5af78e',0);ci(32,30,3,'#ff5f56',0);rr(22,40,20,14,2,'#1b1e27');rr(26,44,12,10,2,'#f4f1ea')},
 wall:c=>{for(let r=0;r<4;r++)for(let i=0;i<3;i++)rr(6+i*18-(r%2?9:0)+(r%2&&i===0?9:0),10+r*11,(r%2&&i===0)?8:16,10,1,i%2?c:DK(c),2);ln([22,4,26,10],'#ff9f43',3)},
 phone:c=>{rr(18,6,28,52,6,'#2a2d38');rr(21,12,22,36,2,c);ci(32,53,2.5,'#8a91a8',0)},
 grid:c=>{for(let y=0;y<3;y++)for(let x=0;x<3;x++)rr(8+x*17,8+y*17,15,15,2,(x+y)%3?'#eef1f6':c,2);ln([40,40,50,52],'#5af78e',4)},
 gauge:c=>{arcS(32,40,24,Math.PI,0,OL,12);arcS(32,40,24,Math.PI,Math.PI*1.4,'#5af78e',8);arcS(32,40,24,Math.PI*1.4,Math.PI*1.75,'#f3f99d',8);arcS(32,40,24,Math.PI*1.75,TAU,'#ff5f56',8);ln([32,40,46,22],c,4);ci(32,40,5,OL,0)},
 sword:c=>{g.save();g.translate(32,32);g.rotate(.78);pl([-4,-28,4,-28,4,10,-4,10],'#dfe6ee');pl([-4,-28,0,-34,4,-28],'#dfe6ee');rr(-12,10,24,6,2,c);rr(-3,16,6,12,2,'#8b5a2b');g.restore()},
 cursor:c=>{pl([18,6,18,48,28,38,36,56,42,53,34,36,48,36],c);rr(40,10,4,20,1,'#f3f99d',0)},
 robot:c=>{ln([32,4,32,12],OL,3);ci(32,4,3,'#ff5f56',0);rr(12,12,40,32,8,c);rr(18,20,28,14,5,'#1b1e27');ci(26,27,3.5,'#5af78e',0);ci(38,27,3.5,'#5af78e',0);rr(20,46,24,12,3,DK(c))},
 chat:c=>{pl([8,10,56,10,56,42,28,42,16,54,18,42,8,42],c);for(const x of[22,32,42])ci(x,26,3.5,'#1b1e27',0)},
 net:c=>{const N=[[12,16],[12,48],[32,10],[32,32],[32,54],[52,22],[52,42]];for(const [a,b] of[[0,2],[0,3],[1,3],[1,4],[2,5],[3,5],[3,6],[4,6],[0,4]])ln([N[a][0],N[a][1],N[b][0],N[b][1]],'#55596a',2);N.forEach(([x,y])=>ci(x,y,5.5,c))},
 music:c=>{ln([22,46,22,12,48,6,48,40],OL,5);ln([22,46,22,12,48,6,48,40],c,2.5);el(16,48,8,6,c);el(42,42,8,6,c)},
 brain:c=>{el(24,32,16,20,c);el(40,32,16,20,c);ln([32,14,32,52],DK(c),2.5);arcS(22,26,7,-1,2,DK(c),2.5);arcS(42,38,7,2,5,DK(c),2.5)},
 ticket:c=>{pth(()=>{g.moveTo(6,16);g.lineTo(58,16);g.lineTo(58,28);g.arc(58,32,4,-1.57,1.57,true);g.lineTo(58,48);g.lineTo(6,48);g.lineTo(6,36);g.arc(6,32,4,1.57,-1.57,true);g.closePath()});g.fillStyle=c;g.fill();g.stroke();ln([20,16,20,48],DK(c),2)},
 board:c=>{rr(6,8,52,40,4,'#eef1f6');ln([14,56,20,48],OL,3);ln([50,56,44,48],OL,3);rr(12,14,12,10,1,c,2);rr(28,14,12,10,1,'#57c7ff',2);rr(12,30,12,10,1,'#ff6ac1',2);rr(44,30,10,10,1,'#5af78e',2)},
 postit:c=>{g.save();g.translate(32,32);g.rotate(-.12);rr(-20,-20,40,40,1,c);pl([8,20,20,8,20,20],DK(c));for(let y=-10;y<=6;y+=8)ln([-12,y,8,y],'rgba(0,0,0,.4)',2);g.restore()},
 cards:c=>{g.save();g.translate(32,34);g.rotate(-.25);rr(-20,-22,26,36,4,'#eef1f6');g.rotate(.45);rr(-8,-22,26,36,4,'#fff');tx('8',5,-4,16,c);g.restore()},
 calendar:c=>{rr(8,12,48,44,5,'#eef1f6');rr(8,12,48,12,[5,5,0,0],c);for(let y=0;y<3;y++)for(let x=0;x<4;x++)rr(13+x*11,29+y*8,7,5,1,'#c9ced8',0);rr(13+22,29+8,7,5,1,'#ff5f56',0)},
 bazooka:c=>{g.save();g.translate(32,34);g.rotate(-.35);rr(-28,-8,44,16,5,'#5b6b3a');rr(-28,-8,44,5,[5,5,0,0],'#7d8f52',0);rr(-12,6,8,12,2,'#3a3e4d');rr(-24,-11,8,4,1,'#3a3e4d');g.restore();ci(46,22,13,'#e8322c');el(42,17,4,2.5,'rgba(255,255,255,.55)',0,-.5);pl([46,10,40,6,46,12,52,6],'#3d8b37',2);ci(46,10,2,'#3d8b37',0)},
 chip:c=>{for(let i=0;i<4;i++){ln([18+i*9,6,18+i*9,14],'#c9ced8',3);ln([18+i*9,50,18+i*9,58],'#c9ced8',3)}rr(12,14,40,36,4,'#2a2d38');rr(22,22,20,20,2,c)}
};
GL.ladder=GL.blocks;
function glyph(name,c){if(name.startsWith('T:'))tx(name.slice(2),32,32,40,c);else (GL[name]||GL.box)(c)}

/* Waffen-Icon: Hintergrund nach Kategorie, Rahmen nach Seltenheit, Glyph, Badge */
const ICON={};
function drawIcon(ctx2,d,tier,size){
 const prev=g;g=ctx2;g.save();g.scale(size/64,size/64);
 const cc=WC[d.c].col,rc=RAR[tier].c;
 const gr=g.createLinearGradient(0,0,64,64);gr.addColorStop(0,mix(cc,'#14161d',.72));gr.addColorStop(1,mix(cc,'#0b0d12',.86));
 g.beginPath();g.roundRect(2,2,60,60,11);g.fillStyle=gr;g.fill();
 if(tier>=2){const rg=g.createRadialGradient(32,30,4,32,32,34);rg.addColorStop(0,mix(rc,'#000000',.2)+'');rg.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=.35;g.fillStyle=rg;g.fill();g.globalAlpha=1}
 g.save();g.translate(32,30);g.scale(.74,.74);g.translate(-32,-32);glyph(d.ic[0],cc);g.restore();
 if(d.ic[1]){g.font='900 12px ui-monospace,Menlo,Consolas,monospace';const w=Math.max(18,g.measureText(d.ic[1]).width+8);rr(60-w,44,w,16,5,'#0b0d12',0);g.fillStyle=cc;g.textAlign='center';g.textBaseline='middle';g.fillText(d.ic[1],60-w/2,52.5)}
 g.beginPath();g.roundRect(2,2,60,60,11);g.lineWidth=tier?3.5:2;g.strokeStyle=rc;g.stroke();
 for(let i=0;i<tier;i++){ci(9+i*7,9,2.6,rc,0)}
 g.restore();g=prev;
}
function iconC(id,tier){const k=id+'_'+tier;if(ICON[k])return ICON[k];const c=document.createElement('canvas');c.width=c.height=96;drawIcon(c.getContext('2d'),WD[id],tier,96);ICON[k]=c;return c}
const ICU={};function iconURL(id,tier){const k=id+'_'+tier;return ICU[k]||(ICU[k]=iconC(id,tier).toDataURL())}

/* ---------- Avatare ---------- */
function drawAv(ctx2,L,x,y,s,wk,face,t,flash){
 const prev=g;g=ctx2;g.save();g.translate(x,y);g.scale(s*face,s);
 const sk=SK[L.s],tc=L.tc,b=-Math.abs(Math.sin(wk))*1.6,sw=Math.sin(wk)*3.2,A=a=>L.a.includes(a);
 el(0,17,11,3.5,'rgba(0,0,0,.35)',0);
 if(A('backpack'))rr(-13,-6+b,8,14,3,'#57c7ff',2);
 if(A('cape'))pl([-8,-6+b,8,-6+b,12,14,-12,14],'#c0392b',2);
 // Beine
 rr(-6+sw*.6,4,5,11,2,L.pc,2);rr(1-sw*.6,4,5,11,2,L.pc,2);
 rr(-7+sw*.6,13,7,4,2,'#e9edf2',2);rr(0-sw*.6,13,7,4,2,'#e9edf2',2);
 // hinterer Arm
 rr(-11,-4+b-sw*.4,5,11,2.5,DK(tc),2);
 // Körper
 const top=L.t;
 rr(-9,-7+b,18,14,5,tc,2.2);
 if(top==='coat'){pl([-2,-7+b,2,-7+b,1,7+b,-1,7+b],'#f4c0d8',0);ln([0,-6+b,0,7+b],'#9aa',1.5)}
 if(top==='suit'){pl([-3,-7+b,3,-7+b,0,1+b],'#f4f4f4',0);if(!A('tie'))ln([0,-6+b,0,0+b],'#333',1.5)}
 if(top==='flannel'){for(const xx of[-5,0,5])ln([xx,-6+b,xx,6+b],DK(tc),1.5);ln([-8,-1+b,8,-1+b],DK(tc),1.5)}
 if(top==='hoodie'){ln([-2,-6+b,-2,-1+b],'#f4f4f4',1.2);ln([2,-6+b,2,-1+b],'#f4f4f4',1.2);rr(-5,1+b,10,4,2,DK(tc),0)}
 if(top==='vest'){rr(-9,-7+b,6,14,[5,0,0,5],DK(tc),0);rr(3,-7+b,6,14,[0,5,5,0],DK(tc),0)}
 if(top==='sweater'){ln([-8,4+b,8,4+b],LT(tc),2);ln([-8,-4+b,8,-4+b],LT(tc),1)}
 if(top==='turtle')rr(-5,-9+b,10,4,2,tc,1.5);
 if(top==='tee'&&tc!=='#ffd23f')ci(0,0+b,2.5,LT(tc),0);
 if(A('tie'))pl([-1.5,-6+b,1.5,-6+b,2,3+b,0,5+b,-2,3+b],'#c0392b',1.2);
 if(A('lanyard')){ln([-4,-7+b,0,1+b,4,-7+b],'#ff5f56',1.5);rr(-2.5,1+b,5,6,1,'#eef1f6',1.2)}
 // Kopf
 const hy=-15+b;
 if(L.h==='hood')ci(0,hy,10.5,tc,2.2);
 ci(0,hy,8,sk,2.2);
 const hc=L.hc;
 switch(L.h){
  case 'short':pth(()=>{g.arc(0,hy,8.4,Math.PI*1.02,Math.PI*1.98)},0);g.fillStyle=hc;g.fill();rr(-8.4,hy-2,4,4,1,hc,0);break;
  case 'long':pth(()=>{g.arc(0,hy,8.6,Math.PI*.95,Math.PI*2.02)},0);g.fillStyle=hc;g.fill();rr(-9,hy-2,5,13,3,hc,0);break;
  case 'bun':pth(()=>{g.arc(0,hy,8.4,Math.PI,Math.PI*2)},0);g.fillStyle=hc;g.fill();ci(-6,hy-8,4,hc,1.5);break;
  case 'bald':arcS(0,hy,8,Math.PI*1.1,Math.PI*1.35,hc,2);el(-2,hy-5,3,1.5,'rgba(255,255,255,.4)',0);break;
  case 'mohawk':for(let i=-4;i<=2;i+=2)pl([i-1.5,hy-6,i+1.5,hy-6,i+.5,hy-14+Math.abs(i)],hc,1.2);break;
  case 'curly':for(let i=0;i<7;i++){const a=Math.PI*(1.0+i/6);ci(Math.cos(a)*7,hy+Math.sin(a)*7,3.4,hc,0)}break;
  case 'afro':ci(-1,hy-3,11,hc,2);ci(0,hy+1,7.5,sk,0);break;
  case 'pony':pth(()=>{g.arc(0,hy,8.4,Math.PI*1.02,Math.PI*1.98)},0);g.fillStyle=hc;g.fill();el(-10,hy+1,3,6,hc,1.5,.4);break;
  case 'side':pth(()=>{g.moveTo(-8.4,hy);g.arc(0,hy,8.4,Math.PI,Math.PI*1.95);g.lineTo(2,hy-4);g.closePath()},0);g.fillStyle=hc;g.fill();break;
  case 'cap':pth(()=>{g.arc(0,hy-1,8.6,Math.PI,0)},0);g.fillStyle='#ff5f56';g.fill();g.stroke();rr(-14,hy-3,7,3,1.5,'#c0392b',1.5);break;
  case 'beanie':pth(()=>{g.arc(0,hy-1,8.8,Math.PI,0)},0);g.fillStyle=hc;g.fill();g.stroke();rr(-9,hy-3,18,4,2,DK(hc),1.5);ci(0,hy-10,2.5,LT(hc),1);break;
  case 'hood':break;
 }
 // Gesicht
 ci(3,hy+.5,1.3,OL,0);ci(6.5,hy+.5,1.3,OL,0);
 if(A('beard'))pth(()=>{g.arc(2,hy+3,6.5,.1,Math.PI*.9)},0),g.fillStyle=L.hc,g.fill();
 if(A('stache'))rr(2,hy+3,7,2,1,L.hc,0);
 if(!A('beard'))ln([4,hy+4.5,6.5,hy+4.2],'#7a3e2e',1.2);
 if(A('glasses')){g.strokeStyle=OL;g.lineWidth=1.2;g.beginPath();g.arc(3,hy+.5,2.6,0,TAU);g.moveTo(9.1,hy+.5);g.arc(6.5+.0,hy+.5,2.6,0,TAU);g.stroke()}
 if(A('shades'))rr(1,hy-1.5,8.5,3.5,1.5,OL,0);
 if(A('earring'))ci(-1,hy+5,1.3,'#ffd23f',0);
 if(A('headset')){arcS(0,hy,9.5,Math.PI*1.05,Math.PI*1.95,'#2a2d38',2.2);rr(-2,hy-2,4,6,1.5,'#2a2d38',0);ln([1,hy+3,7,hy+6],'#2a2d38',1.4)}
 if(A('phones')){arcS(0,hy,10,Math.PI*1.05,Math.PI*1.95,'#ff6ac1',2.6);rr(-3,hy-3,5,7,2,'#ff6ac1',1.4)}
 // vorderer Arm + Gegenstand
 const ay=-4+b+sw*.4;rr(5,ay,5,11,2.5,tc,2);ci(8,ay+11,2.4,sk,1.4);
 const ix=9,iy=ay+10;
 switch(L.i){
  case 'laptop':rr(ix-2,iy-1,12,2,1,'#8a91a8',1.2);pl([ix,iy-1,ix+3,iy-9,ix+12,iy-9,ix+9,iy-1],'#3a3e4d',1.2);ci(ix+7,iy-5,1.2,'#57c7ff',0);break;
  case 'mug':rr(ix,iy-6,6,7,1.5,'#f4f1ea',1.2);arcS(ix+6,iy-2.5,2.2,-1.5,1.5,OL,1.2);break;
  case 'wrench':ln([ix,iy,ix+9,iy-9],OL,3.4);ln([ix,iy,ix+9,iy-9],'#c9ced8',1.8);ci(ix+9.5,iy-9.5,2.4,'#c9ced8',1.2);break;
  case 'magnifier':ln([ix,iy,ix+4,iy-4],'#8b5a2b',2.4);ci(ix+7,iy-7,4,'#cfefff',1.6);break;
  case 'tablet':rr(ix-1,iy-9,9,12,1.5,'#2a2d38',1.2);rr(ix+.5,iy-7.5,6,8,1,'#57c7ff',0);break;
  case 'clipboard':rr(ix-1,iy-9,9,12,1,'#c8865a',1.2);rr(ix+.5,iy-7,6,9,0,'#f4f4f4',0);break;
  case 'phone':rr(ix,iy-7,5,9,1,'#2a2d38',1.2);rr(ix+1,iy-6,3,6,0,'#5af78e',0);break;
  case 'keyboard':rr(ix-3,iy-3,14,5,1,'#3a3e4d',1.2);for(let k=0;k<4;k++)rr(ix-1.5+k*3,iy-2,2,1.5,0,'#c9ced8',0);break;
  case 'flag':ln([ix,iy+2,ix,iy-14],'#c9ced8',1.6);pl([ix,iy-14,ix+9,iy-11,ix,iy-8],'#ffd23f',1.2);break;
  case 'pen':ln([ix,iy,ix+7,iy-8],'#ff6ac1',2.4);break;
  case 'book':rr(ix-1,iy-8,9,10,1,'#6b3e1f',1.2);rr(ix,iy-7,1.5,8,0,'#f4f1ea',0);break;
  case 'shield':pl([ix,iy-9,ix+9,iy-9,ix+9,iy-2,ix+4.5,iy+3,ix,iy-2],'#9aedfe',1.4);break;
  case 'cable':ln([ix,iy,ix+4,iy-6,ix+8,iy-2,ix+10,iy-9],'#ff9f43',1.8);break;
  case 'chip':rr(ix,iy-7,8,8,1,'#2a2d38',1.2);rr(ix+2,iy-5,4,4,0,'#5af78e',0);break;
  case 'gamepad':rr(ix-2,iy-6,13,7,3.5,'#3a3e4d',1.2);ci(ix+7,iy-3,1,'#ff5f56',0);break;
  case 'coin':ci(ix+3,iy-4,4.5,'#ffd23f',1.4);break;
  case 'postit':rr(ix,iy-8,8,8,0,'#ffd23f',1.2);break;
 }
 g.restore();g=prev;
}
const AVU={};
function avURL(id,locked){const k=id+(locked?'_l':'');if(AVU[k])return AVU[k];const c=document.createElement('canvas');c.width=c.height=112;const x=c.getContext('2d');
 drawAv(x,RB[id].L,56,64,2.6,0,1,0);
 if(locked){x.globalCompositeOperation='source-atop';x.fillStyle='#1b1e27';x.fillRect(0,0,112,112);x.globalCompositeOperation='source-over'}
 return AVU[k]=c.toDataURL()}
