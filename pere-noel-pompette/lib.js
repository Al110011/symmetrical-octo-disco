const W=1920,H=1080,O='#2b1838';let c;
const TAU=Math.PI*2,sin=Math.sin,cos=Math.cos,PI=Math.PI;
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const E={io:k=>k*k*(3-2*k),l:k=>k,i:k=>k*k,o:k=>1-(1-k)*(1-k),back:k=>1+2.7*Math.pow(k-1,3)+1.7*Math.pow(k-1,2),el:k=>k<=0?0:k>=1?1:1+Math.pow(2,-9*k)*sin((k*9-.75)*TAU/3)};
const seg=(t,a,b,e='io')=>E[e](clamp((t-a)/(b-a)));
const kf=(t,ks)=>{if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<ks[i][0])return lerp(ks[i-1][1],ks[i][1],E[ks[i][2]||'io']((t-ks[i-1][0])/(ks[i][0]-ks[i-1][0])));return ks[ks.length-1][1]};
const rnd=s=>{const x=sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
const G=(f,x=0,y=0,r=0,sx=1,sy=sx)=>{c.save();c.translate(x,y);c.rotate(r);c.scale(sx,sy);f();c.restore()};
const P=(f,fill,lw=6,st=O)=>{c.beginPath();f();if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=st;c.stroke()}};
const el=(x,y,rx,ry=rx,fill,lw=6,r=0,st)=>P(()=>c.ellipse(x,y,rx,ry,r,0,TAU),fill,lw,st);
const rr=(x,y,w,h,r,fill,lw=6,st)=>P(()=>c.roundRect(x,y,w,h,r),fill,lw,st);
const poly=(p,fill,lw=6,st)=>P(()=>{p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath()},fill,lw,st);
const line=(p,w,col)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.lineWidth=w;c.strokeStyle=col;c.stroke()};
const curve=(a,m,b,w,col,o=10)=>{for(const[W_,C]of o?[[w+o,O],[w,col]]:[[w,col]]){c.beginPath();c.moveTo(...a);c.quadraticCurveTo(...m,...b);c.lineWidth=W_;c.strokeStyle=C;c.stroke()}};
const limb=(a,b,bend,w,col)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;curve(a,[(a[0]+b[0])/2-dy/d*bend,(a[1]+b[1])/2+dx/d*bend],b,w,col)};
const lg=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g};
const rg=(x,y,r0,r1,...s)=>{const g=c.createRadialGradient(x,y,r0,x,y,r1);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g};
const alpha=(a,f)=>{c.save();c.globalAlpha*=clamp(a);f();c.restore()};

// ---------- voix / hoquets
let ENV={},TL={};
const V=id=>TL.voices.find(v=>v[0]==id)[1];
const mouth=(t,...ids)=>{let m=0;for(const i of ids){const e=ENV[i],k=Math.floor((t-V(i))*30);if(k>=0&&k<e.length)m=Math.max(m,e[k])}return m};
const hicT=n=>TL.sfx.filter(s=>s[0]==n).map(s=>s[1]);
const hicJ=(t,n='hic')=>{let j=0;for(const h of hicT(n)){const d=t-h;if(d>0&&d<.45)j=Math.max(j,sin(d/.45*PI)*(1-d/.45*.4))}return j};

// ---------- yeux
function eye(x,y,r,kind,t,s=1,lid='#eeb08c'){
  if(kind=='closed'){P(()=>c.arc(x,y,r*.8,.15*PI,.85*PI),null,6);return}
  if(kind=='happy'){P(()=>c.arc(x,y+r*.4,r*.8,1.1*PI,1.9*PI),null,7);return}
  if(kind=='x'){line([[x-r*.7,y-r*.7],[x+r*.7,y+r*.7]],7,O);line([[x+r*.7,y-r*.7],[x-r*.7,y+r*.7]],7,O);return}
  const R=kind=='wide'?r*1.3:r;el(x,y,R,R*1.12,'#fff',5);
  if(kind=='spiral'){c.beginPath();for(let a=0;a<TAU*2.4;a+=.2){const q=a/(TAU*2.4)*R*.85;const b=a+t*6*s;c.lineTo(x+cos(b)*q,y+sin(b)*q)}c.lineWidth=4;c.strokeStyle=O;c.stroke();return}
  const a=t*2.1*s+(s>0?0:2),px=kind=='wide'?r*.35:cos(a)*r*.38,py=kind=='wide'?0:r*.25+sin(a*1.3)*r*.25;
  c.save();c.beginPath();c.ellipse(x,y,R-2,R*1.12-2,0,0,TAU);c.clip();
  el(x+px,y+py,r*(kind=='wide'?.3:.46),undefined,O,0);el(x+px+r*.14,y+py-r*.16,r*.14,undefined,'#fff',0);
  if(kind=='drunk'){const l=.4+.13*sin(t*1.7+s);c.fillStyle=lid;c.fillRect(x-R,y-R*1.3,R*2,R*1.3*l*1.15+ (s>0?0:R*.22));line([[x-R,y-R*1.3+R*1.5*l+(s>0?0:R*.22)],[x+R,y-R*1.3+R*1.5*l+(s>0?0:R*.22)]],4,O)}
  c.restore()}

