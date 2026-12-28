const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36'});
for(const a of process.argv.slice(2)){const [u,em]=a.split('|');const pg=await ctx.newPage();try{await pg.goto(u,{timeout:25000,waitUntil:'domcontentloaded'});await pg.waitForTimeout(2500);
const t=(await pg.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ');let c='';if(em){const i=t.toLowerCase().indexOf(em);c=i>=0?t.slice(Math.max(0,i-250),i+80):'NOTFOUND';}
console.log('=== '+u+'\nTOP: '+t.slice(0,500)+'\nCTX: '+c);}catch(e){console.log('=== '+u+' ERR '+e.message.slice(0,80));}await pg.close();}
await b.close();})();
