// Words of left prose (idea) per slide. Usage: node words.js
const fs=require('fs'),vm=require('vm'),path=require('path');
const ctx={console};vm.createContext(ctx);
vm.runInContext('var S=[];var AFTER={};',ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname,'../content.js'),'utf8'),ctx);
for(const s of ctx.S){const t=String(s.idea||s.q||'').replace(/<[^>]+>/g,' ').replace(/&[a-z]+;/g,'x');const w=t.split(/\s+/).filter(Boolean).length;
 const k=String(s.key||'').split(/\s+/).filter(Boolean).length;console.log(String(w).padStart(4),String(k).padStart(3),s.id)}