// ---------- Père Noël : origine aux pieds, regarde à droite
function santaHead(t,p){
  const sk=p.soot?'#c99a84':'#f8c9a6';
  if(p.hat===false){for(const s of[-1,1])el(s*52,-12,20,24,'#fff',5);el(0,-22,56,54,sk);P(()=>{c.moveTo(-6,-74);c.quadraticCurveTo(-22,-104,4,-100);c.moveTo(4,-75);c.quadraticCurveTo(4,-108,26,-98)},null,6,'#fff')}
  else el(0,-10,60,58,sk);
  el(-55,2,14,17,sk,5);
  // barbe
  P(()=>{c.moveTo(-60,2);const n=[[-84,40],[-74,82],[-44,112],[0,128],[46,112],[76,80],[82,38]];let q=[-60,2];for(const m of [...n,[60,2]]){c.quadraticCurveTo((q[0]+m[0])/2*1.32,(q[1]+m[1])/2*1.1+4,...m);q=m}c.quadraticCurveTo(34,28,0,26);c.quadraticCurveTo(-34,28,-60,2)},p.soot?'#d3cdd3':'#fff');
  el(-34,18,17,11,'rgba(240,70,70,.55)',0);el(42,18,17,11,'rgba(240,70,70,.55)',0);
  const k=p.eye||'drunk',m=Math.max(p.mouth||0,k=='wide'?0:k=='x'||k=='spiral'?.1:.3);P(()=>{const w=k=='wide'?20:32,d=10+m*42;c.moveTo(6-w,50);c.quadraticCurveTo(6,56,6+w,50);c.bezierCurveTo(6+w,50+d*1.2,6-w,50+d*1.2,6-w,50)},'#6d1428',5);if(m>.25)el(6,62+m*18,12,m*9,'#ff7d88',0);
  P(()=>{c.moveTo(6,32);c.bezierCurveTo(-24,18,-54,34,-66,58);c.bezierCurveTo(-36,66,-8,60,6,46);c.bezierCurveTo(22,60,50,66,76,56);c.bezierCurveTo(64,32,36,18,6,32)},p.soot?'#e2dde2':'#fff',5);
  eye(-15,-16,17,k,t,1,p.soot?'#b98870':'#eeb08c');eye(29,-16,17,k,t,-1,p.soot?'#b98870':'#eeb08c');
  const b=k=='wide'?-10:sin(t*1.9)*3;for(const[x,d]of[[-18,0],[32,k=='drunk'?-7:0]]){P(()=>{c.moveTo(x-17,-37+b+d);c.quadraticCurveTo(x,-54+b+d,x+17,-37+b+d)},null,14);P(()=>{c.moveTo(x-17,-37+b+d);c.quadraticCurveTo(x,-54+b+d,x+17,-37+b+d)},null,8,'#fff')}
  el(9,16,22,19,rg(3,8,2,26,'#ff9c8a','#e8303a'),5);el(2,9,6,4,'rgba(255,255,255,.8)',0);
  if(p.hat!==false){const w=p.swing||0;
    P(()=>{c.moveTo(-58,-40);c.bezierCurveTo(-52,-118,-12,-140,24,-128);c.bezierCurveTo(60+w*20,-118,80+w*40,-90+w*10,92+w*46,-52+w*26);c.bezierCurveTo(66+w*20,-74,58,-78,54,-40)},'#df2436');
    P(()=>{c.moveTo(20,-108);c.quadraticCurveTo(44,-102,56,-84)},null,5,'#a5122a');
    el(94+w*46,-46+w*26,18,undefined,'#fff');rr(-70,-66,138,32,16,p.soot?'#ddd6dd':'#fff')}
  if(p.soot){c.globalAlpha=.45;el(-30,-2,15,9,'#2b2230',0,.5);el(40,2,12,8,'#2b2230',0);el(-46,70,16,12,'#4b4050',0);el(28,94,15,11,'#4b4050',0);c.globalAlpha=1}}
