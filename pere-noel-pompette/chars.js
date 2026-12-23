// Personnages, style cartoon classique : traits fins, aplats + ombres portées douces
const shade=(path,f)=>{c.save();c.beginPath();path();c.clip();f();c.restore()};
const RED='#e3242f',RED2='#b3141f',RED3='#f2525a',FUR='#ffffff',FUR2='#d5dfea',BOOT='#8a4318',BOOT2='#5f2a0c';
function eye(x,y,r,kind,t,s=1,lid='#eeb08c',iris='#2f62c9',ps=1,gx=.25){
  if(kind=='closed'){P(()=>c.arc(x,y-r*.1,r*.8,.12*PI,.88*PI),null,8);return}
  if(kind=='happy'){P(()=>c.arc(x,y+r*.45,r*.8,1.1*PI,1.9*PI),null,9);return}
  if(kind=='x'){line([[x-r*.7,y-r*.7],[x+r*.7,y+r*.7]],5,O);line([[x+r*.7,y-r*.7],[x-r*.7,y+r*.7]],5,O);return}
  if(kind=='dead'||kind=='shut'){el(x,y,r*.9,r*1.18,'#fff',5);c.save();c.beginPath();c.ellipse(x,y,r*.9-1,r*1.18-1,0,0,TAU);c.clip();el(x+t*r*.4,y+r*.22,r*.5,undefined,'#3a2a20',0);el(x+t*r*.4+r*.15,y+r*.05,r*.13,undefined,'#fff',0);const l=kind=='shut'?r*2.6:r*1.12,y0=y-r*1.2;c.fillStyle=lid;c.fillRect(x-r,y0,r*2,l);line([[x-r,y0+l],[x+r,y0+l]],5,O);c.restore();return}
  const R=kind=='wide'?r*1.22:r;el(x,y,R*.9,R*1.18,'#fff',5);
  if(kind=='spiral'){c.beginPath();for(let a=0;a<TAU*2.4;a+=.2){const q=a/(TAU*2.4)*R*.85,b=a+t*6*s;c.lineTo(x+cos(b)*q,y+sin(b)*q)}c.lineWidth=3;c.strokeStyle=O;c.stroke();return}
  const a=t*2.1*s+(s>0?0:2),w=kind=='wide',px=w?r*gx:cos(a)*r*.3,py=w?0:r*.2+sin(a*1.3)*r*.22;
  c.save();c.beginPath();c.ellipse(x,y,R*.9-1,R*1.18-1,0,0,TAU);c.clip();
  el(x+px,y+py,r*(w?.42*ps:.58),undefined,iris,3);el(x+px,y+py,r*(w?.22*ps:.32),undefined,'#16102a',0);el(x+px+r*.17*ps,y+py-r*.2*ps,r*.15*ps,undefined,'#fff',0);
  if(kind=='drunk'){const l=(.42+.12*sin(t*1.7+s))*R*2.36+(s>0?0:R*.2),y0=y-R*1.2;c.fillStyle=lid;c.fillRect(x-R,y0,R*2,l);line([[x-R,y0+l],[x+R,y0+l]],3,O)}
  c.restore()}
// main nue : origine au poignet, doigts vers +x
function hand(x,y,a,flip,sk='#f7bfae'){G(()=>{const F=[[[6,-9],[37,-17]],[[8,-3],[43,-5]],[[8,4],[41,8]],[[6,10],[33,19]],[[4,-10],[17,-31]]];
  for(const[col,e]of[[O,5],[sk,0]]){for(const f of F)line(f,13+e,col);el(12,0,19+e/2,18+e/2,col,0)}
  for(const q of[[24,-10,36,-12],[25,1,38,2],[24,11,33,13]])line([[q[0],q[1]],[q[2],q[3]]],1.6,'rgba(120,40,30,.45)')},x,y,a,1.08,flip?-1.08:1.08)}
