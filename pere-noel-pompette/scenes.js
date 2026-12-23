const S_=.62, walk=(ph,st=46,up=30)=>({lf:[-34+sin(ph)*st,-Math.max(0,cos(ph))*up],rf:[38-sin(ph)*st,-Math.max(0,-cos(ph))*up]});
const rider=(t,p={},x=22,y=-66,s=.88,f=1)=>()=>G(()=>santa(t,{noLegs:1,...p}),x,y,p.rot||0,s*f,s);

function titleTxt(txt,x,y,fs,t,o={}){c.font=fs+'px Bangers';c.textAlign='center';let w=[...txt].map(l=>c.measureText(l).width+fs*.04),X=x-w.reduce((a,b)=>a+b)/2;
  [...txt].forEach((l,i)=>{const k=o.instant?1:E.el(clamp((t-(o.t0||0)-i*.05)/.7));if(k>0)G(()=>{c.lineJoin='round';c.lineWidth=fs*.16;c.strokeStyle=O;c.strokeText(l,0,0);c.lineWidth=fs*.07;c.strokeStyle='#fff';c.strokeText(l,0,0);c.fillStyle=(o.cols||['#ff4a55','#3fbf78'])[i%2];c.fillText(l,0,0)},X+w[i]/2+(o.dx?o.dx(i,X,w)||0:0),y+sin(t*2.4+i*.8)*fs*.07+(1-k)*-300+(o.dy?o.dy(i):0),sin(t*1.9+i*1.3)*.12,k||.01);X+=w[i]})}

function s0(t){sky(t,{moon:[960,420,330]});cloud(200+t*30,300,1.2);cloud(1500-t*24,640,1.4);hill(t*60,900,'#d9dcff',1);
  G(()=>team(t,{santa:rider(t,{lh:[-120,-280],rh:[130,-290]})}),lerp(-520,2100,t/3.6),430+sin(t*3.4)*110,cos(t*3.4)*.28,.36);
  titleTxt('LE PÈRE NOËL',960,660,190,t,{t0:.3});titleTxt('EST POMPETTE',960,860,190,t,{t0:.9,cols:['#ffd23c','#fff']});snow(t)}

function s1(t){sky(t,{moon:[1560,230,130]});for(let i=0;i<5;i++)cloud(((i*560-t*230)%2800+2800)%2800-400,160+rnd(i)*420,.8+rnd(i+3)*.8,.7);
  hill(t*300,960,'#aab0e6',1);hill(t*560,1040,'#eef0ff',0);
  const lp=seg(t,12.75,13.7)*-TAU,h=hicJ(t),e=mouth(t,'ho','pilote'),pt=seg(t,6.2,6.6)*(1-seg(t,9.2,9.6));
  G(()=>{c.translate(-500,0);team(t,{amp:1.15,santa:rider(t,{mouth:Math.max(e,h*.7),hic:h,lean:sin(t*2)*.16,mug:1,rh:[135+sin(t*2)*10,-215-pt*60+sin(t*3)*16],lh:[-120,-190-e*50],eye:t<6?'happy':'drunk'}),
      deer:[{hic:hicJ(t,'hic2')},{flip:t>9.6,tongue:true,eye:t>9.6?'x':'drunk'},{mouth:mouth(t,'renne1'),hic:hicJ(t,'hic2')*.5}]})},
    960+sin(t*1.1)*40,740+sin(t*1.9)*60+sin(-lp)*-160,sin(t*1.5)*.1+lp,.95*(1-Math.abs(sin(lp/2))*.3),.95*(1-Math.abs(sin(lp/2))*.3));
  snow(t,110,6);
  bubble(t,'ho','Ho ! Ho ! Hooo !',760,230,560,400);bubble(t,'pilote','Accrochez-vous, les gars !\nC\'est moi qui conduis !',820,190,560,400);bubble(t,'renne1','Je vois trois lunes, moi...',1230,210,1400,450);
  hicFx(t,690,420);hicFx(t,1540,420,'hic2')}

