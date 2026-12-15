
(()=>{
const q=new URLSearchParams(location.search);
const g=(k,d)=>{const v=q.get(k);return v&&v.trim()?v.trim().slice(0,160):d};
const P=window.P={to:g('to','Mike'),from:g('from','David'),partner:g('partner','Sarah'),date:g('date','Saturday \u00b7 August 14, 2027'),
 line:g('line',"I can't imagine standing up there without you."),role:(q.get('role')||'').toLowerCase(),phone:g('phone','')};
P.best=P.role==='best';
P.headA='Will you be my';P.headB=P.best?'best man?':'groomsman?';
P.initF=(P.from[0]||'D').toUpperCase();P.initP=(P.partner[0]||'S').toUpperCase();
document.title=P.to+', a question from '+P.from;
window.RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(RM)document.documentElement.classList.add('rm');
document.querySelectorAll('[data-b]').forEach(el=>{el.textContent=P[el.dataset.b]});
const fit=()=>{const s=Math.min(innerWidth/390,innerHeight/780,1.6);document.documentElement.style.setProperty('--s',s.toFixed(4))};
fit();addEventListener('resize',fit);addEventListener('orientationchange',fit);
const ios=/iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
const smsHref='sms:'+P.phone.replace(/[^\d+]/g,'')+(ios?'&':'?')+'body='+encodeURIComponent("I'm in!");
document.querySelectorAll('a.sms').forEach(a=>a.href=smsHref);
window.$=(s,r=document)=>r.querySelector(s);window.$$=(s,r=document)=>[...r.querySelectorAll(s)];
window.after=(ms,fn)=>setTimeout(fn,RM?0:ms);
window.confetti=(cv,o={})=>{
 if(RM&&!o.force)return;
 const dpr=Math.min(devicePixelRatio||1,2),W=cv.width=innerWidth*dpr,H=cv.height=innerHeight*dpr,c=cv.getContext('2d');
 const cols=o.colors||['#c9a45c','#8c1c1f','#f3ead8'],n=o.count||120,grav=o.gravity||0.12,sh=o.shapes||['rect'];
 const ps=Array.from({length:n},()=>{const a=(o.origin?Math.random()*Math.PI*2:-Math.PI/2+(Math.random()-.5)*1.5),sp=(o.speed||11)*(.4+Math.random());
  const ox=o.origin?o.origin[0]*W:W/2,oy=o.origin?o.origin[1]*H:H*.75;
  return{x:ox,y:oy,vx:Math.cos(a)*sp*dpr,vy:Math.sin(a)*sp*dpr,w:(5+Math.random()*7)*dpr,h:(3+Math.random()*6)*dpr,r:Math.random()*6,vr:(Math.random()-.5)*.3,col:cols[Math.random()*cols.length|0],sh:sh[Math.random()*sh.length|0],life:0,max:140+Math.random()*80,wob:Math.random()*6}});
 let f=0;(function step(){c.clearRect(0,0,W,H);let alive=0;
  for(const p of ps){p.life++;if(p.life>p.max)continue;alive++;p.vx*=.985;p.vy=p.vy*.985+grav*dpr;p.x+=p.vx+Math.sin((f+p.wob*20)/12)*.6*dpr;p.y+=p.vy;p.r+=p.vr;
   c.save();c.translate(p.x,p.y);c.rotate(p.r);c.globalAlpha=Math.min(1,(p.max-p.life)/40);c.fillStyle=p.col;
   const sq=Math.abs(Math.cos(p.r*1.3));
   if(p.sh==='circle'){c.beginPath();c.arc(0,0,p.w/2,0,7);c.fill()}
   else if(p.sh==='star'){c.beginPath();for(let i=0;i<8;i++){const rr=i%2?p.w*.25:p.w*.8,a=i*Math.PI/4;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.fill()}
   else if(p.sh==='petal'){c.beginPath();c.ellipse(0,0,p.w*.6,p.h*.35*Math.max(.2,sq)+1,0,0,7);c.fill()}
   else{c.fillRect(-p.w/2,-p.h/2*sq,p.w,p.h*Math.max(.15,sq))}
   c.restore()}
  f++;if(alive)requestAnimationFrame(step);else c.clearRect(0,0,W,H)})();
};
window.buildHead=(el)=>{el.innerHTML='';const a=document.createElement('span');a.className='ha';a.textContent=P.headA;const b=document.createElement('em');b.className='hb';b.textContent=P.headB;el.append(a,b)};
window.fit1=(el,extra)=>{if(!el)return;const run=()=>{el.style.fontSize='';let fs=parseFloat(getComputedStyle(el).fontSize),n=0;while(el.scrollWidth>el.clientWidth+1&&fs>13&&n++<60){fs-=1;el.style.fontSize=fs+'px'}};run();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(run)};
if(P.line.length>64)document.body.classList.add('long');if(P.line.length>110)document.body.classList.add('xlong');
window.addEventListener('error',e=>{window.__errs=(window.__errs||[]).concat(String(e.message))});
})();
