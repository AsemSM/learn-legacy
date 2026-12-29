const fs=require('fs'),c=process.argv[2];const load=r=>{const S=[];new Function('S','window','document',fs.readFileSync(r+c+'/content.js','utf8'))(S,{},{});return S};
const T=s=>String(s||'').replace(/<\/p>/g,'\n').replace(/<[^>]+>/g,'').trim();const a=load('../07-backups/2026-12-23-short/db321/'),b=load('courses/db321/');
a.forEach((o,i)=>{if(!o.idea)return;console.log('\n### '+o.id+': '+o.h+'\nOLD\n'+T(o.idea)+'\nKEY '+T(o.key)+'\nNEW\n'+T(b[i].idea)+'\nKEY '+T(b[i].key))});
