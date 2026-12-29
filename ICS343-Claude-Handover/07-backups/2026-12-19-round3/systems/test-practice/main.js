/* test-practice: Problem sets, sketch pad and answer kinds (software testing). Packed by tools/build.py inside U1.system('test-practice', meta, function(K){ ... }) before the chapters
   of every course that lists 'test-practice' in course.json "systems". In scope: K, esc, plain, and API (undefined until you set it).
   Contract (docs/PLATFORM-PLAN.md, "Systems contract"):
   - API: what chapters get from use('test-practice'). Ops take one object and return a plain object; validate and throw Error.
   - Question kinds: K.kind(name, {label, render(w,q,r,done,H), answerText(q,v,H)?, keyText(q,H)?}). render works like a
     built-in kind in design/qbank.js: w is the work box, q the item, r the saved record, done('ok'|'half'|'no', extraHTML),
     H = {esc, plain, save}. Every kind registered here must be listed in system.json "registers.kinds", and the list
     must match exactly (the build fails otherwise). See systems/net-stp/ports.js for a full kind.
       K.kind('practice',{label:'...',render:function(w,q,r,done,H){ ... },answerText:function(q,v,H){return '...'},keyText:function(q,H){return '...'}});
   - CSS classes start with 'test-practice-'. No globals, no localStorage, works at 390 px.
   Not built yet: calc ops, slide widgets beyond use(), tutor reply visuals and CSS hooks for systems. */
/* What chapters and the Practice shell get from use('test-practice'). qbank.js calls booklet(fig, opts) for a set whose
   BOOKLET.booklet has system:'test-practice'. The rest lets a chapter reuse the pad, the figure and the checkers on a slide. */
API={
 booklet:function(fig,o){return tpBooklet(fig,o||{})},
 figure:function(host,G,o){tpCss();tpFigure(host,G,o||{})},
 pad:function(host,o){tpCss();return tpPad(host,o||{})},
 compare:function(key,ans,o){return tpCompare(key,ans,o||{})},
 parsePaths:tpParsePaths,parseEdges:tpEdgeText,primes:function(G){return tpPrimes(tpGraph(G))},
 satisfies:function(G,tests,crit,o){return tpSatisfies(tpGraph(G),tests,crit,o)},
 frame:function(w,q,r,done,H,spec){return tpFrame(w,q,r,done,H,spec)}, /* other systems' kinds run in the same part frame (net-practice, 2026-12-19) */
 pred:tpPred,equiv:tpEquiv,pairs:tpPairs
};
