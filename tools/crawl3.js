const {chromium}=require('playwright');
const GOOD=/(collab|partner|marketing|brand|^pr$|^pr[._-]|press|media|influenc|creator|social|business|^bd|bizdev|newbusiness|growth|alliance|ambassador|digital|content)/i;
const BAD=/(affiliate|franchise|bulk|gift|export|vendor|career|hr|job|tender|investor|^ir$|grievance|nodal|legal|privacy|compliance|care|support|help|^info|contact|hello|^hi$|connect|enquir|quer|order|sales|^cs$|crm|wecare|admin|ecom|shop)/i;
const paths=['','/pages/contact','/pages/contact-us','/contact','/contact-us','/about-us','/pages/about-us','/press','/pages/press','/collaborate','/pages/collaborate','/pages/collab','/pages/influencer','/pages/collaboration','/policies/contact-information','/pages/faqs'];
(async()=>{const b=await chromium.launch();const ds=process.argv.slice(2);
const one=async d=>{const ctx=await b.newContext({userAgent:'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/124 Safari/537.36'});const found={};
for(const p of paths){const pg=await ctx.newPage();try{const r=await pg.goto('https://'+d+p,{timeout:20000,waitUntil:'domcontentloaded'});if(r&&r.status()<400){await pg.waitForTimeout(1500);
const t=await pg.evaluate(()=>document.body?document.body.innerText:'');for(const e of (t.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/g)||[])){const l=e.split('@')[0];if(!found[e.toLowerCase()])found[e.toLowerCase()]={p,good:GOOD.test(l)&&!BAD.test(l)};}}}catch(e){}await pg.close();}
await ctx.close();console.log(JSON.stringify({d,found}));};
for(let i=0;i<ds.length;i+=8){await Promise.all(ds.slice(i,i+8).map(one));}
await b.close();})();
