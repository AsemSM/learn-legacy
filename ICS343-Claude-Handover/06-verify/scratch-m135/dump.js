const load=require('./load.js');const n=process.argv[2];const r=load(n);
const P=h=>String(h||'').replace(/<svg[\s\S]*?<\/svg>/g,m=>'[svg: '+m.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim().slice(0,600)+']').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim();
r.S.forEach((s,i)=>{if(s.q)return;console.log('\n### S'+i,s.t,'|',s.h||'');for(const k of ['idea','b','ex','key']){if(s[k])console.log(' ['+k+']',P(typeof s[k]==='string'?s[k]:JSON.stringify(s[k])))}
 if(s.steps)s.steps.forEach((st,j)=>{let sh='';try{sh=typeof st.show==='function'?st.show():(st.show||st.h||'')}catch(e){sh='ERR'+e.message}console.log('  step'+j,P(st.why||st.t||''),'| SHOW:',P(sh).slice(0,500))})});
