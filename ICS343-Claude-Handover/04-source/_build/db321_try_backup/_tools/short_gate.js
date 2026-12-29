// node courses/db321/_tools/short_gate.js ch8a   compares the slides with the backup taken before the shortening
const fs=require('fs'),path=require('path'),c=process.argv[2],V=process.argv.includes('-v');
const B=path.join(__dirname,'../../../../07-backups/2026-12-23-short/db321'),N=path.join(__dirname,'..');
const load=r=>new Function('S','window','document',fs.readFileSync(path.join(r,c,'content.js'),'utf8')+';return {S:S,L:LESSON}')([],{}, {});
const T=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/&\w+;/g,' ').replace(/\s+/g,' ').trim(),W=s=>T(s)?T(s).split(' ').length:0;
const F=['idea','key','p','lead','note'],txt=s=>F.map(k=>s[k]||'').join(' ');
const set=(s,re,g)=>[...new Set([...String(s).matchAll(re)].map(m=>m[g||0]))];
const a=load(B),b=load(N);let tot=[0,0],bad=0;const say=(id,m)=>{bad++;console.log('  FIX '+id+': '+m)};
if(a.S.map(s=>s.id).join()!==b.S.map(s=>s.id).join())say('deck','slide ids or order changed');
a.S.forEach(o=>{const n=b.S.find(s=>s.id===o.id);if(!n)return;const x=txt(o),y=txt(n),wo=W(x),wn=W(y);tot[0]+=wo;tot[1]+=wn;
 if(V||wn>wo)console.log('  '+o.id.padEnd(18),wo,'>',wn,wo?Math.round(100-100*wn/wo)+'%':'');
 for(const k of Object.keys(o))if(!F.includes(k)&&!['h'].includes(k)&&JSON.stringify(o[k])!==JSON.stringify(n[k]))say(o.id,'field '+k+' changed, only '+F.join('/')+'/h may');
 for(const [nm,re,g] of [['figure link',/data-ln="([^"]+)"/g,1],['term',/data-t="([^"]+)"/g,1],['code',/<code[^>]*>([^<]+)<\/code>/g,1]]){const l=set(x,re,g).filter(v=>!set(y,re,g).includes(v));if(l.length)say(o.id,nm+' lost: '+l.join(' | '))}
 const nr=/\d[\d,.]*\d|\d/g,L=set(T(x),nr).filter(v=>!set(T(y),nr).includes(v));if(L.length)console.log('  LOOK '+o.id+': numbers gone: '+L.join(' ')+(set(T(x),nr).length>0?'':''));
 const bo=set(x,/<b>(.*?)<\/b>/g,1).filter(v=>!T(y).toLowerCase().includes(T(v).toLowerCase()));if(bo.length)console.log('  LOOK '+o.id+': bold phrase reworded: '+bo.map(T).join(' | '));
 if(/\u2014|\u2013/.test(y))say(o.id,'em or en dash');
});
console.log(c,'words',tot[0],'>',tot[1],'cut',Math.round(100-100*tot[1]/tot[0])+'%',bad?bad+' TO FIX':'gate ok');
