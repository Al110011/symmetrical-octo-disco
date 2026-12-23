const S_=.62, walk=(ph,st=46,up=30)=>({lf:[-34+sin(ph)*st,-Math.max(0,cos(ph))*up],rf:[38-sin(ph)*st,-Math.max(0,-cos(ph))*up]});
const rider=(t,p={},x=22,y=-66,s=.88,f=1)=>()=>G(()=>santa(t,{noLegs:1,...p}),x,y,p.rot||0,s*f,s);

function titleTxt(txt,x,y,fs,t,o={}){c.font=fs+'px Bangers';c.textAlign='center';let w=[...txt].map(l=>c.measureText(l).width+fs*.04),X=x-w.reduce((a,b)=>a+b)/2;
  [...txt].forEach((l,i)=>{const k=o.instant?1:E.el(clamp((t-(o.t0||0)-i*.05)/.7));if(k>0)G(()=>{c.lineJoin='round';c.lineWidth=fs*.16;c.strokeStyle=O;c.strokeText(l,0,0);c.lineWidth=fs*.07;c.strokeStyle='#fff';c.strokeText(l,0,0);c.fillStyle=(o.cols||['#ff4a55','#3fbf78'])[i%2];c.fillText(l,0,0)},X+w[i]/2+(o.dx?o.dx(i,X,w)||0:0),y+sin(t*2.4+i*.8)*fs*.07+(1-k)*-300+(o.dy?o.dy(i):0),sin(t*1.9+i*1.3)*.12,k||.01);X+=w[i]})}

function s0(t){sky(t,{moon:[960,420,330]});cloud(200+t*30,300,1.2);cloud(1500-t*24,640,1.4);hill(t*60,900,'#d9dcff',1);
  G(()=>team(t,{santa:rider(t,{lh:[-120,-280],rh:[130,-290]})}),lerp(-520,2100,t/3.6),430+sin(t*3.4)*110,cos(t*3.4)*.28,.36);
  titleTxt('LE PÈRE NOËL',960,660,190,t,{t0:.3});titleTxt('EST POMPETTE',960,860,190,t,{t0:.9,cols:['#ffd23c','#fff']});snow(t)}

function s1(t){sky(t,{moon:[1560,230,130]});for(let i=0;i<5;i++)cloud(((i*560-t*230)%2800+2800)%2800-400,160+rnd(i)*420,.8+rnd(i+3)*.8,.7);
  hill(t*300,960,'#aab0e6',1);hill(t*560,1040,'#eef0ff',0);
  const h=hicJ(t),e=mouth(t),pt=seg(t,6.9,7.2);
  G(()=>{c.translate(-500,0);team(t,{amp:1.15,santa:rider(t,{mouth:Math.max(e,h*.7),hic:h,lean:sin(t*2)*.16,mug:1,rh:[135+sin(t*2)*10,-215-pt*60+sin(t*3)*16],lh:[-120,-190-e*50],eye:t<6?'happy':'drunk'}),
      deer:[{flip:t>6.9,eye:t>6.9?'x':'drunk'},{},{}]})},
    960+sin(t*1.1)*40-(1-E.o(clamp((t-3.3)/1)))*1700+E.i(clamp((t-7.4)/.85))*2300,740+sin(t*1.9)*60,sin(t*1.5)*.1,.95);
  snow(t,110,6);
  bubble(t,'ho','Ho ! Ho ! Hooo !',850,150,590,330);
  hicFx(t,690,420)}

const RY=820;
function roofset(t,cx){sky(t,{moon:[330,230,110]});cloud(900,240,1.1,.6);cloud(1650,380,.9,.6);hill(1500,900,'#9aa0dc',1);}
// éjecté : le traîneau tape une cheminée, le Père Noël vole jusqu'au toit d'à côté, le renne sobre ramène le traîneau et se gare.
// Finit exactement sur la première image de s3 (t=26) : même décor, mêmes poses, aucune coupe.
const EJ=20.375,HIT=1.2,LAND=2.35;
function s2(t){const u=t-EJ,B=150*.85,RA=880,CA=-1250,dl=q=>u>q?Math.exp(-(u-q)*7):0,sh=dl(HIT)+dl(LAND)*.8;
  // caméra
  const f=clamp((u-HIT)/(LAND-HIT)),g=seg(u,3.7,4.25)*(1-seg(u,5.05,5.6)),z=lerp(lerp(1.25,1,seg(u,HIT,LAND)),1.5,g),
    vx=lerp(kf(u,[[0,-1750],[HIT,-1420,'l'],[LAND+.1,960,'io']]),500,g),vy=lerp(lerp(600,H/2,seg(u,HIT,LAND)),680,g),cam=vx-W/2;
  sky(t,{moon:[330-(g?0:Math.min(0,cam)*.06),230,110]});const cp=g?0:Math.min(0,cam);cloud(900-cp*.15,240,1.1,.6);cloud(1650-cp*.15,380,.9,.6);cloud(-cp*.15+100,300,.8,.5);hill(1500+cp*.4,900,'#9aa0dc',1);
  c.save();c.translate(W/2+sin(t*70)*20*sh,H/2+cos(t*63)*24*sh);c.scale(z,z);c.translate(-vx,-vy);
  if(u<HIT)chimney(CA,RA+10,150,230);else{chimney(CA,RA+10,150,95,{snow:false});poly([[CA-75,RA-80],[CA-50,RA-118],[CA-22,RA-88],[CA+12,RA-126],[CA+40,RA-90],[CA+75,RA-104],[CA+75,RA-70],[CA-75,RA-70]],'#b5533c',7)}
  house(-2700,RA,1830,'#e8b98a',3,t);chimney(1400,RY+10,230,210);house(-500,RY,3000,'#d9a5b5',14,t);
  // traîneau : choc, puis retour tout en douceur
  const back=u>2.9,pk=seg(u,2.9,4.2,'o'),rc=u>HIT?1-Math.exp(-(u-HIT)*6):0;
  const sx=back?lerp(-900,110,pk):lerp(-3000,-1335,clamp(u/HIT))-rc*90,sy=back?RY+4-300*(1-seg(u,2.9,4.15)):lerp(500,RA-70,E.i(clamp(u/HIT)))+rc*74,wob=back?0:u<HIT?sin(t*9)*.12:sin((u-HIT)*22)*.14*Math.exp(-(u-HIT)*3);
  const no=u>4.55&&u<5.2?sin((u-4.55)/.65*TAU*1.5)*.13:0,fly=back?1-pk:1;
  G(()=>team(t,{amp:.12,pos:i=>[330+i*245,back?-fly*30*i:lerp(-190-i*30,-20,rc)+sin(t*9+i*2)*26*(1-rc),back?sin(t*1.6+i*2)*.04-fly*.12:sin(t*8+i*2)*.22*(1-rc)],
      deer:[0,1,2].map(i=>({gal:back?fly:1-rc,sp:back?9:16,look:back?.95:0,blink:i==1&&u>4.35&&u<4.5,head:i==1?no:0,eye:back?['spiral','closed','drunk'][i]:'wide'})),
      santa:u<HIT?rider(t,{eye:'wide',mouth:.9,lean:.2+sin(t*8)*.15,lh:[-120,-290+sin(t*22)*30],rh:[130,-290+cos(t*22)*30]}):null}),sx,sy,wob+(back?-.06*fly:0),.46);
  // Père Noël : vol plané, plat ventre, glissade, il se relève
  if(u>=HIT){const up=seg(u,4.45,5.1),w=seg(u,4.9,5.45),fl=u<LAND,sq=fl?0:Math.exp(-(u-LAND)*9)*.35;
    const x=fl?lerp(-1330,570,f):lerp(570,770,E.o(clamp((u-LAND)/.7))),y=fl?lerp(RA-150,RY-78,f)-sin(f*PI)*430:lerp(RY-78,RY-B,up)-sin(up*PI)*24,rot=fl?lerp(0,TAU*1.25,f):lerp(PI/2,0,up),L=(a,b)=>lerp(a,b,w);
    const wk=walk(t*9,58),p=fl?{eye:'wide',big:.4,mouth:1,...walk(t*20,60,50),lh:[-140,-300+sin(t*24)*40],rh:[140,-300+cos(t*24)*40]}:
      {eye:w>.5?'drunk':u<4?'spiral':'wide',mouth:L(u<LAND+.5?.8:.2,0),lean:L(0,sin(t*3.1)*.3),lh:[L(-150,-135),L(-250,-170+sin(t*4.2)*70)],rh:[L(150,135),L(-250,-170-sin(t*4.2)*70)],lf:[L(-52,wk.lf[0]),L(0,wk.lf[1])],rf:[L(56,wk.rf[0]),L(0,wk.rf[1])]};
    G(()=>G(()=>santa(t,p),0,B,0,.85),x,y+sq*50,rot,1-sq,1+sq*.5);
    if(!fl&&u<LAND+.75)for(let i=0;i<9;i++){const k=((u-LAND)*2.2+i/9)%1;el(x+170-k*150,RY-10-sin(k*PI)*90,14+k*26,undefined,`rgba(255,255,255,${(1-k)*(1-seg(u,LAND+.4,LAND+.75))})`,0)}
    if(u>LAND+.35&&u<4.5)stars(t,x+190,RY-215)}
  debris(t,EJ+HIT,CA,RA-140,26,['#c8644a','#a84a35','#bf5a42']);puff(t,EJ+LAND,640,RY-20,'#fff',1.1);
  c.restore();
  boom(t,EJ+HIT,'CRAC !',1250,250,1.15);boom(t,EJ+LAND,'SBLAAAF !',1180,300,1.15,'#8de0ff',.95,'#2a4ad8');snow(t,100,2)}

