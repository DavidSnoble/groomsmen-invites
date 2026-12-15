
import { chromium } from 'playwright-core';
const [,, file, query='', outPrefix='/tmp/s', times='0,600,1200,1800,2400,3000,3800,4800,6200'] = process.argv;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true});
const p=await ctx.newPage();const errs=[];
p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push(m.type()+': '+m.text())});p.on('pageerror',e=>errs.push('pageerror: '+e.message));
await p.goto('file://'+file+query);await p.waitForTimeout(1500);
await p.screenshot({path:outPrefix+'_closed.png'});
const sel=process.env.TAP||'#tapbtn';
await p.tap(sel,{force:true});const t0=Date.now();
for(const t of times.split(',').map(Number)){const w=t-(Date.now()-t0);if(w>0)await p.waitForTimeout(w);await p.screenshot({path:outPrefix+'_t'+String(t).padStart(5,'0')+'.png'})}
console.log('errors:',errs);
await b.close();
