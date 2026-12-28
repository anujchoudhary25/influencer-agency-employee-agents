const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const u of process.argv.slice(2)){const p=await b.newPage();
try{await p.goto(u,{timeout:35000,waitUntil:'domcontentloaded'});await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const s=new Set();document.querySelectorAll('a').forEach(a=>{const m=a.href.match(/instagram\.com\/([A-Za-z0-9._]{3,30})\/?$/);if(m)s.add(m[1].toLowerCase())});
(document.body.innerText.match(/@[A-Za-z0-9._]{3,30}/g)||[]).forEach(x=>s.add(x.slice(1).toLowerCase().replace(/\.$/,'')));return [...s]});
console.log(u,'::',r.filter(h=>!/^(p|reel|explore|accounts|instagram|stories)$/.test(h)).join(' '));}catch(e){console.log(u,':: ERR')}
await p.close();}await b.close();})();
