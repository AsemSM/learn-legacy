/* ===== tutor config for tutor2.js (which reads TUTOR_SYS, WIDGET_NOTE and CALC) =====
   TUTOR_SYS is rebuilt for the current chapter on every render (engine render() calls tutorSysFor): course persona from
   courses/<course>/tutor.md, the chapter's focus, its scope and its numbers rule. tutor2.js adds FMT and the context.
   WIDGET_NOTE is the merged map from flatten.js. CALC is one tool over every chapter's ops (engine/calc.js); its description
   is built when the tutor asks for the tools, for the chapter the student is in, and always fits 1000 bytes UTF-8. */
function tutorSysFor(c){var t=c.tutor||{};
  return (COURSE.persona||('You are the tutor inside an interactive course for '+COURSE.code+'.'))+'\n'+
    'CHAPTER: '+(t.focus||('Chapter '+c.num+': '+c.title+'.'))+'\n'+
    (c.scope?'SCOPE: '+c.scope+' If something goes beyond the slides, say so in one line.\n':'')+
    'NUMBERS: '+(t.numbers||'every computed number must come from the calc tool when it is available. Never do arithmetic in your head.')+'\n'}
var TUTOR_SYS=tutorSysFor(curCh());
var CALC={name:'calc',label:'calculator',
  get description(){return calcDescription(COURSE.code,curCh().id,CALC_NS)},
  run:function(op,args){return calcRun(op,args,curCh().id,CALC_NS)}};
