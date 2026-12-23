"""Mixage final : musique (music.py), voix (voices.py) et bruitages."""
import json, subprocess, mido, numpy as np, soundfile as sf, music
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
def sampled(notes,name,d=2.):                 # percussions d'orchestre échantillonnées : (temps, note, force)
    m=mido.MidiFile(ticks_per_beat=500); tr=mido.MidiTrack(); m.tracks.append(tr); tr.append(mido.Message("program_change",channel=9,program=48)); last=0
    for t,k,v in sorted(notes): tr.append(mido.Message("note_on",channel=9,note=k,velocity=v,time=int(t*1000)-last)); last=int(t*1000)
    tr.append(mido.Message("note_off",channel=9,note=k,time=int(d*1000))); m.save(f"build/{name}.mid")
    subprocess.run(["fluidsynth","-ni","-q","-R","0","-C","0","-g","1","-r","44100","-T","wav","-F",f"build/{name}.wav",music.SF,f"build/{name}.mid"],check=True); y=sf.read(f"build/{name}.wav")[0].mean(1)[:int(d*SR)]; return y/np.abs(y).max()
BD=sampled([(0,36,120)],"bd"); TOM=sampled([(0,41,110)],"tom",1.2)
# --- matières
def sub(f0,f1,d,k): t=T(d); return np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t*28))/SR)*np.exp(-t*k)
def grains(d,n,lo,hi,len_=.02,dec=3.):        # neige, gravats : nuage de petits éclats
    x=np.zeros(int(d*SR))
    for _ in range(n):
        a=min(rng.exponential(d/dec),d-.06); L=len_*rng.uniform(.5,2); fc=rng.uniform(lo,hi); g=filt(noise(L+.01),[fc*.7,fc*1.4+300],"band")*np.exp(-T(L+.01)*3/L); put(x,g,a,rng.uniform(.2,1)*np.exp(-a*dec/d*.6))
    return x
def wood(f,d=.16,k=30):                       # planche, poutre : modes sourds + claquement
    t=T(d); x=sum(a*np.sin(2*np.pi*f*r*t+rng.uniform(0,6))*np.exp(-t*k*r**.6) for r,a in((1,1),(1.58,.6),(2.41,.4),(3.7,.22))); c=filt(noise(.012),[600,6000],"band")*np.exp(-T(.012)*300); x[:len(c)]+=c*2; return x
def tumble(d,n,lo,hi):                        # objets qui dégringolent
    x=np.zeros(int(d*SR))
    for i in range(n): put(x,wood(rng.uniform(lo,hi)),min(d-.2,(i/n)**1.35*d*.9+rng.uniform(0,.03)),rng.uniform(.35,1)*(1-i/n*.7))
    return x
def bodyfall():                               # un gros bonhomme qui s'étale : fesses, dos, puis la neige
    x=np.zeros(int(1.5*SR)); put(x,sub(120,46,.5,9),0,1.5); put(x,BD,0,1.1); put(x,filt(noise(.12),[80,900],"band")*np.exp(-T(.12)*32),0,3.2)
    put(x,sub(95,52,.4,12),.13,.9); put(x,TOM,.13,.5); put(x,filt(noise(.1),[120,1400],"band")*np.exp(-T(.1)*40),.13,2.)
    put(x,grains(.7,60,1200,4200),.02,.55); put(x,wood(150,.3,16),.01,.5); put(x,tumble(.7,7,260,620),.3,.22); return np.tanh(x*1.1)
def crash():                                  # traîneau dans la toiture : choc, bois qui casse, tuiles
    x=np.zeros(int(2.*SR)); put(x,sub(140,40,.7,6),0,1.4); put(x,BD,0,1.2); put(x,filt(noise(.35),[60,2600],"band")*np.exp(-T(.35)*13),0,2.8)
    put(x,tumble(.45,12,170,700),0,.8); put(x,tumble(1.3,20,420,1500),.18,.38); put(x,grains(1.3,150,900,6000,.02),.04,.5); return np.tanh(x*1.1)
def rumble():                                 # il dévale le conduit en cognant partout
    x=np.zeros(int(.95*SR)); put(x,filt(noise(.95),[50,420],"band")*np.linspace(.3,1,len(T(.95))),0,1.1)
    for a in(0,.13,.24,.36,.45,.56,.64,.73): put(x,wood(rng.uniform(100,190),.2,20),a,.7); put(x,sub(90,60,.16,24),a,.8)
    return x
