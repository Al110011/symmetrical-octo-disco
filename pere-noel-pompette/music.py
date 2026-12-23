"""Orchestration de chants de Noël du domaine public, jouée par une banque d'instruments échantillonnés."""
import random, subprocess, mido
random.seed(5)
SF="/usr/share/sounds/sf3/MuseScore_General.sf3"
PROG=dict(celesta=8,glock=9,xylo=13,trem=44,pizz=45,harp=46,timp=47,strings=48,choir=52,trumpet=56,tuba=58,horn=60,bassoon=70,clar=71,flute=73)
PAN=dict(celesta=44,glock=84,xylo=80,trem=50,pizz=72,harp=36,timp=60,strings=54,choir=64,trumpet=80,tuba=74,horn=46,bassoon=70,clar=58,flute=52)
VOL=dict(celesta=112,glock=74,xylo=84,trem=100,pizz=108,harp=98,timp=96,strings=74,choir=78,trumpet=84,tuba=80,horn=68,bassoon=96,clar=98,flute=92)
NOTES=[]; BELLS=[]
def n(ins,t,d,m,v=80): NOTES.append((ins,max(0,t+random.uniform(-.008,.008)),max(.05,d),int(m),max(1,min(127,int(v+random.uniform(-6,6))))))
C={"C":(0,4,7),"F":(5,9,12),"G":(7,11,14),"D":(2,6,9),"Dm":(2,5,9),"E":(4,8,11),"Am":(9,12,16)}
g,a,b,c,d,e,f,G_,A_,B_,C_,D_,E_,F_=55,57,59,60,62,64,65,67,69,71,72,74,76,77
JINGLE=(4,[(e,1),(e,1),(e,2),(e,1),(e,1),(e,2),(e,1),(G_,1),(c,1.5),(d,.5),(e,4),(f,1),(f,1),(f,1.5),(f,.5),(f,1),(e,1),(e,1),(e,.5),(e,.5),(e,1),(d,1),(d,1),(e,1),(d,2),(G_,2),
 (e,1),(e,1),(e,2),(e,1),(e,1),(e,2),(e,1),(G_,1),(c,1.5),(d,.5),(e,4),(f,1),(f,1),(f,1.5),(f,.5),(f,1),(e,1),(e,1),(e,.5),(e,.5),(G_,1),(G_,1),(f,1),(d,1),(c,4)],"C C C C F C D G C C C C F C G C".split())
