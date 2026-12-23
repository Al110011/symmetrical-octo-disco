"""Musique : valse féerique en sol majeur — célesta, boîte à musique, harpe, piano feutré, cordes et chœur,
dans une réverbération de salle. Chants traditionnels du domaine public reliés par des arpèges originaux."""
import random, subprocess, os, mido, numpy as np, soundfile as sf
from scipy.signal import fftconvolve, butter, sosfilt
SR=44100; SF="/usr/share/sounds/sf3/MuseScore_General.sf3"
#        programme, volume, panoramique (-1..1), réverbération
INS=dict(celesta=(8,1.0,-.15,.42),box=(10,1.15,.2,.5),glock=(9,.42,.35,.55),piano=(0,.62,-.05,.3),harp=(46,.85,-.4,.42),
 strings=(49,.42,.0,.5),cello=(42,.38,.3,.4),pizz=(45,.6,.25,.35),flute=(73,.42,.15,.5),choir=(52,.32,0,.6),bells=(14,.35,.1,.6),
 # le danger (scène du serpent)
 spic=(48,1.05,-.1,.22),trem=(44,.95,.15,.4),contra=(43,1.2,.25,.25),timp=(47,1.15,0,.4),horn=(60,.62,-.2,.5))
NOTES={k:[] for k in INS}; JINGLES=[]; rnd=random.Random(4)
def n(i,t,d,m,v): NOTES[i].append((max(0,t+rnd.gauss(0,.006)),max(.06,d),int(m),int(max(8,min(120,v+rnd.gauss(0,3))))))
G3,A3,B3,C4,D4,E4,Fs4,G4,A4,B4,C5,D5,E5,Fs5,G5,A5,B5,C6,D6,E6,Fs6,G6=55,57,59,60,62,64,66,67,69,71,72,74,76,78,79,81,83,84,86,88,90,91
CH=dict(G=(7,11,2),C=(0,4,7),D=(2,6,9),D7=(2,6,0),Em=(4,7,11),Am=(9,0,4),A7=(9,1,7),B7=(11,3,9),Bm=(11,2,6),Gm=(7,10,2),Cm=(0,3,7),Edim=(4,7,10),Eb=(3,7,10))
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
Q=60/160; BAR=3*Q; T0=.15; at=lambda b:T0+b*BAR      # grille unique : 160 à la noire, mesures à trois temps
def play(song,g0,b0,b1,orch,k=1,s0=None):
    """Joue les mesures b0..b1 d'un chant à partir de la mesure g0 de la grille ; k=2 : deux fois plus lent, même pulsation."""
    lead,arp,pad,pizz,jing,st=orch; mel,ch=song; x=-1.
    for m,l in mel:
        if m and b0*3-1<=x<b1*3-1+(b1*3>=len(ch)*3):
            t=at(g0)+(x-b0*3)*k*Q; top=1+.10*np.sin(np.pi*((x+1)%12)/12)
            for i,o,v in lead: n(i,t,l*k*Q*st+(.3 if i in("celesta","glock","box") else 0),m+12*o,v*top*(1.06 if x%3==0 else .92))
        x+=l
    for b in range(b0,b1):
        cs=ch[b].split(":")
        for z in range(k):
            t=at(g0+(b-b0)*k+z); parts=[(cs[0],0,3)] if len(cs)==1 or k==2 else [(cs[0],0,2),(cs[1],2,1)]
            for c,h,L in parts:
                s=t+h*Q
                if pad: [n("strings",s,L*Q+.15,q,pad) for q in voicing(c,55)]; n("cello",s,L*Q+.1,bass(c),pad*1.05)
                if arp:
                    v=voicing(c,55); seq=[bass(c,43),v[1],v[2],v[0]+12,v[2],v[1]]
                    for e in range(L*2): n("harp",s+e*Q/2,Q*1.6,seq[e],arp*(1.25 if e==0 else 1))
                if pizz:
                    n("pizz",s,Q*.6,bass(c),pizz)
                    for e in range(1,L): [n("pizz",s+e*Q,Q*.4,q,pizz*.62) for q in voicing(c,57)[:2]]
            if jing: [JINGLES.append((t+e*Q,jing*(1 if e==0 else .5))) for e in range(3)]
