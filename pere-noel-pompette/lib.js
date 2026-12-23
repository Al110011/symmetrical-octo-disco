const W=1920,H=1080,O='#3a1c1e';let c;
const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,PI=Math.PI;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const E={io:k=>k*k*(3-2*k),l:k=>k,i:k=>k*k,o:k=>1-(1-k)*(1-k),back:k=>1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2),el:k=>k<=0?0:k>=1?1:1+Math.pow(2,-9*k)*sin((k*9-.75)*TAU/3)};
const seg=(t,a,b,e='io')=>E[e](clamp((t-a)/(b-a)));
const kf=(t,ks)=>{if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<ks[i][0])return lerp(ks[i-1][1],ks[i][1],E[ks[i][2]||'io']((t-ks[i-1][0])/(ks[i][0]-ks[i-1][0])));return ks[ks.length-1][1]};
const rnd=s=>{const x=sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const G=(f,x=0,y=0,r=0,sx=1,sy=sx)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(sx,sy);f();c.restore()};
const P=(f,fill,lw=6,st=O)=>{c.beginPath();f();if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw*.55;c.strokeStyle=st;c.stroke()}};
const el=(x,y,rx,ry=rx,fill,lw=6,r=0,st)=>P(()=>c.ellipse(x,y,rx,ry,r,0,TAU),fill,lw,st);
const rr=(x,y,w,h,r,fill,lw=6,st)=>P(()=>c.roundRect(x,y,w,h,r),fill,lw,st);
const poly=(p,fill,lw=6,st)=>P(()=>{p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()},fill,lw,st);
const line=(p,w,col)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.lineWidth=w;c.strokeStyle=col;c.stroke()};
const curve=(a,m,b,w,col,o=6)=>{for(const[W_,C]of o?[[w+o,O],[w,col]]:[[w,col]]){c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...m,...b);c.lineWidth=W_;c.strokeStyle=C;c.stroke()}};
const limb=(a,b,bend,w,col)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;curve(a,[(a[0]+b[0])/2-dy/d*bend,(a[1]+b[1])/2+dx/d*bend],b,w,col)};
const lg=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g};
const rg=(x,y,r0,r1,...s)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g};
const alpha=(a,f)=>{c.save();c.globalAlpha*=clamp(a);f();c.restore()};

// ---------- voix / hoquets
let ENV={},TL={};
const V=id=>(TL.voices.find(v=>v[0]==id)||[0,1e9])[1];
const mouth=(t,who)=>{let m=0;for(const[i,a]of TL.voices){if((i=='renne')!=(who=='renne'))continue;const e=ENV[i],k=Math.floor((t-a)*30);if(k>=0&&k<e.length)m=Math.max(m,e[k])}return m};
// colonne de cendres : bouffée qui monte, s'élargit et se dissipe
function ash(t,t0,x,y,o={}){const d=t-t0;if(d<0)return;const n=o.n||46;for(let i=0;i<n;i++){const b=rnd(i+3)*(o.len||.7),q=(d-b)/(o.life||2.1);if(q<=0||q>=1)continue;const s=(rnd(i+40)*2-1),r=(26+q*95*(.6+rnd(i+9)))*(o.s||1),X=x+s*(o.w||60)*(.4+q*3)+sin(d*2.2+i)*22*q+q*q*(o.wind||70),Y=y-(1-Math.pow(1-q,2.2))*(o.h||470)*(.45+rnd(i+20)*.75),a=(1-q)*(o.a||.8),g=i%3;el(X,Y,r,undefined,`rgba(${[74,96,120][g]},${[68,88,112][g]},${[80,102,126][g]},${a})`,0);el(X-r*.25,Y-r*.3,r*.55,undefined,`rgba(200,195,208,${a*.22})`,0)}}
const hicT=n=>TL.sfx.filter(s=>s[0]==n).map(s=>s[1]);
const hicJ=(t,n='hic')=>{let j=0;for(const h of hicT(n)){const d=t-h;if(d>0&&d<.45)j=Math.max(j,sin(d/.45*PI)*(1-d/.45*.4))}return j};