// il titube, rate l'escalade, tangue sur le rebord et bascule dedans
const BM=36.85; // impact dans les cendres
function s3(t){const sk=t>BM?Math.exp(-(t-BM)*5):0;c.save();c.translate(sin(t*75)*20*sk,cos(t*66)*24*sk);const q=(.7*seg(t,27.95,28.9)+.3*seg(t,31.5,33))*(1-seg(t,36.35,36.65)),v=seg(t,35.5,35.68)*(1-seg(t,36.35,36.65)),z=lerp(1+.55*q+.12*seg(t,34.1,35.3)*q,2.7,v);c.translate(W/2,H/2);c.scale(z,z);c.translate(-lerp(lerp(W/2,1370,q),1402,v),-lerp(lerp(H/2,470,q),432,v));s3in(t);c.restore()}
function s3in(t){roofset(t);
  const h=hicJ(t),CX=1400,TOP=594,B=150*.85,up=RY-B,e=0;
  G(()=>team(t,{amp:.12,pos:i=>[330+i*245,0,sin(t*1.6+i*2)*.04],deer:[0,1,2].map(i=>({gal:0,look:t<39?.95:0,blink:t>39.35&&t<39.55,eye:t>BM-.1&&t<BM+1.4?'wide':['spiral','closed','drunk'][i]}))}),110,RY+4,0,.46);
  let x=kf(t,[[26,770],[26.8,1010],[27.1,965],[27.65,1200]]),y=up,rot=0,p={eye:'drunk',mouth:h*.7,hic:h,lean:sin(t*3.1)*.3,lh:[-135,-170+sin(t*4.2)*70],rh:[135,-170-sin(t*4.2)*70]};
  if(t<27.7)Object.assign(p,walk(t*9,58));
  else if(t<31.5){ // il se hisse à la force des bras, pose un pied, dérape, le repose, se redresse
    const fy=kf(t,[[27.65,820],[27.98,820],[28.35,752,'o'],[28.5,776],[28.88,694,'o'],[29,708],[29.5,640],[29.98,636],[30.14,694],[30.36,694],[30.7,640],[31.22,598],[31.5,598]]);
    x=kf(t,[[27.65,1200],[28,1206],[28.9,1238],[29.5,1350],[30.7,1350],[31.22,CX],[31.5,CX]]);y=fy-B;
    const g=seg(t,27.68,27.94),w=seg(t,28.88,29.4),o=seg(t,31,31.4),L=q=>(q-x)/.85,hy=(588-fy)/.85,foot=(598-fy)/.85,f1=seg(t,29.52,29.8)*(1-seg(t,29.96,30.14)),sl=seg(t,29.93,30.1)*(1-seg(t,30.14,30.36)),f2=seg(t,30.38,30.66),st=seg(t,30.7,31.2),ped=(1-seg(t,29.4,29.6))*g,k=t*24;
    p.lh=[lerp(lerp(-135,L(lerp(1284,1268,w)),g),-150+cos((t+.8)*16)*36,o),lerp(lerp(-170,hy,g),-205+sin((t+.8)*16)*110,o)];
    p.rh=[lerp(lerp(135,L(lerp(1322,1434,w)-48*Math.max(f1,f2)),g),150-cos((t+.8)*16+1)*36,o),lerp(lerp(-170,hy,g),-205+cos((t+.8)*16)*110,o)];
    p.front=t>28.9&&t<31.12;p.lb=lerp(14,-16,w)*(1-o)+14*o;p.rb=lerp(-14,16,w)*(1-o)-14*o;
    const on=Math.max(f1,f2);p.lf=[-34+sin(k)*34*ped-10*sl,-cos(k)*20*ped-Math.max(0,sin(st*PI))*30];
    p.rf=[lerp(lerp(38-sin(k)*34*ped,146,on),38,st)+sl*62,lerp(cos(k)*20*ped,foot,on)*(1-st)-sin(st*PI)*8+sl*-62];
    p.lean=.1*g*(1-w)-.2*on*(1-st)-.12*sl;p.eye=sl>.15||t>31.25?'wide':t<29.5?'closed':'drunk';p.mouth=sl>.15?.9:t<29.5?.35:.25}
  else{ // debout sur la glace : ça part en avant, ça part en arrière, ça tient... et il tombe tout droit
    const act=seg(t,31.75,31.9)*(1-seg(t,33.8,34.05)),sl=kf(t,[[31.5,0],[31.75,0],[32.25,92,'o'],[32.9,76],[33.4,-86],[33.8,22],[34.05,0]]),fw=seg(t,31.75,32.05)*(1-seg(t,32.85,33.15)),bw=seg(t,33.05,33.25)*(1-seg(t,33.55,33.85)),cal=seg(t,33.85,34.1),ph=t*27,d=Math.max(0,t-35.82);
    rot=-.2*fw+.17*bw;x=CX+sl+B*sin(rot);y=TOP+4-B*cos(rot)+1150*d*d;p.lean=-.16*fw+.14*bw;
    p.eye=t>35.36?'wide':cal>.5?'happy':'wide';p.big=t>35.56?.35*seg(t,35.56,35.7)+.75*seg(t,35.7,36.2,'l')+.03*sin(t*60):0;p.mouth=t>35.36?lerp(.3,1,seg(t,35.5,35.8)):cal>.5?.5:.75;if(t>34.1&&t<35.36)p.head=-.1*cal;
    p.lf=[-34+sin(ph)*58*act+46*fw-40*bw,-Math.max(0,cos(ph))*30*act];p.rf=[38-sin(ph)*58*act+62*fw-46*bw,-Math.max(0,-cos(ph))*30*act];
    const up2=seg(t,35.82,36.05);p.lh=[lerp(lerp(-150+cos(t*16)*36,-165,cal),-138,up2),lerp(lerp(-205+sin(t*16)*110,-255,cal),-335,up2)];p.rh=[lerp(lerp(150-cos(t*16+1)*36,165,cal),138,up2),lerp(lerp(-205+cos(t*16)*110,-255,cal),-335,up2)]}
  hicFx(t,CX+215,TOP-300,'hic',.42);
  const S=()=>G(()=>santa(t,p),x-B*sin(rot),y+B*cos(rot),rot,.85),inside=t>35.82;
  if(inside&&t<36.5){c.save();c.beginPath();c.rect(-300,-900,2600,900+TOP);c.rect(CX-105,TOP,210,400);c.clip();S();c.restore()}
  chimney(CX,RY+10,230,210+(t>36.4&&t<BM?Math.abs(sin(t*30))*6:t>BM&&t<BM+.7?sin(t*60)*9*(BM+.7-t):0),{snow:t<28});house(-500,RY,3000,'#d9a5b5',14,t);
  if(t>28){rr(CX-134,TOP-24,268,15,7,'#c9f1ff',5,'#5f9cc4');for(let i=0;i<7;i++){const X=CX-118+i*39,L=16+rnd(i+5)*24;poly([[X-8,TOP-10],[X+8,TOP-10],[X,TOP-10+L]],'#c9f1ff',4,'#5f9cc4')}line([[CX-112,TOP-18],[CX-20,TOP-18]],4,'#fff')}
  ash(t,BM+.02,CX,TOP+10,{h:620,wind:-60});if(t>BM&&t<BM+2)debris(t,BM+.02,CX,TOP-20,10,['#5b3a34','#3a3038','#b5533c'],{v:240,s:.8,dry:1});
  if(!inside)S();
  puff(t,28,CX-40,TOP-24,'#fff',.8);snow(t,100,2);
  boom(t,BM,'BOUM !',1000,430,1.25,'#ff8a3c');0}

