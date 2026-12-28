const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const h of process.argv.slice(2)){const p=await b.newPage();
try{await p.goto('https://qoruz.com/'+h+'/instagram',{timeout:25000,waitUntil:'domcontentloaded'});await p.waitForTimeout(3000);
const t=(await p.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ');
const i=t.indexOf('Followers');console.log(h,'::',t.slice(Math.max(0,i-60),i+20),'|',t.slice(t.indexOf(h)+0,t.indexOf(h)+300));}catch(e){console.log(h,'ERR')}
await p.close();}
await b.close();})();
