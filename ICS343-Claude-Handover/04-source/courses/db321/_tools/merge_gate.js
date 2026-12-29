// compares each merged slide with BOTH slides it came from (backup 07-backups/2026-12-24-merge)
const fs=require('fs'),path=require('path'),B=path.join(__dirname,'../../../../07-backups/2026-12-24-merge/db321/'),N=path.join(__dirname,'../');
const M={ch6:[['part-key','artificial'],['weak-idea','weak-one'],['many-many','pair-facts'],['plural','plural-max']],ch8a:[['row-storage','large-column'],['binary','halve']],ch8b:[['fan-out','few-levels'],['grow','balanced']],ch9a:[['two-phase','strict-rigorous']],ch9b:[['start','memory-disk'],['redo','undo']]};
const load=(r,c)=>{const S=[];new Function('S','window','document',fs.readFileSync(r+c+'/content.js','utf8'))(S,{},{});return S},T=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' '),set=(s,re,g)=>[...new Set([...s.matchAll(re)].map(m=>m[g||0]))];
let gone=0;for(const c of ['ch6','ch7','ch8a','ch8b','ch9a','ch9b']){const a=load(B,c),b=load(N,c),drop=(M[c]||[]).map(m=>m[1]);
 if(a.map(s=>s.id).filter(i=>!drop.includes(i)).join()!==b.map(s=>s.id).join())console.log('FIX',c,'order or ids');
 for(const o of a)if(!drop.includes(o.id)&&o.q&&JSON.stringify(o)!==JSON.stringify(b.find(s=>s.id===o.id)))console.log('FIX check changed',o.id);
 for(const [k,d] of M[c]||[]){const X=[k,d].map(i=>a.find(s=>s.id===i)).map(s=>s.idea+' '+(s.key||'')).join(' '),n=b.find(s=>s.id===k),y=n.idea+' '+(n.key||'');const w=s=>T(s).trim().split(' ').length;const out=[];
  for(const [nm,re,g] of [['link',/data-ln="([^"]+)"/g,1],['term',/data-t="([^"]+)"/g,1],['number',/\d[\d,.]*\d|\d/g,0],['bold',/<b>(.*?)<\/b>/g,1],['name',/\b[A-Z][a-z]+[A-Z]\w+|\b[A-Z_]{3,}\b/g,0]]){const f=nm==='link'||nm==='term'?s=>s:T;const l=nm==='bold'?set(X,re,g).filter(v=>!T(y).toLowerCase().includes(T(v).toLowerCase())):set(f(X),re,g).filter(v=>!set(f(y),re,g).includes(v));if(l.length)out.push(nm+': '+l.join(' | '))}
  console.log(c,k,'+',d,w(X),'>',w(y),out.length?'\n   gone '+out.join('\n   gone '):'')}}