// ---------- salon
const FX=330,FL=900,BX=1130;
const sx4=t=>kf(t,[[45,FX],[46.3,500],[47.1,520],[49.3,905],[57.6,905],[58.7,560,'o'],[59.6,1500],[60.25,1590],[60.64,1570],[61.15,FX,'i']]);
const nx4=t=>kf(t,[[57.6,1060],[58.6,690,'o'],[58.9,720],[59.9,1300],[60.6,1410],[61.45,420,'i'],[61.7,470,'o']]);
function room(t){c.fillStyle='#7b3f58';c.fillRect(-300,-300,W+600,H+600);for(let i=-3;i<24;i++){c.fillStyle='#864863';c.fillRect(i*96,-300,48,1300)}
  c.fillStyle='#5b3040';c.fillRect(-300,740,W+600,170);for(let i=-2;i<14;i++)rr(i*160+10,762,140,120,6,'#6b3a4b',5,'#472433');
  c.fillStyle=lg(0,FL-20,0,H,'#a9683f','#74402a');c.fillRect(-300,FL-20,W+600,500);line([[-300,FL-20],[W+300,FL-20]],8,O);
  el(1010,FL+60,560,66,'#c43a4a',7);el(1010,FL+60,470,50,null,8,0,'#ffd76a');
  // fenêtre
  rr(720,190,280,330,10,'#fff',7);c.save();c.beginPath();c.rect(742,212,236,286);c.clip();c.fillStyle='#22307a';c.fillRect(742,212,236,286);el(920,270,30,undefined,'#fff3c0',0);for(let i=0;i<26;i++)el(742+rnd(i)*236,212+((rnd(i+5)*286+t*60)%286),4,undefined,'#fff',0);c.restore();line([[860,212],[860,498]],12,'#fff');line([[742,355],[978,355]],12,'#fff');
  P(()=>{c.moveTo(690,170);c.quadraticCurveTo(760,350,700,540);c.lineTo(650,540);c.lineTo(650,170);c.closePath()},'#2f8f5b');P(()=>{c.moveTo(1030,170);c.quadraticCurveTo(960,350,1020,540);c.lineTo(1070,540);c.lineTo(1070,170);c.closePath()},'#2f8f5b');rr(630,150,460,24,12,'#ffc93c');
  // portrait de famille : l'indice
  rr(1150,200,250,250,8,'#d99a35',8);rr(1172,222,206,206,4,'#bfe3d2',5);snakeBody([...Array(16)].map((_,i)=>[1265+sin(i*.5)*24,428-i*7]),36,34);G(()=>snakeHead(0,0,0,0,{sc:.75}),1258,318);poly([[1225,372],[1262,384],[1225,400]],'#e02a3a',4);poly([[1299,372],[1262,384],[1299,400]],'#e02a3a',4);rr(1205,436,140,38,5,'#ffe9a8',5);c.font='28px Lilita';c.textAlign='center';c.fillStyle=O;c.fillText('KIKI',1275,465)}
function warm(){c.fillStyle=rg(1000,420,200,1300,'rgba(255,190,110,.20)','rgba(40,5,30,.42)');c.fillRect(-300,-300,W+600,H+600)}
function fireplace(t,inner){c.fillStyle='#8f4636';rr(FX-215,-320,430,900,0,'#a3503d');rr(FX-245,480,490,FL-480,6,'#b5604a');for(let r=0;r<14;r++)for(let k=0;k<10;k++)if(rnd(r*9+k)>.55){c.fillStyle='rgba(70,20,20,.18)';c.fillRect(FX-235+k*48+(r%2)*22,490+r*29,42,23)}
  P(()=>{c.moveTo(FX-160,FL);c.lineTo(FX-160,640);c.quadraticCurveTo(FX,520,FX+160,640);c.lineTo(FX+160,FL);c.closePath()},'#1d1226',8);if(inner){c.save();c.beginPath();c.moveTo(FX-160,FL+20);c.lineTo(FX-160,640);c.quadraticCurveTo(FX,520,FX+160,640);c.lineTo(FX+160,FL+20);c.clip();inner();c.restore()}
  rr(FX-275,450,550,40,8,'#7a4a2c',7);for(const[i,cl]of[[0,'#e02a3a'],[1,'#3fbf78'],[2,'#ffc93c']])G(()=>{P(()=>{c.moveTo(-24,0);c.lineTo(-24,76);c.quadraticCurveTo(-24,112,12,112);c.lineTo(38,112);c.quadraticCurveTo(52,84,22,76);c.lineTo(24,0);c.closePath()},cl);rr(-30,-8,60,26,8,'#fff',5)},FX-190+i*190,492,sin(t*1.6+i)*.05,i==1?.6:.8)}
const TX=1710,TY=FL+30;
function tree(t,o={}){const cl=['#ff5a5a','#ffd23c','#4fd1ff','#ff8ad8'],bare=o.d>=0,st=o.star||[0,-660,0];
  const balls=()=>{for(let i=0;i<20;i++){const r=Math.floor(i/5),q=((i%5)-2)/2.3,w=205-r*46;if(bare&&i%5==2)continue;const X=q*w,Y=-84-r*120+Math.abs(q)*6;if(bare)line([[X,Y-26],[X,Y]],3,O);el(X,Y,15,undefined,cl[(i+Math.floor(t*2))%4],5)}};
  G(()=>{
    if(!bare){rr(-28,-90,56,90,4,'#7a4a2c');for(let i=0;i<4;i++){const w=230-i*46,y=-70-i*120;P(()=>{c.moveTo(-w,y);c.quadraticCurveTo(0,y+44,w,y);c.lineTo(0,y-210);c.closePath()},lg(-w,0,w,0,'#3aa35f','#1d6a42'));P(()=>{c.moveTo(-w*.8,y+4);c.quadraticCurveTo(0,y+40,w*.8,y+4)},null,14,'rgba(255,215,110,.9)')}balls()}
    else{for(const[e,col]of[[9,O],[0,'#8a5a36']]){for(let r=0;r<4;r++)for(const sd of[-1,1]){const w=(205-r*46)*sd,y=-112-r*120;limb([0,y-34],[w,y],-14*sd,13-r*2+e,col);limb([w*.45,y-22],[w*.62,y-62],4,7+e,col);limb([w*.7,y-12],[w*.92,y-40],4,6+e,col)}line([[0,0],[0,-640]],24+e,col)}balls()}
    G(()=>star(0,0,46,'#ffd23c',5,.45,6),st[0],st[1],st[2])},TX,TY,o.k||0);
  if(o.mid)o.mid();
  if(bare){const g=['#3aa35f','#2b8850','#1d6a42'],pile=seg(o.d,.3,.62);
    if(pile>0)P(()=>{c.moveTo(TX-300,TY+22);c.bezierCurveTo(TX-200,TY-10-70*pile,TX-110,TY-20-80*pile,TX,TY-16-74*pile);c.bezierCurveTo(TX+120,TY-20-80*pile,TX+210,TY-10-60*pile,TX+300,TY+22);c.quadraticCurveTo(TX,TY+50,TX-300,TY+22)},'#2b8850',7);
    for(let i=0;i<460;i++){const L=Math.floor(Math.pow(rnd(i),1.35)*4),v=rnd(i+500),w=230-L*46,X=(rnd(i+1000)*2-1)*w*(1-v)*.98,d=Math.max(0,o.d-rnd(i+1500)*.06),end=TY+14-(1-Math.min(1,Math.abs(X)/290))*82*rnd(i+2000),y=Math.min(end,TY-60-L*120-v*200+1500*d*d),on=y>=end,a=on?rnd(i+2500)*PI:PI/2+(rnd(i+2500)-.5)*1.2,xx=TX+X*(1+.25*clamp(o.d/.6)),l=on?17:24;line([[xx-cos(a)*l,y-sin(a)*l*(on?.35:1)],[xx+cos(a)*l,y+sin(a)*l*(on?.35:1)]],on?6:11,g[i%3])}}
  gift(1520,FL+16,84,'#4fa8ff','#fff');gift(1604,FL+34,66,'#ffc93c','#e02a3a',.1);gift(1860,FL+22,90,'#e02a3a','#ffd23c')}
