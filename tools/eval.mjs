import { chromium } from 'playwright-core';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>console.log('PE',e.message));
await p.goto('file://'+process.argv[2]);await p.waitForTimeout(1200);
console.log(JSON.stringify(await p.evaluate(process.argv[3])));
await b.close();