function santa(t,p){
  const j=p.hic||0,red=p.soot?'#a92a35':'#e02a3a',dk='#a5142b';
  const lf=p.lf||[-34,0],rf=p.rf||[38,0],hy=-92+(p.crouch||0);
  if(!p.noLegs)for(const[h,f]of[[-32,lf],[32,rf]]){limb([h,hy],[f[0],f[1]-26],-(p.knee||6),42,dk);G(()=>{P(()=>{c.moveTo(-24,-34);c.lineTo(22,-34);c.lineTo(24,-18);c.quadraticCurveTo(56,-16,52,4);c.lineTo(-24,4);c.closePath()},'#3a2b46');rr(-29,-44,56,17,8,'#fff',5)},f[0],f[1],f[2]||0)}
  G(()=>{c.translate(0,-j*16);
    const arm=(s,h,b)=>{limb(s,h,b,40,red);const a=Math.atan2(h[1]-s[1],h[0]-s[0]);G(()=>{rr(-20,-25,20,50,9,'#fff',5);el(14,0,25,22,'#2f8f5b');},h[0],h[1],a)};
    const lh=p.lh||[-120,-130],rh=p.rh||[120,-130];
    arm([-58,-128],[lh[0],lh[1]+85],p.lb??14);
    P(()=>{c.moveTo(-52,-160);c.bezierCurveTo(-118,-110,-118,-10,-84,20);c.quadraticCurveTo(0,44,84,20);c.bezierCurveTo(122,-10,118,-110,52,-160);c.quadraticCurveTo(0,-178,-52,-160)},rg(-26,-90,10,150,p.soot?'#c23a45':'#f4505a',red,dk));
    P(()=>{c.moveTo(-98,-44);c.quadraticCurveTo(0,-18,102,-44);c.lineTo(104,-14);c.quadraticCurveTo(0,14,-101,-14);c.closePath()},'#3a2b46');rr(-12,-34,46,38,8,'#ffc93c');rr(0,-24,22,18,4,'#3a2b46',0);
    P(()=>{c.moveTo(-90,10);c.quadraticCurveTo(0,38,90,10);c.lineTo(94,30);c.quadraticCurveTo(0,62,-94,30);c.closePath()},'#fff');
    G(()=>santaHead(t,{...p,swing:(p.swing||0)+sin(t*3)*.35+j}),6,-212,(p.head||0)+sin(t*2.3)*.07-j*.15);
    if(p.mug){G(()=>mug(t),rh[0]+12,rh[1]+62,sin(t*2.7)*.3)}
    arm([60,-128],[rh[0],rh[1]+85],p.rb??-14);
  },0,-85+(p.crouch||0),p.lean||0)}
function mug(t){for(let i=0;i<3;i++){const k=(t*.8+i/3)%1;el(sin(t*3+i*2)*8,-46-k*60,7+k*9,undefined,`rgba(255,255,255,${.45*(1-k)})`,0)}P(()=>c.arc(26,-8,17,-1.4,1.4),null,16);P(()=>c.arc(26,-8,17,-1.4,1.4),null,7,'#ffd76a');rr(-26,-38,50,58,8,'#ffd76a');el(-1,-37,24,8,'#8c1d40',4);el(-1,-8,11,undefined,'#e02a3a',0)}

