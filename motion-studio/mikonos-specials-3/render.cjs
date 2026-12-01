const {chromium}=require('playwright');const fs=require('fs');const {execSync}=require('child_process');
(async()=>{const args=process.argv.slice(2);const still=args[0]==='--still';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+__dirname+'/reel.html');await p.evaluate(()=>document.fonts.ready);
if(still){for(const f of args.slice(1)){await p.evaluate(f=>seek(+f),f);await p.screenshot({path:`${__dirname}/still-${f}.png`})}await b.close();return}
fs.rmSync(__dirname+'/frames',{recursive:true,force:true});fs.mkdirSync(__dirname+'/frames');
const T=await p.evaluate(()=>TOTAL);
for(let f=0;f<T;f++){await p.evaluate(f=>seek(f),f);await p.screenshot({path:`${__dirname}/frames/${String(f).padStart(4,'0')}.png`})}
await b.close();
execSync(`ffmpeg -y -framerate 30 -i ${__dirname}/frames/%04d.png -i ${__dirname}/xmas.wav -c:v libx264 -c:a aac -b:a 192k -shortest -pix_fmt yuv420p -crf 18 -movflags +faststart ${__dirname}/../../outputs/mikonos-specials-2-ad-christmas.mp4`,{stdio:'inherit'});
fs.rmSync(__dirname+'/frames',{recursive:true,force:true});})();
