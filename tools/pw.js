const {chromium}=require('playwright');
const urls=process.argv.slice(2);
(async()=>{const b=await chromium.launch();
for(const u of urls){const c=await b.newContext();const p=await c.newPage();
try{await p.goto(u,{timeout:25000,waitUntil:'domcontentloaded'});await p.waitForTimeout(3500);
const t=await p.evaluate(()=>document.body.innerText);
const m=[...new Set(t.match(/[\w.+-]+@[\w-]+\.[\w.]+/g)||[])];
const ctx=m.map(e=>{const i=t.indexOf(e);return e+' <= '+t.slice(Math.max(0,i-80),i).replace(/\s+/g,' ')});
console.log(u,'::',JSON.stringify(ctx));}catch(e){console.log(u,':: ERR',e.message.slice(0,60))}
await c.close();}
await b.close();})();
