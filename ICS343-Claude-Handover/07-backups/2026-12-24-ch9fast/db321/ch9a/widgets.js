/* ICS 321 Chapter 9A: figures. Values, verdicts and drawing: systems/db-tx (README there). */
var ch9a_X=K.use('db-tx');
if(!document.getElementById('ch9a-css')){var ch9a_st=document.createElement('style');ch9a_st.id='ch9a-css';ch9a_st.textContent='.ch9a-fig{min-width:0}.ch9a-fig+.ch9a-fig{margin-top:26px;padding-top:24px;border-top:1px solid var(--fk-hair)}';document.head.appendChild(ch9a_st)}
function ch9a_go(id,kind,o,quiz){return function(){var h=document.getElementById('ch9a-'+id);if(h)ch9a_X.figure(h,Object.assign({kind:kind,quiz:!!quiz},o||{}))}}
/* the transfer of 100 dollars */
var ch9a_bank={table:{name:'Account',cols:['AccountID','AccountName','BalanceAmount'],pk:['AccountID'],right:['BalanceAmount'],rows:[['A','Maria Rodriquez',11980],['B','Sam Snead',1000],['C','Sam Snead',2900]]},
  moves:[{t:'take $100 from B',row:1,col:'BalanceAmount',add:-100},{t:'add $100 to C',row:2,col:'BalanceAmount',add:100}]};
/* Z = X / 3 against X = Y + 2 */
var ch9a_xyz={X:9,Y:4,Z:0},ch9a_first=['T1: read X','T1: Z = X / 3','T1: write Z','T1: commit','T2: read Y','T2: X = Y + 2','T2: write X','T2: commit'],
  ch9a_mixed=['T2: read Y','T1: read X','T1: Z = X / 3','T2: X = Y + 2','T1: write Z','T2: write X','T1: commit','T2: commit'],
  ch9a_turned=['T2: read Y','T2: X = Y + 2','T2: write X','T1: read X','T1: Z = X / 3','T1: write Z','T1: commit','T2: commit'];
/* two transactions that catch each other, for the four cures */
var ch9a_two={init:{X:9,Y:4},ops:['T1: write X = 1','T2: write Y = 2','T1: read Y','T2: read X','T1: commit','T2: commit']};
Object.assign(AFTER,{
ch9a_start:ch9a_go('start','transaction',Object.assign({open:1,bare:'power fails'},ch9a_bank)),
ch9a_transaction:ch9a_go('transaction','transaction',ch9a_bank),
ch9a_acid:ch9a_go('acid','acid'),
ch9a_systems:ch9a_go('systems','systems'),
ch9a_dirty:ch9a_go('dirty','reads',{show:'dirty'}),
ch9a_nonrepeatable:ch9a_go('nonrepeatable','reads',{show:'nonrepeatable'}),
ch9a_phantom:ch9a_go('phantom','reads',{show:'phantom'}),
ch9a_outside:ch9a_go('outside','outside'),
ch9a_conflict:ch9a_go('conflict','order',{init:ch9a_xyz,ops:ch9a_mixed}),
ch9a_equivalent:ch9a_go('equivalent','compare',{init:ch9a_xyz,base:0,schedules:[{label:'T1 first',ops:ch9a_first},{label:'Mixed',ops:ch9a_mixed},{label:'Write first',ops:ch9a_turned}]}),
ch9a_serializable:ch9a_go('serializable','order',{init:{X:9},values:false,open:1,vary:[{label:'Can be pulled apart',init:ch9a_xyz,ops:ch9a_mixed},{label:'Cannot be pulled apart',ops:['T1: read X','T2: read X','T1: write X = 5','T2: write X = 7','T1: commit','T2: commit']}]}),
ch9a_qschedule:ch9a_go('qschedule','schedule',{values:false,init:{A:1,B:1,C:1},ops:['T1: read B','T2: read A','T1: write A = 2 | write A','T2: write C = 2 | write C','T1: commit','T2: commit']},true),
ch9a_levels:ch9a_go('levels','levels'),
ch9a_recoverable:ch9a_go('recoverable','recoverable'),
ch9a_twoq:ch9a_go('twoq','judge',{init:{X:9},schedules:[{ops:['T1: write X = 5','T2: read X','T1: commit','T2: commit']},{ops:['T1: read X','T2: write X = 5','T2: commit','T1: read X','T1: commit']}]}),
ch9a_locks:ch9a_go('locks','locks',{init:{X:9},vary:[{label:'Readers first',ways:['rigorous'],ops:['T1: read X','T2: read X','T3: write X = 5','T1: commit','T2: commit','T3: commit']},{label:'Writer first',ways:['rigorous'],ops:['T1: write X = 5','T2: read X','T3: read X','T1: commit','T2: commit','T3: commit']}]}),
ch9a_scope:ch9a_go('scope','scope',{lock:{row:803,mode:'exclusive',scope:'block'},ask:{row:1222,mode:'shared'}}),
ch9a_phases:function(){AFTER.ch9a_phases0();ch9a_go('strict','keep',{init:{X:9,Y:4,Z:0},ops:['T1: read X','T1: Y = X + 2','T1: write Y','T1: Z = Y * 3','T1: commit']})()},
ch9a_phases0:ch9a_go('phases','phases',{vary:[{label:'Two-phase locking',steps:['lock X','write X','lock Y','read Y','lock Z','release X','release Y','write Z','release Z','commit']},{label:'Breaks the rule',steps:['lock X','write X','release X','lock Y','write Y','release Y','commit']}]}),
ch9a_strict:ch9a_go('strict','keep',{init:{X:9,Y:4,Z:0},ops:['T1: read X','T1: Y = X + 2','T1: write Y','T1: Z = Y * 3','T1: commit']}),
ch9a_deadlock:ch9a_go('deadlock','locks',{init:{X:9,Y:400,Z:5},graph:true,ops:['T1: read X','T2: read Y','T3: read Z','T1: write Y = 11 | write Y','T2: write Z = 4 | write Z','T3: write X = 445 | write X','T1: commit','T2: commit','T3: commit'],vary:[{label:'Deadlock',ways:['rigorous']},{label:'One rolls back',ways:['detect']}]}),
ch9a_cures:ch9a_go('cures','locks',Object.assign({ways:['all','ordered','timeout','detect']},ch9a_two)),
ch9a_snapshot:ch9a_go('snapshot','locks',{init:{X:9,Y:4,Z:0},open:1,ops:['T1: read X','T2: read Y','T1: Y = X + 2','T1: write Y','T1: commit','T2: Z = Y * 3','T2: write Z','T2: commit'],ways:[{way:'rigorous',label:'Two-phase locking'},{way:'snapshot',label:'Snapshot isolation'}]}),
ch9a_swap:ch9a_go('swap','locks',{init:{X:1,Y:2},values:true,open:2,ops:['T1: read X','T2: read Y','T1: Y = X','T2: X = Y','T1: write Y','T2: write X','T1: commit','T2: commit'],ways:[{way:'serial',label:'One after the other'},{way:'detect',label:'Two-phase locking'},{way:'snapshot',label:'Snapshots'}]})
});
