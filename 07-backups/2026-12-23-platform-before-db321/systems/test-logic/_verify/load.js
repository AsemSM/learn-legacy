/* loads the pure parts of test-logic (engine, trace kit, twins) for node checks */
const fs=require('fs'),path=require('path');
const D=path.join(__dirname,'..');
function load(files,ret){return new Function(files.map(f=>fs.readFileSync(path.join(D,f),'utf8')).join('\n')+'\nreturn '+ret+';')()}
const E=load(['engine.js'],'TL_ENGINE');
const K=load(['trace.js','twins.js'],'{trace:TL_TRACE,twins:TL_TWINS}');
module.exports={E,trace:K.trace,twins:K.twins,load};