function sleeve(s,h,b,p){const dx=h[0]-s[0],dy=h[1]-s[1],d=Math.hypot(dx,dy)||1,m=[(s[0]+h[0])/2-dy/d*b*1.5,(s[1]+h[1])/2+dx/d*b*1.5],a=Math.atan2(h[1]-m[1],h[0]-m[0]),R=p.soot?'#b22a33':RED,R2=p.soot?'#86161f':RED2;
  hand(h[0]+cos(a)*4,h[1]+sin(a)*4,a,h[0]<s[0],p.soot?'#c79684':undefined);
  curve(s,m,h,52,R2,6);c.save();c.translate(-4,-5);curve(s,m,h,38,R,0);c.restore();
  G(()=>{P(()=>{c.moveTo(-14,-30);c.quadraticCurveTo(-2,-37,9,-29);c.quadraticCurveTo(15,0,9,29);c.quadraticCurveTo(-2,37,-14,30);c.quadraticCurveTo(-21,0,-14,-30)},p.soot?'#d8d2d8':FUR);shade(()=>c.roundRect(-13,10,22,18,8),()=>{c.fillStyle=p.soot?'#b3aab6':FUR2;c.fillRect(-20,5,40,30)})},h[0],h[1],a)}
function legs(p,back){const lf=p.lf||[-34,0],rf=p.rf||[38,0],hy=-92+(p.crouch||0),R=p.soot?'#a3222c':'#cf1f2a';
  for(const[h,f,s]of[[-32,lf,-1],[34,rf,1]]){const A=f[2]||0,ax=f[0]+sin(A)*44,ay=f[1]-cos(A)*44;
    limb([h,hy],[ax,ay],-(p.knee||6),56,R);
    G(()=>{const sole=()=>{if(back){c.moveTo(-22,-40);c.lineTo(22,-40);c.quadraticCurveTo(21,-16,28,4);c.lineTo(-28,4);c.quadraticCurveTo(-21,-16,-22,-40)}else{c.moveTo(-21,-42);c.lineTo(20,-42);c.quadraticCurveTo(18,-26,27,-23);c.bezierCurveTo(54,-26,72,-12,66,3);c.lineTo(-23,4);c.quadraticCurveTo(-27,-20,-21,-42)}};
      P(sole,BOOT);shade(sole,()=>{c.fillStyle=BOOT2;c.fillRect(-40,-3,120,12);el(-20,-20,12,40,'rgba(70,25,5,.35)',0);if(!back)el(42,-15,15,5,'rgba(255,200,150,.35)',0,-.1)});
      P(()=>{c.moveTo(-29,-56);c.quadraticCurveTo(0,-63,28,-56);c.quadraticCurveTo(34,-44,27,-34);c.quadraticCurveTo(0,-26,-28,-34);c.quadraticCurveTo(-34,-44,-29,-56)},'#9d5122');P(()=>{c.moveTo(-28,-37);c.quadraticCurveTo(0,-29,27,-37)},null,4,BOOT2)},f[0],f[1],A)}}
const coatPath=()=>{c.moveTo(-50,-160);c.bezierCurveTo(-96,-128,-108,-70,-98,-34);c.quadraticCurveTo(-112,0,-120,30);c.quadraticCurveTo(0,72,120,30);c.quadraticCurveTo(114,0,102,-34);c.bezierCurveTo(112,-70,100,-128,52,-160);c.quadraticCurveTo(0,-180,-50,-160)};
function coat(p,back){const R=p.soot?'#b22a33':RED;
  if(!back)el(0,39,108,20,'#4a3a44');
  P(coatPath,R);shade(coatPath,()=>{c.fillStyle=p.soot?'#8a1822':RED2;c.beginPath();c.moveTo(140,-190);c.lineTo(62,-160);c.bezierCurveTo(78,-90,80,-20,70,80);c.lineTo(150,80);c.fill();el(-52,-96,17,40,p.soot?'#c4434b':RED3,0,.35);
    if(back){line([[0,-160],[0,60]],3,RED2)}
    else{const X=6;c.fillStyle=p.soot?'#d8d2d8':FUR;c.fillRect(X-4,-170,44,250);c.fillStyle=FUR2;c.fillRect(X+26,-170,14,250);line([[X-4,-170],[X-4,60]],2.5,O);line([[X+40,-170],[X+40,60]],2.5,O)}});
  P(()=>{c.moveTo(-100,-46);c.quadraticCurveTo(0,-14,104,-46);c.lineTo(107,-16);c.quadraticCurveTo(0,18,-104,-16);c.closePath()},'#4a1a10');P(()=>{c.moveTo(-98,-37);c.quadraticCurveTo(0,-5,102,-37)},null,4,'#7c3a24');
  if(!back){rr(2,-37,50,42,7,'#f5b81f');rr(13,-27,28,22,3,'#4a1a10',4);line([[13,-16],[33,-16]],6,'#ffd970')}
  const hem=()=>{c.moveTo(-117,8);c.quadraticCurveTo(0,48,117,8);c.quadraticCurveTo(130,22,125,40);c.quadraticCurveTo(0,86,-125,40);c.quadraticCurveTo(-130,22,-117,8)};
  P(hem,p.soot?'#d8d2d8':FUR);shade(hem,()=>P(()=>{c.moveTo(-130,42);c.quadraticCurveTo(0,72,60,48);c.lineTo(140,0);c.lineTo(140,100);c.lineTo(-130,100)},FUR2,0))}
