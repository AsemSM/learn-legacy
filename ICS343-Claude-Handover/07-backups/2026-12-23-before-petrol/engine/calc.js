/* The tutor's calc tool: one dispatcher over every chapter's (and later every system's) ops, named ns.op.
   NS = {ch4:{title, topics, kind:'chapter'|'system', ops:{name:doc}, fn:{name:function}}}.
   Plain functions with no DOM: tools/build.py also runs calcDescription in node to check the 1000-byte limit. */
function calcBytes(s){return unescape(encodeURIComponent(s)).length}
/* Never trimmed: its size depends only on the course code and the current chapter's title and calcTopics (not on how many
   chapters or ops there are), and tools/build.py fails the build if it is over 1000 bytes. help lists the ops and every namespace. */
function calcDescription(code,cur,NS){
  var names=Object.keys(NS),others=names.filter(function(n){return n!==cur}),x=NS[cur]||{title:cur},nops=Object.keys(x.ops||{}).length;
  return 'Exact calculations for '+code+'. Never do arithmetic yourself. Ops are named ns.op; current chapter is '+cur+', so bare names resolve there first. '+
    'This chapter: '+cur+' ('+x.title+(x.topics?': '+x.topics:'')+'; '+nops+' op'+(nops===1?'':'s')+'). '+
    (others.length?'Other namespaces: '+others.length+' (other chapters, listed by help). ':'')+
    'Call {op:\'help\'} to list this chapter\'s ops and every namespace, {op:\'help\',args:{ns:\''+(others[0]||cur)+'\'}} for another namespace\'s ops, {op:\'help\',args:{find:\'crc\'}} to search all.'}
function calcRun(op,args,cur,NS){
  op=String(op||'').trim();args=args&&typeof args==='object'?args:{};
  var names=Object.keys(NS);
  function call(n,o){return NS[n].fn[o](args)}
  function docs(n){var o={};Object.keys(NS[n].ops).forEach(function(k){o[n+'.'+k]=NS[n].ops[k]||''});return o}
  function hint(){return 'Call {op:\'help\'} for this chapter\'s ops or {op:\'help\',args:{find:\'word\'}} to search every namespace.'}
  if(op==='help'||/\.help$/.test(op)){
    if(args.find!=null&&String(args.find).trim()){var w=String(args.find).toLowerCase().split(/\s+/).filter(Boolean),hit={};
      names.forEach(function(n){Object.keys(NS[n].ops).forEach(function(k){var t=(n+'.'+k+' '+(NS[n].ops[k]||'')+' '+NS[n].title+' '+(NS[n].topics||'')).toLowerCase();
        if(w.every(function(x){return t.indexOf(x)>=0}))hit[n+'.'+k]=NS[n].ops[k]||''})});
      return {find:String(args.find),ops:hit,count:Object.keys(hit).length,note:Object.keys(hit).length?'Call one of these with {op:"ns.op", args:{...}}.':'Nothing matched. Try one word, or {op:"help",args:{ns:"..."}} with one of: '+names.join(', ')}}
    var n=args.ns||(op.indexOf('.')>0?op.split('.')[0]:cur);
    if(!NS[n])return {error:'no namespace '+n,namespaces:names,hint:hint()};
    var all={};names.forEach(function(k){all[k]=NS[k].title+(NS[k].topics?': '+NS[k].topics:'')});
    return {ns:n,title:NS[n].title,current:n===cur,ops:docs(n),namespaces:all,note:'Call {op:"'+n+'.name", args:{...}}. Bare names work for the current chapter ('+cur+').'}}
  var m=/^([a-z][a-z0-9-]*)\.(.+)$/.exec(op);
  if(m&&NS[m[1]]){if(NS[m[1]].fn[m[2]])return call(m[1],m[2]);
    return {error:'unknown op '+op,candidates:Object.keys(NS[m[1]].ops).filter(function(k){return k.indexOf(m[2].slice(0,3))>=0}).map(function(k){return m[1]+'.'+k}),hint:hint()}}
  if(NS[cur]&&NS[cur].fn[op])return call(cur,op);
  var sys=names.filter(function(n){return NS[n].kind==='system'&&NS[n].fn[op]});
  if(sys.length===1)return call(sys[0],op);
  var any=names.filter(function(n){return NS[n].fn[op]});
  if(any.length===1)return call(any[0],op);
  return {error:any.length?'op '+op+' exists in more than one namespace; name it ns.op':'unknown op '+op,
    candidates:any.length?any.map(function(n){return n+'.'+op}):[].concat.apply([],names.map(function(n){return Object.keys(NS[n].ops).filter(function(k){return op&&(k.indexOf(op)>=0||op.indexOf(k)>=0)}).map(function(k){return n+'.'+k})})).slice(0,8),
    hint:hint()}}
