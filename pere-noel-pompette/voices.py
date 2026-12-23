"""Voix du Père Noël : synthèse Supertonic 3 (sherpa-onnx) puis retouche WORLD :
intonation amplifiée, coffre plus gros, élocution qui tangue.
python voices.py <dossier modèles : st/ et w/> <sortie>"""
import sys, os, json, glob, re, difflib, numpy as np, soundfile as sf, sherpa_onnx as so, pyworld as pw
from scipy.signal import butter, sosfilt
DL, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True); SR=44100; SID=6; ONLY=sys.argv[3:]
g=lambda k:[x for x in glob.glob(DL+"/st/*") if k in x][0]
tts=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(
  duration_predictor=g("duration_predictor"),text_encoder=g("text_encoder"),vector_estimator=g("vector_estimator"),vocoder=g("vocoder"),
  tts_json=g("tts.json"),unicode_indexer=g("unicode_indexer"),voice_style=g("voice.bin")),num_threads=4)))
W=DL+"/w/base"
asr=so.OfflineRecognizer.from_whisper(encoder=W+"-encoder.int8.onnx",decoder=W+"-decoder.int8.onnx",tokens=W+"-tokens.txt",language="fr",num_threads=4)
def text(y):
    s=asr.create_stream(); s.accept_waveform(SR,np.r_[np.zeros(SR//2),y,np.zeros(SR//2)].astype("f")); asr.decode_stream(s); return s.result.text
norm=lambda t:re.sub(r"[^a-zàâçéèêëîïôùûü]","",t.lower())
def say(t,speed,lang="fr",sid=SID):
    c=so.GenerationConfig(); c.sid=sid; c.speed=speed; c.num_steps=12; c.extra={"lang":lang}
    for _ in range(8):
        y=np.array(tts.generate(t,c).samples,dtype=float); m=np.abs(y).max() if len(y) else 0
        if m>.03: i=np.where(np.abs(y)>.06*m)[0]; return y[max(0,i[0]-900):i[-1]+2500]
    raise RuntimeError("prise muette : "+t)
def world(y): f,t=pw.harvest(y,SR,f0_floor=55,f0_ceil=420); return f,pw.cheaptrick(y,f,t,SR),pw.d4c(y,f,t,SR)
def warp_sp(sp,k):                       # k<1 : formants plus bas = plus gros bonhomme
    b=np.arange(sp.shape[1]); src=np.minimum(b/k,b[-1]); return np.exp(np.stack([np.interp(src,b,r) for r in np.log(sp+1e-16)]))
def drunk(y,rng,wide=1.4,pitch=.95,body=.91,sway=.05,slur=.16,contour=None):
    f,sp,ap=world(y); n=len(f); v=f>0; med=np.median(f[v]) if v.any() else 100
    # élocution irrégulière : ça traîne puis ça accélère
    tt=np.arange(n)*.005; rate=1+slur*np.sin(2*np.pi*.8*tt+rng.uniform(0,6)); pos=np.interp(np.linspace(0,1,n),np.cumsum(rate)/rate.sum(),np.arange(n)); ix=np.clip(pos.round().astype(int),0,n-1)
    f,sp,ap=f[ix],sp[ix],ap[ix]; v=f>0; f2=np.zeros(n)
    f2[v]=med*pitch*(f[v]/med)**wide*(1+sway*np.sin(2*np.pi*1.5*tt[v]+rng.uniform(0,6)))
    if contour is not None: f2[v]=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(contour)),contour)[v]
    f2[v]=np.clip(f2[v],62,330)
    return pw.synthesize(f2.copy(order="C"),warp_sp(sp,body).copy(order="C"),ap.copy(order="C"),SR)
def master(y,lvl=.16):
    lo=lambda f:sosfilt(butter(2,f/(SR/2),output="sos"),y)
    y=y+.55*lo(200); y=y-sosfilt(butter(2,55/(SR/2),output="sos"),y)
    y=y/np.sqrt(np.mean(y[np.abs(y)>.02*np.abs(y).max()]**2))*lvl; return np.tanh(y*1.5)/1.35
def slur(y,rng,k,end):                     # k : degré d'ivresse ; la langue traîne, la note chaloupe, la finale s'étire
    f,sp,ap=world(y); n=len(f); v=f>0; med=np.median(f[v]); x=np.linspace(0,1,n)
    w=1+.45*k+.35*k*np.sin(2*np.pi*(1.3*x+rng.uniform(0,1)))+1.3*k*np.exp(-((x-.86)/.09)**2)
    m=int(w.sum()); ix=np.interp(np.arange(m),np.cumsum(w)-w[0],np.arange(n)); i0=ix.astype(int)
    q=max(1,int(9*k)); ker=np.hanning(q+2)[1:-1]; ker/=ker.sum(); ls=np.log(sp+1e-16)
    ls=np.apply_along_axis(lambda c:np.convolve(np.pad(c,(q//2,q-1-q//2),"edge"),ker,"valid"),0,ls)      # consonnes molles
    f,sp,ap=f[i0],np.exp(ls)[i0],ap[i0]; v=f>0; tt=np.arange(m)*.005; g=np.linspace(0,1,m); f2=np.zeros(m)
    glide=np.interp(g,[0,.25,.6,.85,1],[1.18,.95,1.08,1.12*end,.8*end])
    f2[v]=np.clip(med*.92*(f[v]/med)**1.35*(glide*(1+.09*k*np.sin(2*np.pi*1.1*tt+rng.uniform(0,6))+.025*k*np.sin(2*np.pi*5.2*tt)))[v],60,300)
    ap=np.clip(ap+.10*k*(1-ap),0,1)                                                                      # souffle
    return pw.synthesize(f2.copy(order="C"),warp_sp(sp,.90).copy(order="C"),ap.copy(order="C"),SR)
# morceaux : (texte prononcé, texte attendu, ivresse 0..1, vitesse, note finale, silence après)
L={"bien":[("Aaaah !","ah",.35,1.,.9,.10),("Cha fait du bien !","ça fait du bien",.8,1.05,1.,0)],
 "j1":[("Joyeux...","joyeux",0,1.0,1,.16),("Jonoyeux...","jonoyeux",.9,1.0,1.1,0)],
 "j2":[("Noyeux...","noyeux",.7,1.0,1.1,.05),("Joël !","joël",.3,.95,.95,0)],
 "j3":[("Oh, et puis zut !","oh et puis zut",0,1.15,1,0)]}
rng=np.random.default_rng(11); M=f"{OUT}/meta.json"; meta=json.load(open(M)) if ONLY else {}
def save(k,y,lvl=.16): y=master(y,lvl); sf.write(f"{OUT}/{k}.wav",y,SR); meta[k]=round(len(y)/SR,2); return y
for k,parts in L.items():
    if ONLY and k not in ONLY: continue
    out=[]
    for tx,ref,dr,sp,end,gap in parts:
        best=None
        for _ in range(4):
            y=say(tx,sp); y=drunk(y,rng,1.45,.92,.90,.03,.08) if dr==0 else slur(y,rng,dr,end); s=text(y)
            r=difflib.SequenceMatcher(None,norm(s),norm(ref)).ratio()
            if best is None or r>best[0]: best=(r,y,s)
        y=best[1]; y=y/np.sqrt(np.mean(y[np.abs(y)>.05*np.abs(y).max()]**2)); out+=[y,np.zeros(int(gap*SR))]; print(f"   {tx:30} ivresse {dr}  {len(y)/SR:.2f}s compris {best[0]:.2f} | {best[2]}",flush=True)
    y=save(k,np.concatenate(out)); print(f"{k:9}{meta[k]}s | {text(y)}",flush=True)
# « Ho ! Ho ! Hooo ! » : trois éclats de rire du ventre, contour imposé
if not ONLY or "ho" in ONLY:
  ho=min((say("Ho !",1.0) for _ in range(5)),key=len)
  def one(d,c):
      f,sp,ap=world(ho); n=len(f); m=int(d/.005); ix=np.clip(np.interp(np.linspace(0,1,m),[0,.22,1],[0,.25*n,n-1]).round().astype(int),0,n-1)
      f0=np.where(f[ix]>0,np.interp(np.linspace(0,1,m),np.linspace(0,1,len(c)),c),0); return pw.synthesize(f0.copy(order="C"),warp_sp(sp[ix],.88).copy(order="C"),ap[ix].copy(order="C"),SR)
  parts=[]
  for d,c in((.34,[128,150,112]),(.34,[122,142,104]),(.34,[116,135,98]),(.85,[128,165,150,118,92,80])): parts+=[one(d,c),np.zeros(int(.045*SR))]
  save("ho",np.concatenate(parts)); print("ho",meta["ho"],text(sf.read(f"{OUT}/ho.wav")[0]))
# petits bruits de bouche, même voix
for k,t,sp,c in(("x_hic","Hic !",1.25,[105,150,250]),("x_grunt","Mmmmh !",.7,[95,130,120,90]),("x_ouille","Aïe aïe aïe !",.95,[190,230,150,100]),("x_ouf","Ouf !",1.1,[150,110,80]),("x_wo","Oh oh oh oh oh !",1.0,None),("x_ooh","Oooooh !",.75,[120,165,190,150,120]),("x_euh","Euuuh...",.75,[105,100,120,150]),("x_kof","Keuf, keuf, keuf, keuf !",1.0,[110,95,90])):
    if ONLY and k not in ONLY: continue
    y=min((say(t,sp) for _ in range(3)),key=len); y=save(k,drunk(y,rng,1.6,1.1,.92,.08,.1,c),.14); print(k,meta[k],text(y))
json.dump(meta,open(f"{OUT}/meta.json","w"))

# le renne sobre : diction posée ; on garde la prise que l'ASR comprend sous plusieurs habillages
if not ONLY or "renne" in ONLY:
    c=[]; pad=lambda y,a,b:np.concatenate([np.zeros(int(a*SR)),y,np.zeros(int(b*SR))])
    for sid in(5,7,8):
        for sp in(.68,.76,.84):
            y=say("Joyeux Noël.",sp,sid=sid); r=[text(pad(y,a,b)+.02*np.random.RandomState(1).randn(int(a*SR)+len(y)+int(b*SR))*g) for a,b,g in((0,0,0),(.2,.5,0),(.3,.6,.35))]
            c.append((sum(difflib.SequenceMatcher(None,norm(s),"joyeuxnoël").ratio() for s in r)/3,-abs(len(y)/SR-1.1),sid,sp,r,y))
    for z in sorted(c,key=lambda z:z[:2])[-4:]: print("renne",round(z[0],2),z[2:5],round(len(z[5])/SR,2),"s")
    b=max(c,key=lambda z:z[:2]); sf.write(f"{OUT}/renne.wav",master(b[5],.15),SR)
