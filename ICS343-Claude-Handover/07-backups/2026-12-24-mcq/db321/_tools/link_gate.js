// every "chX:slide" reference in the course (questions, glossary, tutor, mock) must name a slide that exists
const fs=require('fs'),p=require('path'),R=p.join(__dirname,'..'),C=['ch6','ch7','ch8a','ch8b','ch9a','ch9b','rev'],ids=new Set;
for(const c of C){const S=[];new Function('S','AFTER','QB','window','document',fs.readFileSync(p.join(R,c,'content.js'),'utf8'))(S,{},[],{},{});S.forEach(s=>ids.add(c+':'+s.id))}
let n=0,bad=0;const F=['glossary.json','booklets/mock-1/questions.js','booklets/mock-1/booklet.js'];for(const c of C)for(const f of fs.readdirSync(p.join(R,c)))if(/\.(js|json)$/.test(f)&&f!=='ids.lock.json')F.push(c+'/'+f);
for(const f of F){if(!fs.existsSync(p.join(R,f)))continue;for(const m of fs.readFileSync(p.join(R,f),'utf8').matchAll(/["'](ch[0-9][ab]?|rev)[:/]([a-z][\w-]*)["']/g)){n++;if(!ids.has(m[1]+':'+m[2])){bad++;console.log('BROKEN',f,m[0])}}}
console.log(n+' slide links, '+bad+' broken');process.exit(bad?1:0);