def roll(i,t,ms,step,v,d=1.6): [n(i,t+k*step,d,m,v+k*.8) for k,m in enumerate(ms)]
def danger(F):
    """Le serpent : même pulsation que la valse, en sol mineur. Monte (31-33), poursuit (34-35), se tait pendant la cachette (36-41), le coince (42-43), reprend (44-46)."""
    for b,v,c,tv in((31,34,"Gm",40),(32,48,"Gm",46),(33,58,"Gm",56),(34,70,"Gm",70),(35,74,"Eb",78),(44,78,"Cm",76),(45,74,"Gm",72),(46,66,"D7",66)):
        g=at(b); lo=voicing(c,53); f=lo[0] if c=="D7" else 55
        for e,m in enumerate((f,f,lo[1],f,lo[2],lo[1])):
            n("spic",g+e*Q/2,Q*.34,m,v*(1.18 if e in(0,4) else .86)); n("contra",g+e*Q/2,Q*.36,bass(c,31),v*.8) if e in(0,3,4) else None
        n("timp",g,.5,bass(c,38),tv); n("timp",g+(Q*.5 if b<34 else Q*2),.4,bass(c,38),tv*.78)
    for k,(m,v) in enumerate(((62,52),(63,58),(66,64))): [n("trem",at(31+k),BAR+.05,q,v) for q in(m,m+(6 if k else 5))]     # il comprend
    for b,m,v in((34,67,56),(35,70,60),(44,74,62),(45,75,58),(46,74,52)): n("horn",at(b),BAR*.95,m-12,v); n("trem",at(b),BAR+.05,m,v-6)   # la poursuite
    CLAC=lambda t:[n(i,t,.35,m,v) for i,m,v in(("horn",49,78),("horn",55,78),("spic",67,86),("spic",73,86),("timp",43,88))]
    CLAC(F(58.6)); CLAC(F(127.3))
    [n(i,at(36),.3,m,v) for i,m,v in(("spic",55,76),("contra",31,70),("timp",43,70))]                      # il a plongé dans le sapin : plus rien
    for k,m in enumerate((55,58,57,54,55)): n("pizz",at(36)+Q*(2+k),.25,m,62-k*3)                           # le serpent cherche, sur la pointe des pieds
    for i,o,v in(("celesta",12,78),("box",12,76),("strings",0,46)): [n(i,at(38),.75,q+o,v) for q in(67,71,74)]   # ta-daaa, comme sur la cheminée
    [n("trem",F(125.35),F(126.8)-F(125.35),q,26) for q in(62,63)]                                           # il est à découvert... ils se regardent
    n("glock",F(126.63),1.2,96,92)                                                                          # l'étoile : ting
    for k in range(8): n("timp",F(126.85)+k*Q/4,.12,43,48+k*4)
    roll("harp",at(46)+Q*1.5,(50,54,57,60,62,66,69,72,74),Q/6,44,1.2)                                       # la dominante nous ramène en majeur
    [n("trem",at(b),BAR+.05,x,v) for b,m,v in((42,62,20),(43,63,26)) for x in(m,m+6)]   # dos à la cheminée : presque rien, on doit entendre son coeur
