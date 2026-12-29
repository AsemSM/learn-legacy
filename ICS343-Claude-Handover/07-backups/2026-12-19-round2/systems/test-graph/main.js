/* test-graph: Graph coverage engine and figures (software testing). Packed by tools/build.py inside U1.system('test-graph', meta, function(K){ ... }) before the chapters
   of every course that lists 'test-graph' in course.json "systems". In scope: K, esc, plain, and API (undefined until you set it).
   Contract (docs/PLATFORM-PLAN.md, "Systems contract"):
   - API: what chapters get from use('test-graph'). Ops take one object and return a plain object; validate and throw Error.
   - Question kinds: K.kind(name, {label, render(w,q,r,done,H), answerText(q,v,H)?, keyText(q,H)?}). render works like a
     built-in kind in design/qbank.js: w is the work box, q the item, r the saved record, done('ok'|'half'|'no', extraHTML),
     H = {esc, plain, save}. Every kind registered here must be listed in system.json "registers.kinds", and the list
     must match exactly (the build fails otherwise). See systems/net-stp/ports.js for a full kind.
       K.kind('graph',{label:'...',render:function(w,q,r,done,H){ ... },answerText:function(q,v,H){return '...'},keyText:function(q,H){return '...'}});
   - CSS classes start with 'test-graph-'. No globals, no localStorage, works at 390 px.
   Not built yet: calc ops, slide widgets beyond use(), tutor reply visuals and CSS hooks for systems. */
/* engine.js defines TGE (pure engine), figures.js defines TGF (SVG figures on the figure kit). README.md documents the API. */
API={};
Object.keys(TGE).forEach(function(k){if(k!=='_')API[k]=TGE[k]});
Object.keys(TGF).forEach(function(k){API[k]=TGF[k]});