const X2=t=>kf(t,[[14.5,-450],[18.3,900,'l'],[19.4,1880,'l'],[20.6,2900,'l'],[21.7,3230,'o']]);
const Y2=t=>t<18.3?kf(t,[[14.5,60],[16.6,330],[18.3,600,'i']])+sin(t*4)*50*(1-seg(t,17.4,18.3)):t<19.4?lerp(600,720,(t-18.3)/1.1)-sin((t-18.3)/1.1*PI)*260:t<20.6?lerp(720,620,(t-19.4)/1.2)-sin((t-19.4)/1.2*PI)*330:620;
function s2(t){const x=X2(t),y=Y2(t),cam=x-560+140*sin(t*.5),cy=clamp((y-600)*.35,-160,60),sh=[18.3,19.4,20.6].reduce((a,h)=>a+(t>h?Math.exp(-(t-h)*7):0),0);
  sky(t,{moon:[1500-cam*.06,230,110]});for(let i=0;i<5;i++)cloud(i*600-cam*.15,200+rnd(i)*250-cy*.3,1,.6);hill(cam*.4+3000,930-cy*.5,'#9aa0dc',1);
  G(()=>{const cA=t<18.3;
    chimney(1960,722,150,110);line([[2200,720],[2200,t<19.4?540:660],[t<19.4?2200:2270,t<19.4?480:640]],9,O);line([[t<19.4?2140:2215,t<19.4?500:600],[t<19.4?2260:2300,t<19.4?500:690]],8,O);
    if(cA)chimney(1010,622,170,120);else rr(955,570,110,60,4,'#b5533c');
    house(450,620,1000,'#e8b98a',3,t);house(1560,740,900,'#9fc3b0',9,t);house(2600,640,1900,'#d9a5b5',14,t);chimney(4200,660,230,190);
    if(t>19.4)poly([[1780,745],[1850,728],[1900,760],[1960,742],[1990,790],[1930,850],[1860,830],[1800,846]],'#33203c',7);
    const pile=seg(t,20.6,21.2,'back'),rot=t<18.3?.2+sin(t*3)*.16:t<20.6?sin((t-18.3)*5.6)*.28:lerp(sin(2.3*5.6)*.28,-.1,seg(t,20.6,21));
    const e=mouth(t,'doucement','dou3','parfait'),h=hicJ(t),after=t>21.7,bk=t>24.95;
    G(()=>team(t,{amp:t<20.6?1:0,pos:i=>{const a=[330+i*245,sin(t*3+i*1.6)*60-20,sin(t*3.4+i*2)*.35],b=[[300,16,0],[470,24,.1],[392,-160,-.35]][i];return a.map((q,k)=>lerp(q,b[k],pile))},
      deer:[0,1,2].map(i=>({gal:t<20.6?1:0,sp:14,eye:t<20.6?'wide':['spiral','x','spiral'][i],legs:after&&i<2?(x,o)=>[x*1.5,-8]:null})),
      santa:rider(t,{mouth:Math.max(e,t>17.2&&t<20.9?.8:0),hic:h,eye:t<17?'drunk':t<21?'wide':bk?'spiral':'happy',lean:t<21.5?-.2+sin(t*6)*.12:sin(t*2)*.12,lh:after&&!bk?[-125,-300+sin(t*5)*14]:[-120,-200],rh:after&&!bk?[130,-300+sin(t*5+1)*14]:[135,-150+(t<21?sin(t*20)*12:0)]},22,-66-30*seg(t,21.7,22))}),x,y+4,rot,S_);
    if(bk)stars(t,x+22,y-290);const bt=t-24.5;if(bt>0)G(()=>rr(-22,-13,44,26,4,'#c8644a',6),x+20+(bk?(t-24.95)*170:0),bk?y-280-(t-24.95)*380+1100*(t-24.95)**2:lerp(-100,y-280,bt/.45),t*8);
    debris(t,18.3,1010,540,26,['#c8644a','#a84a35','#bf5a42']);debris(t,19.4,1890,720,24,['#7b3550','#9b4a6a']);debris(t,20.6,2960,610,22,['#fff','#dfe4ff']);
    if(t>20.6&&t<21.7)for(let i=0;i<8;i++){const k=(t*3+i/8)%1;el(x+360-k*260,y-k*110,22+k*36,undefined,`rgba(255,255,255,${1-k})`,0)}
  },-cam+sin(t*70)*18*sh,-cy+cos(t*63)*22*sh);
  boom(t,18.3,'CRAC !',1000,300,1.15);boom(t,19.4,'BADABOUM !',1260,240,1.05,'#ff8a3c');boom(t,20.6,'SBLAAAF !',1260,250,1.15,'#8de0ff',.95,'#2a4ad8');boom(t,24.95,'BONK !',760,190,.8);
  const px=x-cam;bubble(t,'doucement','Doucement...\nDoucement...',px+330,clamp(y-cy-400,140,500),px+50,y-cy-240);bubble(t,'dou3','PAS SI VITE !!',px+380,clamp(y-cy-380,140,500),px+50,y-cy-240,{end:18.25,fs:72});
  bubble(t,'parfait','Et voilà !\nAtterrissage parfait !',px+430,180,px+70,y-cy-275,{end:24.85});snow(t,100,2)}

