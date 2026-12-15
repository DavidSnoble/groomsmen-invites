import { chromium } from 'playwright-core';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const p=await b.newPage({viewport:{width:1100,height:900}});const e=[];p.on('console',m=>{if(m.type()==='error')e.push(m.text())});p.on('pageerror',x=>e.push(x.message));
await p.goto('file:///workspace/groomsmen-invites/index.html');await p.waitForTimeout(1500);await p.screenshot({path:'/tmp/gallery.png'});
console.log('errs',JSON.stringify(e),await p.inputValue('#url'));await b.close();
