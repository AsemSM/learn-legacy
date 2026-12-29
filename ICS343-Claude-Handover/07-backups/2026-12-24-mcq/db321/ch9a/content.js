/* ICS 321 Chapter 9A. Slide ids are stable, never rename them. Figures: systems/db-tx, set up in widgets.js. */
var LESSON={name:'Transactions and locks',
  sections:['Start','Transactions and ACID','Three wrong reads','Schedules','Levels and recovery','Locks','Deadlock and snapshots'],
  keyPoints:[
   'A transaction is completed as a whole or not at all: commit saves it, rollback undoes it.',
   'Atomic: all or nothing. Consistent: rules hold. Isolated: as if alone. Durable: survives failures.',
   'Dirty: read uncommitted data. Nonrepeatable: the same data read twice, changed in between. Phantom: a row appears or disappears.',
   'Two operations conflict when they are in different transactions, use the same data, and at least one writes.',
   'Serializable means equivalent to some serial order. Strict means no access to uncommitted data.',
   'Two-phase locking prevents conflicts by waiting and can deadlock. Snapshot isolation never waits, but may restart.'],
  reading:'Chapter 9 of the course zyBook, sections 9.1 to 9.3'};
function ch9a_l(h,k){return '<span class="lk" data-ln="'+k+'">'+h+'</span>'}
function ch9a_t(h,t){return '<span class="tm" data-t="'+(t||h)+'">'+h+'</span>'}
function ch9a_p(){return [].map.call(arguments,function(x){return '<p>'+x+'</p>'}).join('')}
function ch9a_f(id){return '<div class="ch9a-fig" id="ch9a-'+id+'"></div>'}
S.push(
{id:'start',s:0,t:'ICS 321 · Chapter 9A',h:'All or nothing',hero:true,
 nostop:true,
 idea:'<ul class="d-l"><li>A '+ch9a_t('transaction')+' is completed or rejected <b>as a whole</b>.</li>'+
  '<li>'+ch9a_t('Commit','commit')+' saves the results.</li>'+
  '<li>'+ch9a_t('Rollback','rollback')+' puts the old values back.</li>'+
  '<li><b>After a commit, no rollback is possible.</b></li></ul>',
 b:ch9a_f('start'),after:'ch9a_start'},

{id:'acid',s:1,t:'Transactions and ACID',h:'ACID',
 nostop:true,
 idea:'<table class="d-t"><tr><th>Promise</th><th>Means</th><th>Mainly kept by</th></tr>'+
  '<tr><td><b>Atomic</b></td><td>all or nothing</td><td>recovery</td></tr>'+
  '<tr><td><b>Consistent</b></td><td>rules hold at the commit</td><td>both</td></tr>'+
  '<tr><td><b>Isolated</b></td><td>as if it ran alone</td><td>concurrency</td></tr>'+
  '<tr><td><b>Durable</b></td><td>never lost after the commit</td><td>recovery</td></tr></table><ul class="d-l"><li>'+ch9a_t('Concurrency system','concurrency system')+': transactions at the same time. '+ch9a_t('Recovery system','recovery system')+': failures.</li>'+
  '<li>An '+ch9a_t('action')+' also touches things outside, such as an email, so it <b>may break ACID</b>.</li></ul>',
 b:ch9a_f('acid'),after:'ch9a_acid'},

{id:'levels',s:2,t:'Three wrong reads',h:'Three wrong reads, four levels',
 nostop:true,
 idea:'<ul class="d-l"><li>'+ch9a_t('Dirty','dirty read')+': reads <b>uncommitted</b> data.</li>'+
  '<li>'+ch9a_t('Nonrepeatable','nonrepeatable read')+': same data read twice, <b>its value changed</b>.</li>'+
  '<li>'+ch9a_t('Phantom','phantom read')+': <b>a row</b> enters or leaves the set.</li></ul><table class="d-t"><tr><th>'+ch9a_t('Level','isolation level')+' allows</th><th>Dirty</th><th>Nonrep.</th><th>Phantom</th></tr>'+
  '<tr><td>SERIALIZABLE</td><td>no</td><td>no</td><td>no</td></tr>'+
  '<tr><td>REPEATABLE READ</td><td>no</td><td>no</td><td><b>yes</b></td></tr>'+
  '<tr><td>READ COMMITTED</td><td>no</td><td><b>yes</b></td><td><b>yes</b></td></tr>'+
  '<tr><td>READ UNCOMMITTED</td><td><b>yes</b></td><td><b>yes</b></td><td><b>yes</b></td></tr></table>',
 b:ch9a_f('phantom'),after:'ch9a_phantom'},

{id:'serializable',s:3,t:'Schedules',h:'Schedules',
 nostop:true,
 idea:'<table class="d-t"><tr><td>'+ch9a_t('Conflict','conflict')+'</td><td>different transactions, same data, <b>at least one write</b></td></tr>'+
  '<tr><td>'+ch9a_t('Equivalent','equivalent schedules')+'</td><td>all conflicts in the same order, so the same result</td></tr>'+
  '<tr><td>'+ch9a_t('Serial','serial schedule')+'</td><td>one transaction after the other</td></tr>'+
  '<tr><td>'+ch9a_t('Serializable','serializable schedule')+'</td><td>mixed, but <b>equivalent to a serial one</b></td></tr></table><ul class="d-l"><li>One conflict puts T1 first and another puts T2 first: <b>not serializable</b>.</li></ul>',
 b:ch9a_f('serializable'),after:'ch9a_serializable'},

{id:'recoverable',s:4,t:'Levels and recovery',h:'T2 read uncommitted data, and T1 rolls back',
 nostop:true,
 idea:'<table class="d-t"><tr><td>'+ch9a_t('Cascading','cascading schedule')+'</td><td>T2 still running: it <b>rolls back too</b></td></tr>'+
  '<tr><td>'+ch9a_t('Nonrecoverable','nonrecoverable schedule')+'</td><td>T2 <b>already committed</b>: the wrong result stays</td></tr>'+
  '<tr><td>'+ch9a_t('Strict','strict schedule')+'</td><td>T2 <b>could not touch</b> the data at all</td></tr></table><ul class="d-l"><li>Serializable is about the <b>result</b>, strict is about <b>rollback</b>. One can hold without the other.</li></ul>',
 b:ch9a_f('recoverable'),after:'ch9a_recoverable'},

{id:'two-phase',s:5,t:'Locks',h:'Locks',
 nostop:true,
 idea:'<ul class="d-l"><li>'+ch9a_t('Shared','shared lock')+' + shared: allowed. '+ch9a_t('Exclusive','exclusive lock')+' + anything: <b>wait</b>.</li>'+
  '<li>Larger '+ch9a_t('lock scope')+': fewer locks, more waiting.</li>'+
  '<li>'+ch9a_t('Two-phase locking','two-phase locking')+': <b>expand</b> (only take), then <b>contract</b> (only release). Always serializable.</li></ul><table class="d-t"><tr><th>Kind</th><th>Keeps to the end</th><th>Cascading</th></tr>'+
  '<tr><td><b>Basic</b></td><td>nothing required</td><td>possible</td></tr>'+
  '<tr><td><b>'+ch9a_t('Strict','strict two-phase locking')+'</b></td><td><b>exclusive</b> locks</td><td>no</td></tr>'+
  '<tr><td><b>'+ch9a_t('Rigorous','Rigorous two-phase locking')+'</b></td><td><b>all</b> locks, longest waits</td><td>no</td></tr></table>',
 b:ch9a_f('strict'),after:'ch9a_strict'},
{id:'deadlock-cures',s:6,t:'Deadlock and snapshots',h:'Deadlock',
 nostop:true,
 idea:'<ul class="d-l"><li>'+ch9a_t('Deadlock','deadlock')+' = <b>a cycle of waiting</b>. <b>One</b> rollback breaks it. Possible even at SERIALIZABLE.</li></ul><table class="d-t"><tr><td>Prevent</td><td><b>Aggressive locking</b>: all locks at the start</td></tr>'+
  '<tr><td>Prevent</td><td><b>Data ordering</b>: everybody locks in the same order</td></tr>'+
  '<tr><td>Repair</td><td><b>Timeout</b>: may hit one that was only slow</td></tr>'+
  '<tr><td>Repair</td><td><b>Cycle detection</b>: delays the fewest</td></tr></table>',
 b:ch9a_f('deadlock'),after:'ch9a_deadlock'},

{id:'snapshot',s:6,t:'Deadlock and snapshots',h:'Snapshot isolation',
 nostop:true,
 idea:'<ul class="d-l"><li>Private copy, <b>no locks, no waiting</b> ('+ch9a_t('optimistic','optimistic technique')+').</li>'+
  '<li>Take the '+ch9a_t('snapshot','snapshot isolation')+', work on it, check for conflicts, then commit or <b>restart</b>.</li>'+
  '<li>It checks only whether both <b>wrote the same data</b>, so the result <b>may not be serializable</b>.</li>'+
  '<li>Good for many reads and few updates.</li></ul>',
 b:ch9a_f('snapshot'),after:'ch9a_snapshot'},

{id:'finish',s:6,t:'Finish',finish:true}
);