const RY=820;
function roofset(t,cx){sky(t,{moon:[330,230,110]});cloud(900,240,1.1,.6);cloud(1650,380,.9,.6);hill(1500,900,'#9aa0dc',1);}
function s3(t){roofset(t);
  const h=hicJ(t),CX=1500,split=seg(t,31.5,32.3)*(t<35.6?1:0),sway=t<31.4?sin(t*2.4)*.16*seg(t,26.6,27.4)*(1-seg(t,30.8,31.4)):0,GX=CX-330*split+sin(t*2)*14;
  const e=mouth(t,'bouge','deux','coince');
  G(()=>team(t,{amp:0,pos:i=>[[300,16,0],[470,24,.1],[392,-160,-.35]][i],deer:[0,1,2].map(i=>({gal:0,eye:['spiral','closed','drunk'][i],hide:i==2&&t>42.2,legs:i<2?(x)=>[x*1.5,-8]:null}))}),150,RY+4,-.1,.5);
  // Père Noël
  let x=kf(t,[[26,480],[27.2,640],[27.8,585],[29,800],[29.5,745],[30.8,940],[35.1,960],[35.6,CX-330,'l'],[37.1,CX-330],[37.9,1290],[38.5,CX,'l']]),y=RY,p={lean:sin(t*2.6)*.24,eye:'drunk',mouth:Math.max(e,h*.7),hic:h,lh:[-130,-150+sin(t*2.6)*50],rh:[130,-150-sin(t*2.6+1)*50]},rot=0,sq=1;
  const wk=(t<30.8)||(t>37.2&&t<37.9);if(wk)Object.assign(p,walk(t*7.5));
  if(t>26.9&&t<30.8){p.rh=[170,-215+sin(t*9)*14]}
  if(t>30.85&&t<31.6){const k=sin(clamp((t-30.85)/.75)*PI);rot=-1.25*k;y-=k*75;p.eye='wide';p.lf=[-34+60*k,-10];p.rf=[80,-50*k]}
  if(t>31.6&&t<35.1){p.lean=sin(t*2)*.12;p.rh=[165,-215+sin(t*4)*12];p.eye=t<32.3?'wide':'drunk'}
  if(t>35.1&&t<36){const k=(t-35.1)/.5;p.lh=[-120,-310];p.rh=[120,-310];p.eye='happy';p.lean=0;y=t<35.6?RY-430*sin(Math.min(1,k)*PI*.5):lerp(RY-430,RY,E.i(clamp((t-35.6)/.4)));if(t>35.6)p.eye='wide'}
  if(t>=36&&t<37.2){const k=1-seg(t,36.7,37.2);rot=1.45*k;y=RY-85*k;x-=140*k;p.eye='x';p.lean=0;p.lh=[-130,-270];p.rh=[130,-260];sq=1-.25*Math.exp(-(t-36)*9)}
  if(t>37.9&&t<38.6){const k=(t-37.9)/.65;y=lerp(RY,700,k)-sin(clamp(k)*PI)*330;p.lh=[-120,-310];p.rh=[120,-310]}
  if(t>=38.6){x=CX+sin(t*17)*7*(t<43.3?1:0);y=720-14*Math.abs(sin(t*4))+(t>43.3?700*E.i(clamp((t-43.3)/.35)):0);p.lean=sin(t*4)*.12;p.lh=[-150,-190+sin(t*11)*60];p.rh=[150,-190+cos(t*11)*60];p.noLegs=1;p.eye=t>42.9?'wide':t>38.9?'drunk':'wide';if(t>42.9)p.mouth=.9}
  const S=()=>G(()=>santa(t,p),x,y,rot,.85,.85*sq);
  const drawCh=()=>{if(t<35.6&&split>0)alpha(.72,()=>chimney(GX,RY+10,230,210,{skew:sin(t*2)*.05}));if(split>0&&t<35.6)alpha(.8,()=>chimney(CX+sin(t*2+2)*10,RY+10,230,210));else chimney(CX,RY+10,230,210+(t>38.6&&t<43.3?Math.abs(sin(t*17))*8:0),{skew:sway,snow:t<38.3})};
  const inside=t>38.3;
  if(!inside)drawCh();
  if(inside&&t<43.7){c.save();c.beginPath();if(t>43.3)c.rect(CX-100,-300,200,900);else c.rect(-300,-300,2600,1700);c.clip();S();c.restore()}
  if(inside)drawCh();
  if(!inside&&t>35.1&&t<35.6){}
  house(-500,RY,3000,'#d9a5b5',14,t);
  if(!inside)S();
  // renne marteau
  if(t>42.2){const k=clamp((t-42.9)/.4),X=t<42.9?lerp(760,1080,seg(t,42.2,42.9)):lerp(1080,CX,k),Y=t<42.9?RY:lerp(RY,565,k)-sin(k*PI)*300;G(()=>deer(t,{s:2,red:1,gal:t<43.3?1:0,sp:16,eye:t<43.3?'wide':'spiral',scarf:'#4fd1ff',hic:hicJ(t,'hic2')}),X,Y,t<42.9?0:-.5*sin(k*PI),.6)}
  debris(t,35.98,x+60,RY-20,14,['#fff','#dfe4ff'],{v:300});puff(t,35.6,GX,RY-150,'#e8d9ff',1.1);puff(t,43.3,CX,570,'#6b6275',1.1);snow(t,100,2);
  bubble(t,'bouge','Mais arrête de bouger,\ntoi, la cheminée !',980,220,x+30,y-330);bubble(t,'deux','Tiens ! Y en a deux.\nJe prends celle de gauche !',800,210,x+20,y-330);
  bubble(t,'coince','Je suis pas gros !\nC\'est la cheminée qui a rétréci !',960,190,CX-60,440,{fs:54,end:42.85});
  boom(t,30.88,'OUPS !',760,340,.7,'#c9f7ff',.7,'#2a62d8');boom(t,35.98,'SPLOTCH !',1240,430,1,'#8de0ff',.9,'#2a4ad8');boom(t,43.3,'PLOP !',1500,240,1.1);hicFx(t,x+130,y-430)}