function basket(){G(()=>{P(()=>{c.moveTo(-190,-90);c.lineTo(190,-90);c.quadraticCurveTo(180,20,130,24);c.lineTo(-130,24);c.quadraticCurveTo(-180,20,-190,-90)},'#d9a25c',7);c.save();c.clip();for(let r=0;r<5;r++)for(let i=-9;i<10;i++)rr(i*44+(r%2)*22-20,-84+r*24,38,16,7,'#c0853f',0);c.restore();rr(-202,-108,404,32,16,'#e8b874',7);rr(-62,-62,124,52,8,'#fff');c.font='38px Lilita';c.textAlign='center';c.fillStyle=O;c.fillText('KIKI',0,-22)},BX,FL+26);}
function s4(t){const z=seg(t,54.5,55.1)*(1-seg(t,57.5,57.7)),sh=t>45?1.6*Math.exp(-(t-45)*6):0;
  const zx=1010,zy=560,k=1+z*.62;
  c.save();c.translate(W/2+sin(t*70)*16*sh,H/2+cos(t*61)*16*sh);c.scale(k,k);c.translate(-lerp(W/2,zx,z),-lerp(H/2,zy,z));
  room(t);warm();
  const run=t>57.6,x=sx4(t),v=sx4(t+.03)-sx4(t-.03),h=hicJ(t),e=mouth(t);let y=FL+36,sc=.95,f=1,rot=0;
  const p={soot:1,hat:t<60.6,hic:h,mouth:Math.max(e,h*.7),lean:sin(t*2.5)*.13,lh:[-130,-140+sin(t*2)*20],rh:[130,-140]};
  if(t<46.4){sc=lerp(.62,.95,seg(t,45.7,46.4));y=t<45?lerp(300,FL+10,E.i(clamp((t-44.7)/.3))):lerp(FL,FL+36,seg(t,45.7,46.3));if(t<45.8){p.eye='spiral';p.crouch=30}}
  if((t>45.9&&t<46.4)||(t>47.4&&t<49.3))Object.assign(p,walk(t*7.5));
  if(t>47&&t<49.3){p.eye='happy';p.rh=[165,-190];p.lh=[-90,-260]}
  const rise=seg(t,52.2,54.2),up=h2=>0;const HX=BX-40+sin(t*1.8)*12,HY=lerp(800,560,rise)+sin(t*2.3)*7*rise;
  if(t>49.3&&!run){p.eye=t<54.9?(t>51.5?'happy':'drunk'):'wide';p.lean=lerp(.2,.05,rise);const pt=sin(t*(t<54.8?7:0));p.rh=rise<.05?[195+pt*34,-250]:[(HX-x)/.95-34+pt*18,(lerp(740,HY-40,rise)-y)/.95+Math.abs(pt)*8];p.rb=-26;if(t>54.9&&t<55.3)p.rh=[190,-300];if(t>=55.3){p.rh=[130+sin(t*40)*3,-120];p.lean=-.12+sin(t*40)*.006}}
  if(run){Object.assign(p,walk(t*19,70,50));p.eye='wide';p.lh=[-110,-330+sin(t*22)*30];p.rh=[120,-330+cos(t*22)*30];f=v<0?-1:1;p.lean=.16;y-=Math.abs(sin(t*19))*16}
  const S=()=>G(()=>santa(t,p),x,y,rot,sc*f,sc);
  const inF=t<45.8;fireplace(t,inF?S:null);tree(t);
  // panier + serpent
  const coil=!run;
  if(coil){const tw=sin(t*4);snakeBody([...Array(14)].map((_,i)=>[BX+150-i*3+sin(i*.4+t*3)*i*1.2,850-(13-i)*0-i*9]).reverse(),40,14);}
  if(coil&&rise>.02){const pts=[...Array(26)].map((_,i)=>{const q=i/25;return[lerp(BX+40,HX+24,q)+sin(q*PI*2)*46*rise,lerp(860,HY+6,q)]});snakeBody(pts,56,46);G(()=>snakeHead(t,0,0,0,{angry:t>55,open:t>57.3?seg(t,57.3,57.6):0,look:sin(t)*3}),HX,HY,0,-1.05,1.05)}
  if(coil){for(const[dx,dy,w]of[[-50,0,44],[52,4,44],[0,-26,52]])snakeBody([...Array(15)].map((_,i)=>{const a=PI+i/14*PI;return[BX+dx+cos(a)*w*1.5,846+dy+sin(a)*w]}),54,54)}
  basket();
  if(!inF)S();
  if(run){const X=nx4(t),dir=t<58.95?lerp(-1,1,seg(t,58.72,58.95)):lerp(1,-1,seg(t,60.68,60.9)),D=(dir<0?-1:1)*Math.max(.35,Math.abs(dir)),sn=[58.6,60.6].reduce((a,q)=>a+(t>q-.35&&t<q?sin((t-q+.35)/.35*PI*.5):0),0);const HYr=lerp(560,810,seg(t,57.6,58))-sn*170-(t>60.3&&t<60.7?90:0);
    const pts=[...Array(34)].map((_,i)=>{const q=i/33;return[X-D*(1-q)*520,lerp(FL+62+sin(q*17-t*24)*24,HYr+8,Math.pow(q,5))]});snakeBody(pts,16,48);
    snakeHead(t,0,0,0,{sc:.01});G(()=>snakeHead(t,0,0,0,{angry:t<61.45,open:sn,hat:t>60.6,wink:0}),X,HYr,0,(D<0?-1:1)*1.05,1.05);}
  ash(t,44.98,FX+40,FL-20,{h:560,w:120,n:60,len:1,life:2.9,wind:260,a:.85});
  // coeurs
  if(t>49.8&&t<52.6)for(let i=0;i<4;i++){const q=((t-49.8)*.7+i/4)%1;G(()=>P(()=>{c.moveTo(0,12);c.bezierCurveTo(-34,-14,-14,-36,0,-16);c.bezierCurveTo(14,-36,34,-14,0,12)},'#ff5a7a',5),BX-60+sin(q*7+i)*40,740-q*230,0,.7+q*.5)}
  if(z>0){c.globalAlpha=z*.35;c.fillStyle=rg(zx,zy,240,760,'rgba(20,0,40,0)','#14001f');c.fillRect(-300,-300,2600,1700);c.globalAlpha=1}
  c.restore();
  if(t>53.65&&t<54.5)boom(t,53.65,'SSSSS...',1400,330,.8,'#c8f58a',.85,'#2c6b2c');
  boom(t,45,'BOUM !',860,380,1.25,'#ff8a3c');boom(t,58.6,'CLAC !',900,430,.8);hicFx(t,x+140,y-430)}

