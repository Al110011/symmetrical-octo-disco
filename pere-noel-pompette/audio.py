"""Mixage final : musique (music.py), voix (voices.py) et bruitages."""
import json, numpy as np, soundfile as sf, music
from scipy.signal import butter, sosfilt, fftconvolve
SR=44100; TL=json.load(open("timeline.json")); D=sum(b-a for a,b in TL["segments"]); N=int(D*SR); rng=np.random.default_rng(1)
def film(t):                                  # temps de l'histoire → temps du film
    o=0
    for a,b in TL["segments"]:
        if a<=t<b: return o+t-a
        o+=b-a
    raise ValueError(t)
T=lambda d:np.arange(int(d*SR))/SR
noise=lambda d:rng.standard_normal(int(d*SR))*.35
def filt(x,f,k): return sosfilt(butter(2,np.array(f)/(SR/2),k,output="sos"),x)
def put(x,y,t,g=1.):
    i=int(t*SR); n=min(len(y),len(x)-i)
    if n>0: x[i:i+n]+=y[:n]*g
# --- matières
def sub(f0,f1,d,k): t=T(d); return np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*28))/SR)*np.exp(-t*k)
def grains(d,n,lo,hi,len_=.02,dec=3.):        # neige, gravats : nuage de petits éclats
    x=np.zeros(int(d*SR))
    for _ in range(n):
        a=min(rng.exponential(d/dec),d-.06); L=len_*rng.uniform(.5,2); fc=rng.uniform(lo,hi); g=filt(noise(L+.01),[fc*.7,fc*1.4+300],"band")*np.exp(-T(L+.01)*3/L); put(x,g,a,rng.uniform(.2,1)*np.exp(-a*dec/d*.6))
    return x
# --- chocs : uniquement de vrais enregistrements (sons/CREDITS.md)
def rec(name,a=0,b=None,speed=1.,lo=None,hi=None,fade=.25):
    y,s=sf.read(f"sons/{name}",always_2d=True); y=y.mean(1); y=y[int(a*s):int(b*s) if b else None]; k=s*speed/SR
    if k>1: y=sosfilt(butter(4,min(.95,.9/k),output="sos"),y)
    y=np.interp(np.arange(0,len(y)-1,k),np.arange(len(y)),y)
    if lo: y=filt(y,lo,"high")
    if hi: y=filt(y,hi,"low")
    n=min(int(fade*SR),len(y)); y[-n:]*=np.linspace(1,0,n)**1.5; y[:60]*=np.linspace(0,1,60); return y/np.abs(y).max()
def layer(d,*L):
    x=np.zeros(int(d*SR))
    for y,t,g in L: put(x,y,t,g)
    return x/np.abs(x).max()
def crash1(): return layer(1.5,(rec("catapult_die1.wav"),0,.8),(rec("magic_building_fall1.wav",0,1.5,1.05,fade=.8),0,1.),(rec("falling_rocks.ogg",1.9,2.7),.35,.35))      # la cheminée vole en briques
def crash2(): return layer(1.5,(rec("tech_building_fall3.wav",0,1.6,.95,fade=.9),0,1.),(rec("catapult_die2.wav",.06),0,.7),(rec("falling_rocks.ogg",.9,2.),.4,.3))              # le toit s'enfonce
def crash3(): return layer(2.2,(rec("tech_building_fall1.wav",0,1.8,.85,hi=3200,fade=1.2),0,1.),(rec("magic_building_fall7.wav",0,1.9,1.,fade=1.),.03,.55),(rec("falling_rocks.ogg",.3,2.6,1.15,lo=500),.3,.22))   # à plat dans la neige, puis glissade
def bodyfall(): return layer(.9,(rec("catapult_die2.wav",.08,.7,.72,hi=1500),0,1.),(rec("magic_building_fall7.wav",0,.45,.9,hi=1100,fade=.35),.05,.8),(rec("falling_rocks.ogg",1.2,1.7,1.2,lo=700),.18,.13))
def thud(): return layer(.6,(rec("catapult_die2.wav",.08,.6,.65,hi=900),0,1.))
def rumble(): return layer(.95,(rec("falling_rocks.ogg",1.3,2.3,.85,hi=1800),0,.8),*[(rec("catapult_die2.wav",.08,.35,.8+.1*k,hi=1400,fade=.2),a,.8) for k,a in enumerate((.02,.24,.45,.64))])
def ashfall(): return layer(2.6,(rec("tech_building_fall1.wav",0,2.2,.7,hi=1300,fade=1.5),0,1.),(rec("catapult_die1.wav",0,.9,.7,hi=2200),0,.7),(rec("falling_rocks.ogg",.2,2.4,1.,lo=300,hi=4500,fade=1.2),.25,.22))
def brick(): return layer(.7,(rec("catapult_die1.wav",0,.3,1.35,lo=250),0,1.),(rec("falling_rocks.ogg",2.15,2.6,1.2),.18,.4))
def bite():                                   # piège à loup : sifflement d'élan, puis mâchoire d'acier en deux temps (CLA-CLAC)
    lame=lambda sp,lo:rec("guard_attack4.wav",.283,None,sp,lo=lo,fade=.25)
    return layer(1.3,(rec("snake_attack2.wav",0,.42,fade=.06),0,.45),(rec("catapult_die1.wav",0,.09,1.5,lo=180,fade=.07),.38,.9),(lame(.55,1500),.38,1.),(lame(1.,3500),.38,.6),
        (lame(.72,2000),.425,.75),(rec("catapult_die1.wav",0,.06,2.,lo=400,fade=.05),.425,.6),(rec("wyvern_phys.ogg",0,None,1.12),.44,.28))
