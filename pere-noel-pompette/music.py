"""Musique : valse féerique en sol majeur — célesta, boîte à musique, harpe, piano feutré, cordes et chœur,
dans une réverbération de salle. Chants traditionnels du domaine public reliés par des arpèges originaux."""
import random, subprocess, os, mido, numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt
SR=44100; SF="/usr/share/sounds/sf3/MuseScore_General.sf3"
#        programme, volume, panoramique (-1..1), réverbération
INS=dict(celesta=(8,1.0,-.15,.42),box=(10,1.15,.2,.5),glock=(9,.42,.35,.55),piano=(0,.62,-.05,.3),harp=(46,.85,-.4,.42),
 strings=(49,.42,.0,.5),cello=(42,.38,.3,.4),pizz=(45,.6,.25,.35),flute=(73,.42,.15,.5),choir=(52,.32,0,.6),bells=(14,.35,.1,.6))
NOTES={k:[] for k in INS}; JINGLES=[]; rnd=random.Random(4)
def n(i,t,d,m,v): NOTES[i].append((max(0,t+rnd.gauss(0,.006)),max(.06,d),int(m),int(max(8,min(120,v+rnd.gauss(0,3))))))
G3,A3,B3,C4,D4,E4,Fs4,G4,A4,B4,C5,D5,E5,Fs5,G5,A5,B5,C6,D6,E6,Fs6,G6=55,57,59,60,62,64,66,67,69,71,72,74,76,78,79,81,83,84,86,88,90,91
CH=dict(G=(7,11,2),C=(0,4,7),D=(2,6,9),D7=(2,6,0),Em=(4,7,11),Am=(9,0,4),A7=(9,1,7),B7=(11,3,9),Bm=(11,2,6),Gm=(7,10,2),Cm=(0,3,7),Edim=(4,7,10))
def voicing(ch,lo): return sorted(next(m for m in range(lo,lo+12) if m%12==pc) for pc in CH[ch])
def bass(ch,lo=38): return next(m for m in range(lo,lo+12) if m%12==CH[ch][0])
# mélodies : (note, temps) ; accords par mesure
WISH=([(D5,1),(G5,1),(G5,.5),(A5,.5),(G5,.5),(Fs5,.5),(E5,1),(E5,1),(E5,1),(A5,1),(A5,.5),(B5,.5),(A5,.5),(G5,.5),(Fs5,1),(D5,1),(D5,1),
  (B5,1),(B5,.5),(C6,.5),(B5,.5),(A5,.5),(G5,1),(E5,1),(D5,.5),(D5,.5),(E5,1),(A5,1),(Fs5,1),(G5,2),(D5,1),
  (G5,1),(G5,1),(G5,1),(Fs5,2),(Fs5,1),(G5,1),(Fs5,1),(E5,1),(D5,2),(A5,1),(B5,1),(A5,1),(G5,1),(D6,1),(D5,1),(D5,.5),(D5,.5),(E5,1),(A5,1),(Fs5,1),(G5,3)],
  "G C A7 D B7 Em Am:D7 G G Bm A7 D G D C:D7 G".split())
TANNEN=([(D5,1),(G5,.75),(G5,.25),(G5,1.5),(A5,.5),(B5,.75),(B5,.25),(B5,1.5),(B5,.5),(A5,.5),(B5,.5),(C6,1),(Fs5,1),(A5,1),(G5,1),(0,1)],"G Em Am:D7 G".split())
SILENT=([(D5,1.5),(E5,.5),(D5,1),(B4,3),(D5,1.5),(E5,.5),(D5,1),(B4,3),(A5,2),(A5,1),(Fs5,3),(G5,2),(G5,1),(D5,3)],"G G G Em D7 D7 G G".split())
DECK=([(D6,1.5),(C6,.5),(B5,1),(A5,1),(G5,1),(A5,1),(B5,1),(G5,1),(A5,.5),(B5,.5),(C6,.5),(A5,.5),(B5,1.5),(A5,.5),(G5,1),(Fs5,1),(G5,2)]*2+
  [(A5,1.5),(B5,.5),(C6,1),(A5,1),(B5,1.5),(C6,.5),(D6,1),(A5,1),(B5,.5),(85,.5),(D6,1),(E6,.5),(Fs6,.5),(G6,1),(Fs6,1),(E6,1),(D6,2)],"G Em D7:G D7:G G Em D7:G D7:G D7 G G:A7 D".split())