// ---------- traîneau (origine : centre bas)
function sleigh(t,p={}){
  P(()=>{c.moveTo(-150,-6);c.lineTo(130,-6);c.quadraticCurveTo(196,-10,176,-64);c.quadraticCurveTo(160,-84,150,-58)},null,30);P(()=>{c.moveTo(-150,-6);c.lineTo(130,-6);c.quadraticCurveTo(196,-10,176,-64);c.quadraticCurveTo(160,-84,150,-58)},null,18,'#f5b81f');
  for(const x of[-90,0,90]){line([[x,-6],[x,-54]],14,O);line([[x,-6],[x,-54]],9,'#f5b81f')}
  // hotte + cadeaux
  gift(-150,-196,54,'#4fa8ff','#fff',-.3);gift(-84,-214,48,'#8b5cf6','#ffd23c',.25);
  P(()=>{c.moveTo(-172,-92);c.bezierCurveTo(-216,-190,-150,-206,-112,-196);c.bezierCurveTo(-60,-200,-34,-150,-50,-92)},'#a8683a');P(()=>{c.moveTo(-140,-190);c.quadraticCurveTo(-150,-150,-140,-110);c.moveTo(-100,-192);c.quadraticCurveTo(-96,-150,-104,-112)},null,5,'#74421f');
  if(p.santa)p.santa();
  P(()=>{c.moveTo(-176,-164);c.bezierCurveTo(-140,-150,-150,-116,-96,-112);c.lineTo(60,-112);c.quadraticCurveTo(104,-116,112,-158);c.quadraticCurveTo(160,-150,146,-94);c.quadraticCurveTo(134,-46,80,-46);c.lineTo(-104,-46);c.quadraticCurveTo(-180,-50,-176,-164)},lg(0,-160,0,-40,'#ef3f4c','#a5142b'));
  P(()=>{c.moveTo(-150,-128);c.quadraticCurveTo(-140,-66,-90,-64);c.lineTo(76,-64);c.quadraticCurveTo(122,-66,130,-124)},null,6,'#ffc93c');
  c.font='30px Lilita';c.textAlign='center';c.fillStyle='#ffc93c';G(()=>c.fillText('PÈRE NOËL',0,0),-8,-76,0,p.mir?-1:1,1)}
function gift(x,y,s,a,b,r=0){G(()=>{rr(-s/2,-s/2,s,s,5,a);c.fillStyle=b;c.fillRect(-5,-s/2+3,10,s-6);c.fillRect(-s/2+3,-5,s-6,10);el(-9,-s/2-7,10,6,b,4,.5);el(9,-s/2-7,10,6,b,4,-.5)},x,y,r)}

// attelage complet : renne i devant, câble qui ondule
function team(t,p={}){const n=3,pos=[];for(let i=0;i<n;i++){const a=p.amp??1;pos.push(p.pos?p.pos(i):[330+i*245,sin(t*2.4+i*1.6)*48*a-20,sin(t*1.9+i*2.1)*.22*a])}
  const pts=[[140,-100],...pos.map(q=>[q[0]-10,q[1]-130])];
  for(const[w,col]of[[10,O],[6,'#c98b4a']]){c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+38,...b)}c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  sleigh(t,p);
  for(let i=0;i<n;i++){const q=pos[i],o=(p.deer&&p.deer[i])||{};if(!o.hide)G(()=>{if(o.flip&&i!=1){c.translate(0,-260);c.scale(1,-1)}deer(t,{s:i,gal:1,red:i==2,sober:i==1,eye:['spiral','drunk','drunk'][i],cloth:['#2f8f5b','#4f6fd8','#2f8f5b'][i],scarf:['#ffc93c','#e02a3a','#4fd1ff'][i],...o})},q[0],q[1],q[2])}}

