const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const items=process.argv.slice(2);
await Promise.all(items.map(async it=>{const [url,em]=it.split('|');const ctx=await b.newContext({userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36'});const p=await ctx.newPage();
try{await p.goto(url,{timeout:30000,waitUntil:'load'});await p.waitForTimeout(2500);const t=(await p.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ');
const k=t.toLowerCase().indexOf(em.toLowerCase());const title=await p.title();
console.log(JSON.stringify({url,em,title:title.slice(0,90),ctx:k>=0?t.slice(Math.max(0,k-160),k+60):'NOTFOUND',head:t.slice(0,260)}));}catch(e){console.log(JSON.stringify({url,err:String(e).slice(0,80)}))}await ctx.close();}));
await b.close();})();
