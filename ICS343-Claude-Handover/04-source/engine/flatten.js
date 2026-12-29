/* ===== flatten =====
   Turns the registered chapters into the one set of globals qbank.js and tutor2.js already understand:
   S       copies of every slide, in course order, with ch, id, gid ('ch4:frame-format'), ls (section in its chapter),
           s (global section index) and after namespaced ('ch4:mac'); s._o is the chapter's own slide object
   LESSON  key u1:<course>, sections flattened in course order (plain names; qbank groups them under their chapter),
           chapters, and getters (name, crumb, keyPoints, reading) that answer for the current chapter
   AFTER, WIDGET_NOTE  merged, keys namespaced 'ch4:mac' (each hook is called with the chapter's own slide object)
   QB      every chapter's book questions, sec moved by the chapter's section offset; QB_INFO for the course
   CH / CHI  chapter records in course order / by id. CALC_NS feeds the calc tool (engine/calc.js). */
var CH_FAILED=[],CH=[],CHI={},S=[],AFTER={},WIDGET_NOTE={},QB=[],QB_INFO,LESSON,CALC_NS={},SECCH=[],SECLOC=[];
(function(){
  var secs=[];
  COURSE.chapters.forEach(function(id){var r=U1.chapters[id];if(!r||!r.pkg){if(r&&r.error)CH_FAILED.push(id+': '+r.error);return}
    var p=r.pkg,m=r.meta||{},L=p.LESSON||{},n=CH.length;
    var c={id:id,idx:n,num:m.num,short:m.short||L.name,title:m.title||L.name,name:L.name||m.title,sec0:secs.length,secNames:(L.sections||[]).slice(),
      keyPoints:L.keyPoints||[],reading:L.reading||'',arSummary:L.arSummary||'',scope:p.SCOPE||'',tutor:m.tutor||{},ids:m.ids||[],legacy:m.legacy||null,
      practiceSecs:m.practiceSecs||[],teach:m.teach||null,qbInfo:p.QB_INFO||{},notes:p.NOTES||{},ops:p.OPS||{},opdoc:p.OPDOC||{},first:S.length,last:-1};
    c.secNames.forEach(function(nm,ls){secs.push(nm);SECCH.push(id);SECLOC.push(ls)});
    var taken={};
    (p.S||[]).forEach(function(s0,k){var s={};for(var f in s0)s[f]=s0[f];
      s._o=s0;s.ch=id;s.ls=s0.s;s.s=s0.s+c.sec0;
      var sid=c.ids[k]||('slide-'+(k+1));while(taken[sid])sid+='-x';taken[sid]=1;s.id=sid;s.gid=id+':'+sid;
      if(s0.after)s.after=id+':'+s0.after;if(s0.qafter)s.qafter=id+':'+s0.qafter;
      S.push(s)});
    c.last=S.length-1;
    Object.keys(p.AFTER||{}).forEach(function(h){var f=p.AFTER[h];AFTER[id+':'+h]=function(s){return f.call(this,s&&s._o?s._o:s)}});
    Object.keys(c.notes).forEach(function(h){WIDGET_NOTE[id+':'+h]=c.notes[h]});
    (p.QB||[]).forEach(function(q0){var q={};for(var f in q0)q[f]=q0[f];q.sec=q0.sec+c.sec0;q.ch=id;QB.push(q)});
    var fn={},docs={};Object.keys(c.ops).forEach(function(k){if(typeof c.ops[k]==='function'){fn[k]=c.ops[k];docs[k]=c.opdoc[k]||c.ops[k].doc||''}});
    CALC_NS[id]={title:c.title,topics:c.tutor.calcTopics||'',kind:'chapter',ops:docs,fn:fn};
    CH.push(c);CHI[id]=c});
  if(!CH.length)throw new Error('No chapter loaded. '+CH_FAILED.join(' | '));
  function cur(){return curCh()}
  LESSON={key:COURSE.key,sections:secs,chapters:CH,
    get crumb(){return COURSE.code+' · Ch '+cur().num},get name(){return cur().name},get keyPoints(){return cur().keyPoints},
    get reading(){return cur().reading},get arSummary(){return cur().arSummary}};
  QB_INFO={title:'Book questions',chapter:COURSE.code,skipped:CH.filter(function(c){return c.qbInfo.skipped}).map(function(c){return 'Chapter '+c.num+': '+c.qbInfo.skipped}).join(' ')};
})();
function curCh(){var k=(typeof i==='number'&&S[i])?i:0;return CHI[S[k]&&S[k].ch]||CH[0]}
function chOfSec(si){return CHI[SECCH[si]]}