function hatShape(t,w,soot){const f=soot?'#ddd6dd':FUR,sw=w*22,H=()=>{c.moveTo(-54,-44);c.bezierCurveTo(-46,-112,6,-140,44,-118);c.bezierCurveTo(88,-104,104+sw,-52,106+sw,14);c.quadraticCurveTo(92+sw,24,78+sw,12);c.bezierCurveTo(78+sw*.6,-34,72,-56,58,-46)};
  P(H,soot?'#b22a33':RED);shade(H,()=>{P(()=>{c.moveTo(34,-124);c.bezierCurveTo(66,-96,72,-60,70,-30);c.lineTo(130+sw,40);c.lineTo(130+sw,-130)},soot?'#8a1822':RED2,0);el(-14,-104,22,9,RED3,0,-.5)});
  P(()=>{c.moveTo(38,-114);c.quadraticCurveTo(66,-92,70,-56)},null,4,'#7d0c16');
  G(()=>{P(()=>{for(let i=0;i<=22;i++){const a=i/22*TAU,r=i%2?18:23;c.lineTo(cos(a)*r,sin(a)*r)}c.closePath()},f);el(5,6,12,undefined,FUR2,0)},94+sw,30,w*.5);
  const B=()=>{c.moveTo(-72,-32);c.bezierCurveTo(-88,-62,-62,-80,-36,-78);c.bezierCurveTo(4,-90,50,-82,70,-62);c.bezierCurveTo(88,-44,78,-22,62,-22);c.bezierCurveTo(30,-44,-30,-48,-54,-30);c.quadraticCurveTo(-64,-24,-72,-32)};
  P(B,f);shade(B,()=>P(()=>{c.moveTo(-80,-24);c.bezierCurveTo(-40,-58,40,-56,60,-34);c.lineTo(90,-60);c.lineTo(80,0);c.lineTo(-80,0)},FUR2,0))}