JINGLE=([(B5,1),(B5,1),(B5,2),(B5,1),(B5,1),(B5,2),(B5,1),(D6,1),(G5,1.5),(A5,.5),(B5,4),(C6,1),(C6,1),(C6,1.5),(C6,.5),(C6,1),(B5,1),(B5,1),(B5,.5),(B5,.5),(B5,1),(A5,1),(A5,1),(B5,1),(A5,2),(D6,2)],"G G Em G C G A7 D7".split())
def tune(song,t0,t1,bpm,meter=3,pick=0,lead=(("celesta",0,74),),arp="harp",pad=52,low="cello",st=.98,bar0=0,gap=.0,jing=.5,pizz=0):
    mel,ch=song; q=60/bpm; at=lambda x:t0+x*q
    x=0
    for k,(m,l) in enumerate(mel*3):
        if at(x)>=t1-.04: break
        if m:
            top=1+.10*np.sin(np.pi*((x-pick)%(meter*4))/(meter*4))      # respiration des phrases
            for i,o,v in lead: n(i,at(x),min(l*q*st+(.25 if i in("celesta","glock","box") else 0),t1-at(x)+.4),m+12*o,v*top*(1.06 if (x-pick)%meter==0 else .92))
        x+=l
    b=0
    while at(pick+b*meter)<t1-.05:
        cs=ch[b%len(ch)].split(":")
        for h,c in enumerate(cs):
            s=pick+b*meter+(h*meter/len(cs) if meter==4 else h*2); L=(meter/len(cs) if meter==4 else (meter if len(cs)==1 else (2 if h==0 else 1)))
            if at(s)>=t1-.05: break
            d=min(L*q,t1-at(s))
            if pad:
                for m in voicing(c,55): n("strings",at(s),d+.12,m,pad)
                n(low,at(s),d+.08,bass(c),pad*1.05)
            if arp:                                                      # arpège perlé en croches
                v=voicing(c,55); seq=[bass(c,43)]+[v[1],v[2],v[0]+12,v[2],v[1]]; k=0
                while k<L*2-.01 and at(s+k/2)<t1-.03: n(arp,at(s+k/2),q*1.6,seq[int(k)%6],(54 if k==0 else 42)); k+=1
            if pizz:
                n("pizz",at(s),q*.6,bass(c),pizz)
                for k in range(1,int(L)):
                    if at(s+k)<t1-.03: [n("pizz",at(s+k),q*.4,m,pizz*.62) for m in voicing(c,57)[:2]]
        if jing:
            for k in range(meter):
                if at(pick+b*meter+k)<t1-.03: JINGLES.append((at(pick+b*meter+k),jing*(1 if k==0 else .5)))
        b+=1
    return at
def roll(i,t,ms,step,v,d=1.6): [n(i,t+k*step,d,m,v+k*.8) for k,m in enumerate(ms)]
def score(F,D):
    q=60/160
    # ouverture : arpèges de boîte à musique, puis « We Wish You »
    for b,ms in enumerate([(G5,B5,D6),(E5,G5,B5)]): [n("box",.15+(b*3+k)*q,1.5,m,78) for k,m in enumerate(ms)]; [n("strings",.15+b*3*q,3.2*q,m,34+b*8) for m in voicing(("G","Em")[b],55)]
    # la même valse accompagne le vol et la descente, jusqu'au premier choc
    tune(WISH,.15+5*q,F(18.27),160,3,1,(("box",1,84),("celesta",0,78),("glock",0,50)),"harp",48,jing=.5)
    # après le crash : la boîte à musique repart, un peu sonnée
    for k,(m,g) in enumerate([(D5,0),(G5,.5),(G5,1.15),(A5,1.42),(G5,1.7),(Fs5,2.1)]): n("box",F(20.95)+g*.95,1.4,m-(1 if k==5 else 0),66-k*3)
    # pause : Mon beau sapin, tendre et solennel
    tune(TANNEN,F(100.9),F(105.25),118,3,1,(("box",1,78),("celesta",0,66)),"harp",42,jing=0)
    T=F(106.0); roll("harp",T,[55,59,62,67,71,74,79,83,86,91,95],.045,62); roll("celesta",T+.35,[91,95,98,103],.11,74)
    for m in(55,62,67,71,74): n("choir",T+.2,2.7,m,74); n("strings",T+.1,2.8,m,62)
    n("bells",T+.25,2.5,67,70); [n("box",T+.75+k*.375,1.4,m,66) for k,m in enumerate((G5,B5,D6,G6))]
    # escalade : Deck the Halls sur la pointe des pieds
    tune(DECK,F(26.15),F(34.9),132,4,0,(("celesta",0,80),("box",0,60)),None,0,st=.5,jing=.25,pizz=74)
    for k,m in enumerate((62,63,64,65,66,67)): n("strings",F(34.95)+k*.4,.5,m,40+k*7); n("strings",F(34.95)+k*.4,.5,m+6,36+k*7); n("celesta",F(34.95)+k*.4,.6,m+24,54+k*4)
    roll("harp",F(37.35),range(91,54,-3),.04,62,.8)
    for k,m in enumerate((D5,Fs5,A5,D5+1)): n("pizz",F(38.1)+k*.27,.4,m-12,74)
    # salon : Douce nuit
    tune(SILENT,F(46.3),F(53.2),108,3,0,(("box",1,84),("celesta",0,46)),"harp",40,jing=0)
    # doute, façon conte : cordes basses et célesta inquiet
    for k,(a,b) in enumerate([(50,53),(50,54),(51,55),(51,56)]): [n("strings",F(53.25)+k*1.05,1.2,m,44+k*9) for m in(a,b,a+12)]; n("cello",F(53.25)+k*1.05,1.2,a-12,50+k*8)
    for k,m in enumerate((79,78,79,78,82,81,82,81)): n("celesta",F(53.4)+k*.5,.7,m,52+k*3)
    # poursuite : Jingle Bells léger et vif
    tune(JINGLE,F(57.6),F(61.4),270,4,0,(("celesta",0,92),("box",0,70),("glock",0,54)),None,40,st=.6,jing=.7,pizz=88)
    roll("harp",F(62.28),range(55,98,4),.035,72,1.)
    # envol : la valse revient, tout l'orchestre
    tune(WISH,F(64.1),F(73.95),160,3,1,(("box",1,90),("celesta",0,88),("glock",0,56),("flute",0,50)),"harp",60,jing=.6)
    for k in range(9): [n("choir",F(64.1)+q+k*3*q,3*q,m,50) for m in voicing(WISH[1][k%16].replace("A7","A7").split(":")[0],60)] if F(64.1)+q+k*3*q<F(73.9) else None
    roll("harp",F(74.05),range(91,50,-3),.055,64,.9)
    # carton final, en ralentissant
    t=F(75.45)
    for m,l,c in((G5,1,"Em"),(E5,1,None),(D5,.5,None),(D5,.5,None),(E5,1,"Am"),(A5,1.1,None),(Fs5,1.3,"D7")):
        for i,v in(("celesta",88),("glock",54),("strings",58)): n(i,t,l*.42+.3,m,v)
        if c: [n("strings",t,1.2,x,54) for x in voicing(c,55)]; n("cello",t,1.2,bass(c),60); roll("harp",t,voicing(c,55),.05,56)
        t+=l*.42
    for m in(43,55,62,67,71,74,79): n("strings",t,1.6,m,66); n("choir",t,1.6,m,58) if m>50 else None
    n("bells",t,2,67,78); roll("harp",t,[43,50,55,59,62,67,71,74,79,83,86,91],.04,66,2); n("celesta",t+.1,1.6,91,80); JINGLES.append((t,1.2))