// ---------- renne : regarde à droite
function deer(t,p={}){const s=p.s||0,b=p.col||'#b9753f',d='#8a5128',j=p.hic||0,g=p.gal??0,ph=t*(p.sp||9)+s*2;
  const leg=(x,o)=>{const a=g*sin(ph+o),l=p.legs?p.legs(x,o):[x+a*38,-14-Math.max(0,cos(ph+o))*24*g];limb([x,-105],l,g*14*(x<0?1:-1),19,x==-52||x==42?d:b);el(l[0]+3,l[1]+6,15,10,'#3a2b46',5)};
  leg(-52,0);leg(42,2.2);
  P(()=>{c.moveTo(-88,-150);c.quadraticCurveTo(-128,-178,-112,-138);c.closePath()},'#fff');
  el(0,-134,98,54,lg(0,-190,0,-80,'#cf8a52',b));el(4,-108,62,22,'#e6bd8d',0);
  P(()=>{c.moveTo(-30,-186);c.quadraticCurveTo(0,-198,34,-184);c.lineTo(40,-98);c.quadraticCurveTo(4,-80,-34,-96);c.closePath()},p.cloth||'#2f8f5b');for(let i=0;i<3;i++)el(-18+i*22,-100+(i%2)*3,6,undefined,'#ffc93c',4);
  leg(-70,1);leg(62,3.1);
  P(()=>{c.moveTo(52,-172);c.quadraticCurveTo(80,-190,86,-236);c.lineTo(142,-214);c.quadraticCurveTo(130,-140,88,-110)},b);
  P(()=>{c.moveTo(62,-196);c.quadraticCurveTo(100,-168,142,-176);c.lineTo(138,-150);c.quadraticCurveTo(92,-144,54,-172);c.closePath()},p.scarf||'#e02a3a');
  G(()=>{c.translate(0,-j*14);
    for(const q of[-1,1]){const x=q*22-4;const A=[[x,-34],[x+q*22,-74],[x+q*18,-112]];line(A,20,O);line([[x+q*20,-72],[x+q*48,-92]],19,O);line(A,10,'#e9c58b');line([[x+q*20,-72],[x+q*48,-92]],9,'#e9c58b');if(p.lights!==false){const cl=['#ff5a5a','#ffd23c','#4fd1ff','#8dff7a'];el(x+q*18,-112,8,undefined,cl[(Math.floor(t*4)+s+(q>0?1:0))%4],4);el(x+q*48,-92,8,undefined,cl[(Math.floor(t*4)+s+2)%4],4)}}
    P(()=>{c.moveTo(-34,-16);c.quadraticCurveTo(-82,-34,-72,2);c.quadraticCurveTo(-52,12,-34,2)},b);
    el(0,0,48,42,b);el(44,16,42,31,'#e6bd8d');
    const m=p.mouth||0;P(()=>c.ellipse(46,32,18,3+m*16,0,0,TAU),'#6d1428',5);
    if(p.tongue!==false)G(()=>{P(()=>c.roundRect(-9,0,19,34+j*8,9),'#ff7d88',5)},58,34,sin(t*4+s)*.35);
    el(74,4,p.red?22:16,p.red?19:14,p.red?rg(68,-2,2,24,'#ffb0a0','#f0202e'):'#3a2b46',5);if(p.red){c.globalAlpha=.25+.12*sin(t*7);el(74,4,52,undefined,'#ff4040',0);c.globalAlpha=1}
    el(24,14,12,8,'rgba(240,70,70,.5)',0);
    const k=p.eye||'drunk';eye(2,-12,17,k,t+s,1,'#96592d');eye(38,-14,15,k,t+s,-1,'#96592d');
  },122,-248,(p.head||0)+sin(t*2.6+s*1.7)*.16)}

// ---------- traîneau (origine : centre bas)
function sleigh(t,p={}){
  P(()=>{c.moveTo(-150,-6);c.lineTo(130,-6);c.quadraticCurveTo(196,-10,176,-64);c.quadraticCurveTo(160,-84,150,-58)},null,20);P(()=>{c.moveTo(-150,-6);c.lineTo(130,-6);c.quadraticCurveTo(196,-10,176,-64);c.quadraticCurveTo(160,-84,150,-58)},null,9,'#ffc93c');
  for(const x of[-90,0,90]){line([[x,-6],[x,-54]],18,O);line([[x,-6],[x,-54]],8,'#ffc93c')}
  // hotte + cadeaux
  gift(-150,-196,54,'#4fa8ff','#fff',-.3);gift(-84,-214,48,'#8b5cf6','#ffd23c',.25);
  P(()=>{c.moveTo(-172,-92);c.bezierCurveTo(-216,-190,-150,-206,-112,-196);c.bezierCurveTo(-60,-200,-34,-150,-50,-92)},'#9c6a3e');
  if(p.santa)p.santa();
  P(()=>{c.moveTo(-176,-164);c.bezierCurveTo(-140,-150,-150,-116,-96,-112);c.lineTo(60,-112);c.quadraticCurveTo(104,-116,112,-158);c.quadraticCurveTo(160,-150,146,-94);c.quadraticCurveTo(134,-46,80,-46);c.lineTo(-104,-46);c.quadraticCurveTo(-180,-50,-176,-164)},lg(0,-160,0,-40,'#ef3f4c','#a5142b'));
  P(()=>{c.moveTo(-150,-128);c.quadraticCurveTo(-140,-66,-90,-64);c.lineTo(76,-64);c.quadraticCurveTo(122,-66,130,-124)},null,6,'#ffc93c');
  c.font='30px Lilita';c.textAlign='center';c.fillStyle='#ffc93c';c.fillText('PÈRE NOËL',-8,-76)}