// ---------- salon
const FX=330,FL=900,BX=1130;
const sx4=t=>kf(t,[[45,FX],[46.3,500],[47.1,520],[49.3,905],[57.6,905],[58.7,560,'o'],[59.6,1500],[60.25,1560],[61.15,FX,'i']]);
const nx4=t=>kf(t,[[57.6,1060],[58.6,690,'o'],[58.9,720],[59.9,1370],[60.6,1500],[61.45,420,'i'],[61.7,470,'o']]);
function room(t){c.fillStyle='#7b3f58';c.fillRect(-300,-300,W+600,H+600);for(let i=-3;i<24;i++){c.fillStyle='#864863';c.fillRect(i*96,-300,48,1300)}
  c.fillStyle='#5b3040';c.fillRect(-300,740,W+600,170);for(let i=-2;i<14;i++)rr(i*160+10,762,140,120,6,'#6b3a4b',5,'#472433');
  c.fillStyle=lg(0,FL-20,0,H,'#a9683f','#74402a');c.fillRect(-300,FL-20,W+600,500);line([[-300,FL-20],[W+300,FL-20]],8,O);
  el(1010,FL+60,560,66,'#c43a4a',7);el(1010,FL+60,470,50,null,8,0,'#ffd76a');
  // fenêtre
  rr(720,190,280,330,10,'#fff',7);c.save();c.beginPath();c.rect(742,212,236,286);c.clip();c.fillStyle='#22307a';c.fillRect(742,212,236,286);el(920,270,30,undefined,'#fff3c0',0);for(let i=0;i<26;i++)el(742+rnd(i)*236,212+((rnd(i+5)*286+t*60)%286),4,undefined,'#fff',0);c.restore();line([[860,212],[860,498]],12,'#fff');line([[742,355],[978,355]],12,'#fff');
  P(()=>{c.moveTo(690,170);c.quadraticCurveTo(760,350,700,540);c.lineTo(650,540);c.lineTo(650,170);c.closePath()},'#2f8f5b');P(()=>{c.moveTo(1030,170);c.quadraticCurveTo(960,350,1020,540);c.lineTo(1070,540);c.lineTo(1070,170);c.closePath()},'#2f8f5b');rr(630,150,460,24,12,'#ffc93c');
  // portrait de famille : l'indice
  rr(1150,200,250,250,8,'#d99a35',8);rr(1172,222,206,206,4,'#bfe3d2',5);snakeBody([...Array(16)].map((_,i)=>[1265+sin(i*.5)*24,428-i*7]),36,34);G(()=>snakeHead(0,0,0,0,{sc:.75}),1258,318);poly([[1225,372],[1262,384],[1225,400]],'#e02a3a',4);poly([[1299,372],[1262,384],[1299,400]],'#e02a3a',4);rr(1205,436,140,38,5,'#ffe9a8',5);c.font='28px Lilita';c.textAlign='center';c.fillStyle=O;c.fillText('KIKI',1275,465)}
