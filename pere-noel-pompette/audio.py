"""Bande-son 100 % synthétisée : musique (Jingle Bells, domaine public), bruitages, voix."""
import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; TL=json.load(open("timeline.json")); N=int(TL["dur"]*SR); rng=np.random.default_rng(1)
mus,fx,vo=[np.zeros(N) for _ in range(3)]
def add(b,x,t,g=1.):
    i=int(t*SR); n=min(len(x),N-i)
    if n>0: b[i:i+n]+=x[:n]*g
T=lambda d:np.arange(int(d*SR))/SR
def filt(x,f,k): return sosfilt(butter(2,np.array(f)/(SR/2),k,output="sos"),x)
noise=lambda d:rng.uniform(-1,1,int(d*SR))
def sweep(f,amp=1): return np.sin(2*np.pi*np.cumsum(f)/SR)*amp
env=lambda t,a,d:np.minimum(t/a,1)*np.exp(-t/d)
hz=lambda m:440*2**((m-69)/12)
# --- instruments
def tuba(m,d):
    t=T(d); f=hz(m)*(1+.012*np.sin(2*np.pi*3*t)); p=2*np.pi*np.cumsum(f)/SR
    return (np.sin(p)+.5*np.sin(2*p)+.25*np.sin(3*p)+.1*np.sin(4*p))*np.minimum(t/.02,1)*np.clip((d-t)/.06,0,1)*np.exp(-t*1.5)
def clar(m,d,wob=.012):                       # mélodie qui tangue
    t=T(d); f=hz(m)*(1+wob*np.sin(2*np.pi*5*t+rng.uniform(0,6))-.05*np.exp(-t*22)); p=2*np.pi*np.cumsum(f)/SR
    return (np.sin(p)+.42*np.sin(3*p)+.2*np.sin(5*p)+.12*np.sin(2*p))*np.minimum(t/.025,1)*np.clip((d-t)/.05,0,1)
def bell(m,d=1.2):
    t=T(d); return sum(a*np.sin(2*np.pi*hz(m)*r*t)*np.exp(-t*k) for r,a,k in[(1,1,3.5),(2.76,.45,6),(5.4,.2,10)])
def pizz(m): t=T(.35); return sum(np.sin(2*np.pi*hz(m)*k*t)/k for k in(1,2,3))*np.exp(-t*14)
def chord(ms): return sum(pizz(m) for m in ms)/len(ms)
def jing(): t=T(.16); return filt(noise(.16),[6000,14000],"band")*np.exp(-t*28)
def drum(): t=T(.2); return np.sin(2*np.pi*(55*t+3*(1-np.exp(-t*30))))*np.exp(-t*16)
JB=[(64,1),(64,1),(64,2),(64,1),(64,1),(64,2),(64,1),(67,1),(60,1.5),(62,.5),(64,4),(65,1),(65,1),(65,1.5),(65,.5),(65,1),(64,1),(64,1),(64,.5),(64,.5),(64,1),(62,1),(62,1),(64,1),(62,2),(67,2),
    (64,1),(64,1),(64,2),(64,1),(64,1),(64,2),(64,1),(67,1),(60,1.5),(62,.5),(64,4),(65,1),(65,1),(65,1.5),(65,.5),(65,1),(64,1),(64,1),(64,.5),(64,.5),(67,1),(67,1),(65,1),(62,1),(60,4)]
