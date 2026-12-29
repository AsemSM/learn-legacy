const fs=require('fs'),vm=require('vm');const any=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':any,apply:()=>any,construct:()=>any});
for(const ch of ['ch2','ch13']){const c={QB:[],console,U1:any,K:any,use:()=>any,document:any,window:{}};vm.createContext(c);
for(const f of JSON.parse(fs.readFileSync(`courses/net343/${ch}/chapter.json`)).files){try{vm.runInContext(fs.readFileSync(`courses/net343/${ch}/${f}`,'utf8'),c)}catch(e){}}
for(const q of c.QB)if(q.keyWhy&&/worked|Same form|DS hier|switch fig|first|drawn|4B/.test(q.keyWhy))console.log(q.id,'|',q.keyWhy,'|',q.src,'|',String(q.prompt).replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').slice(0,150))}