function gift(x,y,s,a,b,r=0){G(()=>{rr(-s/2,-s/2,s,s,5,a);c.fillStyle=b;c.fillRect(-5,-s/2+3,10,s-6);c.fillRect(-s/2+3,-5,s-6,10);el(-9,-s/2-7,10,6,b,4,.5);el(9,-s/2-7,10,6,b,4,-.5)},x,y,r)}

// attelage complet : renne i devant, câble qui ondule
function team(t,p={}){const n=3,pos=[];for(let i=0;i<n;i++){const a=p.amp??1;pos.push(p.pos?p.pos(i):[330+i*245,sin(t*2.4+i*1.6)*48*a-20,sin(t*1.9+i*2.1)*.22*a])}
  const pts=[[140,-100],...pos.map(q=>[q[0]-10,q[1]-130])];
  for(const[w,col]of[[13,O],[5,'#c98b4a']]){c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i];c.quadraticCurveTo((a[0]+b[0])/2,(a[1]+b[1])/2+38,...b)}c.lineWidth=w;c.strokeStyle=col;c.stroke()}
  sleigh(t,p);
  for(let i=0;i<n;i++){const q=pos[i],o=(p.deer&&p.deer[i])||{};if(!o.hide)G(()=>{if(o.flip){c.translate(0,-260);c.scale(1,-1)}deer(t,{s:i,gal:1,red:i==2,eye:['spiral','drunk','drunk'][i],cloth:['#2f8f5b','#4f6fd8','#2f8f5b'][i],scarf:['#ffc93c','#e02a3a','#4fd1ff'][i],...o})},q[0],q[1],q[2])}}

