const fs=require('fs'),path=require('path');
const html=fs.readFileSync(process.argv[2],'utf8');
const out=[];
const re=/id:\s*'([^']+)'[^{}]*?src:\s*((?:'[^']*'|"[^"]*"|[A-Za-z0-9_]+)(?:\s*\+\s*(?:'[^']*'|"[^"]*"|[A-Za-z0-9_]+))*)/g;
let m;while((m=re.exec(html))){out.push([m[1],m[2].replace(/\s*\+\s*/g,' + ')])}
console.log(JSON.stringify(out));