// ---------- la cachette : dans le sapin, hic, les épines tombent, deuxième morsure (reprend s4 à 59 s)
const HIC=3.75,FALL=4.4,RUN=6.85,BITE=7.3,ARR=7.85,UP=10.025,BONG=10.325;   // ARR..UP : dos à la cheminée, le serpent avance
function s10(T){const t=T,u=T-120,hid=u>.72&&u<RUN,h=hicJ(t),sh=u>BONG?Math.exp(-(u-BONG)*6):0;
  const a=seg(u,.75,1.3)*(1-seg(u,RUN-.1,RUN+.15)),b=seg(u,2.9,3.08)*(1-seg(u,FALL,FALL+.12)),g=seg(u,7.95,8.7)*(1-seg(u,UP-.12,UP+.1)),z=lerp(lerp(lerp(1,1.38,a),2.5,b),1.5,g);
  c.save();c.translate(W/2+sin(t*70)*16*sh,H/2+cos(t*61)*16*sh);c.scale(z,z);c.translate(-lerp(lerp(lerp(W/2,1370,a),1700,b),590,g),-lerp(lerp(lerp(H/2,610,a),650,b),690,g));
  room(t);warm();
  // Père Noël
  const x=u<.6?sx4(59+u):kf(u,[[.6,1500],[.85,TX],[RUN,TX],[ARR,FX+10,'l']]),k=clamp((u-RUN)/(ARR-RUN));let y=FL+36,sc=.95,f=1;
  const p={soot:1,hat:u<BITE,hic:h,eye:'wide',mouth:.5};
  if(u<.85){Object.assign(p,walk(t*19,70,50));p.lh=[-110,-330+sin(t*22)*30];p.rh=[120,-330+cos(t*22)*30];p.lean=.16;y-=Math.abs(sin(t*19))*16}
  else if(u<RUN){const w=seg(u,6,6.12);p.lh=[-178,-238+w*14*sin(t*34)];p.rh=[178,-238-w*14*sin(t*34)];p.lb=4;p.rb=-4;p.eye=w>.4?'wide':'happy';p.big=.4*w;p.mouth=w>.4?.25:.55;const q=seg(u,5.9,6.1);if(q>0){p.front=1;p.lh=[lerp(-178,-26,q),lerp(-238,-62,q)];p.rh=[lerp(178,30,q),lerp(-238,-58,q)];p.lb=lerp(4,30,q);p.rb=lerp(-4,-30,q);p.lean=sin(t*30)*.07*q;p.head=-sin(t*30)*.05*q;p.mouth=.35;y-=78*q+Math.abs(sin(t*15))*10*q}}
  else if(u<ARR){Object.assign(p,walk(t*24,80,60));p.front=1;p.lh=[-120,-330+sin(t*26)*30];p.rh=[24,-58];p.rb=-30;p.lean=.2;p.mouth=.95;p.big=.35;f=-1;y-=sin(k*PI)*235+78*(1-k)}
  else if(u<UP){ // coincé : il recule, se retient à deux mains, tremble... et ça part
    const q=seg(u,ARR,ARR+.2),T_=.6+.6*seg(u,8.6,9.8);Object.assign(p,{front:1,lh:[lerp(-120,-26,q),lerp(-300,-62,q)],rh:[30,-58],lb:30,rb:-30,lf:[-16+sin(t*46)*3,0],rf:[20-sin(t*46)*3,0],knee:-16,lean:sin(t*62)*.035*T_,head:-sin(t*55)*.05*T_,eye:'wide',big:.25+.75*seg(u,8.3,9.7),mouth:.18+.2*Math.abs(sin(t*34)),wet:seg(u,8.65,9.5)});y-=Math.abs(sin(q*PI))*16}
  else{p.wet=1;p.lh=[-70,-340];p.rh=[70,-340];y-=E.i(clamp((u-UP)/.4))*800;sc=.72}
  const S=()=>G(()=>santa(t,p),x,y,0,sc*f,sc),inF=u>UP-.03;
  fireplace(t,inF?S:null);const pud=seg(u,8.95,UP-.1);if(pud>0)el(x,FL+42,120*pud,17*pud,'#ffd84a',5,0,'#b57a10');
  const d=u-FALL,sd=u-6.25,fallen=clamp(sd/.38),off=Math.max(0,sd-.38);
  const star_=sd<0?[0,-660,.35*seg(u,5.95,6.2)]:off>0?[90+off*330,Math.min(-14,-345-420*off+2200*off*off),.4+off*7]:[34*fallen,lerp(-660,-345,fallen*fallen),.35+fallen*1.2];
  const jolt=(q,A)=>u>q?Math.exp(-(u-q)*4)*sin((u-q)*26)*A:0;
  if(hid&&d<0)S();
  tree(t,{k:jolt(.75,.09)+jolt(HIC,.05),d:d>=0?d:undefined,star:star_,mid:hid&&d>=0?()=>{S();const by=y+1500*Math.max(0,u-5.9)**2;if(by<FL)for(const q of[-1,1]){line([[TX+q*170,by-222],[TX+q*170,by-190]],3,O);el(TX+q*170,by-176,17,undefined,q<0?'#ffd23c':'#4fd1ff',5)}}:null});
  // cachette : deux yeux dans le noir des branches
  if(u>.95&&d<0){const o=seg(u,.95,1.1),hp=u>3.05&&u<HIC+.04,lk=kf(u,[[1.2,.3],[1.35,-1],[1.6,.9],[1.85,-1],[9,-1]])*.45,bl=u>2.2&&u<2.3,X=TX,Y=y-268-h*12;G(()=>{for(const q of[-1,1])hp||bl?[[17,O],[8,'#fff']].forEach(([w,cl])=>{c.beginPath();if(hp)c.arc(q*27,12,17,1.1*PI,1.9*PI);else{c.moveTo(q*27-15,2);c.lineTo(q*27+15,2)}c.lineWidth=w;c.strokeStyle=cl;c.stroke()}):eye(q*27,0,u>HIC?26:22,'wide',t,1,'#eea796','#2f62c9',u>HIC?.6:.9,lk)},X,Y,0,1,o)}
  basket();
  if(!hid&&!inF)S();
  // serpent : fouille, renonce, se retourne, bondit
  const nx=u<.6?nx4(59+u):kf(u,[[.6,nx4(59.6)],[1.25,1300],[1.9,1330],[2.2,1425],[2.55,1425],[3.2,985],[RUN,1010],[BITE,1120,'i'],[7.45,1080],[8.1,1090],[9.6,700],[UP-.15,730],[BONG,420,'i'],[BONG+.25,470,'o']]);
  const D0=u<2.5?1:u<5.35?lerp(1,-1,seg(u,2.55,2.85)):u<7.35?lerp(-1,1,seg(u,5.35,5.75)):lerp(1,-1,seg(u,7.35,7.5)),D=(D0<0?-1:1)*Math.max(.35,Math.abs(D0));
  const sn=u>BITE-.35&&u<BITE?sin((u-BITE+.35)/.35*PI*.5):u>8&&u<BONG?seg(u,9.55,UP):0,ny=kf(u,[[0,810],[.6,790],[1.25,650],[2.2,630],[2.55,630],[3.2,700],[5.35,700],[5.8,610],[RUN,620],[BITE,430,'i'],[7.55,800],[8,800],[8.6,650],[9.6,600],[UP-.15,580],[BONG,800,'i']])+(u>1&&u<RUN||u>8&&u<UP?sin(t*4)*10:0),ph=59*24+[[0,1,24],[1,RUN,7],[RUN,8,24],[8,UP,7],[UP,99,24]].reduce((a,[p,q,w])=>a+clamp(u-p,0,q-p)*w,0);
  const pts=[...Array(34)].map((_,i)=>{const q=i/33;return[nx-D*(1-q)*520,lerp(FL+62+sin(q*17-ph)*24,ny+8,Math.pow(q,5))]});snakeBody(pts,16,48);
  G(()=>snakeHead(t,0,0,0,{angry:u<1||u>5.8&&u<BONG,open:sn,hat:u>BITE,look:u>1.3&&u<2.5?sin(u*9)*6:0}),nx,ny,0,(D<0?-1:1)*1.05,1.05);
  if(u>BONG)stars(t,nx,ny-80);puff(t,120+UP-.1,FX,FL-20,'#3b3145',.75);
  hicFx(t,TX+150,520,'hic',.36);boom(t,120+FALL+.12,'FLOUF !',1330,330,.95,'#b9f0a8',.8,'#1d6a42');
  c.restore();boom(t,120+BITE,'CLAC !',1330,300,.9,'#ffd23c',.75);boom(t,120+BONG,'BONG !',720,480,1)}

const JET=60.5,SIT=61.92,LIT=63.05;
// guirlande gelée et allumée, le long d'une liste de points
const bz=(s,a,b,c,d)=>(1-s)**3*a+3*(1-s)**2*s*b+3*(1-s)*s*s*c+s**3*d,ARC=s=>[bz(s,1420,1360,420,318),bz(s,600,-40,-40,640)],arcPt=s=>{const q=ARC(s);return[q[0]-78*(1-s)**5,q[1]]};
function gold(t,ps,w=1,ice=1,lit=1){const n=ps.length;if(lit)for(let i=2;i<n;i+=4)glow(...ps[i],110*w,.55*twinkle(t,i));
  if(ice)for(let i=3;i<n-1;i+=2){const[x,y]=ps[i],L=(26+rnd(i+70)*74)*ice;poly([[x-12,y+6],[x+12,y+6],[x+2,y+12+L]],'#ffcf3f',5,'#9a5a08')}
  line(ps,34*w,'#9a5a08');line(ps,24*w,'#ffcf3f');line(ps.map(([x,y])=>[x-2,y-5*w]),5*w,'rgba(255,255,255,.8)');
  for(let i=2;i<n;i+=3){const[x,y]=ps[i];el(x,y+20*w,13*w,17*w,['#ff5a5a','#4fd1ff','#fff7b8','#6fe08a'][(Math.floor(i/3)+Math.floor(t*3))%4],5*w);if(i%4==0)spark(x,y,34*w*twinkle(t*.8,i),1)}}