function santaHead(t,p){const so=p.soot,sk=so?'#cb9a86':'#f7bfae',sk2=so?'#a97663':'#e99a88',W1=so?'#d9d3da':FUR,W2=so?'#b3aab6':FUR2,k=p.eye||'drunk',sw=sin(t*2.6)*7;
  // cheveux + visage
  for(const s of[-1,1])P(()=>{c.moveTo(s*44,-46);c.quadraticCurveTo(s*80,-30,s*68,4);c.quadraticCurveTo(s*82,16,s*66,34);c.lineTo(s*40,20);c.closePath()},W1);
  if(p.hat===false){el(0,-18,57,57,sk);el(-16,-52,17,8,'rgba(255,255,255,.5)',0,-.4);P(()=>{c.moveTo(-8,-73);c.bezierCurveTo(-30,-104,4,-112,8,-94);c.moveTo(4,-74);c.bezierCurveTo(8,-112,38,-104,28,-88)},null,14);P(()=>{c.moveTo(-8,-73);c.bezierCurveTo(-30,-104,4,-112,8,-94);c.moveTo(4,-74);c.bezierCurveTo(8,-112,38,-104,28,-88)},null,6,'#fff')}
  else el(0,-10-24*(p.big||0),57,54+26*(p.big||0),sk);
  // barbe en pointe qui flotte
  const Bd=()=>{c.moveTo(-58,-4);c.quadraticCurveTo(-88,22,-80,56);c.lineTo(-72,50);c.quadraticCurveTo(-76,86,-50,112);c.lineTo(-48,100);c.quadraticCurveTo(-30,140,-4+sw,168);c.quadraticCurveTo(0+sw*.8,150,4+sw*.7,146);c.quadraticCurveTo(20,142,34+sw*.5,128);c.lineTo(32,116);c.quadraticCurveTo(66,96,76,58);c.lineTo(82,64);c.quadraticCurveTo(90,20,60,-4);c.quadraticCurveTo(40,30,0,30);c.quadraticCurveTo(-40,30,-58,-4)};
  P(Bd,W1);shade(Bd,()=>{P(()=>{c.moveTo(90,-10);c.quadraticCurveTo(66,70,14,112);c.quadraticCurveTo(0,140,-6+sw,170);c.lineTo(90,170)},W2,0);for(const q of[[-46,62,-32,102],[-18,86,-8,132],[22,82,16,110]])P(()=>{c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[0]+1,q[3]-18,q[2],q[3])},null,4,so?'#9b91a0':'#b9c6d6')});
  // bouche
  const m=Math.max(p.mouth||0,k=='wide'?.05:k=='x'||k=='spiral'?.1:.34),w=k=='wide'?20:29,d=12+m*46,Mo=()=>{c.moveTo(4-w,42);c.quadraticCurveTo(4,54,4+w,42);c.bezierCurveTo(6+w,42+d*1.25,2-w*.7,48+d*1.25,4-w,42)};
  P(Mo,'#6b0f1c');shade(Mo,()=>el(6,48+d*.98,w*.7,d*.42,'#f0525e',0));
  // joues, moustache en croc
  el(-36,14,17,11,'rgba(235,70,70,.5)',0);el(42,14,17,11,'rgba(235,70,70,.5)',0);
  for(const s of[-1,1]){const Mu=()=>{c.moveTo(4,24);c.bezierCurveTo(4+s*24,16,4+s*46,40,4+s*66,22);c.quadraticCurveTo(4+s*80,10,4+s*80,-4);c.bezierCurveTo(4+s*98,28,4+s*66,60,4+s*36,56);c.quadraticCurveTo(4+s*12,54,4,40);c.closePath()};P(Mu,W1);shade(Mu,()=>P(()=>{c.moveTo(4,44);c.quadraticCurveTo(4+s*40,50,4+s*84,14);c.lineTo(4+s*90,70);c.lineTo(4,70)},W2,0))}
  // yeux, sourcils, nez
  const lid=so?'#b98572':'#eea796';const bg=p.big||0;if(bg&&p.hat!==false)G(()=>hatShape(t,p.swing||0,so),0,-46*bg,-.1*bg);
  eye(-17-9*bg,-14-16*bg,17*(1+.85*bg),k,t,1,lid,undefined,1-.5*bg,.25*(1-bg));eye(25+9*bg,-14-16*bg,17*(1+.85*bg),k,t,-1,lid,undefined,1-.5*bg,.25*(1-bg));
  const b=k=='wide'?-9-44*bg:sin(t*1.9)*3;for(const[x,dd,s]of[[-20,0,-1],[29,k=='drunk'?-7:0,1]])P(()=>{c.moveTo(x-s*15,-37+b+dd);c.quadraticCurveTo(x-s*2,-55+b+dd,x+s*19,-39+b+dd);c.lineTo(x+s*14,-34+b+dd);c.quadraticCurveTo(x,-43+b+dd,x-s*15,-37+b+dd)},'#fff');
  const Nz=()=>{c.moveTo(-14,10);c.bezierCurveTo(-26,16,-20,34,-6,31);c.quadraticCurveTo(5,41,17,31);c.bezierCurveTo(32,34,36,16,23,10);c.bezierCurveTo(18,-7,-8,-7,-14,10)};P(Nz,rg(3,8,3,30,'#ff9d90','#ee5a55'));el(1,8,7,5,'rgba(255,255,255,.7)',0,-.3);
  if(p.hat!==false&&!bg)hatShape(t,p.swing||0,so);
  if(so)alpha(.4,()=>{el(-32,0,14,9,'#2b2230',0,.5);el(44,2,12,8,'#2b2230',0);el(-48,74,16,12,'#4b4050',0);el(26,96,15,11,'#4b4050',0);el(6,-44,12,6,'#2b2230',0)})}
