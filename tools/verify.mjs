
import { chromium } from 'playwright-core';
import fs from 'fs';
import { execSync } from 'child_process';
const base='/workspace/groomsmen-invites', pv=base+'/previews';
const D=[
 {n:'1-envelope',post:6000,yes:'#yes'},
 {n:'2-ribbon',post:5800,yes:'#yes'},
 {n:'3-cinema',post:6200,yes:'#yes'},
 {n:'4-ticket',post:4800,yes:'#yes'},
];
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const report=[];
const mk=async(opts={})=>{const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true,...opts});const p=await ctx.newPage();const errs=[];
 p.on('console',m=>{if(['error','warning'].includes(m.type()))errs.push(m.type()+': '+m.text())});p.on('pageerror',e=>errs.push('pageerror: '+e.message));
 p.on('requestfailed',r=>errs.push('reqfail: '+r.url().slice(0,80)));return {ctx,p,errs}};
for(const d of D){
 const url='file://'+base+'/'+d.n+'.html';
 // main run
 {const {ctx,p,errs}=await mk();await p.goto(url);await p.waitForTimeout(1800);
  await p.screenshot({path:pv+'/'+d.n+'_closed.png'});
  await p.locator('#tapbtn').tap({force:true});await p.waitForTimeout(d.post+800);
  await p.screenshot({path:pv+'/'+d.n+'_opened.png'});
  const txt=await p.evaluate(()=>document.body.innerText);
  await p.locator(d.yes).tap({force:true});await p.waitForTimeout(1800);
  await p.screenshot({path:pv+'/'+d.n+'_replied.png'});
  const href=await p.evaluate(()=>[...document.querySelectorAll('a.sms')].map(a=>a.getAttribute('href')));
  report.push({n:d.n,run:'default',errs,hasMike:/Mike/.test(txt),hasHead:/groomsman/i.test(txt),sms:href[0]});await ctx.close()}
 // variant: best man + long values
 {const {ctx,p,errs}=await mk();await p.goto(url+'?to=Jonathan%20Alexander&from=Dave&partner=Alexandra&date='+encodeURIComponent('Sunday · June 6, 2027')+'&line='+encodeURIComponent('Twenty years of bad decisions and I would not trade one of them.')+'&role=best&phone=7805551234');
  await p.waitForTimeout(1200);await p.locator('#tapbtn').tap({force:true});await p.waitForTimeout(d.post+600);
  await p.screenshot({path:'/tmp/var_'+d.n+'.png'});const txt=await p.evaluate(()=>document.body.innerText);
  const sms=await p.evaluate(()=>document.querySelector('a.sms').getAttribute('href'));
  report.push({n:d.n,run:'best+long',errs,best:/best man/i.test(txt)&&!/groomsman\?/i.test(txt),sms});await ctx.close()}
 // reduced motion
 {const {ctx,p,errs}=await mk({reducedMotion:'reduce'});await p.goto(url);await p.waitForTimeout(1200);
  await p.locator('#tapbtn').tap({force:true});await p.waitForTimeout(1500);
  await p.screenshot({path:'/tmp/rm_'+d.n+'.png'});
  const vis=await p.evaluate(()=>{const e=document.querySelector('#yes');const r=e.getBoundingClientRect();return getComputedStyle(e).opacity+' '+Math.round(r.top)+'-'+Math.round(r.bottom)});
  await p.locator(d.yes).tap({force:true});await p.waitForTimeout(900);await p.screenshot({path:'/tmp/rm2_'+d.n+'.png'});
  report.push({n:d.n,run:'reduced-motion',errs,yesBtn:vis});await ctx.close()}
 // desktop
 {const {ctx,p,errs}=await mk({viewport:{width:1280,height:800},isMobile:false,hasTouch:false,deviceScaleFactor:1});await p.goto(url);await p.waitForTimeout(1200);await p.screenshot({path:'/tmp/desk_'+d.n+'_closed.png'});
  await p.locator('#tapbtn').click({force:true});await p.waitForTimeout(d.post+600);await p.screenshot({path:'/tmp/desk_'+d.n+'_open.png'});report.push({n:d.n,run:'desktop',errs});await ctx.close()}
 // video
 {const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,recordVideo:{dir:'/tmp/vid_'+d.n,size:{width:390,height:844}}});
  const t0=Date.now();const p=await ctx.newPage();await p.goto(url);await p.waitForTimeout(1600);
  const tap=(Date.now()-t0)/1000;await p.locator('#tapbtn').tap({force:true});await p.waitForTimeout(d.post+500);const v=p.video();await ctx.close();const path=await v.path();
  const ss=Math.max(0,tap-0.6).toFixed(2),dur=((d.post/1000)+0.6+0.4).toFixed(2);
  const out=pv+'/'+d.n;
  execSync('ffmpeg -y -loglevel error -ss '+ss+' -t '+dur+' -i '+path+' -c:v libx264 -pix_fmt yuv420p -crf 20 -preset slow -movflags +faststart -an '+out+'.mp4');
  execSync('ffmpeg -y -loglevel error -ss '+ss+' -t '+dur+' -i '+path+' -vf "fps=10,scale=390:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=80:stats_mode=diff[p];[b][p]paletteuse=dither=none" '+out+'.gif');
  report.push({n:d.n,run:'video',tap,ss,dur})}
}
await b.close();
fs.writeFileSync('/tmp/report.json',JSON.stringify(report,null,1));
for(const r of report)console.log(JSON.stringify(r));