// ---------- serpent : trait effilé le long d'une liste de points (tête = fin)
function snakeBody(pts,w0,w1){const n=pts.length;const W_=i=>lerp(w0,w1,Math.pow(i/(n-1),.45));
  const st=(e,col,f)=>{for(let i=1;i<n;i++){if(f&&!f(i))continue;c.beginPath();c.moveTo(...pts[i-1]);c.lineTo(...pts[i]);c.lineWidth=Math.max(1,W_(i)+e);c.strokeStyle=typeof col=='function'?col(i):col;c.stroke()}};
  st(6,O);st(0,'#f08a2c');c.lineCap='butt';st(-3,'#a9501a',i=>i%7<2);c.lineCap='round';
  c.save();c.translate(-3,-4);st(-1,'rgba(255,220,150,.0)');c.restore()}
function snakeHead(t,x,y,r,p={}){G(()=>{const m=p.open||0,f=clamp(sin(t*5)*2-.6);
  if(m<.2&&f>0){P(()=>{c.moveTo(60,8);c.lineTo(60+40*f,8);c.lineTo(60+56*f,-4);c.moveTo(60+40*f,8);c.lineTo(60+56*f,20)},null,6,'#e0203a')}
  G(()=>{P(()=>{c.moveTo(-44,4);c.quadraticCurveTo(10,46,72,16);c.quadraticCurveTo(40,-4,-40,-6)},'#f7b05a')},0,0,m*.65);
  if(m>.2){poly([[-20,-6],[66,-6],[40,16+m*14],[-20,20]],'#8c1d40',0);for(const q of[48,64])poly([[q-8,-m*14],[q+8,-m*14],[q,26-m*2]],'#fff',4)}
  G(()=>{P(()=>{c.moveTo(-50,10);c.bezierCurveTo(-60,-44,0,-58,40,-34);c.bezierCurveTo(76,-24,86,4,66,12);c.quadraticCurveTo(20,22,-50,10)},'#f08a2c');
    poly([[-30,-36],[-14,-42],[-22,-14]],'#a9501a',0);poly([[-4,-45],[10,-44],[-2,-22]],'#a9501a',0);el(66,-8,3,undefined,O,0);
    el(22,-28,17,19,'#ffe95a',5);el(24+(p.look||0),-27,4.5,14,O,0);
    if(p.angry)line([[0,-52],[40,-36]],8,O);if(p.wink)P(()=>{c.moveTo(5,-26);c.quadraticCurveTo(22,-14,40,-26)},'#f08a2c',6);
    if(p.hat)G(()=>{const w=sin(t*4)*.2;P(()=>{c.moveTo(-40,0);c.bezierCurveTo(-40,-60,-10,-84,20,-76);c.bezierCurveTo(50,-70,64,-46,76+w*30,-16);c.quadraticCurveTo(50,-34,38,0)},'#df2436');el(78+w*30,-12,14,undefined,'#fff');rr(-50,-14,100,25,12,'#fff')},-10,-42,-.22,.9);
  },0,0,-m*.4)},x,y,r,p.sc||1)}

// ---------- décors
function sky(t,o={}){c.fillStyle=lg(0,0,0,H,'#101a4a','#2b3a86','#6a5cab');c.fillRect(-300,-300,W+600,H+600);
  for(let i=0;i<150;i++){const x=rnd(i)*2300-190,y=rnd(i+500)*900-160;c.globalAlpha=.4+.6*Math.abs(sin(t*1.5+i));el(x,y,1.5+rnd(i+90)*2.6,undefined,'#fff',0)}c.globalAlpha=1;
  const m=o.moon||[1450,250,120];c.fillStyle=rg(m[0],m[1],m[2]*.8,m[2]*2.6,'rgba(255,244,190,.5)','rgba(255,244,190,0)');c.fillRect(-300,-300,W+600,H+600);el(...m.slice(0,3),undefined,'#fff3c0',0);for(const q of[[-.4,-.2,.2],[.3,.35,.15],[.35,-.35,.11],[-.15,.5,.1]])el(m[0]+q[0]*m[2],m[1]+q[1]*m[2],q[2]*m[2],undefined,'#f0dd9a',0)}