def whoosh(d=.7,lo=250,hi=2600): t=T(d); e=np.sin(np.pi*t/d)**2; return filt(noise(d),[lo,hi],"band")*e*1.6
def hiss(): return rec("snake_attack4.wav")
def scrape(): t=T(.7); return filt(noise(.7),[250,2200],"band")*(.55+.45*np.sin(2*np.pi*17*t))*np.sin(np.pi*t/.7)*1.4
def steps():
    x=np.zeros(int(.9*SR))
    for i in range(6): put(x,sub(110,60,.12,28),i*.125,.8); put(x,grains(.1,14,1200,4000),i*.125,.6)
    return x
def zip_(): t=T(.28); return filt(noise(.28),[1500,7000],"band")*(.4+.6*np.sign(np.sin(2*np.pi*(60*t+160*t*t))))*np.minimum(t/.02,1)
def pee():
    d=3.05; t=T(d); x=filt(noise(d),[1500,6500],"band")*(.5+.2*np.sin(2*np.pi*1.3*t)+.15*np.sin(2*np.pi*13*t))+grains(d,260,1500,5000,.012,.5)*.6; return x*np.minimum(t/.25,1)
def heart():                                  # vrai battement ; la saturation ajoute les harmoniques audibles sur petits haut-parleurs
    y=rec("heartbeat.ogg",0,.72,1.4,fade=.12); y=np.concatenate([y,np.zeros(2000)]); g=filt(np.tanh(6*y)+.5*np.tanh(6*y)**2,[110,620],"band"); return y/np.abs(y).max()*.6+g/np.abs(g).max()*.75
def cling():                                  # choc dans la glace, ampoules brisées, puis la guirlande qui se tend en grinçant
    return layer(1.1,(rec("catapult_die1.wav",0,.3,1.2,lo=150),0,.7),(rec("default_ice_dug.ogg",0,None,.8),0,.6),(rec("default_break_glass.1.ogg",0,None,.85),0,1.),(rec("default_break_glass.2.ogg",0,None,.9),.05,.5),
        (rec("catapult_attack1.wav",.25,1.25,1.25,lo=200,fade=.05)*np.linspace(.3,1,int(np.ceil(SR*.8)))[:len(rec("catapult_attack1.wav",.25,1.25,1.25,lo=200,fade=.05))],.1,.6))
def boing():                                  # la corde lâche (arc), la toile de trampoline renvoie, puis un second rebond plus faible
    return layer(1.5,(rec("archer_attack1.wav",0,None,.6),0,.55),(rec("catapult_die2.wav",.08,.4,.8,hi=900),0,.5),(rec("sound-trampoline.ogg",0,.32,.6,fade=.15),0,1.),(rec("sound-trampoline.ogg",.33,None,.72,fade=.3),.42,.45))
def chute():                                  # la glace cède, puis le corps racle le conduit de plus en plus vite, l'air siffle, la suie se détache
    d=2.34; t=T(d); q=t/d; joints=.55+.45*np.sin(2*np.pi*(9*t+5*t*t)); fall=np.clip((d-t)/.04,0,1)*np.minimum(t/.25,1)
    x=filt(noise(d),[220,1700],"band")*joints*(.35+.65*q)*fall*1.1+filt(noise(d),[500,3800],"band")*q**1.7*fall*.7
    put(x,rec("falling_rocks.ogg",.4,2.2,1.1,lo=300,hi=4000,fade=.5),.45,.32); put(x,rec("default_ice_dug.ogg",0,None,.85,lo=120),0,.8); put(x,rec("default_break_glass.1.ogg",0,.3,.7,hi=5000),.02,.45)
    for k,a in enumerate((.64,1.06,1.48,1.90)): put(x,rec("catapult_die2.wav",.08,.32,.95-.05*k,hi=900,fade=.18),a,.45+.08*k)   # il cogne d'une paroi à l'autre, étouffé
    x*=np.clip((d-T(len(x)/SR)[:len(x)])/.03,0,1); return x/np.abs(x).max()
