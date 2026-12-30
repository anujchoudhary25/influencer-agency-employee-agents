const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const u of process.argv.slice(2)){const p=await b.newPage({userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36'});
try{await p.goto(u,{timeout:40000,waitUntil:'domcontentloaded'});await p.waitForTimeout(5000);
const l=await p.evaluate(()=>[...document.querySelectorAll('a')].map(a=>a.href));
const hosts=[...new Set(l.map(h=>{try{return new URL(h).hostname.replace(/^www\./,'')}catch(e){return ''}}))].filter(h=>h&&!/themanifest|clutch|google|facebook|linkedin|twitter|instagram|youtube|x\.com|sortlist|goodfirms|designrush/.test(h));
console.log(u,'::',hosts.join(' '));}catch(e){console.log(u,'ERR',e.message.slice(0,60))}
await p.close();}
await b.close();})();
