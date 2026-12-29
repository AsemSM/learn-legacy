// Bundles keys.jsx for the browser and runs it in Chromium; prints the console (the practice-key log).
const {chromium}=require('playwright-core');const {execSync}=require('child_process');const fs=require('fs');
execSync('npx esbuild keys.jsx --bundle --platform=browser --outfile=keys.out.js --log-level=error --define:process.env.NODE_ENV=\\"development\\"',{stdio:'inherit'});
(async()=>{const br=await chromium.launch({executablePath:process.env.LOCALAPPDATA+'/ms-playwright/chromium-1259/chrome-win64/chrome.exe'});const p=await br.newPage();
let done;const fin=new Promise(r=>done=r);
p.on('console',m=>{const t=m.text();if(t==='DONE')done();else console.log((m.type()==='error'?'[console.error] ':'')+t.slice(0,220))});p.on('pageerror',e=>console.log('PAGEERROR',e.message.slice(0,150)));
await p.setContent('<div id="root"></div>');await p.addScriptTag({content:fs.readFileSync('keys.out.js','utf8')});
await Promise.race([fin,new Promise(r=>setTimeout(r,30000))]);await br.close()})();
