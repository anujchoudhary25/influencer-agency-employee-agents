const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const u of process.argv.slice(2)){const p=await b.newPage();
try{await p.goto(u,{timeout:30000,waitUntil:'domcontentloaded'});await p.waitForTimeout(4000);
const l=await p.evaluate(()=>[...document.querySelectorAll('a')].map(a=>a.href).filter(h=>/qoruz\.com\/[A-Za-z0-9._@]+(\/instagram)?$/.test(h)));
console.log(u,'::',[...new Set(l)].map(h=>h.replace('https://qoruz.com/','').replace('/instagram','')).filter(h=>!/^(find-influencers|login|signup|pricing|about|blog|contact|privacy|terms)/.test(h)).join(' '));}catch(e){console.log(u,'ERR',e.message.slice(0,50))}
await p.close();}
await b.close();})();
