/* ===== migrate: progress from the three old decks =====
   The old decks kept progress by slide index under ics343-ch3-datalink-v1, ics343-ch4-lans-v1, ics343-ch6-devices-vlans-v1
   (+ :seen :ans :first :late :marked :pos :qb :qbnav :tutor2 :rail :kbd :ar). Each chapter carries legacy = {key, ids, oh, a}
   from its ids.lock.json: the old slide order (snapshot of the live decks) mapped to today's slide ids.
   Per chapter, inside try/catch, once (u1:meta.migrated[oldKey]):
     seen / marked   carried if the slide still exists
     ans / first / late   only if it is still a check with the same options hash and answer, else the slide is marked seen
     pos      becomes u1:<course>:<ch>:pos (and the course position if there is none yet)
     qb       records copied into u1:<course>:qb (records already there win); qbnav dropped
     tutor2   threads rekeyed: '12' -> 'ch4:<slide id>', 'chapter' -> 'ch4:chapter', 'q:P4-5' kept; notes get ch
   meta.migrated is written last. Old keys are never deleted.
   Runs after flatten and before qbank.js and tutor2.js read their keys. */
var MIGRATE={ran:[],errors:[]};
function u1Hash(s){var x=0;Array.from(String(s)).forEach(function(c){x=(x*31+c.charCodeAt(0))|0});return (x>>>0).toString(16)}
function u1Migrate(force){
  var CK=COURSE.key,meta=DB.getJ('u1:meta',{})||{};meta.schema=1;meta.migrated=meta.migrated||{};
  var latest={},touched=false;
  CH.forEach(function(c){var L=c.legacy;if(!L||!L.key)return;var old=L.key;
    if(meta.migrated[old]&&!force)return;
    var has=DB.keys(old+':').length>0;if(!has)return;
    try{
      var cur={};S.forEach(function(s){if(s.ch===c.id)cur[s.id]=s});
      (c.practiceSecs||[]).forEach(function(ls){cur['practice-s'+ls]={id:'practice-s'+ls,practice:1}});
      function idOf(k){k=+k;return (k>=0&&k<L.ids.length)?L.ids[k]:null}
      function live(k){var id=idOf(k);return id&&cur[id]?id:null}
      var P=CK+':'+c.id+':';
      var seen=DB.getJ(P+'seen',{})||{},marked=DB.getJ(P+'marked',{})||{},ans=DB.getJ(P+'ans',{})||{},first=DB.getJ(P+'first',{})||{},late=DB.getJ(P+'late',{})||{};
      var o=DB.getJ(old+':seen',{})||{};Object.keys(o).forEach(function(k){var id=live(k);if(id)seen[id]=1});
      o=DB.getJ(old+':marked',{})||{};Object.keys(o).forEach(function(k){var id=live(k);if(id&&!(id in marked))marked[id]=1});
      var oa=DB.getJ(old+':ans',{})||{},of=DB.getJ(old+':first',{})||{},ol=DB.getJ(old+':late',{})||{};
      Object.keys(oa).concat(Object.keys(of)).forEach(function(k){var id=live(k);if(!id)return;var s=cur[id];
        var same=s.q&&s.o&&L.oh[+k]&&u1Hash(s.o.join('|'))===L.oh[+k]&&(L.a[+k]==null||L.a[+k]===s.a);
        if(same){if(k in oa&&!(id in ans))ans[id]=oa[k];if(k in of&&!(id in first))first[id]=of[k];if(ol[k]&&!(id in late))late[id]=1}
        seen[id]=1});
      DB.setJ(P+'seen',seen);DB.setJ(P+'marked',marked);DB.setJ(P+'ans',ans);DB.setJ(P+'first',first);DB.setJ(P+'late',late);
      var op=DB.getJ(old+':pos',null);
      if(typeof op==='number'&&op>0&&DB.get(P+'pos')===null){var pid=null;for(var k=op;k>=0&&!pid;k--)pid=live(k);if(pid)DB.setJ(P+'pos',pid)}
      var t0=0;
      var oq=DB.getJ(old+':qb',null);if(oq&&typeof oq==='object'){var nq=DB.getJ(CK+':qb',{})||{};Object.keys(oq).forEach(function(id){if(!(id in nq))nq[id]=oq[id];t0=Math.max(t0,+(oq[id]&&oq[id].t)||0)});DB.setJ(CK+':qb',nq)}
      var ot=DB.getJ(old+':tutor2',null);
      if(ot&&typeof ot==='object'){var nt=DB.getJ(CK+':tutor2',{})||{};nt.threads=nt.threads||{};nt.hint=nt.hint||{};nt.notes=nt.notes||[];
        function rk(k){k=String(k);if(/^q:/.test(k))return k;if(k==='chapter')return c.id+':chapter';if(/^\d+$/.test(k)){var id=idOf(k);return id?c.id+':'+id:null}return null}
        Object.keys(ot.threads||{}).forEach(function(k){var n=rk(k);if(n&&!(n in nt.threads)){nt.threads[n]=ot.threads[k];t0=Math.max(t0,+(ot.threads[k]&&ot.threads[k].t)||0)}});
        Object.keys(ot.hint||{}).forEach(function(k){var n=rk(k);if(n&&!(n in nt.hint))nt.hint[n]=ot.hint[k]});
        var have={};nt.notes.forEach(function(x){have[x.x+'|'+x.t]=1});
        (ot.notes||[]).forEach(function(x){if(have[x.x+'|'+x.t])return;var y={};for(var f in x)y[f]=x[f];y.ch=c.id;if(y.from!=null)y.from=rk(y.from)||String(y.from);nt.notes.push(y)});
        nt.notes.sort(function(a,b){return (a.t||0)-(b.t||0)});
        DB.setJ(CK+':tutor2',nt)}
      var prefs=DB.getJ('u1:prefs',{})||{};['rail','kbd','ar'].forEach(function(k){if(!(k in prefs)){var v=DB.getJ(old+':'+k,null);if(v!==null)prefs[k]=v}});DB.setJ('u1:prefs',prefs);
      latest[c.id]={t:t0,pos:DB.getJ(P+'pos',null)};
      meta.migrated[old]=new Date().toISOString().slice(0,10);touched=true;MIGRATE.ran.push(c.id);
    }catch(e){MIGRATE.errors.push(c.id+': '+(e&&e.message||e));try{console.warn('U1 migrate',c.id,e)}catch(x){}}
  });
  /* course position: the migrated chapter used most recently (book questions and tutor carry times), else the last one with a position */
  if(touched&&!DB.getJ(CK+':pos',null)){var best=null;CH.forEach(function(c){var x=latest[c.id];if(!x||!x.pos)return;if(!best||x.t>=best.t)best={t:x.t,ch:c.id,id:x.pos}});
    if(best)DB.setJ(CK+':pos',{ch:best.ch,id:best.id,mode:'learn'})}
  if(touched)DB.setJ('u1:meta',meta);
}
try{u1Migrate(false)}catch(e){MIGRATE.errors.push(String(e))}
/* old tutor-saved notes -> u1:<course>:notes-old (read only, shown as "From the tutor (old)" by design/notes.js).
   They were the tutor's words, so they never enter his notebook or Test me. Merged on every load (deduplicated by text and
   time), so lines that arrive later (an old deck migrated above, Paste progress) follow; the tutor2 record is left as it is. */
