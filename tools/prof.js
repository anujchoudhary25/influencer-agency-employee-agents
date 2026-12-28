const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
const hs=process.argv.slice(2);
for(let i=0;i<hs.length;i+=4){await Promise.all(hs.slice(i,i+4).map(async h=>{const p=await b.newPage();
try{await p.goto('https://qoruz.com/'+h+'/instagram',{timeout:30000,waitUntil:'domcontentloaded'});await p.waitForTimeout(3000);
const t=(await p.evaluate(()=>document.body.innerText)).replace(/\s+/g,' ');
const em=[...new Set((t.match(/[\w.+-]+@[\w-]+\.[\w.]+/g)||[]).filter(e=>!/terareach|qoruz/i.test(e)))];
const f=(t.match(/Followers ([\d.]+[km]?)/i)||[])[1]||'?';
const loc=(t.match(/Location ([^]{0,40}?) Content/)||[])[1]||'';
const k=t.indexOf(h);const bio=k>=0?t.slice(k+h.length,k+h.length+160):'';
console.log(JSON.stringify({h,f,em,loc,bio}));}catch(e){console.log(JSON.stringify({h,err:1}))}
await p.close();}));}
await b.close();})();