def ashfall():                                # BOUM étouffé dans les cendres + souffle de fumée
    x=np.zeros(int(2.6*SR)); put(x,sub(105,34,1.1,4.2),0,1.9); put(x,BD,0,1.5); put(x,TOM,.02,.7); put(x,filt(noise(.3),[50,700],"band")*np.exp(-T(.3)*14),0,3.4)
    t=T(2.4); put(x,filt(noise(2.4),[180,1900],"band")*np.minimum(t/.12,1)*np.exp(-t*1.9),.06,1.15); put(x,tumble(1.,10,200,650),.2,.35); put(x,grains(1.6,70,700,3000),.2,.3); return np.tanh(x*1.1)
def brick(): x=np.zeros(int(.9*SR)); put(x,wood(330,.2,24),0,1.3); put(x,sub(170,90,.15,24),0,.8); put(x,wood(520,.14),.27,.4); put(x,wood(470,.14),.43,.22); return x
def whoosh(d=.7,lo=250,hi=2600): t=T(d); e=np.sin(np.pi*t/d)**2; return filt(noise(d),[lo,hi],"band")*e*1.6
def hiss(): t=T(1.); return filt(noise(1.),[3500,10500],"band")*np.minimum(t/.12,1)*np.clip((1-t)/.35,0,1)
def scrape(): t=T(.7); return filt(noise(.7),[250,2200],"band")*(.55+.45*np.sin(2*np.pi*17*t))*np.sin(np.pi*t/.7)*1.4
def steps():
    x=np.zeros(int(.9*SR))
    for i in range(6): put(x,sub(110,60,.12,28),i*.125,.8); put(x,grains(.1,14,1200,4000),i*.125,.6)
    return x
def zip_(): t=T(.28); return filt(noise(.28),[1500,7000],"band")*(.4+.6*np.sign(np.sin(2*np.pi*(60*t+160*t*t))))*np.minimum(t/.02,1)
def pee():
    d=3.05; t=T(d); x=filt(noise(d),[1500,6500],"band")*(.5+.2*np.sin(2*np.pi*1.3*t)+.15*np.sin(2*np.pi*13*t))+grains(d,260,1500,5000,.012,.5)*.6; return x*np.minimum(t/.25,1)
def freeze(): x=grains(1.,240,2500,9000,.008,1.4)*1.3; put(x,grains(.5,60,800,3000,.02,1.),.3,.7); return x
def snap(): x=np.zeros(int(.3*SR)); put(x,wood(700,.1,50),0,1.); put(x,filt(noise(.05),1500,"high")*np.exp(-T(.05)*90),0,1.6); return x
def purr(): t=T(2.); return filt(noise(2.),[60,420],"band")*np.maximum(0,np.sin(2*np.pi*24*t))*(.5+.5*np.sin(2*np.pi*.9*t-1.5))*np.clip((2-t)/.3,0,1)*4
def rocket(): x=np.zeros(int(1.6*SR)); put(x,sub(120,45,.6,7),0,1.3); put(x,BD,0,.8); put(x,whoosh(1.2,150,3500),0,1.6); put(x,tumble(.6,8,250,800),.1,.3); return x
def hic2():                                   # hoquet de renne : la voix du hoquet, montée d'une quinte
    y=sf.read("build/v/x_hic.wav")[0]; return np.interp(np.arange(0,len(y),1.45),np.arange(len(y)),y)*1.4
def thud(): x=np.zeros(int(.8*SR)); put(x,sub(110,50,.4,11),0,1.2); put(x,BD,0,.7); put(x,filt(noise(.12),[90,900],"band")*np.exp(-T(.12)*32),0,2.2); return x
FX=dict(hic=None,hic2=(hic2,.6),whoosh=(whoosh,.42),crash=(crash,.62),skid=(lambda:np.pad(scrape(),(0,0))+grains(.7,70,1200,4500)*.7,.5),brick=(brick,.45),zip=(zip_,.3),pee=(pee,.26),freeze=(freeze,.5),snap=(snap,.42),scrape=(scrape,.4),
  bodyfall=(bodyfall,.75),steps=(steps,.55),thud=(thud,.6),rumble=(rumble,.55),ashfall=(ashfall,.85),purr=(purr,.4),hiss=(hiss,.32),rocket=(rocket,.55))
fx,vo=np.zeros(N),np.zeros(N)
for k,t in TL["sfx"]:
    if FX[k]: put(fx,FX[k][0](),film(t),FX[k][1])
for k,t in TL["voices"]: put(vo,sf.read(f"build/v/{k}.wav")[0],film(t),{"x_ouf":2.2,"x_ouille":1.7,"x_hic":1.35,"x_kof":.7,"x_grunt":.8,"x_wo":.9}.get(k,1.6))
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
