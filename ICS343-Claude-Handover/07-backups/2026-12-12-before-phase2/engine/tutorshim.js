/* ===== tutor shims (Phase 1 only; Phase 2 moves these into tutor2.js) =====
   tutor2.js is used unedited. These reassign a few of its functions so that:
   - a thread belongs to one chapter and survives slides being added: keys are 'ch4:<slide id>', 'ch4:chapter', 'q:P4-5'
   - hints are saved under slide ids too (tutor2 keeps them by slide index while the page is open)
   - saved notes carry the chapter they came from
   - "whole chapter" mode and the student tool's progress cover the current chapter, not the whole course */
tkey=function(){var s=S[i];return tutor.mode==='q'?'q:'+tutor.qid:tutor.mode==='chapter'?s.ch+':chapter':s.gid};
(function(){
  /* hints on disk use slide ids; in memory tutor2 indexes them by slide number */
  var h=tutor.hint||{},m={};Object.keys(h).forEach(function(k){var x=IDX[k];if(x!=null)m[x]=h[k];else m[k]=h[k]});tutor.hint=m;
  var _tSave=tSave;
  tSave=function(){var mem=tutor.hint,disk={};Object.keys(mem).forEach(function(k){if(/^\d+$/.test(k)&&S[+k])disk[S[+k].gid]=mem[k];else disk[k]=mem[k]});
    (tutor.notes||[]).forEach(function(n){if(n.ch)return;var f=String(n.from||''),q=/^q:(.+)$/.exec(f);
      if(q){var it=QB.filter(function(x){return x.id===q[1]})[0];if(it)n.ch=it.ch}else if(/^[a-z][a-z0-9]*:/.test(f))n.ch=f.split(':')[0]});
    tutor.hint=disk;try{_tSave()}finally{tutor.hint=mem}};
})();
progress=function(){var c=curCh(),cks=chChecks(c);
  var by=c.secs.map(function(si){var cs=cks.filter(function(k){return S[k].s===si});var g=cs.filter(function(k){return first[k]===S[k].a}).length,tr=cs.filter(function(k){return k in first}).length;return secName(si)+': '+g+'/'+cs.length+' right first try'+(tr<cs.length?' ('+(cs.length-tr)+' not tried)':'')});
  var miss=cks.filter(function(k){return k in first&&first[k]!==S[k].a}).map(function(k){return 'slide '+(k+1)+': "'+plain(S[k].q)+'"'});
  var qb=qbItems().filter(function(q){return q.ch===c.id}).map(function(q){var r=qbRec(q.id);return q.id+' '+(r.r||'not tried')}).join(', ');
  var idx=chIdx(c),seenN=idx.filter(function(k){return seen[k]}).length;
  return {chapter:'Chapter '+c.num+': '+c.title,slides_seen:seenN+' of '+idx.length,checks_by_section:by,missed_checks:miss.slice(0,8),book_questions:qb}};
(function(){var _context=context;
  context=function(){if(tutor.mode!=='chapter')return _context();
    var c=curCh(),p=progress();
    return 'MODE: whole chapter (Chapter '+c.num+': '+c.title+'), not tied to one slide. The student is on slide '+(i+1)+' ('+plain(title(S[i]))+').\n'+
      'OUTLINE: '+c.secs.map(function(si){var f=-1;for(var k=c.first;k<=c.last;k++)if(S[k].s===si){f=k;break}return secName(si)+' (from slide '+(f+1)+')'}).join('; ')+
      '\nKEY POINTS: '+plain(c.keyPoints.join(' '))+'\nPROGRESS: '+p.checks_by_section.join('; ')+(p.missed_checks.length?'\nMISSED CHECKS: '+p.missed_checks.join(' | '):'')}})();
