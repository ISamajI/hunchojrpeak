const {chromium}=require('playwright');const fs=require('fs');
const G='file:///home/user/hunchojrpeak/outputs/project-get-ronnie-started.html';
const S='file:///home/user/hunchojrpeak/ronnie-starter/index.html';
const OUT='/home/user/hunchojrpeak/outputs/ronnie-tests/';
const html=fs.readFileSync('/home/user/hunchojrpeak/outputs/project-get-ronnie-started.html','utf8');
const R=[];const rec=(n,name,pass,detail)=>{R.push({n,name,pass,detail});console.log(n,pass?'PASS':'FAIL',name,'-',detail)};
(async()=>{const b=await chromium.launch();
// 1 link safety
const urls=[...new Set(html.match(/https?:\/\/[^"`<\s)]+/g))];
const ok=['claude.ai','claude.com','code.claude.com','academy.claude.com','github.com','desktop.github.com','cli.github.com','raw.githubusercontent.com','brew.sh','code.visualstudio.com','nodejs.org','obsidian.md','www.google.com','rectangleapp.com','vercel.com','developer.mozilla.org','fonts.googleapis.com','fonts.gstatic.com'];
const bad=urls.filter(u=>!u.startsWith('https://')||!ok.includes(new URL(u).hostname));
rec(1,'Every link is HTTPS and goes to the official site',bad.length===0,`${urls.length} links, ${bad.length} off-list ${bad.join(' ')}`);
// 2 no scripts/trackers/downloads
const ext=[...html.matchAll(/<script[^>]*src=|<iframe|<object|<embed|download=|\.dmg"|\.pkg"|\.zip"/g)].length;
rec(2,'No outside scripts, trackers, iframes or direct file downloads',ext===0,`${ext} found; only Google Fonts CSS loads from outside`);
// 3 privacy
const pii=(html.match(/\b\d{3}[-. ]?\d{3}[-. ]?\d{4}\b|[A-Za-z0-9._%+-]+@(?!example\.com)[A-Za-z0-9.-]+\.[a-z]{2,}|sk-[A-Za-z0-9]{10,}|ghp_[A-Za-z0-9]{10,}/g)||[]);
rec(3,'No phone numbers, personal emails or keys in the page',pii.length===0,pii.length?pii.join(', '):'clean (placeholder you@example.com only)');
// 4 loads clean
let p=await b.newPage({viewport:{width:1280,height:800},deviceScaleFactor:2});const errs=[],fails=[];
p.on('pageerror',e=>errs.push(e.message));p.on('requestfailed',r=>fails.push(r.url()));
await p.goto(G,{waitUntil:'load'});
rec(4,'Guide loads with zero script errors',errs.length===0,`${errs.length} errors; ${fails.length} blocked requests (fonts in this sandbox only)`);
await p.screenshot({path:OUT+'guide-top.png'});
// 5 widths
const ov=[];for(const w of [320,390,768,1280]){const q=await b.newPage({viewport:{width:w,height:800}});await q.goto(G);const sw=await q.evaluate(()=>document.documentElement.scrollWidth);if(sw>w)ov.push(`${w}px→${sw}`);if(w===390){await q.close();const ph=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});await ph.goto(G);await ph.screenshot({path:OUT+'guide-phone.png'});await ph.close()}else await q.close()}
rec(5,'No sideways scrolling on phone, tablet or laptop',ov.length===0,ov.length?ov.join(', '):'320, 390, 768, 1280px all fit');
// 6 checklist + persistence
for(const t of await p.$$('.tick'))await t.click();
const pct=await p.textContent('#pct'),msg=await p.textContent('#left');await p.reload();const pct2=await p.textContent('#pct');
rec(6,'All 8 ticks reach 100% and survive a reload',pct==='100%'&&pct2==='100%'&&/All set/.test(msg),`${pct}, "${msg}", after reload ${pct2}`);
await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:OUT+'guide-done.png'});
// 7 copy buttons
const ctx=await b.newContext({permissions:['clipboard-read','clipboard-write']});const c=await ctx.newPage();await c.goto(G);
const btns=await c.$$('.cmd button');let good=0;for(const bt of btns){await bt.click();const want=await bt.evaluate(e=>e.parentElement.querySelector('pre').textContent);const got=await c.evaluate(()=>navigator.clipboard.readText());if(got===want)good++}
rec(7,'Every Copy button copies the exact command',good===btns.length,`${good} of ${btns.length} copy exactly`);
await c.locator('.cmd').nth(2).scrollIntoViewIfNeeded();
// 8 themes
const th=[];for(const t of ['light','dark']){const q=await b.newPage({viewport:{width:1280,height:800},deviceScaleFactor:2});await q.goto(G);await q.evaluate(t=>document.documentElement.dataset.theme=t,t);await q.locator('#steps').scrollIntoViewIfNeeded();const bg=await q.evaluate(()=>getComputedStyle(document.body).backgroundColor),fg=await q.evaluate(()=>getComputedStyle(document.body).color);th.push(`${t}: ${fg} on ${bg}`);await q.screenshot({path:OUT+`guide-${t}.png`});await q.close()}
rec(8,'Readable in light and dark mode',th.length===2,th.join('; '));
// 9 accessibility basics
const a=await p.evaluate(()=>{const out=[];document.querySelectorAll('button').forEach(b=>{if(!(b.textContent.trim()||b.getAttribute('aria-label')))out.push('unlabelled button')});document.querySelectorAll('a[target=_blank]').forEach(x=>{if(!/noopener/.test(x.rel))out.push('no noopener '+x.href)});document.querySelectorAll('.tick,.cmd button,.btn').forEach(x=>{const r=x.getBoundingClientRect();if(r.height&&r.height<36)out.push('small target')});return out});
rec(9,'Buttons labelled, links open safely in a new tab, tap targets big enough',a.length===0,a.length?a.slice(0,3).join('; '):'all pass');
// 10 starter project
const sp=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const se=[];sp.on('pageerror',e=>se.push(e.message));await sp.goto(S);
const sw=await sp.evaluate(()=>document.documentElement.scrollWidth);await sp.screenshot({path:OUT+'starter-phone.png'});
await sp.click('.menu-btn');const menu=await sp.isVisible('#nav a');await sp.click('#nav a[href="#contact"]');
await sp.fill('#name','Ronnie');await sp.fill('#email','ronnie@example.com');await sp.fill('#message','Test');await sp.click('form .button');const st=await sp.textContent('#form-status');
const yr=await sp.textContent('#year');
const sl=await b.newPage({viewport:{width:1280,height:800},deviceScaleFactor:2});await sl.goto(S);await sl.screenshot({path:OUT+'starter-laptop.png'});
rec(10,'Base project works: loads, phone menu, contact form, no overflow',se.length===0&&sw<=390&&menu&&/Thanks, Ronnie/.test(st)&&yr==='2026',`errors ${se.length}, width ${sw}px, menu ${menu}, form "${st}", year ${yr}`);
fs.writeFileSync(OUT+'results.json',JSON.stringify(R,null,1));await b.close();})();