function fireplace(t,inner){c.fillStyle='#8f4636';rr(FX-215,-320,430,900,0,'#a3503d');rr(FX-245,480,490,FL-480,6,'#b5604a');for(let r=0;r<14;r++)for(let k=0;k<10;k++)if(rnd(r*9+k)>.55){c.fillStyle='rgba(70,20,20,.18)';c.fillRect(FX-235+k*48+(r%2)*22,490+r*29,42,23)}
  P(()=>{c.moveTo(FX-160,FL);c.lineTo(FX-160,640);c.quadraticCurveTo(FX,520,FX+160,640);c.lineTo(FX+160,FL);c.closePath()},'#1d1226',8);if(inner){c.save();c.beginPath();c.moveTo(FX-160,FL+20);c.lineTo(FX-160,640);c.quadraticCurveTo(FX,520,FX+160,640);c.lineTo(FX+160,FL+20);c.clip();inner();c.restore()}
  rr(FX-275,450,550,40,8,'#7a4a2c',7);for(const[i,cl]of[[0,'#e02a3a'],[1,'#3fbf78'],[2,'#ffc93c']])G(()=>{P(()=>{c.moveTo(-24,0);c.lineTo(-24,76);c.quadraticCurveTo(-24,112,12,112);c.lineTo(38,112);c.quadraticCurveTo(52,84,22,76);c.lineTo(24,0);c.closePath()},cl);rr(-30,-8,60,26,8,'#fff',5)},FX-190+i*190,492,sin(t*1.6+i)*.05,i==1?.6:.8)}
function tree(t){const k=t>59.5?Math.exp(-(t-59.5)*1.6)*sin((t-59.5)*13)*.2:0;G(()=>{rr(-28,-90,56,90,4,'#7a4a2c');for(let i=0;i<4;i++){const w=230-i*46,y=-70-i*120;P(()=>{c.moveTo(-w,y);c.quadraticCurveTo(0,y+44,w,y);c.lineTo(0,y-210);c.closePath()},i%2?'#2f8f5b':'#277d4e')}
    const cl=['#ff5a5a','#ffd23c','#4fd1ff','#ff8ad8'];for(let i=0;i<20;i++){const r=Math.floor(i/5),q=((i%5)-2)/2.3,w=205-r*46;if(t>59.6&&i%2)continue;el(q*w,-84-r*120-Math.abs(q)*-6,15,undefined,cl[(i+Math.floor(t*2))%4],5)}star(0,-660,46,'#ffd23c',5,.45,6)},1710,FL+30,k);
  if(t>59.55){const d=t-59.55;for(let i=0;i<10;i++){const y=Math.min(FL+40,FL-400+rnd(i)*250+900*d*d);el(1710+(rnd(i+8)*2-1)*(120+d*170),y-(y>=FL+40?Math.abs(sin(d*7+i))*60*Math.exp(-d*2):0),15,undefined,['#ff5a5a','#ffd23c','#4fd1ff'][i%3],5)}}
  gift(1520,FL+16,84,'#4fa8ff','#fff');gift(1604,FL+34,66,'#ffc93c','#e02a3a',.1);gift(1860,FL+22,90,'#e02a3a','#ffd23c')}
