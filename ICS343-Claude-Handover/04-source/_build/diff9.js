const fs=require('fs'),T=s=>s.replace(/<\/p>/g,'\n').replace(/<[^>]+>/g,'').split('\n').map(x=>x.trim()).filter(Boolean);
for(const c of ['ch6','ch7','ch8a','ch8b','ch9a','ch9b']){const L=d=>{const S=[];new Function('S','window','document',fs.readFileSync(d+'/'+c+'/content.js','utf8'))(S,{},{});return S},o=new Set(L('../07-backups/2026-12-24-pace/db321').filter(s=>s.idea).flatMap(s=>T(s.idea)));
for(const s of L('courses/db321'))if(s.idea){const n=T(s.idea).filter(p=>!o.has(p));if(n.length)console.log('#',c,s.id+'\n'+n.join('\n'))}}