function cloud(x,y,s,a=.8){alpha(a,()=>G(()=>{c.fillStyle=lg(0,-90,0,50,'#c3c8f0','#7f86c9');c.beginPath();for(const q of[[0,0,60],[70,-26,70],[150,-4,58],[-60,14,40],[205,16,36]]){c.moveTo(q[0]+q[2],q[1]);c.arc(q[0],q[1],q[2],0,TAU)}c.fill()},x,y,0,s))}
function snow(t,n=120,sp=1){for(let i=0;i<n;i++){const d=.4+rnd(i+7)*1,x=((rnd(i)*2300+sin(t*1.2+i)*40+t*40*sp*d)%2300)-190,y=((rnd(i+33)*1300+t*150*d)%1300)-110;c.globalAlpha=.85*d;el(x,y,2+d*4,undefined,'#fff',0)}c.globalAlpha=1}
function hill(off,y,col,lit){c.fillStyle=col;c.beginPath();c.moveTo(-300,H+300);for(let x=-300;x<=W+300;x+=40)c.lineTo(x,y+sin((x+off)*.004)*40+sin((x+off)*.011)*14);c.lineTo(W+300,H+300);c.fill();
  shade(()=>{c.moveTo(-300,H+300);for(let x=-300;x<=W+300;x+=40)c.lineTo(x,y+sin((x+off)*.004)*40+sin((x+off)*.011)*14);c.lineTo(W+300,H+300)},()=>{c.fillStyle=lg(0,y-40,0,y+170,'rgba(255,255,255,.55)','rgba(90,100,190,.28)');c.fillRect(-300,y-100,W+600,500)});
  if(lit)for(let i=-2;i<28;i++){const id=i+Math.floor(off/85),wx=i*85-(off%85),yy=y+sin((wx+off)*.004)*40+18;
    if(id&1){const s=.7+rnd(id)*.5;G(()=>{c.fillStyle='#5a3420';c.fillRect(-6,-14,12,22);for(let k=0;k<3;k++){const w=40-k*10,Y=-10-k*26;P(()=>{c.moveTo(-w,Y);c.quadraticCurveTo(0,Y+12,w,Y);c.lineTo(0,Y-46);c.closePath()},k%2?'#2b6f5c':'#235c50',3);P(()=>{c.moveTo(-w*.45,Y-24);c.lineTo(0,Y-46);c.lineTo(w*.45,Y-24);c.quadraticCurveTo(w*.2,Y-16,0,Y-22);c.quadraticCurveTo(-w*.2,Y-16,-w*.45,Y-24)},'#f2f6ff',0)}},wx,yy,0,s);continue}
    const h=60+rnd(id)*36,w=84+rnd(id+3)*30,cl=['#a8645a','#8d6f9e','#6f86a8','#b0805a'][Math.floor(rnd(id+9)*4)];rr(wx-w/2,yy-h,w,h+24,2,cl,4);c.fillStyle='rgba(30,15,70,.3)';c.fillRect(wx+w*.18,yy-h+2,w*.32-1,h+20);
    P(()=>{c.moveTo(wx-w/2-14,yy-h+6);c.lineTo(wx,yy-h-50);c.lineTo(wx+w/2+14,yy-h+6);c.quadraticCurveTo(wx+w*.3,yy-h+14,wx+w*.15,yy-h+5);c.quadraticCurveTo(wx-w*.1,yy-h+16,wx-w*.25,yy-h+5);c.closePath()},'#f6f8ff',4);
    c.fillStyle=rg(wx,yy-h+34,4,70,'rgba(255,205,90,.5)','rgba(255,205,90,0)');c.fillRect(wx-70,yy-h-36,140,140);for(const q of[-.3,.08])rr(wx+w*q,yy-h+22,19,24,3,'#ffd873',4)}}
