import { chromium } from 'playwright-core';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage();p.on('console',m=>console.log('C',m.type(),m.text()));p.on('pageerror',e=>console.log('PE',e.message));
await p.goto('file://'+process.argv[2]+(process.argv[3]||''));await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>JSON.stringify({P:window.P,errs:window.__errs,rm:window.RM})));
await b.close();