CH=[48,48,48,48,53,48,50,55,48,48,48,48,53,48,55,48]; MIN={50}
def jingle(t0,t1,bpm,tr=0,wonk=.04,g=1,skip=0):   # tempo titubant
    tot=64; bt=[t0]
    while bt[-1]<t1+4: bt.append(bt[-1]+60/bpm*(1+wonk*2*np.sin(len(bt)*.9)))
    at=lambda b:np.interp(b,range(len(bt)),bt)
    b=-skip; k=0
    while at(max(b,0))<t1 and b<len(bt)-6:
        m,d=JB[k%len(JB)]
        if b>=0:
            D=at(b+d)-at(b)
            wrong=rng.random()<wonk*1.6
            if at(b)<t1: add(mus,clar(m+12+tr+(1 if wrong else 0),min(D*.9,1.6)),at(b)+rng.uniform(0,wonk*.4),.085*g); add(mus,bell(m+24+tr),at(b),.03*g)
        b+=d; k+=1
    b=0
    while at(b)<t1:
        r=CH[((b+skip)//4)%16]+tr; q=(b+skip)%4; third=3 if r-tr in MIN else 4
        if q%2==0: add(mus,tuba((r if q==0 else r-5)-12,.42),at(b),.2*g); add(mus,drum(),at(b),.16*g)
        else: add(mus,chord([r+12,r+12+third,r+19]),at(b),.16*g)
        for h in(0,.5): add(mus,jing(),at(b+h),.13*g*(1 if h==0 else .5))
        b+=1
jingle(.3,14.3,176); jingle(14.5,18.2,176,2,.03,.8,16)
for i,m in enumerate([60,64,67,72,67,72]): add(mus,clar(m+12,.22 if i<5 else .7),21.9+i*.13,.06)       # fanfare ratée
def sneak(t0,t1,step,seq,g=.2):
    t=t0;i=0
    while t<t1: add(mus,pizz(seq[i%len(seq)]),t,g*(1 if i%2==0 else .6)); t+=step*(1.15 if i%2==0 else .85); i+=1
sneak(26.3,35,.27,[48,55,51,55,47,55,50,55,48,56,51,56,50,54,47,43]); sneak(37.1,43,.25,[48,55,51,55,47,55,50,55])
# boîte à musique (Douce nuit) dans le salon
t=46.6
for m,d in[(67,1.5),(69,.5),(67,1),(64,3),(67,1.5),(69,.5),(67,1),(64,3),(74,2),(74,1),(71,3)]:
    if t<53.4: add(mus,bell(m+12,1.8),t,.09); add(mus,bell(m-3 if m!=67 else 60,1.5),t,.035)
    t+=d*.42
tt=T(3.7); add(mus,(np.sin(2*np.pi*73*tt)+np.sin(2*np.pi*77.5*tt)+.5*np.sin(2*np.pi*146*tt))*(tt/3.7)**1.3*(.6+.4*np.sin(2*np.pi*9*tt)),53.8,.13)
jingle(57.65,61.4,330,-3,.01,.8); jingle(64.2,73.9,168,0,.06,.8); 
jingle(75.7,78.9,190,0,.02,1,48)
# --- bruitages
def crash(d=1.1,s=1):
    t=T(d); x=filt(noise(d),[70,5000],"band")*np.exp(-t*6)*1.1+np.sin(2*np.pi*(48*t+5*(1-np.exp(-t*20))))*np.exp(-t*8)*1.3
    for _ in range(int(16*s)):
        a=rng.uniform(.03,d*.8); L=T(.09); add_=np.sin(2*np.pi*rng.uniform(300,1900)*L)*np.exp(-L*55)*rng.uniform(.1,.45); i=int(a*SR); n=min(len(add_),len(x)-i); x[i:i+n]+=add_[:n]
    return np.tanh(x*1.3)
def slide(f0,f1,d,vib=0): t=T(d); f=f0*(f1/f0)**(t/d)*(1+vib*np.sin(2*np.pi*7*t)); return (sweep(f)+.2*sweep(2*f))*np.minimum(t/.02,1)*np.clip((d-t)/.04,0,1)
def boing(d=.7): t=T(d); f=170+120*np.sin(2*np.pi*11*t)*np.exp(-t*4)+80*t; return (sweep(f)+.4*sweep(2*f))*np.exp(-t*4)
def whoosh(d=.7,lo=400,hi=3500): t=T(d); return (filt(noise(d),[lo,hi],"band"))*np.sin(np.pi*t/d)**2
def hic(p=1.):
    t=T(.2); f=p*(230+520*(t/.2)**.6); ph=2*np.pi*np.cumsum(f)/SR; x=sum(np.sin(k*ph)*a for k,a in((1,1),(2,.7),(3,.45),(4,.25),(5,.12)))
    x*=np.minimum(t/.008,1)*np.clip((.13-t)/.012,0,1); k=T(.05); x[int(.13*SR):int(.13*SR)+len(k)]+=filt(noise(.05),[900,4500],"band")*np.exp(-k*70)*1.6; return x*.5
def thud(): t=T(.4); return np.sin(2*np.pi*(60*t+4*(1-np.exp(-t*25))))*np.exp(-t*10)+filt(noise(.4),500,"low")*np.exp(-t*18)
def bonk(): t=T(.5); return (np.sin(2*np.pi*620*t)+.6*np.sin(2*np.pi*1370*t)+.4*np.sin(2*np.pi*930*t))*np.exp(-t*11)
def birds():
    x=np.zeros(int(1.0*SR))
    for i in range(6): L=T(.09); c=sweep(2300+900*np.sin(np.pi*L/.09)+i%2*400)*np.sin(np.pi*L/.09); a=int(i*.15*SR); x[a:a+len(c)]+=c
    return x
def hiss(d=1.): t=T(d); return filt(noise(d),[3800,11000],"band")*np.minimum(t/.12,1)*np.clip((d-t)/.35,0,1)
def pop(): t=T(.16); return sweep(220+1500*(t/.16)**2)*np.exp(-t*12)
def squeak(): t=T(.45); return filt(sum(sweep((520+160*np.sin(2*np.pi*3.2*t)+rng.uniform(-6,6))*k)/k for k in range(1,6)),700,"high")*np.sin(np.pi*t/.45)*.6
def cough(): 
    x=np.zeros(int(.8*SR))
    for a in(0,.28,.5): L=T(.16); c=(filt(noise(.16),[350,2200],"band")*2+sweep(170-200*L)*.4)*np.exp(-L*20)*np.minimum(L/.008,1); i=int(a*SR); x[i:i+len(c)]+=c
    return x
def purr(): t=T(2.); return filt(noise(2.),[60,420],"band")*(np.maximum(0,np.sin(2*np.pi*24*t)))*(.5+.5*np.sin(2*np.pi*.9*t-1.5))*np.clip((2-t)/.3,0,1)*2.2
def sting(): t=T(1.1); return sum(sum(sweep(np.full(len(t),hz(m)*k))/k for k in range(1,6)) for m in(48,54,57,63))*np.minimum(t/.01,1)*np.exp(-t*2.6)*.2
def snap(): t=T(.12); return filt(noise(.12),1200,"high")*np.exp(-t*60)*1.4+np.sin(2*np.pi*900*t)*np.exp(-t*50)
def orn():
    x=np.zeros(int(1.6*SR))
    for i in range(15): b=bell(rng.integers(88,104),.4)*.35; a=int(rng.uniform(0,1.1)*SR); x[a:a+len(b)]+=b
    return x
def tada():
    x=np.zeros(int(1.4*SR))
    for a,d in((0,.13),(.17,1.1)):
        for m in(60,64,67,72): c=clar(m,d,.004)*.3; i=int(a*SR); x[i:i+len(c)]+=c
    return x
def rocket(): t=T(1.); return whoosh(1.,300,5000)*1.3+slide(250,1500,1.)*.3+crash(1.)*np.exp(-t*3)*.5
FX=dict(whoosh=(whoosh,.7),hic=(hic,.55),hic2=(lambda:hic(1.5),.45),spin=(lambda:slide(500,1300,.5)*.4,.35),fall=(lambda:slide(1500,320,1.,.02),.16),fall2=(lambda:slide(1100,180,1.1,.03),.16),crash=(crash,.6),boing=(boing,.3),
 skid=(lambda:whoosh(1.,900,5000)*np.linspace(1,.2,SR),.5),bonk=(bonk,.4),birds=(birds,.1),slip=(lambda:slide(400,1500,.28),.22),jump=(lambda:slide(280,900,.35),.2),poof=(lambda:whoosh(.4,300,2500),.8),splat=(lambda:thud()+filt(noise(.4),[400,2500],"band")*np.exp(-T(.4)*14),.6),
 squeak=(squeak,.16),pop=(pop,.6),cough=(cough,.5),purr=(purr,.45),hiss=(hiss,.45),sting=(sting,.5),lunge=(lambda:whoosh(.35,600,5000),.8),snap=(snap,.6),ornaments=(orn,.25),rocket=(rocket,.6),thud=(thud,.8),tada=(tada,.5))
assert {k for k,_ in TL["sfx"]}<=set(FX)
for k,t in TL["sfx"]: f,g=FX[k]; add(fx,f(),t,g)
for k,t in TL["voices"]: add(vo,sf.read(f"build/v/{k}.wav")[0],t,{'ho':1.7,'dou3':1.65,'aaah':1.75}.get(k,1.25))
# --- mixage : musique baissée sous les voix, légère réverbération
e=np.convolve(np.abs(vo[::100]),np.ones(130)/130,"same"); duck=1-.62*np.clip(np.interp(np.arange(N),np.arange(len(e))*100,e)*18,0,1)
mus=filt(mus,40,"high")
def verb(x,s): L=T(.7); w=noise(.7)*np.exp(-L*8); return fftconvolve(x,w/np.sqrt((w**2).sum()))[:N]*s
def st(x,s): return np.stack([x+verb(x,s),x+verb(x,s)],1)
mix=st(mus*duck*1.0,.14)+st(fx*(.3+.7*duck),.1)+st(vo,.07)
mix=np.tanh(mix*1.15); mix*=.89/np.abs(mix).max(); mix[-int(.4*SR):]*=np.linspace(1,0,int(.4*SR))[:,None]
sf.write("build/mix.wav",mix,SR)
rms=lambda x:round(20*np.log10(np.sqrt(np.mean(x**2))+1e-9),1)
print("rms dB musique/fx/voix/mix",rms(mus),rms(fx),rms(vo[np.abs(vo)>.01]),rms(mix))
for k,t in TL["voices"]:
    n=int(json.load(open("build/v/meta.json"))[k]*SR); i=int(t*SR); print(k,"voix-fond dB",round(rms(vo[i:i+n])-rms((mus*duck+fx*(.3+.7*duck))[i:i+n]),1),end=" | ")