// origine aux pieds, regarde à droite
function santa(t,p){const j=p.hic||0;if(!p.noLegs)legs(p);
  G(()=>{c.translate(0,-j*16);const lh=p.lh||[-120,-130],rh=p.rh||[120,-130];
    const La=()=>sleeve([-64,-128],[lh[0],lh[1]+85],p.lb??14,p),Ra=()=>sleeve([66,-128],[rh[0],rh[1]+85],p.rb??-14,p),
      cap=x=>el(x,-127,24,22,p.soot?'#b22a33':RED,0),lo=p.front||(rh[1]+85>-40&&rh[0]<100);   // cap : fond l'épaule dans le manteau
    if(!p.front)La();if(!lo)Ra();coat(p);if(p.wet)shade(coatPath,()=>{const w=p.wet;c.fillStyle='rgba(52,2,12,.6)';c.beginPath();for(const[X,Y,A,B]of[[4,8,62,50],[-44,30,46,44],[52,34,46,42],[4,46,84,34]]){c.moveTo(X+A*w,Y);c.ellipse(X,Y,A*w,B*w,0,0,TAU)}c.fill();if(w>.3){const q=(w-.3)/.7;for(const[X,A]of[[-46,36],[4,40],[56,34]])el(X,50,A*q,21*q,'rgba(233,196,72,.72)',0)}});
    G(()=>santaHead(t,{...p,swing:(p.swing||0)+sin(t*3)*.35+j}),4,-206,(p.head||0)+sin(t*2.3)*.07-j*.15);
    if(p.mug)G(()=>mug(t),rh[0]+22,rh[1]+62,sin(t*2.7)*.3);
    if(p.front){La();cap(-60)}if(lo){Ra();cap(62)}},0,-85+(p.crouch||0),p.lean||0)}
function santaBack(t,p={}){const j=p.hic||0;legs({lf:[-44,0],rf:[44,0]},1);
  G(()=>{c.translate(0,-j*14);for(const s of[-1,1]){curve([s*62,-128],[s*156,-46],[s*50,-20],52,RED2,6);c.save();c.translate(-4,-5);curve([s*62,-128],[s*156,-46],[s*50,-20],38,RED,0);c.restore()}
    coat({},1);
    if(p.turn)G(()=>santaHead(t,{eye:p.eye,mouth:p.mouth,swing:sin(t*3)*.35}),4,-206,p.head||0);
    else G(()=>{for(const s of[-1,1])el(s*58,-4,12,16,'#f7bfae');const Hr=()=>{c.moveTo(-54,-40);c.bezierCurveTo(-76,20,-58,52,-44,58);c.lineTo(-36,46);c.lineTo(-20,68);c.lineTo(-4,50);c.lineTo(14,70);c.lineTo(28,48);c.lineTo(44,58);c.bezierCurveTo(60,50,76,20,56,-40);c.closePath()};P(Hr,FUR);shade(Hr,()=>P(()=>{c.moveTo(80,-40);c.quadraticCurveTo(50,30,-10,72);c.lineTo(90,80)},FUR2,0));hatShape(t,sin(t*3)*.35)},0,-202,p.head||0)},0,-85,p.lean||0)}
function mug(t){for(let i=0;i<3;i++){const k=(t*.8+i/3)%1;el(sin(t*3+i*2)*8,-46-k*60,7+k*9,undefined,`rgba(255,255,255,${.45*(1-k)})`,0)}P(()=>c.arc(28,-8,17,-1.4,1.4),null,24);P(()=>c.arc(28,-8,17,-1.4,1.4),null,16,'#e8eef5');rr(-26,-38,52,58,8,'#fff');c.fillStyle=FUR2;c.fillRect(12,-34,12,50);el(0,-37,25,8,'#8c1d40',4);star(-3,-6,13,RED,5,.45,0)}

