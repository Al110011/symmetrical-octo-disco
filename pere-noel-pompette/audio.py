"""Mixage : orchestre (music.py), bruitages synthétisés, voix."""
import json, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; TL=json.load(open("timeline.json")); N=round(sum(b-a for a,b in TL["segments"])*SR); rng=np.random.default_rng(1)
fx,vo=[np.zeros(N) for _ in range(2)]
def film(t):                                  # temps de l'histoire → temps du film
    o=0
    for a,b in TL["segments"]:
        if a<=t<b: return o+t-a
        o+=b-a
    raise ValueError(t)
def add(b,x,t,g=1.):
    t=film(t)
    i=int(t*SR); n=min(len(x),N-i)
    if n>0: b[i:i+n]+=x[:n]*g
T=lambda d:np.arange(int(d*SR))/SR
def filt(x,f,k): return sosfilt(butter(2,np.array(f)/(SR/2),k,output="sos"),x)
noise=lambda d:rng.uniform(-1,1,int(d*SR))
def sweep(f,amp=1): return np.sin(2*np.pi*np.cumsum(f)/SR)*amp
env=lambda t,a,d:np.minimum(t/a,1)*np.exp(-t/d)
hz=lambda m:440*2**((m-69)/12)
def bell(m,d=1.2):
    t=T(d); return sum(a*np.sin(2*np.pi*hz(m)*r*t)*np.exp(-t*k) for r,a,k in[(1,1,3.5),(2.76,.45,6),(5.4,.2,10)])
def grelots():                                # vrais petits grelots : partiels aigus inharmoniques
    t=T(.3); x=sum(np.sin(2*np.pi*rng.uniform(3200,9500)*t+rng.uniform(0,6))*np.exp(-np.maximum(t-a,0)*32)*(t>a) for a in rng.uniform(0,.05,14))/14
    return x+filt(noise(.3),[6000,13000],"band")*np.exp(-t*34)*.12
# --- musique
import music
BELLS=music.render(film,"build/music.wav"); m,sr=sf.read("build/music.wav"); assert sr==SR
m=np.pad(m,((0,max(0,N-len(m))),(0,0)))[:N]
gr=np.zeros(N)
for t,g in BELLS:
    x=grelots(); i=int(t*SR); k=min(len(x),N-i); gr[i:i+k]+=x[:k]*g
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
def grunt():                                  # « hmmpf ! » d'effort
    t=T(.55); f=82+26*np.sin(np.pi*t/.55); ph=2*np.pi*np.cumsum(f)/SR; x=sum(np.sin(k*ph)/k**.7 for k in range(1,22))
    return (filt(x,[180,420],"band")*1.2+filt(x,[800,1150],"band")*.35)*np.sin(np.pi*t/.55)**.6*.5
def scrape(): t=T(.7); return filt(noise(.7),[250,2200],"band")*(.55+.45*np.sin(2*np.pi*17*t))*np.sin(np.pi*t/.7)
def steps():
    x=np.zeros(int(.8*SR))
    for i in range(6): L=T(.1); a=int(i*.125*SR); x[a:a+len(L)]+=(filt(noise(.1),[200,1800],"band")+np.sin(2*np.pi*80*L))*np.exp(-L*40)
    return x
def purr(): t=T(2.); return filt(noise(2.),[60,420],"band")*(np.maximum(0,np.sin(2*np.pi*24*t)))*(.5+.5*np.sin(2*np.pi*.9*t-1.5))*np.clip((2-t)/.3,0,1)*2.2
def sting(): t=T(1.1); return sum(sum(sweep(np.full(len(t),hz(m)*k))/k for k in range(1,6)) for m in(48,54,57,63))*np.minimum(t/.01,1)*np.exp(-t*2.6)*.2
def snap(): t=T(.12); return filt(noise(.12),1200,"high")*np.exp(-t*60)*1.4+np.sin(2*np.pi*900*t)*np.exp(-t*50)
def orn():
    x=np.zeros(int(1.6*SR))
    for i in range(15): b=bell(rng.integers(88,104),.4)*.35; a=int(rng.uniform(0,1.1)*SR); x[a:a+len(b)]+=b
    return x
