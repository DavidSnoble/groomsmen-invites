
import fs from 'fs';
const base='/workspace/groomsmen-invites';
const u=s=>'url("data:image/svg+xml,'+encodeURIComponent(s.replace(/\s+/g,' ').trim())+'")';
const noise=(f,oct,mat,w=260)=>u('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+w+'"><filter id="n" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="'+f+'" numOctaves="'+oct+'" seed="7" stitchTiles="stitch"/><feColorMatrix values="'+mat+'"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>');
const T={
 NOISE_PAPER:noise('.85',3,'0 0 0 0 .35  0 0 0 0 .27  0 0 0 0 .18  1.5 0 0 0 -.62'),
 NOISE_FIBER:noise('.6 .05',3,'0 0 0 0 .4  0 0 0 0 .3  0 0 0 0 .2  .8 0 0 0 -.36',320),
 NOISE_SOFT:noise('.02',4,'0 0 0 0 .3  0 0 0 0 .22  0 0 0 0 .12  1.8 0 0 0 -.8',400),
 NOISE_LIGHT:noise('.9',2,'0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.6 0 0 0 -.7'),
 NOISE_DARK:noise('.9',2,'0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.7 0 0 0 -.7'),
 LINEN:u('<svg xmlns="http://www.w3.org/2000/svg" width="6" height="6"><rect width="6" height="6" fill="#d9c8a6"/><path d="M0 1.5h6M0 4.5h6" stroke="#c4b08a" stroke-width="1.1" opacity=".75"/><path d="M1.5 0v6M4.5 0v6" stroke="#eadfc6" stroke-width="1" opacity=".8"/></svg>'),
};
const fixS=h=>h.split('<\\/script>').join('</scr'+'ipt>');
const common=fs.readFileSync(base+'/src/common.js','utf8'),ccss=fs.readFileSync(base+'/src/common.css','utf8');
for(const f of fs.readdirSync(base+'/src').filter(f=>/^\d.*\.html$/.test(f))){
 let h=fs.readFileSync(base+'/src/'+f,'utf8');
 h=h.replace('/*@@COMMON_CSS@@*/',()=>ccss).replace('/*@@COMMON_JS@@*/',()=>common);
 h=h.replace(/\{\{(\w+)\}\}/g,(m,k)=>{if(!(k in T))throw new Error('token '+k);return T[k]});
 fs.writeFileSync(base+'/'+f,fixS(h));console.log('built',f,(h.length/1024).toFixed(1)+'KB');
}