// ---------- renne : regarde à droite
function deer(t,p={}){const s=p.s||0,b='#b06a35',b2='#87491f',cr='#efcfa3',j=p.hic||0,g=p.gal??0,ph=t*(p.sp||9)+s*2;
  const leg=(x,o,far)=>{const a=g*sin(ph+o),l=p.legs?p.legs(x,o):[x+a*38,-14-Math.max(0,cos(ph+o))*24*g],B=g*14*(x<0?1:-1);limb([x,-108],l,B,20,far?b2:b);el(l[0],l[1]-12,11,7,cr,3);P(()=>{c.moveTo(l[0]-10,l[1]-8);c.lineTo(l[0]+11,l[1]-8);c.quadraticCurveTo(l[0]+22,l[1]+6,l[0]+20,l[1]+13);c.lineTo(l[0]-13,l[1]+13);c.closePath()},'#4a2a1a')};
  leg(-52,0,1);leg(42,2.2,1);
  P(()=>{c.moveTo(-84,-160);c.quadraticCurveTo(-120,-198,-122,-160);c.quadraticCurveTo(-116,-140,-88,-140);c.closePath()},cr);
  const Bo=()=>c.ellipse(0,-134,99,55,-.03,0,TAU);
  P(()=>{c.moveTo(48,-176);c.quadraticCurveTo(80,-194,84,-240);c.lineTo(146,-216);c.quadraticCurveTo(136,-136,84,-104)},b);P(Bo,b);
  shade(Bo,()=>{P(()=>{c.moveTo(-110,-122);c.quadraticCurveTo(-20,-88,110,-124);c.lineTo(110,-60);c.lineTo(-110,-60)},b2,0);el(12,-84,74,18,cr,0);el(-40,-172,34,9,'rgba(255,215,160,.4)',0,-.15)});
  // poitrail touffu
  P(()=>{c.moveTo(100,-206);c.quadraticCurveTo(128,-196,143,-204);c.quadraticCurveTo(142,-160,122,-136);c.lineTo(116,-148);c.lineTo(104,-122);c.lineTo(98,-142);c.lineTo(84,-124);c.quadraticCurveTo(84,-176,100,-206)},cr);
  const Cl=()=>{c.moveTo(-32,-187);c.quadraticCurveTo(0,-199,36,-186);c.lineTo(42,-98);c.quadraticCurveTo(4,-80,-36,-96);c.closePath()};P(Cl,p.cloth||'#1f8a4c');shade(Cl,()=>{c.fillStyle='rgba(0,0,0,.18)';c.fillRect(20,-210,40,140);P(()=>{c.moveTo(-36,-106);c.quadraticCurveTo(4,-90,42,-108)},null,12,'#f5b81f')});
  leg(-70,1);leg(62,3.1);
  P(()=>{c.moveTo(68,-204);c.quadraticCurveTo(100,-174,146,-184);c.lineTo(142,-162);c.quadraticCurveTo(94,-154,60,-182);c.closePath()},p.scarf||RED);for(const q of[[84,-178],[106,-168],[129,-168]]){el(q[0],q[1],10,undefined,'#f5b81f');el(q[0]-3,q[1]-3,3,undefined,'#fff3b0',0);el(q[0],q[1]+4,2.4,undefined,'#5f3a08',0)}
  G(()=>{c.translate(0,-j*14);
    for(const q of[-1,1]){const x=q*20-6,A=[[[x,-32],[x+q*14,-66],[x+q*34,-86],[x+q*30,-124]],[[x+q*16,-68],[x+q*4,-92],[x+q*4,-104]],[[x+q*33,-88],[x+q*56,-98],[x+q*62,-114]]];for(const[w_,col]of[[18,O],[13,'#d9a869']])for(const l of A){c.beginPath();c.moveTo(...l[0]);for(let i=1;i<l.length-1;i++)c.quadraticCurveTo(...l[i],(l[i][0]+l[i+1][0])/2,(l[i][1]+l[i+1][1])/2);c.lineTo(...l.at(-1));c.lineWidth=w_;c.strokeStyle=col;c.stroke()}
      const cl=['#ff5a5a','#ffd23c','#4fd1ff','#8dff7a'];el(x+q*30,-126,8,undefined,cl[(Math.floor(t*4)+s+(q>0?1:0))%4],4);el(x+q*62,-116,8,undefined,cl[(Math.floor(t*4)+s+2)%4],4)}
    P(()=>{c.moveTo(-30,-22);c.bezierCurveTo(-66,-56,-104,-24,-86,-4);c.quadraticCurveTo(-62,12,-32,-2)},b);P(()=>{c.moveTo(-40,-16);c.bezierCurveTo(-60,-34,-82,-20,-78,-10);c.quadraticCurveTo(-60,-2,-40,-8)},'#f0b9a0',0);
    const Hd=()=>{c.moveTo(-46,0);c.bezierCurveTo(-48,-48,14,-58,40,-30);c.quadraticCurveTo(52,-6,70,-4);c.lineTo(70,40);c.quadraticCurveTo(10,60,-26,34);c.quadraticCurveTo(-46,22,-46,0)};P(Hd,b);shade(Hd,()=>el(-28,34,40,26,b2,0));P(()=>{c.moveTo(-6,-42);c.lineTo(2,-62);c.lineTo(10,-46);c.lineTo(20,-60);c.lineTo(22,-38)},b);
    const m=p.mouth||0;P(()=>{c.moveTo(18,34);c.quadraticCurveTo(46,46,74,32);c.quadraticCurveTo(60,54+m*18,40,52+m*18);c.quadraticCurveTo(24,50,18,34)},'#6b0f1c');
    if(p.tongue!==false&&!p.sober)G(()=>{P(()=>c.roundRect(-10,0,20,36+j*8,10),'#f27582',5);line([[0,4],[0,24]],2,'#c44a58')},52,40,sin(t*4+s)*.35);
    const Mz=()=>{c.moveTo(20,8);c.bezierCurveTo(30,-14,78,-18,90,6);c.bezierCurveTo(98,30,72,42,46,40);c.bezierCurveTo(20,40,12,24,20,8)};P(Mz,cr);shade(Mz,()=>el(50,44,46,14,'#d9ac7a',0));
    P(()=>c.ellipse(78,0,p.red?23:17,p.red?19:13,.15,0,TAU),p.red?rg(72,-6,2,26,'#ffb0a0','#ea1f2b'):'#3b2320');el(71,-6,6,4,'rgba(255,255,255,.75)',0,-.3);if(p.red)alpha(.22+.12*sin(t*7),()=>el(78,0,52,undefined,'#ff4040',0));
    el(20,18,12,8,'rgba(235,70,70,.45)',0);
    const sh=p.shock||0,k=p.sober?(sh>.02?'wide':p.blink?'shut':'dead'):p.eye||'drunk',T=p.sober?p.look??.8:t+s;if(p.blush)el(16,20,20,12,`rgba(255,60,70,${.75*p.blush})`,0);eye(2-9*sh,-13-13*sh,17*(1+.6*sh),k,T,1,'#8e5226','#6b3a14',1-.4*sh,(p.look??.25)*.45);eye(37+3*sh,-15-13*sh,15*(1+.6*sh),k,T,-1,'#8e5226','#6b3a14',1-.4*sh,(p.look??.25)*.45);
    if(p.sober)G(()=>{el(1,-12,23,undefined,null,5.5,0,'#241826');el(39,-14,20,undefined,null,5.5,0,'#241826');line([[-22,-13],[-46,-17]],5,'#241826')},16*sh,24*sh,.16*sh);
    for(const[x,q]of[[0,-1],[38,1]])line(p.sober?[[x-10-6*sh,-41-34*sh],[x+10-6*sh,-41-34*sh-q*5*sh]]:[[x-9,-38+(k=='wide'?-6:q*2)],[x+8,-40+(k=='wide'?-6:-q*2)]],5,'#5a2c10');
  },122,-248,p.sober?(p.head||0)+.02*sin(t*1.5):(p.head||0)+sin(t*2.6+s*1.7)*.16);
  if(p.sober)G(()=>{poly([[0,0],[-26,-17],[-26,17]],'#c21f33',5);poly([[0,0],[26,-17],[26,17]],'#c21f33',5);el(0,0,8,9,'#e8475a',4)},118,-176,.1)}
