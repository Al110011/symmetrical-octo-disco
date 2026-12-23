"""Synthèse des répliques (voix FR piper via sherpa-onnx) + effet « pompette »."""
import sys, os, json, numpy as np, soundfile as sf, sherpa_onnx
import difflib, re
DL, OUT = sys.argv[1], sys.argv[2]; os.makedirs(OUT, exist_ok=True); SR=44100
def tts(d,n):
    return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(
      vits=sherpa_onnx.OfflineTtsVitsModelConfig(model=f"{DL}/{d}/{n}.onnx",tokens=f"{DL}/{d}/tokens.txt",data_dir=f"{DL}/{d}/espeak-ng-data",
      noise_scale=.7,noise_scale_w=.85),num_threads=4)))
tom=tts("fr_FR-tom-medium","fr_FR-tom-medium"); gil=tts("fr_FR-gilles-low","fr_FR-gilles-low")
# id: (voix, texte, vitesse, hauteur, profondeur du tangage)
L={
 "ho":(tom,"Ho !|Ho !|Hooo !",0.55,.9,0.038),
 "pilote":(tom,"Accrochez-vous les gars ! C'est moi qui conduis !",0.70,.9,0.038),
 "renne1":(gil,"Je vois trois lunes, moi.",0.70,1.35,0.045),
 "doucement":(tom,"Doucement !|Doucement !",0.59,.9,0.030),
 "dou3":(tom,"Pas si vite !!",0.74,1.05,0.038),
 "parfait":(tom,"Et voilà ! Atterrissage parfait !",0.67,.9,0.038),
 "bouge":(tom,"Mais arrête de bouger, toi, la cheminée !",0.67,.9,0.038),
 "deux":(tom,"Tiens !|Y en a deux. Je prends celle de gauche !",0.70,.9,0.038),
 "coince":(tom,"Je suis pas gros ! C'est la cheminée qui a rétréci !",0.74,.95,0.030),
 "minou":(tom,"Oh ! Le joli petit minou !",0.63,.95,0.045),
 "poils":(tom,"Dis donc... T'as perdu tous tes poils, mon minou ?",0.67,.9,0.038),
 "pasminou":(tom,"Mais !|C'est pas un minou !",0.59,.85,0.015),
 "aaah":(tom,"Aaaaah ! Au secours ! Au secours !",0.81,1.12,0.038),
 "j1":(tom,"Joyeux !|Jonoyeux !",0.63,.9,0.045),
 "j2":(tom,"Noyeux Joël !",0.63,.9,0.045),
 "j3":(tom,"Oh, et puis zut !|Joyeuses Pâques !",0.67,.92,0.045),
}
W=DL+"/w/base"
asr=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=W+"-encoder.int8.onnx",decoder=W+"-decoder.int8.onnx",tokens=W+"-tokens.txt",language="fr",num_threads=4)
norm=lambda t:re.sub(r"[^a-zàâçéèêëîïôùûü ]","",t.lower().replace("'"," "))
def score(y,t):
    st=asr.create_stream(); st.accept_waveform(SR,np.concatenate([np.zeros(SR//2),y,np.zeros(SR//2)]).astype(np.float32)); asr.decode_stream(st)
    return difflib.SequenceMatcher(None,norm(st.result.text),norm(t)).ratio(),st.result.text
def one(v,t,sp,p,w,rng):
    parts=[]
    for s in re.findall(r"[^|]+",t):      # « | » = vraie pause
        a=v.generate(s.strip(),sid=0,speed=sp/p); parts+=[np.array(a.samples,dtype=np.float32),np.zeros(int(a.sample_rate*.12))]
    x=np.concatenate(parts); n=int(len(x)/a.sample_rate*SR/p*1.03); tt=np.arange(n)/SR
    rate=p*(1+w*np.sin(2*np.pi*.9*tt+rng.uniform(0,6))+w*.4*np.sin(2*np.pi*2.3*tt+rng.uniform(0,6)))  # voix qui tangue
    y=np.interp(np.cumsum(rate)/SR*a.sample_rate,np.arange(len(x)),x,right=0)
    i=np.where(np.abs(y)>.006)[0]; y=y[max(0,i[0]-1500):i[-1]+4000]
    y=y/np.sqrt(np.mean(y[np.abs(y)>.02]**2))*.16; return np.tanh(y*1.3)/1.1
rng=np.random.default_rng(3); meta={}
for k,(v,t,sp,p,w) in L.items():
    best=max(((lambda y:(*score(y,t.replace("|"," ")),y))(one(v,t,sp,p,w,rng)) for _ in range(5)),key=lambda b:b[0])
    sf.write(f"{OUT}/{k}.wav",best[2],SR); meta[k]=round(len(best[2])/SR,2); print(k,meta[k],round(best[0],2),best[1],flush=True)
json.dump(meta,open(f"{OUT}/meta.json","w"))
