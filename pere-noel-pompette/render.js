// node render.js stills <t,t,...> <dossier>   |   node render.js video <sortie.mp4>
const{chromium}=require('playwright'),fs=require('fs'),{spawn,execFileSync}=require('child_process'),path=require('path');
(async()=>{const[mode,a,b]=process.argv.slice(2),D=__dirname,tl=JSON.parse(fs.readFileSync(D+'/timeline.json')),env=JSON.parse(fs.readFileSync(D+'/build/env.json'));
const br=await chromium.launch({args:['--allow-file-access-from-files']});const page=async()=>{const p=await br.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+D+'/index.html');await p.evaluate(([x,y])=>start(x,y),[tl,env]);return p};
if(mode=='stills'){const p=await page();fs.mkdirSync(b,{recursive:true});for(const t of a.split(','))fs.writeFileSync(`${b}/${(+t).toFixed(2).padStart(5,'0')}.jpg`,Buffer.from(await p.evaluate(t=>frame(t),+t),'base64'))}
else{const N=Math.round(tl.segments.reduce((a,q)=>a+q[1]-q[0],0)*tl.fps),K=4;await Promise.all([...Array(K)].map(async(_,k)=>{const p=await page(),ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',tl.fps,'-i','-','-c:v','libx264','-preset','veryfast','-crf','19','-pix_fmt','yuv420p','-threads','1',`${D}/build/p${k}.mp4`],{stdio:['pipe','inherit','inherit']});
 for(let f=Math.floor(N*k/K);f<Math.floor(N*(k+1)/K);f++){const buf=Buffer.from(await p.evaluate(t=>frame(t),f/tl.fps),'base64');if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r))}
 ff.stdin.end();await new Promise(r=>ff.on('close',r))}));
 fs.writeFileSync(D+'/build/l.txt',[...Array(K)].map((_,k)=>`file p${k}.mp4`).join('\n'));
 execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-i',D+'/build/l.txt','-i',D+'/build/mix.wav','-c:v','copy','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',a],{stdio:'inherit'})}
await br.close()})();