def chute(a,b):
    """Dégringolade : gamme chromatique de quatre octaves qui accélère et enfle, accents quand il cogne les parois, roulement de timbales."""
    N_=44; r=.955; w=np.cumsum([0]+[r**k for k in range(N_)]); T_=a+(b-a)*w/w[-1]
    for k in range(N_):
        q=k/(N_-1); t=T_[k]; d=T_[k+1]-t; m=91-k; v=60+30*q
        n("spic",t,d*1.1,m,v); n("strings",t,d*1.2,m-3,v*.8)                    # deux voix en tierces mineures : ça file vers le grave
        if k%2==0: n("harp",t,.35,m,v*.8); n("celesta" if m>62 else "pizz",t,.25,m,v*.72)
        if m<74: n("contra",t,d*1.2,m-24,v*.75)
    for k in range(int((b-a)/.075)): q=k*.075/(b-a); n("timp",a+k*.075,.1,41 if k%2 else 42,22+44*q**1.6)
    for x,p,v in((.64,60,60),(1.06,57,65),(1.48,54,70),(1.90,51,75)):            # les quatre balancements du conduit
        for i,z in(("horn",p),("horn",p+6),("timp",p-12)): n(i,a+x,.16,z,v)
def score(F,D):
    box,cel=lambda v:("box",1,v),lambda v:("celesta",0,v)
    VOL=((box(84),cel(78),("glock",0,50)),42,48,0,.5,.98)          # chant, harpe, cordes, pizzicati, grelots, legato
    for b,ms in enumerate([(G5,B5,D6),(E5,G5,B5)]):
        for k,m in enumerate(ms): n("box",at(b)+k*Q,1.5,m,78)
        for m in voicing(("G","Em")[b],55): n("strings",at(b),BAR+.1,m,34+b*8)
    play(WISH,2,0,7,VOL)                                            # vol, puis le choc et l'éjection
    n("strings",at(9),BAR,55,30)                                    # plat ventre : rien
    play(WISH,10,12,16,((box(78),cel(62)),38,34,0,.4,.98))          # le renne sobre se gare, bien proprement
    play(WISH,14,0,3,((cel(82),box(64)),0,0,72,.3,.6))              # escalade sur la pointe des pieds
    for k in range(18):                                             # suspendu au-dessus du vide : trémolo qui monte...
        g=F(31.8)+k*.105; [n("strings",g,.11,q+k//6,30+k*2.4) for q in(62,65,68,71)]
    n("cello",F(31.8),1.9,38,54)
    roll("celesta",F(33.65),[74,78,81,86],.09,60,1.)                # ...il se rattrape
    for i,o,v in(("celesta",12,84),("box",12,80),("strings",0,56)): [n(i,at(19),2.2,q+o,v) for q in(67,71,74)]   # ta-daaa
    n("cello",at(19),1.2,43,56)
    chute(F(35.82),F(45.0)-.06)                                     # il tombe : l'orchestre dégringole avec lui, s'arrête net juste avant le choc
    play(SILENT,23,0,4,((box(84),cel(48)),36,38,0,0,.98),2)         # salon : Douce nuit, même pulsation
    danger(F)
    ALL=((box(90),cel(88),("glock",0,56),("flute",0,50)),46,56,62,.65,.95)
    roll("celesta",F(62.75),[74,79,83,86,91,95],.05,64); n("bells",at(48),2.5,67,62)
    play(WISH,48,0,8,ALL)                                           # il est dans son traîneau, l'arc s'allume : Noël repart, orchestre entier
    for b in range(1,8): [n("choir",at(48+b),BAR,m,46) for m in voicing(WISH[1][b].split(":")[0],60)]
    for q in(62,66,69,72): n("strings",at(56),2.5*BAR,q,32)         # tout se tait : le renne sobre va parler
    [n(i,F(73.6)+k*.09,1.2,m,v) for i,v in(("celesta",74),("glock",50)) for k,m in enumerate((79,83,86))]
    for k in range(12): n("strings",F(140.1)+k*.1,.12,62+k,34+k*3.4); n("trem",F(140.1)+k*.1,.12,50+k,30+k*3)   # la catastrophe approche
    [n("trem",F(141.4),.75,x,44) for x in(74,80)]                   # l'élastique se tend
    roll("harp",F(142.25),range(91,50,-3),.05,66,.9)
    # accord final, en ralentissant
    t=at(62)
    for m,l,c in((D5,.5,"G"),(D5,.5,None),(E5,1,"Am"),(A5,1.1,None),(Fs5,1.3,"D7")):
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