function chimney(x,y,h=200,w=150,o={}){G(()=>{c.transform(1,0,o.skew||0,1,0,0);rr(-w/2,-h,w,h+30,4,'#b5533c');c.save();c.beginPath();c.rect(-w/2+3,-h+3,w-6,h+30);c.clip();for(let r=0;r*28<h+30;r++)for(let k=-1;k<w/48+1;k++){c.fillStyle=['#c8644a','#a84a35','#bf5a42'][Math.floor(rnd(r*13+k*7)*3)];c.fillRect(-w/2+k*48+(r%2)*24+2,-h+r*28+2,44,24)}c.restore();rr(-w/2-16,-h-26,w+32,34,6,'#8f3c2b');c.fillStyle='rgba(60,10,20,.25)';c.fillRect(w*.2,-h+8,w*.3-2,h+20);if(o.snow!==false)P(()=>{c.moveTo(-w/2-20,-h-22);c.quadraticCurveTo(-w/2-12,-h-52,-w/4,-h-44);c.quadraticCurveTo(0,-h-60,w/4,-h-44);c.quadraticCurveTo(w/2+14,-h-52,w/2+20,-h-22);c.quadraticCurveTo(w/4,-h-8,0,-h-20);c.quadraticCurveTo(-w/4,-h-6,-w/2-20,-h-22)},lg(0,-h-55,0,-h-8,'#fff','#fff','#c9d6f2'))},x,y)}
function house(x,y,w,wall,seed,t){const h=700;c.fillStyle=wall;c.strokeStyle=O;c.lineWidth=7;c.fillRect(x+40,y+190,w-80,h);c.strokeRect(x+40,y+190,w-80,h);
  for(let i=0;i<Math.floor((w-160)/150);i++){const X=x+100+i*150;rr(X,y+240,84,104,6,rnd(seed+i)>.25?lg(0,y+240,0,y+344,'#fff0a8','#ffc14a'):'#4a4378');line([[X+42,y+242],[X+42,y+342]],6,O);line([[X,y+292],[X+84,y+292]],6,O);rr(X-10,y+338,104,16,8,'#fff',5)}
  c.fillStyle=lg(0,y+190,0,y+330,'rgba(50,20,60,.5)','rgba(50,20,60,0)');c.fillRect(x+43,y+190,w-86,140);
  poly([[x-20,y+200],[x+90,y],[x+w-90,y],[x+w+20,y+200]],lg(0,y,0,y+200,'#a04a4a','#6e2c3c'),7);c.save();c.beginPath();c.moveTo(x-20,y+200);c.lineTo(x+90,y);c.lineTo(x+w-90,y);c.lineTo(x+w+20,y+200);c.clip();for(let r=1;r<6;r++)for(let k=0;k<w/44+2;k++)P(()=>c.arc(x-30+k*44+(r%2)*22,y+r*36,22,0,PI),null,5,'rgba(70,20,35,.7)');c.restore();
  P(()=>{c.moveTo(x+70,y+22);c.quadraticCurveTo(x+66,y-26,x+110,y-18);c.lineTo(x+w-110,y-18);c.quadraticCurveTo(x+w-66,y-26,x+w-70,y+22);const n=Math.floor(w/80);for(let i=n;i>=0;i--){const X=x+70+(w-140)*i/n;c.quadraticCurveTo(X+30,y+46+rnd(seed+i)*26,X,y+24)}},lg(0,y-20,0,y+50,'#ffffff','#ffffff','#c9d6f2'));
  const cl=['#ff5a5a','#ffd23c','#4fd1ff','#8dff7a'];for(let i=0;i<w/50;i++)el(x+i*50,y+204+Math.abs(sin(i*.8))*12,8,undefined,cl[(i+Math.floor(t*3))%4],4)}
function debris(t,t0,x,y,n,col,o={}){const d=t-t0;if(d<0||d>2.6)return;for(let i=0;i<n;i++){const vx=(rnd(i+t0)*2-1+(o.dir||0))*(o.v||520),vy=-(400+rnd(i*3+t0)*700),X=x+vx*d,Y=y+vy*d+900*d*d;G(()=>rr(-17,-10,34,20,3,Array.isArray(col)?col[i%col.length]:col,5),X,Y,d*(rnd(i)*16-8),o.s||1)}
  if(d<.9&&!o.dry)puff(t,t0,x,y,'#fff')}