function u1MigrateNotes(){var CK=COURSE.key,t=DB.getJ(CK+':tutor2',null),src=t&&Array.isArray(t.notes)?t.notes:[];if(!src.length)return 0;
  var old=DB.getJ(CK+':notes-old',[]);if(!Array.isArray(old))old=[];var have={},n=0;old.forEach(function(x){have[x.x+'|'+x.t]=1});
  src.forEach(function(x){if(!x||typeof x.x!=='string'||!x.x.trim()||have[x.x+'|'+x.t])return;var f=x.from!=null?String(x.from):'',ch=x.ch||((/^([a-z][a-z0-9]*):/.exec(f)||[])[1])||'';
    old.push({x:x.x,t:x.t||0,from:f,ch:ch});have[x.x+'|'+x.t]=1;n++});
  if(n){old.sort(function(a,b){return (a.t||0)-(b.t||0)});DB.setJ(CK+':notes-old',old);var meta=DB.getJ('u1:meta',{})||{};meta.migrated=meta.migrated||{};if(!meta.migrated['notes-old'])meta.migrated['notes-old']=new Date().toISOString().slice(0,10);DB.setJ('u1:meta',meta)}
  return n}
try{MIGRATE.notesOld=u1MigrateNotes()}catch(e){MIGRATE.errors.push('notes-old: '+String(e))}

/* Copy my progress / Paste progress: for when the old decks lived in other artifacts and their localStorage is not shared.
   The export holds every u1: key plus the old deck keys; pasting writes keys that are missing, merges objects (what is here wins),
   and runs the migration again for any old deck key it brought in. */
function u1Export(){var o={},olds=CH.map(function(c){return c.legacy&&c.legacy.key}).filter(Boolean);
  DB.keys().forEach(function(k){if(k.indexOf('u1:')===0||olds.some(function(p){return k.indexOf(p+':')===0}))o[k]=DB.get(k)});
  return JSON.stringify({format:'u1-progress',v:1,course:COURSE.id,at:new Date().toISOString(),data:o})}
function u1Import(text){var d=JSON.parse(text);if(!d||d.format!=='u1-progress'||typeof d.data!=='object')throw new Error('That is not a progress export from this course.');
  var n=0,meta=DB.getJ('u1:meta',{})||{};meta.migrated=meta.migrated||{};var again=false;
  Object.keys(d.data).forEach(function(k){var v=d.data[k];if(typeof v!=='string')return;if(k==='u1:meta')return;
    var here=DB.get(k);
    if(here===null){DB.set(k,v);n++}
    else{var a,b;try{a=JSON.parse(here);b=JSON.parse(v)}catch(e){return}
      if(a&&b&&typeof a==='object'&&typeof b==='object'&&!Array.isArray(a)){var m={};Object.keys(b).forEach(function(x){m[x]=b[x]});Object.keys(a).forEach(function(x){m[x]=a[x]});DB.setJ(k,m);n++}}
    CH.forEach(function(c){if(c.legacy&&k.indexOf(c.legacy.key+':')===0){delete meta.migrated[c.legacy.key];again=true}})});
  DB.setJ('u1:meta',meta);if(again)u1Migrate(false);return n}
