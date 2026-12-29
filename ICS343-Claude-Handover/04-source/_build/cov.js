const fs=require('fs'),vm=require('vm');
for(const ch of ['ch7','ch8','ch3a','ch3b','ch4','ch6','ch2','ch13']){const d='courses/net343/'+ch;const j=JSON.parse(fs.readFileSync(d+'/chapter.json'));const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':any,apply:()=>any,construct:()=>any});
const c={QB:[],S:[],console,U1:any,K:any,use:()=>any,document:any,window:{},module:undefined};vm.createContext(c);
for(const f of j.files){try{vm.runInContext(fs.readFileSync(d+'/'+f,'utf8'),c,{filename:f})}catch(e){if(/questions|bank/.test(f))console.log(ch,f,e.message.slice(0,90))}}
const m=c.QB.filter(q=>q.kind==='mcq');const full=m.filter(q=>q.miss&&Object.keys(q.miss).length>=q.o.length-1),none=m.filter(q=>!q.miss&&!q.whyNot);const sec={};c.QB.forEach(q=>{sec[q.sec]=sec[q.sec]||[0,0];sec[q.sec][0]++;if(q.imp)sec[q.sec][1]++});
console.log(ch,'items',c.QB.length,'mcq',m.length,'full miss',full.length,'none',none.length,'bank none',none.filter(q=>/^Q/.test(q.id)).length,'sections[items,key]',JSON.stringify(sec))}
