/* test-logic: Logic coverage engine, figures and code trace kit (software testing). Packed by tools/build.py inside U1.system('test-logic', meta, function(K){ ... }) before the chapters
   of every course that lists 'test-logic' in course.json "systems". In scope: K, esc, plain, and API (undefined until you set it).
   Contract (docs/PLATFORM-PLAN.md, "Systems contract"):
   - API: what chapters get from use('test-logic'). Ops take one object and return a plain object; validate and throw Error.
   - Question kinds: K.kind(name, {label, render(w,q,r,done,H), answerText(q,v,H)?, keyText(q,H)?}). render works like a
     built-in kind in design/qbank.js: w is the work box, q the item, r the saved record, done('ok'|'half'|'no', extraHTML),
     H = {esc, plain, save}. Every kind registered here must be listed in system.json "registers.kinds", and the list
     must match exactly (the build fails otherwise). See systems/net-stp/ports.js for a full kind.
       K.kind('logic',{label:'...',render:function(w,q,r,done,H){ ... },answerText:function(q,v,H){return '...'},keyText:function(q,H){return '...'}});
   - CSS classes start with 'test-logic-'. No globals, no localStorage, works at 390 px.
   This file runs last (system.json "files" order): engine.js, trace.js, twins.js, css.js, figures.js, panel.js, main.js.
   The API is documented in README.md; the Practice agent codes against these names, so keep them. */
API={
  /* engine (pure) */
  parse:TL_ENGINE.parse,clauses:TL_ENGINE.clauses,show:TL_ENGINE.show,table:TL_ENGINE.table,det:TL_ENGINE.det,
  pairs:TL_ENGINE.pairs,pairCheck:TL_ENGINE.pairCheck,criteria:TL_ENGINE.criteria,equiv:TL_ENGINE.equiv,
  parseRows:TL_ENGINE.parseRows,samePairs:TL_ENGINE.samePairs,evalClauses:TL_ENGINE.evalClauses,SYM:TL_ENGINE.SYM,
  /* figures */
  truthTable:TL_FIG.truthTable,comparator:TL_FIG.comparator,pairMatrix:TL_FIG.pairMatrix,flip:TL_FIG.flip,xorStepper:TL_FIG.xorStepper,
  /* trace kit */
  trace:{define:TL_TRACE.define,run:TL_TRACE.run,check:TL_TRACE.check,parseInputs:TL_TRACE.parseInputs,panel:TL_PANEL.panel},
  twins:TL_TWINS
};
