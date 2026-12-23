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
def say(t,speed,lang="fr"):
    c=so.GenerationConfig(); c.sid=SID; c.speed=speed; c.num_steps=12; c.extra={"lang":lang}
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
L={ # texte, vitesse, amplitude d'intonation, hauteur
 "doucement":("Oh là ! Doucement ! Doucement !",1.2,1.45,1.0),
 "bien":("Aaaah ! Ça fait du bien !",.88,1.4,.95),
 "guir":("Oh ! La belle guirlande !",1.05,1.5,1.0),
 "minou":("Oh ! Mais qu'il est mignon, le petit minou !",1.12,1.45,1.0),
 "pasminou":("Mais... c'est pas un minou, ça !",1.12,1.4,.95),
 "aaah":("Aaaah ! Au secours ! Au secours !",1.12,1.5,1.2),
 "j1":("Joyeux... Jonoyeux...",1.1,1.45,.95),
 "j2":("Noyeux... Joël !",.8,1.5,1.0),
 "j3":("Oh, et puis zut ! Joyeuses Pâques !",1.12,1.45,1.0)}
rng=np.random.default_rng(7); M=f"{OUT}/meta.json"; meta=json.load(open(M)) if ONLY else {}
def save(k,y,lvl=.16): y=master(y,lvl); sf.write(f"{OUT}/{k}.wav",y,SR); meta[k]=round(len(y)/SR,2); return y
for k,(t,sp,w,p) in L.items():
    if ONLY and k not in ONLY: continue
    best=None
    for _ in range(5):
        y=drunk(say(t,sp),rng,w,p); s=text(y); r=difflib.SequenceMatcher(None,norm(s),norm(t)).ratio()
        f,_t=pw.dio(y,SR); f=f[f>0]; dyn=np.log2(np.percentile(f,92)/np.percentile(f,8))   # vivacité en octaves
        q=r+.12*min(dyn,1.6)
        if best is None or q>best[0]: best=(q,y,r,dyn,s,np.median(f))
    save(k,best[1]); print(f"{k:10}{meta[k]}s  compris {best[2]:.2f}  F0 {best[5]:.0f} Hz  amplitude {best[3]:.1f} oct | {best[4]}",flush=True)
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
for k,t,sp,c in(("x_hic","Hic !",1.25,[105,150,250]),("x_grunt","Mmmmh !",.7,[95,130,120,90]),("x_ouille","Aïe aïe aïe !",.95,[190,230,150,100]),("x_ouf","Ouf !",1.1,[150,110,80]),("x_wo","Oh oh oh oh oh !",1.0,None),("x_kof","Keuf, keuf, keuf, keuf !",1.0,[110,95,90])):
    if ONLY and k not in ONLY: continue
    y=min((say(t,sp) for _ in range(3)),key=len); y=save(k,drunk(y,rng,1.6,1.1,.92,.08,.1,c),.14); print(k,meta[k],text(y))
json.dump(meta,open(f"{OUT}/meta.json","w"))
