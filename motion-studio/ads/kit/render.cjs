// Shared renderer. Usage:
//   node kit/render.cjs <adDir> --still 0 45 120      -> <adDir>/still-<f>.png
//   node kit/render.cjs <adDir> <audio.wav> <out.mp4>  -> full 1080x1920 30fps H.264 + AAC
// The page <adDir>/reel.html must define window.TOTAL (frames) and window.seek(frame) (pure function of frame).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');const {execFileSync}=require('child_process');
(async()=>{
  const [dir,...rest]=process.argv.slice(2); const D=path.resolve(dir);
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:1080,height:1920}});
  p.on('pageerror',e=>console.error('PAGE ERROR:',e.message));
  await p.goto('file://'+D+'/reel.html'); await p.evaluate(()=>document.fonts.ready); await p.waitForTimeout(300);
  if(rest[0]==='--still'){for(const f of rest.slice(1)){await p.evaluate(f=>{seek(+f)},f);await p.screenshot({path:`${D}/still-${f}.png`})}await b.close();return}
  const [audio,out]=rest; const FR=D+'/frames'; fs.rmSync(FR,{recursive:true,force:true}); fs.mkdirSync(FR);
  const T=await p.evaluate(()=>TOTAL);
  for(let f=0;f<T;f++){await p.evaluate(f=>{seek(f)},f);await p.screenshot({path:`${FR}/${String(f).padStart(4,'0')}.png`})}
  await b.close();
  execFileSync('ffmpeg',['-loglevel','error','-y','-framerate','30','-i',`${FR}/%04d.png`,'-i',path.resolve(audio),'-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',path.resolve(out)],{stdio:'inherit'});
  fs.rmSync(FR,{recursive:true,force:true}); console.log('wrote',out);
})();
