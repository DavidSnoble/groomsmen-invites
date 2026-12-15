import { chromium } from 'playwright-core';
const [,,file,out,x,y,w,h,scale,q='']=process.argv;
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:+scale||3});const p=await ctx.newPage();
await p.goto('file://'+file+q);await p.waitForTimeout(1500);
await p.screenshot({path:out,clip:{x:+x,y:+y,width:+w,height:+h}});await b.close();