def rocket(): t=T(1.); return whoosh(1.,300,5000)*1.3+slide(250,1500,1.)*.3+crash(1.)*np.exp(-t*3)*.5
def zip_(): t=T(.28); return filt(noise(.28),[1500,7000],"band")*(.4+.6*np.sign(np.sin(2*np.pi*(60*t+160*t*t))))*np.minimum(t/.02,1)
def pee():
    d=3.05; t=T(d); x=filt(noise(d),[1800,7500],"band")*(.5+.2*np.sin(2*np.pi*1.3*t)+.15*np.sin(2*np.pi*13*t))
    for _ in range(150):
        L=T(.03); c=sweep(rng.uniform(900,2600)+9000*L)*np.exp(-L*90)*.35; i=int(rng.uniform(.3,d-.1)*SR); x[i:i+len(c)]+=c
    return x*np.minimum(t/.25,1)
def freeze():
    x=np.zeros(int(1.*SR))
    for i in range(46):
        a=int((i/46)**.7*.75*SR); L=T(.12); c=np.sin(2*np.pi*(1600+i*70+rng.uniform(-200,200))*L)*np.exp(-L*45)*.5; c[:400]+=rng.uniform(-1,1,400)*.5; x[a:a+len(c)]+=c
    return x
FX=dict(grunt=(grunt,.8),scrape=(scrape,.7),steps=(steps,.7),zip=(zip_,.5),pee=(pee,.3),freeze=(freeze,.4),whoosh=(whoosh,.7),hic=(lambda:hic(.62),.7),hic2=(lambda:hic(1.15),.45),fall=(lambda:filt(slide(1150,300,1.,.02),1800,'low')+whoosh(1.,700,2500)*.5,.1),crash=(crash,.6),
 skid=(lambda:whoosh(1.,900,5000)*np.linspace(1,.2,SR),.5),bonk=(bonk,.4),poof=(lambda:whoosh(.4,300,2500),.8),splat=(lambda:thud()+filt(noise(.4),[400,2500],"band")*np.exp(-T(.4)*14),.6),
 squeak=(squeak,.16),pop=(pop,.6),cough=(cough,.5),purr=(purr,.45),hiss=(hiss,.45),lunge=(lambda:whoosh(.35,600,5000),.8),snap=(snap,.6),ornaments=(orn,.25),rocket=(rocket,.6),thud=(thud,.8))
assert {k for k,_ in TL["sfx"]}<=set(FX)
for k,t in TL["sfx"]: f,g=FX[k]; add(fx,f(),t,g)
for k,t in TL["voices"]: add(vo,sf.read(f"build/v/{k}.wav")[0],t,{'ho':1.9,'aaah':1.9}.get(k,1.25))
# --- mixage : musique baissée sous les voix, légère réverbération
e=np.convolve(np.abs(vo[::100]),np.ones(130)/130,"same"); duck=1-.7*np.clip(np.interp(np.arange(N),np.arange(len(e))*100,e)*18,0,1)
duck=duck[:,None]
def verb(x,s): L=T(.7); w=noise(.7)*np.exp(-L*8); return fftconvolve(x,w/np.sqrt((w**2).sum()))[:N]*s
def st(x,s): return np.stack([x+verb(x,s),x+verb(x,s)],1)
mus=m/np.sqrt((m**2).mean())*.088+st(gr*.085,.2)
mix=mus*duck+st(fx*.85,.1)*(.35+.65*duck)+st(vo,.09)
mix=np.tanh(mix*1.15); mix*=.89/np.abs(mix).max(); mix[-int(.4*SR):]*=np.linspace(1,0,int(.4*SR))[:,None]
sf.write("build/mix.wav",mix,SR)
rms=lambda x:round(20*np.log10(np.sqrt(np.mean(x**2))+1e-9),1)
print("rms dB musique/fx/voix/mix",rms(mus),rms(fx),rms(vo[np.abs(vo)>.01]),rms(mix))
for k,t in TL["voices"]:
    n=int(json.load(open("build/v/meta.json"))[k]*SR); i=int(film(t)*SR); print(k,"voix-fond dB",round(rms(vo[i:i+n])-rms((mus*duck+st(fx*.85,.1)*(.35+.65*duck))[i:i+n]),1),end=" | ")