function s5(t){const cz=seg(t,61.55,61.95)*(1-seg(t,62.7,63.05)),zz=1+.95*cz;c.save();c.translate(W/2,H/2);c.scale(zz,zz);c.translate(-lerp(W/2,520,cz),-lerp(H/2,650,cz));s5in(t);c.restore()}
function s5in(t){roofset(t);const CX=1420,off=t>64.2?E.i(clamp((t-64.2)/1.2)):0,k=clamp((t-JET)/(SIT-JET)),X=300+off*2100,Y=RY+4-off*900,land=t>SIT?Math.exp(-(t-SIT)*7)*sin((t-SIT)*24)*16:0;
  const pos=ARC;
  // l'arc : jaillit, gèle depuis la cheminée, s'allume
  const N=64,END=.9,fr=seg(t,61.8,62.95,'l'),on=t>LIT?seg(t,LIT,LIT+.25):0,tip=Math.min(k,END),pt=i=>{const s=i/N*END,q=pos(s),liq=s/END>fr?1:0;return[q[0]-78*(1-s)**5+liq*sin(s*46-t*26)*9,q[1]+liq*cos(s*38-t*24)*9+liq*14*sin(s*9+t*5)]};
  if(t>JET){const n=Math.floor(tip/END*N),ps=[...Array(n+1)].map((_,i)=>pt(i)),ice=ps.slice(0,Math.floor(fr*N)+1);
    if(on)for(let i=2;i<=n;i+=4)glow(...ps[i],120,on*.6*twinkle(t,i));
    if(ps.length>1){line(ps,21,'#b57a10');line(ps,13,'#ffe14a')}
    if(fr<1)for(let i=0;i<26;i++){const a=(t*1.5+rnd(i))%1,j=Math.floor(rnd(i+40)*n);if(ps[j]&&j>fr*N)G(()=>P(()=>{c.moveTo(0,-15);c.quadraticCurveTo(12,4,0,10);c.quadraticCurveTo(-12,4,0,-15)},'#ffe14a',4,'#b57a10'),ps[j][0],ps[j][1]+18+260*a*a,0,(1-a*.5))}
    for(let i=3;i<ice.length-1;i+=2){const g=clamp((fr*N-i)/9),[x,y]=ice[i],L=(26+rnd(i+70)*74)*g;poly([[x-12,y+6],[x+12,y+6],[x+2,y+12+L]],'#ffcf3f',5,'#9a5a08')}
    if(ice.length>1){line(ice,34,'#9a5a08');line(ice,24,'#ffcf3f');line(ice.map(([x,y])=>[x-2,y-5]),5,'rgba(255,255,255,.8)')}
    if(on)for(let i=2;i<=n;i+=3){const[x,y]=ps[i];el(x,y+20,13*on,17*on,['#ff5a5a','#4fd1ff','#fff7b8','#6fe08a'][(i/3+Math.floor(t*3)|0)%4],5);if(i%4==0)spark(x,y,34*twinkle(t*.8,i),on)}
    if(k<END)for(let i=0;i<12;i++){const a=(t*3+i/12)%1,q=pos(Math.max(0,k-.02));el(q[0]+(rnd(i)*2-1)*70*a,q[1]+a*130,9*(1-a),undefined,'#ffd23c',3,0,'#9a5a08')}}
  if(t>63.8){const u=seg(t,63.8,64.35,'back'),w=sin(t*2.2)*12+26,yy=lerp(700,440,u);snakeBody([...Array(18)].map((_,i)=>[CX+20+sin(i*.4+t*2)*14*(i/17)+(w-20)*i/17,720-i/17*(720-yy)]),50,46);const dv=lerp(-1,1,seg(t,64.85,65.1));G(()=>snakeHead(t,0,0,0,{hat:1,sc:1.05,wink:t>65.4&&t<65.75}),CX+w-6,yy,0,(dv<0?-1:1)*Math.max(.35,Math.abs(dv)),1)}
  // vol : tête la première, le jet pousse ; en bout de course il pirouette et retombe assis
  const fly=t<SIT,fear=seg(t,60.05,60.2)*(1-seg(t,JET,JET+.1));
  if(fly){const q=pos(k),b=pos(Math.min(1,k+.02)),a=pos(Math.max(0,k-.02)),ang=Math.atan2(b[1]-a[1],b[0]-a[0])+PI/2,tan=ang>PI/2?ang-TAU:ang,rot=lerp(k<.03?0:tan,-TAU,seg(k,.72,1));
    G(()=>G(()=>santa(t,{soot:1,hat:false,eye:'wide',big:.5+.5*fear,mouth:1-.6*fear,...walk(t*22,40,30),wet:1,...(t<JET?{lf:[-16,0],rf:[20,0],front:1,lh:[-26,-62],rh:[30,-58],lb:30,rb:-30}:{lh:[-130,-320+sin(t*24)*30],rh:[130,-320+cos(t*24)*30]})}),0,20),q[0]+sin(t*75)*7*fear,q[1]+lerp(150,0,seg(t,59.75,60.0,'o'))-28*(1-seg(t,JET,JET+.12)),rot,.7)}
  chimney(CX,RY+10,230,210,{snow:false});house(-500,RY,3000,'#d9a5b5',14,t);
  if(t>JET)for(let i=0;i<10;i++){const q=(t-JET)*1.1-i*.08;if(q>0&&q<1)el(CX+sin(i*3)*60*q,560-q*430,30+q*60,undefined,`rgba(70,60,85,${.8*(1-q)})`,0)}
  const wow=t>LIT,sk=1-seg(t,LIT,LIT+.3);   // il tremble encore ; l'arc s'allume : gêné
  G(()=>team(t,{amp:off>0?1:.15,pos:i=>[330+i*245,off>0?sin(t*4+i)*40:0,off>0?sin(t*3+i)*.2:0],deer:[0,1,2].map(i=>({gal:t>64.1?1:0,sp:16,look:i==1?(t>62.1&&t<63.45?-1:t>=63.45&&t<64.2?.9:0):0,blink:i==1&&t>63.4&&t<63.52,eye:i!=1&&(t>SIT&&t<SIT+.5||wow&&t<64.1)?'wide':['spiral','drunk','drunk'][i]})),
    santa:t>=SIT?rider(t,t>64.1?{soot:1,hat:false,eye:'wide',mouth:.8,lh:[-130,-250+sin(t*20)*30],rh:[130,-250+cos(t*20)*30]}:{soot:1,hat:false,wet:1,eye:t>63.75?'happy':'wide',big:.55*sk,mouth:.12+.3*sk*Math.abs(sin(t*38)),lean:sin(t*70)*.05*sk,head:lerp(.02,wow&&t<63.7?-.14:.12,1-sk),front:1,lh:[-24,-72],rh:[28,-68],lb:30,rb:-30},22,-66+land):null}),X+(t>SIT&&!wow?sin(t*70)*3:0),Y+land,-off*.45+land*.004,S_);
  puff(t,SIT,320,740,'#fff',1.3);
  boom(t,JET+.2,'FFFIOUUU !',1000,420,1,'#ff8a3c',.7);boom(t,60.02,'SSSSS...',1050,640,.95,'#b9f0a8',.55,'#1d6a42');boom(t,SIT,'BOUM !',700,470,.8,'#ffd23c',.32);snow(t,100,2)}

// demi-tour devant la lune : ils partaient à droite, ils reviennent vers la gauche
function s13(T){s6(T-85.125)}
function s6(t){const D=Math.hypot(t-65.8,.15);const cu=seg(t,71.65,71.85)*1,z=1+1.75*cu;c.save();c.translate(W/2,H/2);c.scale(z,z);c.translate(-lerp(W/2,730,cu),-lerp(H/2,585,cu));
  sky(t,{moon:[790,400,330]});for(let i=0;i<5;i++)cloud(((i*600+D*150)%3000+3000)%3000-400,180+rnd(i+2)*560,1+rnd(i)*.7,.55);hill(85000-D*240,980,'#aab0e6',1);
  const e=mouth(t),fall=0,wv=sin(t*6)*26,sad=t>71.3&&t<74,all=0;
  const tn=seg(t,65.5,66),gr=seg(t,65.75,66.8),dr=Math.cos(tn*PI),sc=lerp(.44,1.02,gr);
  G(()=>team(t,{mir:dr<0,amp:lerp(.8,.15,cu),santa:rider(t,{soot:1,hat:false,mouth:Math.max(e,all?.9:0),lean:sin(t*2)*.2,head:sad?.12:0,eye:all?'wide':t>69&&t<70.3?'happy':'drunk',rh:sad?[130,-150]:[150,-280+wv],lh:[-125,-170],mug:0},22,-66,.95),
    deer:[{eye:all?'wide':'spiral'},{look:t<72.05?-1:t<73.95?0:.9,blink:t>72.0&&t<72.2,head:t<72.2&&t>71.7?.07:0,mouth:mouth(t,'renne')*1.6},{eye:all?'wide':'drunk'}]}),kf(t,[[64.875,-60],[65.6,1420,'l'],[65.85,1590,'o'],[66.85,1490]]),lerp(kf(t,[[64.875,470],[65.7,330]]),860,gr)+sin(t*1.8)*34*(1-cu),-dr*.12*(1-gr)+sin(t*1.4)*.07*gr*(1-cu),(dr<0?-1:1)*Math.max(.18,Math.abs(dr))*sc,sc);
  snow(t,110,2);c.restore();const X=1400,Y=440+sin(t*1.8)*34;
  bubble(t,'j1','Joyeux... Jonoyeux...',1300,170,X,Y);bubble(t,'j2','NOYEUX JOËL !',1300,170,X,Y,{fs:84});bubble(t,'j3','Oh, et puis zut !',1280,175,X,Y,{end:71.68,fs:70});bubble(t,'renne','Joyeux Noël.',440,190,830,560,{end:73.9,fs:84});
  if(t>72.9){const q=seg(t,72.9,73.9);c.fillStyle=rg(-60,560,0,1500*q+10,`rgba(255,214,70,${.85*q})`,'rgba(255,190,30,0)');c.fillRect(0,0,W,H)}}