def hall(L=2.6,seed=2):                      # réponse de salle stéréo : aigus qui s'éteignent plus vite
    r=np.random.default_rng(seed); t=np.arange(int(L*SR))/SR; out=[]
    for _ in(0,1):
        w=r.standard_normal(len(t)); lo=sosfilt(butter(2,1800/(SR/2),output="sos"),w); x=lo*np.exp(-t*2.9)*1.5+(w-lo)*np.exp(-t*5.5)*.45
        x*=np.minimum(np.maximum(t-.018,0)/.03,1)
        for _k in range(9): x[int(r.uniform(.009,.06)*SR)]+=r.choice([-1,1])*r.uniform(1,2.6)
        x=x-sosfilt(butter(2,160/(SR/2),output="sos"),x); out.append(x/np.sqrt((x**2).sum()))
    return np.stack(out,1)
def render(F,D,outdir):
    score(F,D); N=int(D*SR); dry=np.zeros((N,2)); send=np.zeros((N,2)); jobs=[]
    for k,(pg,*_) in INS.items():
        if not NOTES[k]: continue
        mid=mido.MidiFile(ticks_per_beat=500); tr=mido.MidiTrack(); mid.tracks.append(tr); tr.append(mido.Message("program_change",program=pg)); ev=[]
        for t,d,m,v in NOTES[k]: ev+=[(int(t*1000),1,mido.Message("note_on",note=m,velocity=v)),(int((t+d)*1000),0,mido.Message("note_off",note=m))]
        ev.sort(key=lambda z:z[:2]); last=0
        for t,_,m in ev: m.time=t-last; last=t; tr.append(m)
        p=f"{outdir}/m_{k}"; mid.save(p+".mid"); jobs.append((k,subprocess.Popen(["fluidsynth","-ni","-q","-R","0","-C","0","-g","0.6","-r","44100","-T","wav","-F",p+".wav",SF,p+".mid"])))
    for k,j in jobs:
        assert j.wait()==0; y,_=sf.read(f"{outdir}/m_{k}.wav"); y=np.pad(y,((0,max(0,N-len(y))),(0,0)))[:N]
        _,vol,pan,rv=INS[k]
        if k in("strings","choir","piano"): y=np.stack([sosfilt(butter(1,5200/(SR/2),output="sos"),y[:,c]) for c in(0,1)],1)   # velouté
        y=y*vol*np.array([np.cos((pan+1)*np.pi/4),np.sin((pan+1)*np.pi/4)])*1.414
        dry+=y; send+=y*rv
    ir=hall(); wet=np.stack([fftconvolve(send[:,c],ir[:,c])[:N] for c in(0,1)],1)
    return dry+wet*1.1,JINGLES
