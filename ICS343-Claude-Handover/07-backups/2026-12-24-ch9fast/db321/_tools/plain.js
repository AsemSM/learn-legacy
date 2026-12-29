/* node courses/db321/_tools/plain.js ch6 > _build/cold/ch6.txt : teaching slides as text, figures described by their tutor note. Checks are left out unless a second argument is given. */
const fs=require('fs'),ch=process.argv[2],d='courses/db321/'+ch+'/';
const S=[],AFTER={},QB=[];let W={};
new Function('S','AFTER','QB',fs.readFileSync(d+'content.js','utf8'))(S,AFTER,QB);
W=new Function(fs.readFileSync(d+'tutor.js','utf8')+';return WIDGET_NOTE')();
const t=x=>String(x||'').replace(/<div class="[^"]*fig"[^>]*><\/div>/g,'').replace(/<li[^>]*>/g,'\n- ').replace(/<\/(p|tr|h4)>/g,'\n').replace(/<\/t[dh]>/g,' | ').replace(/<[^>]+>/g,'').trim();
S.forEach((s,i)=>{if(s.finish)return;if(s.q&&!process.argv[3])return;console.log('## '+s.id+' | '+s.h+'\n'+t(s.idea)+'\n'+t(s.b)+'\n[Figure on the right: '+(W[s.after]||'none')+']\n[Remember: '+t(s.key)+']\n'+(s.q?'Q: '+s.q+'\n'+s.o.map((o,k)=>k+') '+o).join('\n')+'\n':''))});