// ---------- serpent : trait effilé le long d'une liste de points (tête = fin)
function snakeBody(pts,w0,w1){const n=pts.length;const W_=i=>lerp(w0,w1,Math.pow(i/(n-1),.45));
  const st=(e,col,f)=>{for(let i=1;i<n;i++){if(f&&!f(i))continue;c.beginPath();c.moveTo(...pts[i-1]);c.lineTo(...pts[i]);c.lineWidth=Math.max(1,W_(i)+e);c.strokeStyle=typeof col=='function'?col(i):col;c.stroke()}};
  st(12,O);st(0,'#f08a2c');c.lineCap='butt';st(-3,'#a9501a',i=>i%7<2);c.lineCap='round';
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
function cloud(x,y,s,a=.8){alpha(a,()=>G(()=>{c.fillStyle='#8f8fd0';c.beginPath();for(const q of[[0,0,60],[70,-26,70],[150,-4,58],[-60,14,40],[205,16,36]]){c.moveTo(q[0]+q[2],q[1]);c.arc(q[0],q[1],q[2],0,TAU)}c.fill()},x,y,0,s))}
function snow(t,n=120,sp=1){for(let i=0;i<n;i++){const d=.4+rnd(i+7)*1,x=((rnd(i)*2300+sin(t*1.2+i)*40+t*40*sp*d)%2300)-190,y=((rnd(i+33)*1300+t*150*d)%1300)-110;c.globalAlpha=.85*d;el(x,y,2+d*4,undefined,'#fff',0)}c.globalAlpha=1}
function hill(off,y,col,lit){c.fillStyle=col;c.beginPath();c.moveTo(-300,H+300);for(let x=-300;x<=W+300;x+=40)c.lineTo(x,y+sin((x+off)*.004)*40+sin((x+off)*.011)*14);c.lineTo(W+300,H+300);c.fill();
  if(lit)for(let i=-2;i<16;i++){const wx=i*170-(off%170),id=i+Math.floor(off/170),yy=y+sin((wx+off)*.004)*40+18,h=60+rnd(id)*40,w=80+rnd(id+3)*36;c.fillStyle='#3c2f63';c.fillRect(wx,yy-h,w,h+30);c.fillStyle='#fff';c.beginPath();c.moveTo(wx-14,yy-h+4);c.lineTo(wx+w/2,yy-h-48);c.lineTo(wx+w+14,yy-h+4);c.fill();c.fillStyle='#ffd15c';c.fillRect(wx+14,yy-h+20,18,22);c.fillRect(wx+w-34,yy-h+20,18,22)}}
function chimney(x,y,h=200,w=150,o={}){G(()=>{c.transform(1,0,o.skew||0,1,0,0);rr(-w/2,-h,w,h+30,4,'#b5533c');c.save();c.beginPath();c.rect(-w/2+3,-h+3,w-6,h+30);c.clip();for(let r=0;r*28<h+30;r++)for(let k=-1;k<w/48+1;k++){c.fillStyle=['#c8644a','#a84a35','#bf5a42'][Math.floor(rnd(r*13+k*7)*3)];c.fillRect(-w/2+k*48+(r%2)*24+2,-h+r*28+2,44,24)}c.restore();rr(-w/2-16,-h-26,w+32,34,6,'#8f3c2b');if(o.snow!==false)P(()=>{c.moveTo(-w/2-20,-h-22);c.quadraticCurveTo(-w/2-12,-h-52,-w/4,-h-44);c.quadraticCurveTo(0,-h-60,w/4,-h-44);c.quadraticCurveTo(w/2+14,-h-52,w/2+20,-h-22);c.quadraticCurveTo(w/4,-h-8,0,-h-20);c.quadraticCurveTo(-w/4,-h-6,-w/2-20,-h-22)},'#fff')},x,y)}
function house(x,y,w,wall,seed,t){const h=700;c.fillStyle=wall;c.strokeStyle=O;c.lineWidth=7;c.fillRect(x+40,y+190,w-80,h);c.strokeRect(x+40,y+190,w-80,h);
  for(let i=0;i<Math.floor((w-160)/150);i++){const X=x+100+i*150;rr(X,y+240,84,104,6,rnd(seed+i)>.25?'#ffd15c':'#4a4378');line([[X+42,y+242],[X+42,y+342]],6,O);line([[X,y+292],[X+84,y+292]],6,O);rr(X-10,y+338,104,16,8,'#fff',5)}
  poly([[x-20,y+200],[x+90,y],[x+w-90,y],[x+w+20,y+200]],'#7b3550',7);c.save();c.beginPath();c.moveTo(x-20,y+200);c.lineTo(x+90,y);c.lineTo(x+w-90,y);c.lineTo(x+w+20,y+200);c.clip();for(let r=1;r<6;r++)for(let k=0;k<w/44+2;k++)P(()=>c.arc(x-30+k*44+(r%2)*22,y+r*36,22,0,PI),null,4,'#5a2340');c.restore();
  P(()=>{c.moveTo(x+70,y+22);c.quadraticCurveTo(x+66,y-26,x+110,y-18);c.lineTo(x+w-110,y-18);c.quadraticCurveTo(x+w-66,y-26,x+w-70,y+22);const n=Math.floor(w/80);for(let i=n;i>=0;i--){const X=x+70+(w-140)*i/n;c.quadraticCurveTo(X+30,y+46+rnd(seed+i)*26,X,y+24)}},'#fff');
  const cl=['#ff5a5a','#ffd23c','#4fd1ff','#8dff7a'];for(let i=0;i<w/50;i++)el(x+i*50,y+204+Math.abs(sin(i*.8))*12,8,undefined,cl[(i+Math.floor(t*3))%4],4)}
function debris(t,t0,x,y,n,col,o={}){const d=t-t0;if(d<0||d>2.6)return;for(let i=0;i<n;i++){const vx=(rnd(i+t0)*2-1+(o.dir||0))*(o.v||520),vy=-(400+rnd(i*3+t0)*700),X=x+vx*d,Y=y+vy*d+900*d*d;G(()=>rr(-17,-10,34,20,3,Array.isArray(col)?col[i%col.length]:col,5),X,Y,d*(rnd(i)*16-8),o.s||1)}
  if(d<.9)puff(t,t0,x,y,'#fff')}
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