def jet(): x=pee()[:int(1.6*SR)]; return x*np.clip((1.6-T(1.6)[:len(x)])/.3,0,1)
def freeze(): x=grains(1.,240,2500,9000,.008,1.4)*1.3; put(x,grains(.5,60,800,3000,.02,1.),.3,.7); return x
def needles():                                # toutes les épines d'un bloc : souffle sourd, puis petit tas sec
    t=T(1.1); y=filt(noise(1.1),[180,2200],'band')*np.minimum(t/.12,1)*np.exp(-np.maximum(t-.35,0)*7)*1.6; put(y,grains(.7,420,1800,5200,.012,2.),.32,.8); return y
def purr(): t=T(2.); return filt(noise(2.),[60,420],"band")*np.maximum(0,np.sin(2*np.pi*24*t))*(.5+.5*np.sin(2*np.pi*.9*t-1.5))*np.clip((2-t)/.3,0,1)*4
def rocket(): return layer(1.4,(rec("catapult_die1.wav",0,1.,.9),0,.8),(whoosh(1.1,150,3500),0,.8),(rec("falling_rocks.ogg",1.8,2.6),.1,.3))
def hic2():                                   # hoquet de renne : la voix du hoquet, montée d'une quinte
    y=sf.read("build/v/x_hic.wav")[0]; return np.interp(np.arange(0,len(y),1.45),np.arange(len(y)),y)*1.4
FX=dict(hic=None,hic2=(hic2,.6),whoosh=(whoosh,.42),crash1=(crash1,.62),crash2=(crash2,.66),crash3=(crash3,.72),bite=(bite,.62),skid=(lambda:np.pad(scrape(),(0,0))+grains(.7,70,1200,4500)*.7,.5),brick=(brick,.42),zip=(zip_,.3),jet=(jet,.3),heart=(heart,.8),chute=(chute,.34),cling=(cling,.55),boing=(boing,.7),freeze=(freeze,.5),scrape=(scrape,.4),
  bodyfall=(bodyfall,.62),steps=(steps,.55),thud=(thud,.5),rumble=(rumble,.5),ashfall=(ashfall,.72),purr=(purr,.4),needles=(needles,.55),hiss=(hiss,.30),rocket=(rocket,.5))
fx,vo=np.zeros(N),np.zeros(N)
for k,t in TL["sfx"]:
    if FX[k]: put(fx,FX[k][0](),film(t)-(.38 if k=="bite" else 0),FX[k][1])
for k,t in TL["voices"]: put(vo,sf.read(f"build/v/{k}.wav")[0],film(t),{"x_ouf":2.2,"x_ouille":1.7,"x_hic":1.35,"x_kof":.7,"x_grunt":.8,"x_wo":.9}.get(k,1.6))
fx*=1.4
mus,J=music.render(film,D,"build")
gr=np.zeros(N)                                # grelots
for t,g in J:
    tt=T(.3); y=sum(np.sin(2*np.pi*rng.uniform(3800,9500)*tt+rng.uniform(0,6))*np.exp(-np.maximum(tt-a,0)*30)*(tt>a) for a in rng.uniform(0,.05,16))/16; put(gr,y,t,g)
ir=music.hall(1.1,5); room=lambda x,s:np.stack([x+fftconvolve(x,ir[:,c])[:N]*s for c in(0,1)],1)
follow=lambda x,k:np.clip(np.interp(np.arange(N),np.arange(len(x[::100]))*100,np.convolve(np.abs(x[::100]),np.ones(160)/160,"same"))*k,0,1)[:,None]
duck=(1-.55*follow(vo,14))*(1-.35*follow(fx,5))
mus=mus/np.sqrt((mus**2).mean())*.085+room(gr*.03,.5)
mix=mus*duck+room(fx,.22)*(1-.35*follow(vo,12))+room(vo,.13)
mix=np.tanh(mix*1.25); mix*=.89/np.abs(mix).max(); mix[-int(.5*SR):]*=np.linspace(1,0,int(.5*SR))[:,None]
sf.write("build/mix.wav",mix,SR); sf.write("build/music.wav",mus/np.abs(mus).max()*.8,SR)
rms=lambda x:20*np.log10(np.sqrt(np.mean(x**2))+1e-9); print("durée",round(D,2),"rms musique/fx/mix",*(round(rms(x),1) for x in(mus,fx,mix)))
for k,t in TL["voices"]:
    n=len(sf.read(f"build/v/{k}.wav")[0]); i=int(film(t)*SR); print(k,round(rms(vo[i:i+n])-rms((mus*duck+room(fx,.22)*(1-.35*follow(vo,12)))[i:i+n]),1),end=" | ")