function puff(t,t0,x,y,col='#fff',s=1){const d=t-t0;if(d<0||d>.9)return;alpha(1,()=>{for(let i=0;i<11;i++){const a=i/11*TAU+rnd(i),r=(60+rnd(i+4)*170)*s*seg(d,0,.7,'o');el(x+cos(a)*r,y+sin(a)*r*.6,(34+rnd(i)*36)*s*(1-Math.pow(d/.9,2)),undefined,col,0)}})}
function stars(t,x,y,n=5){for(let i=0;i<n;i++){const a=t*4+i/n*TAU;G(()=>star(0,0,15,'#ffd23c'),x+cos(a)*82,y+sin(a)*22,t*3)}}
function star(x,y,r,col,n=5,q=.45,lw=4){P(()=>{for(let i=0;i<n*2;i++){const a=i*PI/n-PI/2,R=i%2?r*q:r;c.lineTo(x+cos(a)*R,y+sin(a)*R)}c.closePath()},col,lw)}

// ---------- textes BD
function boom(t,t0,txt,x,y,s=1,col='#ffd23c',dur=.95,tc='#e0203a'){const d=t-t0;if(d<0||d>dur)return;const k=E.back(clamp(d/.14))*(d>dur-.15?(dur-d)/.15:1);G(()=>{c.font='110px Bangers';const w=c.measureText(txt).width/2+80;P(()=>{for(let i=0;i<26;i++){const a=i/26*TAU,R=i%2?.74:1+rnd(i+t0)*.16;c.lineTo(cos(a)*w*R,sin(a)*125*R)}c.closePath()},col,9);c.textAlign='center';c.textBaseline='middle';c.lineWidth=16;c.strokeStyle='#fff';c.strokeText(txt,0,6);c.fillStyle=tc;c.fillText(txt,0,6);c.textBaseline='alphabetic'},x+sin(t*60)*4*(1-d),y,-.1+sin(d*30)*.05*(1-d),k*s)}
function hicFx(t,x,y,n='hic',s=.5){for(const h of hicT(n)){boom(t,h,'HIC !',x,y,s,'#c9f7ff',.75,'#2a62d8');const d=t-h;if(d>0&&d<1.3)for(let i=0;i<6;i++)el(x+(rnd(i)*2-1)*80+sin(d*6+i)*14,y+40-d*(100+i*36),6+rnd(i+2)*13,undefined,`rgba(220,245,255,${.5*(1-d/1.3)})`,3,0,`rgba(255,255,255,${1-d/1.3})`)}}
function bubble(t,id,txt,x,y,tx,ty,o={}){const a=V(id),b=o.end||a+ENV[id].length/30+.35;if(t<a-.05||t>b)return;const k=E.back(clamp((t-a+.05)/.2))*(t>b-.12?(b-t)/.12:1);
  const L=txt.split('\n'),fs=o.fs||58;c.font=fs+'px Lilita';const w=Math.max(...L.map(l=>c.measureText(l).width))/2+52,h=L.length*fs*1.12/2+34;
  G(()=>{c.translate(sin(t*2)*4,cos(t*1.7)*4);const dx=tx-x,dy=ty-y,d=Math.hypot(dx,dy),nx=-dy/d*26,ny=dx/d*26;
    const sh=()=>{c.beginPath();c.roundRect(-w,-h,w*2,h*2,Math.min(h,58))},ta=()=>{c.beginPath();c.moveTo(nx,ny);c.lineTo(dx,dy);c.lineTo(-nx,-ny)};
    c.lineWidth=14;c.strokeStyle=O;sh();c.stroke();ta();c.stroke();c.fillStyle='#fff';ta();c.fill();sh();c.fill();
    c.fillStyle=O;c.textAlign='center';L.forEach((l,i)=>c.fillText(l,0,-h+34+fs*.86+i*fs*1.12))},x,y,sin(t*1.8)*.015,k)}