function s4(t){const z=seg(t,54.5,55.1)*(1-seg(t,57.5,57.7)),sh=(t>45?Math.exp(-(t-45)*6):0)+(t>61.45?Math.exp(-(t-61.45)*6):0);
  const zx=1010,zy=560,k=1+z*.62;
  c.save();c.translate(W/2+sin(t*70)*16*sh,H/2+cos(t*61)*16*sh);c.scale(k,k);c.translate(-lerp(W/2,zx,z),-lerp(H/2,zy,z));
  room(t);
  const run=t>57.6,x=sx4(t),v=sx4(t+.03)-sx4(t-.03),h=hicJ(t),e=mouth(t,'minou','poils','pasminou','aaah');let y=FL+36,sc=.95,f=1,rot=0;
  const p={soot:1,hat:t<60.6,hic:h,mouth:Math.max(e,h*.7),lean:sin(t*2.5)*.13,lh:[-130,-140+sin(t*2)*20],rh:[130,-140]};
  if(t<46.4){sc=lerp(.62,.95,seg(t,45.7,46.4));y=t<45?lerp(300,FL+10,E.i(clamp((t-44.7)/.3))):lerp(FL,FL+36,seg(t,45.7,46.3));if(t<45.8){p.eye='spiral';p.crouch=30}}
  if((t>45.9&&t<46.4)||(t>47.4&&t<49.3))Object.assign(p,walk(t*7.5));
  if(t>47&&t<49.3){p.eye='happy';p.rh=[165,-190];p.lh=[-90,-260]}
  const rise=seg(t,52.2,54.2),up=h2=>0;const HX=BX-40+sin(t*1.8)*12,HY=lerp(800,560,rise)+sin(t*2.3)*7*rise;
  if(t>49.3&&!run){p.eye=t<54.9?(t>51.5?'happy':'drunk'):'wide';p.lean=lerp(.2,.05,rise);const pt=sin(t*(t<54.8?7:0));p.rh=rise<.05?[195+pt*34,-250]:[(HX-x)/.95-34+pt*18,(lerp(740,HY-40,rise)-y)/.95+Math.abs(pt)*8];p.rb=-26;if(t>54.9&&t<55.3)p.rh=[190,-300];if(t>=55.3){p.rh=[130+sin(t*40)*3,-120];p.lean=-.12+sin(t*40)*.006}}
  if(run){Object.assign(p,walk(t*19,70,50));p.eye='wide';p.lh=[-110,-330+sin(t*22)*30];p.rh=[120,-330+cos(t*22)*30];f=v<0?-1:1;p.lean=.16;y-=Math.abs(sin(t*19))*16}
  if(t>61.15){f=1;p.lean=0;p.lh=[-70,-340];p.rh=[70,-340];y-=E.i(clamp((t-61.15)/.4))*800;sc=.72}
  const S=()=>G(()=>santa(t,p),x,y,rot,sc*f,sc);
  const inF=t<45.8||t>61.12;fireplace(t,inF?S:null);tree(t);
  // panier + serpent
  const coil=!run;
  if(coil){const tw=sin(t*4);snakeBody([...Array(14)].map((_,i)=>[BX+150-i*3+sin(i*.4+t*3)*i*1.2,850-(13-i)*0-i*9]).reverse(),40,14);}
  if(coil&&rise>.02){const pts=[...Array(26)].map((_,i)=>{const q=i/25;return[lerp(BX+40,HX+24,q)+sin(q*PI*2)*46*rise,lerp(860,HY+6,q)]});snakeBody(pts,56,46);G(()=>snakeHead(t,0,0,0,{angry:t>55,open:t>57.3?seg(t,57.3,57.6):0,look:sin(t)*3}),HX,HY,0,-1.05,1.05)}
  if(coil){for(const[dx,dy,w]of[[-50,0,44],[52,4,44],[0,-26,52]])snakeBody([...Array(15)].map((_,i)=>{const a=PI+i/14*PI;return[BX+dx+cos(a)*w*1.5,846+dy+sin(a)*w]}),54,54)}
  G(()=>{P(()=>{c.moveTo(-190,-90);c.lineTo(190,-90);c.quadraticCurveTo(180,20,130,24);c.lineTo(-130,24);c.quadraticCurveTo(-180,20,-190,-90)},'#d9a25c',7);c.save();c.clip();for(let r=0;r<5;r++)for(let i=-9;i<10;i++)rr(i*44+(r%2)*22-20,-84+r*24,38,16,7,'#c0853f',0);c.restore();rr(-202,-108,404,32,16,'#e8b874',7);rr(-62,-62,124,52,8,'#fff');c.font='38px Lilita';c.textAlign='center';c.fillStyle=O;c.fillText('KIKI',0,-22)},BX,FL+26);
  if(!inF)S();
  if(run){const X=nx4(t),dv=nx4(t+.06)-nx4(t-.06),dir=t>61?-1:(clamp(dv/14,-1,1)||-1),D=Math.abs(dir)<.25?(t<59.2?1:-1)*.25:dir,sn=[58.6,60.6].reduce((a,q)=>a+(t>q-.35&&t<q?sin((t-q+.35)/.35*PI*.5):0),0);const HYr=lerp(560,810,seg(t,57.6,58))-sn*170-(t>60.3&&t<60.7?90:0);
    const pts=[...Array(34)].map((_,i)=>{const q=i/33;return[X-D*(1-q)*520,lerp(FL+62+sin(q*17-t*24)*24,HYr+8,Math.pow(q,5))]});snakeBody(pts,16,48);
    snakeHead(t,0,0,0,{sc:.01});G(()=>snakeHead(t,0,0,0,{angry:t<61.45,open:sn,hat:t>60.6,wink:0}),X,HYr,0,(D<0?-1:1)*1.05,1.05);if(t>61.45)stars(t,X,HYr-80)}
  puff(t,45,FX,FL-60,'#3b3145',1.7);puff(t,45.72,FX+150,FL-300,'#5b5065',.7);puff(t,61.05,FX,FL-20,'#3b3145',.75);
  // coeurs
  if(t>49.8&&t<52.6)for(let i=0;i<4;i++){const q=((t-49.8)*.7+i/4)%1;G(()=>P(()=>{c.moveTo(0,12);c.bezierCurveTo(-34,-14,-14,-36,0,-16);c.bezierCurveTo(14,-36,34,-14,0,12)},'#ff5a7a',5),BX-60+sin(q*7+i)*40,740-q*230,0,.7+q*.5)}
  if(z>0){c.globalAlpha=z*.35;c.fillStyle=rg(zx,zy,240,760,'rgba(20,0,40,0)','#14001f');c.fillRect(-300,-300,2600,1700);c.globalAlpha=1}
  c.restore();
  boom(t,45,'PATATRAS !',760,360,1.1,'#ff8a3c');bubble(t,'minou','Oh ! Le joli petit minou !',900,250,x+40,y-370);
  bubble(t,'poils','Dis donc... T\'as perdu\ntous tes poils, mon minou ?',620,230,x-10,y-385,{end:53.7});bubble(t,'pasminou','Mais...\nC\'est pas un minou !',430,190,690,350,{fs:66,end:57.5});
  if(t>53.65&&t<54.5)boom(t,53.65,'SSSSS...',1400,330,.8,'#c8f58a',.85,'#2c6b2c');
  bubble(t,'aaah','AAAAH ! AU SECOURS !',clamp(x+120,560,1300),200,x,y-400,{fs:74});boom(t,58.6,'CLAC !',560,520,.8);boom(t,60.6,'CLAC !',1330,470,.8);boom(t,61.45,'BONG !',720,480,1);hicFx(t,x+140,y-430)}

