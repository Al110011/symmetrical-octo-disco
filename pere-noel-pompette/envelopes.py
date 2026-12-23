"""Amplitude des voix par image → synchronisation des bouches."""
import json,soundfile as sf,numpy as np
env={}
for k in {v[0] for v in json.load(open('timeline.json'))['voices']}:
    y,s=sf.read(f'build/v/{k}.wav');n=s//30
    env[k]=[round(float(min(1,np.sqrt(np.mean(y[i:i+n]**2))*4)),2) for i in range(0,len(y),n)]
json.dump(env,open('build/env.json','w'))