// ils ont tourné en rond : droit dans sa propre guirlande
const HITG=1.35,GO=2.2;
function s12(T){const t=T,u=T-140,CX=1420,sc=.15,C=arcPt(sc),rel=u>GO,k=clamp((u-GO)/.42),D=u<HITG?0:rel?0:-420*E.o(clamp((u-HITG)/.6))+(u>1.95?sin(t*90)*6:0);
  const X=u<HITG?lerp(3000,C[0]+560,u/HITG):rel?C[0]+140+3300*k:C[0]+560+D,Y=(u<HITG?lerp(600,C[1]+90,seg(u,.2,HITG))+sin(t*7)*8*(1-u/HITG):C[1]+90)-sin(k*PI*.6)*430,rot=(u<HITG?.05:0)+TAU*1.4*k;
  const g=1-seg(u,.05,.75),z=1+1.3*g,sh=u>HITG?Math.exp(-(u-HITG)*7):0,sg=u>GO?Math.exp(-(u-GO)*6):0;
  c.save();const jx=sin(t*70)*(16*sh+22*sg),jy=cos(t*61)*(16*sh+22*sg);G(()=>roofset(t),jx,jy);c.translate(W/2+jx,H/2+jy);const vx=lerp(kf(u,[[0,1240],[HITG,1240],[GO,1010],[2.7,960]]),X-330,g);c.scale(z,z);c.translate(-vx,-lerp(H/2,Y-90,g));
  // le serpent regarde arriver, se baisse, ressort
  const dk=seg(u,.82,1.0)*(1-seg(u,GO+.12,GO+.4,'back')),w=sin(t*2.2)*12+26,yy=lerp(440,740,dk);
  snakeBody([...Array(18)].map((_,i)=>[CX+20+sin(i*.4+t*2)*14*(i/17)+(w-20)*i/17,740-i/17*(740-yy)]),50,46);G(()=>snakeHead(t,0,0,0,{hat:1,sc:1.05,wink:u>2.95&&u<3.2}),CX+w-6,yy,0,1,1);
  chimney(CX,RY+10,230,210,{snow:false});house(-500,RY,4600,'#d9a5b5',14,t);
  const see=u>.75,late=u>1.02,pull=u>HITG?clamp((u-HITG)/.2):0;
  if(k<1)G(()=>team(t,{mir:1,amp:1-pull,pos:i=>[330+i*(245-34*pull*(rel?0:1)),(sin(t*4+i)*30-10)*(1-pull),sin(t*3+i)*.14*(1-pull)-(pull&&!rel?.1+sin(t*50+i)*.03:0)],
    deer:[0,1,2].map(i=>({gal:1,sp:rel?6:late?24:15,look:i==1?(late?.95:0):.9,eye:i==1?(late?'wide':undefined):see?'wide':['spiral',,'drunk'][i],shock:i==1&&late?.8:0})),
    santa:rider(t,{soot:1,hat:false,wet:1,eye:see?'wide':'drunk',big:see?.8*seg(u,.75,.95):0,mouth:see?.95:.2,lean:rel?0:.25*pull,lh:see?[-125,-300+sin(t*24)*30]:[-125,-170],rh:see?[135,-300+cos(t*24)*30]:[130,-150]},22,-66,.95)}),X,Y,rot,-S_,S_);
  // la guirlande : tendue comme un élastique, puis elle les emballe
  const N=64,m=clamp((u-GO)/.2),ps=[...Array(N+1)].map((_,i)=>{const s=i/N*.9,q=arcPt(s),f=s<sc?s/sc:Math.max(0,1-(s-sc)/.55),a=[q[0]+(rel?-420*(1-m):D)*f,q[1]+(u>HITG&&!rel?sin(t*80+i)*3:0)],b=[X-230+sin(i*.55)*330,Y-110+cos(i*.8)*120];return[lerp(a[0],b[0],m),lerp(a[1],b[1],m)]});
  if(k<1)gold(t,ps,1,1-m);
  if(u>HITG)debris(t,140+HITG,C[0],C[1],14,['#ffcf3f','#fff7b8','#ffe14a'],{v:380,s:.6,dry:1});
  c.restore();snow(t,100,2);
  boom(t,140+HITG,'CLING !',520,560,1.05,'#8de0ff',.75,'#2a4ad8');boom(t,140+GO,'BOÏNG !',960,330,1.3,'#ff8a3c');
  if(u>3.27){c.fillStyle='#fff';c.globalAlpha=seg(u,3.27,3.37);c.fillRect(-300,-300,W+600,H+600);c.globalAlpha=1}}

function s7(t){const sh=Math.exp(-(t-75)*4);c.save();c.translate(sin(t*70)*26*sh,cos(t*63)*26*sh);sky(t,{moon:[1640,190,100]});cloud(200,230,1,.6);hill(700,800,'#9aa0dc',1);
  // planté dans la neige
  const L=(x,s)=>G(()=>santa(t,{soot:1,hat:false,lf:[-60+sin(t*9)*26,46,.2],rf:[60+cos(t*8)*26,46,-.2],lh:[-120,-100],rh:[120,-100]}),x,560,PI+sin(t*5)*.05,s,s);const wrap=k=>[...Array(13)].map((_,i)=>{const a=i/12*2-1;return[960+a*(112+k*4),640+k*62+(1-a*a)*20*(k%2?1:-1)+a*16]});L(960,.95);for(let k=0;k<3;k++)gold(t+k,wrap(k),.6,.22,0);
  G(()=>deer(t,{s:1,sober:1,cloth:'#4f6fd8',look:t>76.2?0:-1,blink:t>76.9&&t<77.1}),560,893,0,.8);
  for(const[x,s,r]of[[250,0,.5],[1420,2,-.4]])G(()=>deer(t,{s,red:s==2,gal:.5,sp:5,eye:'spiral',scarf:s?'#4fd1ff':'#ffc93c'}),x,985,r*.35,.72);
  P(()=>{c.moveTo(-300,H+300);c.lineTo(-300,900);c.bezierCurveTo(300,850,560,900,760,850);c.bezierCurveTo(900,800,1040,800,1160,850);c.bezierCurveTo(1400,900,1700,850,W+300,890);c.lineTo(W+300,H+300);c.closePath()},'#f3f5ff',7);
  gold(t,[...Array(22)].map((_,i)=>[1055+i*27,868+sin(i*.9)*15-sin(i/21*PI)*34+i*2.2]),.7,.25);
  c.restore();
  titleTxt('JOYEUX NOËL !',960,290,230,t,{t0:75.25});
  snow(t,120);}

// ---------- pause pipi : vu de dos, le jet gèle en guirlande dorée
const twinkle=(t,i)=>.45+.55*Math.max(0,sin(t*5+i*2.1));
function spark(x,y,r,a){alpha(a,()=>{P(()=>{for(let i=0;i<8;i++){const q=i*PI/4,R=i%2?r*.16:r;c.lineTo(x+cos(q)*R,y+sin(q)*R)}c.closePath()},'#fffbe0',0)})}
function glow(x,y,r,a){alpha(a,()=>{c.fillStyle=rg(x,y,0,r,'rgba(255,214,70,.85)','rgba(255,190,30,0)');c.fillRect(x-r,y-r,r*2,r*2)})}
// stalactites dorées le long de la gouttière ; grow(i,x) = croissance 0..1
function goldIce(t,x0,x1,y,grow,on){const n=Math.floor((x1-x0)/42);
  for(let i=0;i<=n;i++){const x=x0+i*42,k=grow(x);if(k<=0)continue;const L=(46+rnd(i+70)*104)*k;if(on)glow(x,y+L*.5,95,on*.55*twinkle(t,i));
    P(()=>{c.moveTo(x-23,y-6);c.quadraticCurveTo(x-9,y+L*.45,x,y+L);c.quadraticCurveTo(x+9,y+L*.45,x+23,y-6);c.closePath()},lg(0,y,0,y+L,'#ffdf5a','#ffb81f'),5,'#9a5a08');line([[x-7,y+6],[x-2,y+L*.55]],5,'rgba(255,255,255,.75)');
    if(on){el(x,y+L,9*on,undefined,twinkle(t,i)>.7?'#fff7b8':'#ffc62e',4,0,'#9a5a08');if(i%3==0)spark(x+4,y+L*.4,30*twinkle(t*.8,i+4),on)}}}
