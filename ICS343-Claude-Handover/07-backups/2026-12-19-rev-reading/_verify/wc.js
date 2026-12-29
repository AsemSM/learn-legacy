// words on the left (idea) per slide; flags > 120. Usage: node wc.js
const fs=require('fs'),path=require('path');const S=[];global.S=S;global.QB=[];
const src=fs.readFileSync(path.join(__dirname,'..','content.js'),'utf8');new Function('S',src)(S);
S.forEach((s,i)=>{if(!s.idea)return;const t=s.idea.replace(/<p class="rev-eq">.*?<\/p>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/g,' ');const n=t.split(/\s+/).filter(Boolean).length;console.log((n>120?'** ':'   ')+String(i+1).padStart(2)+' '+n+' '+s.id)});