_v=[(G_,1.5),(f,.5),(e,1),(d,1),(c,1),(d,1),(e,1),(c,1),(d,.5),(e,.5),(f,.5),(d,.5),(e,1.5),(d,.5),(c,1),(b,1),(c,2)]
DECK=(4,_v*2+[(d,1.5),(e,.5),(f,1),(d,1),(e,1.5),(f,.5),(G_,1),(d,1),(e,.5),(66,.5),(G_,1),(A_,.5),(B_,.5),(C_,1),(B_,1),(A_,1),(G_,2)],"C C G,C G,C C C G,C G,C G C C,D D,G".split())
TANNEN=(3,[(G_,1),(C_,.75),(C_,.25),(C_,1.5),(D_,.5),(E_,.75),(E_,.25),(E_,1.5),(E_,.5),(D_,.5),(E_,.5),(F_,1),(B_,1),(D_,1),(C_,1),(G_,1)]+[(C_,.75),(C_,.25),(C_,1.5),(D_,.5),(E_,3)],"C C G C C C".split())
SILENT=(3,[(G_,1.5),(A_,.5),(G_,1),(e,3),(G_,1.5),(A_,.5),(G_,1),(e,3),(D_,2),(D_,1),(B_,3),(C_,2),(C_,1),(G_,3)],"C C C C G G C C".split())
_w=[(C_,1),(C_,.5),(D_,.5),(C_,.5),(B_,.5),(A_,1),(A_,1),(A_,1),(D_,1),(D_,.5),(E_,.5),(D_,.5),(C_,.5),(B_,1),(G_,1),(G_,1)]
_x=[(E_,1),(E_,.5),(F_,.5),(E_,.5),(D_,.5),(C_,1),(A_,1),(G_,.5),(G_,.5),(A_,1),(D_,1),(B_,1),(C_,3)]
WISH=(3,[(G_,1)]+_w+_x+[(C_,1),(C_,1),(C_,1),(B_,2),(B_,1)],"C F D G C F G C C G".split())
WISHEND=(3,_x,"C F G C".split())
def play(song,t0,t1,bpm,tr=0,lead=(("clar",0,88),),style="full",pick=0,vel=1.):
    """lead : (instrument, octave, force) ; pick : temps d'anacrouse"""
    meter,mel,ch=song; q=60/bpm; at=lambda x:t0+x*q
    x=0;i=0
    while at(x)<t1-.05 and i<len(mel)*4:
        m,l=mel[i%len(mel)]
        for ins,o,v in lead:
            st=.55 if style=="tiptoe" else .92
            n(ins,at(x),min(l*q*st,t1-at(x)+.3),m+12*o+tr,v*vel*(1.08 if (x-pick)%meter==0 else .95))
        x+=l;i+=1
    bar=0
    while at(pick+bar*meter)<t1-.05:
        cs=ch[bar%len(ch)].split(",")
        for k in range(meter):
            tb=at(pick+bar*meter+k)
            if tb>t1-.05: break
            r,th,fi=C[cs[min(len(cs)-1,k*len(cs)//meter)]]
            if style!="box":
                if k==0 or(meter==4 and k==2):
                    bs=36+(r if k==0 or len(cs)>1 else fi-12)+tr
                    n("pizz",tb,q*.7,bs+(12 if bs<36 else 0),92*vel); 
                    if style=="full": n("tuba",tb,q*.6,bs,70*vel)
                    if style=="tiptoe": n("bassoon",tb,q*.45,bs+12,82*vel)
                else:
                    for z in(r,th,fi): n("pizz",tb,q*.4,48+z+tr,62*vel); 
                    if style=="full":
                        for z in(r,th,fi): n("horn",tb,q*.35,48+z+tr,52*vel)
                if style!="tiptoe" or k%2==0:
                    BELLS.append((tb,.9*vel if k==0 else .6*vel))
                    if style=="full": BELLS.append((tb+q/2,.4*vel))
            else:
                n("harp",tb,q*2,48+(r,th,fi)[k%3]+tr,58*vel)
            if k==0 and style in("full","box"):
                for z in(r,th,fi): n("strings",tb,min(meter*q,t1-tb),(60 if style=="full" else 55)+z-(0 if style=="full" else 12)+tr+(0 if style=="full" else 5)*1,(58 if style=="full" else 0.1)*vel) if style=="full" else None
        bar+=1
def gliss(ins,t,ms,step,v): [n(ins,t+i*step,1.2,m,v+i) for i,m in enumerate(ms)]
def score(F):
    """F : temps de l'histoire → temps du film"""
    # vol : Jingle Bells à plein orchestre
    play(JINGLE,.25,F(9.6),196,5,(("clar",0,92),("flute",1,82),("glock",1,66)),"full")
    # descente : Deck the Halls qui s'emballe puis dégringole
    play(DECK,F(14.6),F(17.1),205,0,(("clar",0,90),("flute",1,82),("glock",1,60)),"full"); gliss("harp",F(17.1),range(96,48,-2),.045,70); gliss("xylo",F(17.3),range(91,55,-3),.07,70)
    for q in(18.3,19.4,20.6): n("timp",F(q),1,38,118); [n("trumpet",F(q),.25,m,88) for m in(60,66,70)]
    # fanfare ratée
    for i,(m,l) in enumerate([(67,.12),(67,.12),(67,.12),(72,.5)]): [n("trumpet",F(21.75)+i*.14,l,m-o,92) for o in(0,5 if i<3 else 8)]
    n("tuba",F(24.95),.5,29,110)
    # pause pipi : Mon beau sapin, très digne
    play(TANNEN,F(101.3),F(105.2),104,0,(("celesta",0,96),("flute",0,74)),"box",1)
    gliss("harp",F(105.95),[60,64,67,71,72,76,79,83,84,88,91,95,96],.04,78); gliss("celesta",F(106.2),[84,88,91,96,100,103],.09,84)
    for m in(60,64,67,72,76): n("choir",F(106.3),2.4,m,80); n("strings",F(106.3),2.4,m,66)
    n("glock",F(107.2),1,96,64); n("glock",F(107.6),1,91,58); n("glock",F(108.),1,88,58)
    # cheminée : Deck the Halls sur la pointe des pieds
    play(DECK,F(26.2),F(37.3),138,-3,(("bassoon",-1,96),("clar",0,74)),"tiptoe")
    [n("trem",F(35.0)+i*.4,.42,m,52+i*9) for i,m in enumerate([69,70,71,72,73,74])]
    n("timp",F(30.75),.6,41,104); n("tuba",F(30.78),.4,32,100); n("timp",F(33.15),.6,43,100); gliss("xylo",F(37.4),range(88,60,-3),.055,80); n("timp",F(37.95),.7,38,112)
    n("bassoon",F(38.3),.18,48,92);n("bassoon",F(38.55),.18,47,92);n("bassoon",F(38.8),.18,46,92);n("bassoon",F(39.05),.18,45,92)
    # salon : Douce nuit, façon boîte à musique
    play(SILENT,F(46.6),F(52.9),104,5,(("celesta",0,92),("celesta",1,60)),"box")
    for i in range(9): [n("trem",F(53.1)+i*.48,.5,m+i//2,44+i*8) for m in(41,47,53)]
    n("timp",F(55.05),1.2,37,112); [n("horn",F(55.05),.7,m,100) for m in(49,52,55,58)]
    # poursuite : Jingle Bells au galop
    play(JINGLE,F(57.6),F(61.35),330,2,(("xylo",1,104),("flute",1,92),("clar",0,88)),"full"); n("timp",F(61.45),.8,38,112)
    gliss("harp",F(62.25),range(55,97,3),.03,84)
    # envol : We Wish You a Merry Christmas
    play(WISH,F(64.15),F(73.9),176,0,(("flute",0,92),("clar",0,86),("glock",1,62)),"full",1); gliss("xylo",F(74.),range(91,50,-3),.06,74)
    n("timp",F(75.),1,36,120)
    # carton final
    play(WISHEND,F(75.35),F(75.35)+9*60/172,172,0,(("trumpet",0,82),("flute",1,90),("glock",1,76),("strings",0,84)),"full")
    t=F(75.35)+9*60/172
    for m in(48,60,64,67,72,76): n("strings",t,1.4,m,84); n("trumpet",t,.25,m,72) if m>55 else None
    n("tuba",t,.5,36,100); n("timp",t,.9,36,112); gliss("glock",t,[84,88,91,96],.06,74); BELLS.append((t,1.4))
def render(F,out):
    score(F); mid=mido.MidiFile(ticks_per_beat=500); tr=mido.MidiTrack(); mid.tracks.append(tr); ch={}   # 1 tick = 1 ms
    for i,k in enumerate(PROG): ch[k]=i if i<9 else i+1
    ev=[]
    for k,p in PROG.items(): ev+=[(0,0,mido.Message("program_change",channel=ch[k],program=p)),(0,0,mido.Message("control_change",channel=ch[k],control=7,value=VOL[k])),(0,0,mido.Message("control_change",channel=ch[k],control=10,value=PAN[k])),(0,0,mido.Message("control_change",channel=ch[k],control=91,value=62))]
    for k,t,l,m,v in NOTES: ev+=[(int(t*1000),2,mido.Message("note_on",channel=ch[k],note=m,velocity=v)),(int((t+l)*1000),1,mido.Message("note_off",channel=ch[k],note=m))]
    ev.sort(key=lambda z:z[:2]); last=0
    for t,_,m in ev: m.time=t-last; last=t; tr.append(m)
    mid.save(out+".mid"); subprocess.run(["fluidsynth","-ni","-q","-g","0.7","-r","44100","-T","wav","-F",out,SF,out+".mid"],check=True)
    return BELLS