function s5(t){roofset(t);const CX=1420,off=t>64.2?E.i(clamp((t-64.2)/1.2)):0,fl=clamp((t-62.4)/1.2);
  const X=300+off*2100,Y=RY+4-off*900+(t>63.6?0:0),land=t>63.6?Math.exp(-(t-63.6)*7)*sin((t-63.6)*24)*16:0;
  const p={soot:1,hat:false,eye:'wide',mouth:.8,lh:[-120,-320],rh:[120,-320]};
  if(t>64.5){const u=seg(t,64.5,65.2,'back')*(1),w=sin(t*2.2)*16;const yy=lerp(700,440,u);snakeBody([...Array(18)].map((_,i)=>[CX+sin(i*.4+t*2)*14*(i/17)+w*i/17,720-i/17*(720-yy)]),50,46);snakeHead(t,CX+w-6,yy,0,{hat:1,sc:1.05,wink:t>65.3&&t<65.75})}
  if(t<62.5)G(()=>santa(t,{...p,noLegs:1}),CX,lerp(900,420,seg(t,62.25,62.5)),0,.8);
  chimney(CX,RY+10,230,210,{snow:false});house(-500,RY,3000,'#d9a5b5',14,t);
  if(t>62.3)for(let i=0;i<10;i++){const k=((t-62.3)*1.1-i*.08);if(k>0&&k<1)el(CX+sin(i*3)*60*k,560-k*430,30+k*60,undefined,`rgba(70,60,85,${.8*(1-k)})`,0)}
  const j=hicJ(t);
  G(()=>team(t,{amp:off>0?1:.15,pos:i=>[330+i*245,off>0?sin(t*4+i)*40:0,off>0?sin(t*3+i)*.2:0],deer:[0,1,2].map(i=>({gal:t>64.1?1:0,sp:16,eye:t>63.6&&t<64.2?'wide':['spiral','drunk','drunk'][i]})),
    santa:t>63.6?rider(t,{...p,rot:t<64.3?PI*0:0,lh:[-130,-250+sin(t*20)*30],rh:[130,-250+cos(t*20)*30]},22,-66+land):null}),X,Y+land,-off*.45+land*.004,S_);
  if(t>=62.5&&t<63.6){const k=(t-62.5)/1.1;G(()=>G(()=>santa(t,{...p,...walk(t*20,60,40)}),0,170),lerp(CX,315,k),lerp(420,640,k)-sin(k*PI)*300,-k*TAU*1.0,.7)}
  puff(t,63.6,320,740,'#fff',1.3);boom(t,62.35,'FFFIOUUU !',1000,250,1,'#ff8a3c',.55);boom(t,63.6,'BOUM !',620,400,.9);snow(t,100,2)}