function s9(t){const u=t-110,L=430,R=W-430,D=1.825,dp=clamp(u/D),sc=1.95+.4*dp;
  c.fillStyle=lg(0,0,0,H,'#4a3350','#120a1c');c.fillRect(-60,-60,W+120,H+120);
  const wallB=(x0,x1,v,cols,h)=>{const o=(u*v)%(h*2);for(let k=-2;k<H/h+4;k++){const y=k*h-o,odd=((k%2)+2)%2;for(let x=x0-(odd?75:0);x<x1;x+=150){const a=Math.max(x,x0),b=Math.min(x+142,x1);if(b-a>6)rr(a,y,b-a,h-8,7,cols[Math.floor(rnd(((k+Math.floor(u*v/(h*2))*2)%40+40)*3+Math.floor(x/75))*3)],4)}}};
  alpha(.55,()=>wallB(L,R,1900,['#3d2636','#46293a','#35202f'],78));                                                    // fond du conduit
  c.fillStyle=rg(W/2,-80,40,760,'rgba(150,180,255,.55)','rgba(150,180,255,0)');c.fillRect(L,-60,R-L,900);                 // lueur de la nuit, là-haut
  for(const[a,b]of[[-60,L],[R,W+60]]){c.fillStyle='#5b2a22';c.fillRect(a,-60,b-a,H+120);wallB(a,b,3000,['#c8644a','#a84a35','#b5533c'],104)}
  for(const[x,d]of[[L,1],[R,-1]]){const g=c.createLinearGradient(x,0,x+d*150,0);g.addColorStop(0,'rgba(10,4,20,.75)');g.addColorStop(1,'rgba(10,4,20,0)');c.fillStyle=g;c.fillRect(Math.min(x,x+d*150),-60,150,H+120);line([[x,-60],[x,H+60]],12,O)}
  for(let i=0;i<16;i++){const x=L+40+rnd(i+3)*(R-L-80),y=H+200-((u*3600+rnd(i+20)*1700)%1700);line([[x,y],[x,y+150+rnd(i)*170]],5+rnd(i+7)*5,'rgba(255,255,255,.3)')}
  const x=W/2+sin(u*7.5)*78,y=kf(u,[[0,430],[.24,985],[1.55,1030],[2.05,1700,'i']]),a=t*30;
  G(()=>santa(t,{eye:'wide',big:1.12+.06*sin(t*60),mouth:1.05+.1*sin(t*41),lean:sin(u*7.5+1)*.07,head:.12*sin(u*11),swing:.3*sin(t*24),lh:[-128+sin(a)*26,-318+cos(a)*22],rh:[128+cos(a)*26,-318+sin(a)*22],lf:[-46+sin(t*26)*34,-8+cos(t*26)*16],rf:[50-sin(t*26)*34,-8-cos(t*26)*16]}),x,y,sin(u*7.5+.6)*.16,sc);
  for(let i=0;i<9;i++){const q=(u*2.6+i/9)%1,sd=i%2?1:-1;el((sd<0?L+50:R-50)-sd*rnd(i)*110,H-q*(H+200),10+rnd(i+4)*20,undefined,'rgba(70,58,80,.75)',0)}
  // pénombre : seule une lueur de lune, venue d'en haut, accroche son visage
  c.fillStyle=`rgba(14,10,44,${.34+.14*dp})`;c.fillRect(-60,-60,W+120,H+120);
  const g=c.createRadialGradient(x,y-560,150,x,y-480,900);g.addColorStop(0,'rgba(8,4,26,0)');g.addColorStop(.45,'rgba(8,4,26,.5)');g.addColorStop(1,'rgba(8,4,26,.88)');c.fillStyle=g;c.fillRect(-60,-60,W+120,H+120);
  c.save();c.globalCompositeOperation='screen';c.fillStyle=rg(x,y-620,20,430,'rgba(110,135,215,.34)','rgba(110,135,215,0)');c.fillRect(L,-60,R-L,H+120);c.restore()}

const CUTS=[3.5,14.5,26,44.5,59.75,66,75];
// temps du film → temps de l'histoire, d'après les segments du montage
const FILMDUR=()=>TL.segments.reduce((a,q)=>a+q[1]-q[0],0);
function story(T){for(const[a,b]of TL.segments){if(T<b-a)return a+T;T-=b-a}return TL.segments.at(-1)[1]-1e-3}
// plans du film et raccords : la caméra voyage d'un décor à l'autre, sans noir
const SCN=[s0,s1,s2,s3,s4,s5,s6,s7],TR={1:['fade',.7],2:['fade',.7],4:['down',.4],5:['up',.6],13:['fade',.6],12:['fade',.3]};
let SHOTS;function shots(){if(SHOTS)return SHOTS;SHOTS=[];let o=0;for(const[a,b]of TL.segments){const q=[a,...CUTS.filter(x=>x>a&&x<b),b];for(let i=0;i<q.length-1;i++){SHOTS.push({a:q[i],T:o,n:q[i]>=150?13:q[i]>=140?12:q[i]>=120?10:q[i]>=110?9:CUTS.filter(x=>q[i]>=x).length});o+=q[i+1]-q[i]}}return SHOTS}
function shot(q,T,dx=0,dy=0){const t=q.a+T-q.T;c.save();c.beginPath();c.rect(dx,dy,W,H);c.clip();c.translate(dx+W/2,dy+H/2);c.rotate(sin(T*.9)*.011);c.scale(1.03+.008*sin(T*.7),1.03+.008*sin(T*.7));c.translate(-W/2,-H/2);(q.n==13?s13:q.n==12?s12:q.n==10?s10:q.n==9?s9:SCN[q.n])(t);c.restore()}
let OFF;
function wall(x,w){const l=x-w/2;rr(l,-60,w,H+120,0,'#a94c38',11);for(let r=0;r<20;r++)for(let k=0;k<5;k++)if(rnd(r*7+k)>.35)rr(l+18+k*(w-36)/5+(r%2)*22,-30+r*58,(w-36)/5-24,46,5,rnd(r+k*3)>.5?'#c0604a':'#98412f',0);c.fillStyle='rgba(40,8,30,.30)';c.fillRect(l+w*.7,-60,w*.3-6,H+120)}
function render(T){const Q=shots(),D=FILMDUR();c=window.CTX;c.setTransform(1,0,0,1,0,0);c.lineJoin=c.lineCap='round';c.globalAlpha=1;c.textBaseline='alphabetic';
  let i=Q.findLastIndex(q=>T>=q.T),k=-1;for(const j of[i,i+1])if(j>0&&Q[j]&&TR[Q[j].n]&&Math.abs(T-Q[j].T)<TR[Q[j].n][1]/2)k=j;
  if(k<0)shot(Q[i],T);
  else{const[ty,d]=TR[Q[k].n],p=clamp((T-Q[k].T)/d+.5),e=p*p*(3-2*p),A=Q[k-1],B=Q[k];
    if(ty=='fade'){shot(A,T);const m=c;OFF=OFF||Object.assign(document.createElement('canvas'),{width:W,height:H}).getContext('2d');c=OFF;c.setTransform(1,0,0,1,0,0);c.lineJoin=c.lineCap='round';c.globalAlpha=1;c.textBaseline='alphabetic';shot(B,T);c=m;c.globalAlpha=e;c.drawImage(OFF.canvas,0,0);c.globalAlpha=1}
    else if(ty=='left'){const g=420,L=W+g;shot(A,T,-e*L);shot(B,T,(1-e)*L);const x=(1-e)*L-g/2;wall(x,g+90)}          // une cheminée passe au premier plan
    else{const g=300,L=H+g,s=ty=='down'?1:-1;shot(A,T,0,-s*e*L);shot(B,T,0,s*(1-e)*L);const y=s>0?(1-e)*L-g:e*L-g;                    // on traverse le plafond
      rr(-40,y-8,W+80,g+16,0,'#4a2c33',10);for(let x=-60;x<W;x+=190)rr(x,y+36,150,g-72,6,'#6f4634',7);rr(-40,y-8,W+80,34,0,'#7a4a2c',7);rr(-40,y+g-26,W+80,34,0,'#7a4a2c',7);
      rr(FX-160,y-14,320,g+28,0,'#8f4636',9);rr(FX-105,y-14,210,g+28,0,'#1d1226',7)}}
  const r=T<.3?T/.3:T>D-.45?(D-T)/.45:1;if(r<1){c.fillStyle='#120a1c';c.beginPath();c.rect(0,0,W,H);c.arc(W/2,H/2,Math.max(0,r)*1110,0,TAU,true);c.fill('evenodd')}}