function s6(t){sky(t,{moon:[1130,400,330]});for(let i=0;i<5;i++)cloud(((i*600-t*150)%3000+3000)%3000-400,180+rnd(i+2)*560,1+rnd(i)*.7,.55);hill(t*240,980,'#aab0e6',1);
  const e=mouth(t,'j1','j2','j3'),h=hicJ(t),fall=E.i(clamp((t-74)/.9)),wv=sin(t*6)*26,sad=t>70.9&&t<72;
  G(()=>team(t,{amp:.8,santa:rider(t,{soot:1,hat:false,mouth:Math.max(e,h*.8,t>74?.9:0),hic:h*1.3,lean:sin(t*2)*.2,head:sad?.12:0,eye:t>74?'wide':t>69&&t<70.3?'happy':'drunk',rh:[150,-280+wv],lh:t>72.2?[-140,-300-wv]:[-125,-170],mug:0},22,-66,.95),
    deer:[{eye:t>74?'wide':'spiral'},{eye:t>70.4?'closed':'drunk',flip:t>72.6},{hic:hicJ(t,'hic2'),eye:t>74?'wide':'drunk'}]}),430+fall*260,860+sin(t*1.8)*34+fall*1100,sin(t*1.4)*.07+fall*.7,1.02);
  snow(t,110,4);const X=520,Y=440+sin(t*1.8)*34;
  bubble(t,'j1','Joyeux... Jonoyeux...',620,170,X,Y);bubble(t,'j2','NOYEUX JOËL !',620,170,X,Y,{fs:84});bubble(t,'j3','Oh, et puis zut !\nJOYEUSES PÂQUES !',640,175,X,Y,{end:74,fs:70});hicFx(t,680,430,'hic',.6);hicFx(t,1500,300,'hic2',.6);
  if(t>74.9){c.fillStyle='#fff';c.globalAlpha=seg(t,74.9,75);c.fillRect(-300,-300,W+600,H+600);c.globalAlpha=1}}

function s7(t){const sh=Math.exp(-(t-75)*4);c.save();c.translate(sin(t*70)*26*sh,cos(t*63)*26*sh);sky(t,{moon:[1640,190,100]});cloud(200,230,1,.6);hill(700,800,'#9aa0dc',1);
  // planté dans la neige
  const L=(x,s)=>G(()=>santa(t,{soot:1,hat:false,lf:[-60+sin(t*9)*26,-6,.2],rf:[60+cos(t*8)*26,-6,-.2],lh:[-120,-100],rh:[120,-100]}),x,560,PI+sin(t*5)*.05,s,s);L(960,.95);
  for(const[x,s,r]of[[420,0,.5],[1420,2,-.4]])G(()=>deer(t,{s,red:s==2,gal:.5,sp:5,eye:'spiral',scarf:s?'#4fd1ff':'#ffc93c'}),x,985,r*.35,.72);
  P(()=>{c.moveTo(-300,H+300);c.lineTo(-300,900);c.bezierCurveTo(300,850,560,900,760,850);c.bezierCurveTo(900,800,1040,800,1160,850);c.bezierCurveTo(1400,900,1700,850,W+300,890);c.lineTo(W+300,H+300);c.closePath()},'#f3f5ff',7);
  const u=seg(t,76.2,76.8,'back');el(1712,1000,84,24,'#8f97cf',6);c.save();c.beginPath();c.rect(1400,-300,700,1300);c.ellipse(1712,1000,84,24,0,0,PI);c.clip();snakeBody([...Array(14)].map((_,i)=>[1710+sin(i*.5+t*2)*12*i/13,1030-i*13*u]),46,44);if(u>.05)G(()=>snakeHead(t,0,0,0,{hat:1,wink:t>77.7&&t<78.1}),1704,1000-150*u,0,-1,1);c.restore();
  c.restore();
  // N et J échangent leur place
  const T='NOYEUX JOËL !',sw=seg(t,76.7,77.35),A=0,B=7;
  titleTxt(T,960,290,230,t,{t0:75.25,dx:(i,X,w)=>{const off=w.slice(0,B).reduce((a,b)=>a+b)+w[B]/2-w[0]/2;return i==A?off*sw:i==B?-off*sw:0},dy:i=>i==A?-sin(sw*PI)*190:i==B?sin(sw*PI)*190:0});
  snow(t,120);const a=seg(t,77.1,77.5,'back');if(a>0)G(()=>{c.font='46px Lilita';c.textAlign='center';const s='L\'abus de vin chaud est dangereux pour les toitures.';c.fillStyle=O;c.fillText(s,0,0)},880,1022,0,a);}

const CUTS=[3.5,14.5,26,44.5,62,66,75];
function render(t){c=window.CTX;c.setTransform(1,0,0,1,0,0);c.lineJoin=c.lineCap='round';c.globalAlpha=1;c.textBaseline='alphabetic';
  c.save();c.translate(W/2,H/2);c.rotate(sin(t*.9)*.011);c.scale(1.03+.008*sin(t*.7),1.03+.008*sin(t*.7));c.translate(-W/2,-H/2);
  [s0,s1,s2,s3,s4,s5,s6,s7][CUTS.filter(q=>t>=q).length](t);c.restore();
  let r=1;for(const q of CUTS.slice(0,-1)){const d=Math.abs(t-q);if(d<.28)r=d/.28}if(t<.25)r=t/.25;if(t>TL.dur-.45)r=(TL.dur-t)/.45;
  if(r<1){c.fillStyle='#120a1c';c.beginPath();c.rect(0,0,W,H);c.arc(W/2,H/2,Math.max(0,r)*1110,0,TAU,true);c.fill('evenodd')}}
