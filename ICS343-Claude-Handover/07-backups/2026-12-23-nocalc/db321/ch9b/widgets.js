/* ICS 321 Chapter 9B: figures. Values, verdicts and drawing: systems/db-tx (README there). */
var ch9b_X=K.use('db-tx');
if(!document.getElementById('ch9b-css')){var ch9b_st=document.createElement('style');ch9b_st.id='ch9b-css';ch9b_st.textContent='.ch9b-fig{min-width:0}';document.head.appendChild(ch9b_st)}
function ch9b_go(id,kind,o,quiz){return function(){var h=document.getElementById('ch9b-'+id);if(h)ch9b_X.figure(h,Object.assign({kind:kind,quiz:!!quiz},o||{}))}}
/* one crash seen from three slides: the log with its checkpoint, redo, undo */
var ch9b_crash={init:{X:9,Y:4,Z:0},ops:['T2: read Y','T1: read X','T1: X = X / 3','T2: Y = Y + 2','T2: write Y','save','T2: Z = Y','T2: write Z','T1: write X','T2: commit','crash']},
  ch9b_back={init:{X:9,Y:4},ops:['T2: read Y','T1: read X','T1: X = X / 3','T2: Y = Y + 2','T2: write Y','save','T2: rollback','T1: write X','T1: commit']};
Object.assign(AFTER,{
ch9b_start:ch9b_go('start','log',{init:{X:9,Y:4},truth:true,until:'crash',parts:['schedule','memory','storage'],ops:['T2: write Y = 6','save','T1: write X = 3','T1: commit','crash']}),
ch9b_failures:ch9b_go('failures','failures'),
ch9b_memdisk:ch9b_go('memdisk','log',Object.assign({truth:true,until:'crash',parts:['schedule','memory','storage']},ch9b_back,{ops:ch9b_back.ops.concat('crash')})),
ch9b_log:ch9b_go('log','log',ch9b_back),
ch9b_rollback:ch9b_go('rollback','log',{init:{X:9,Y:4},parts:['schedule','log','memory'],ops:['T1: write X = 3','T1: write Y = 6','T1: rollback']}),
ch9b_checkpoint:ch9b_go('checkpoint','log',Object.assign({until:'crash'},ch9b_crash)),
ch9b_qlog:ch9b_go('qlog','log',{init:{A:10,B:5},parts:['log'],blank:[3,4,5],ops:['T1: write A = 20','T1: write B = 6','T1: rollback']},true),
ch9b_redo:ch9b_go('redo','log',Object.assign({until:'redo',list:true,parts:['log','memory','storage']},ch9b_crash)),
ch9b_undo:ch9b_go('undo','log',Object.assign({parts:['log','memory','storage']},ch9b_crash)),
ch9b_readlog:ch9b_go('readlog','log',{init:{A:1,B:2,C:3},parts:['log'],list:true,ops:['T1: write A = 5','T2: write B = 7','save','T1: commit','T3: write C = 8','T2: rollback','crash']}),
ch9b_qundo:ch9b_go('qundo','log',{init:{A:1,B:2,C:3},parts:['log'],ops:['T1: write A = 5','T2: write B = 7','save','T3: write C = 8','T2: commit','T1: write A = 6','crash']},true),
ch9b_backup:ch9b_go('backup','backup'),
ch9b_settings:ch9b_go('settings','settings',{lines:['session begins','SET GLOBAL TRANSACTION ISOLATION LEVEL REPEATABLE READ;','session ends','session begins','transaction 1','SET SESSION TRANSACTION ISOLATION LEVEL SERIALIZABLE;','transaction 2','transaction 3','SET TRANSACTION ISOLATION LEVEL READ COMMITTED;','transaction 4','transaction 5','session ends']}),
ch9b_bounds:ch9b_go('bounds','bounds',{toggle:true,lines:['session begins','UPDATE ...;','DELETE ...;','START TRANSACTION;','INSERT ...;','UPDATE ...;','COMMIT;','UPDATE ...;','INSERT ...;','ROLLBACK;','session ends']}),
ch9b_chain:ch9b_go('chain','bounds',{lines:['session begins','UPDATE ...;','START TRANSACTION;','INSERT ...;','SELECT ...;','UPDATE ...;','COMMIT AND CHAIN;','UPDATE ...;','UPDATE ...;','ROLLBACK;','DELETE ...;','session ends']}),
ch9b_qsql:ch9b_go('qsql','bounds',{autocommit:'ON',lines:['UPDATE ...;   -- A','START TRANSACTION;','UPDATE ...;   -- B','UPDATE ...;   -- C','ROLLBACK;']},true),
ch9b_savepoint:ch9b_go('savepoint','savepoint'),
ch9b_flush:ch9b_go('flush','log',{init:{L:45000,J:51000,M:92300},names:{L:'Lisa',J:'Jiho',M:'Maria'},ops:['T1: write L = 48000 | update Lisa','T1: write J = 62000 | update Jiho','flush logs','flush tables','T1: write M = 95000 | update Maria']}),
ch9b_lab:ch9b_go('lab','savepoint',{table:{name:'actor',cols:['first_name','last_name'],rows:[['Julia','Roberts'],['Tim','Robbins'],['Emma','Stone']]},lines:['START TRANSACTION;',"INSERT INTO actor VALUES ('Victor', 'Roberts');","SELECT * FROM actor WHERE last_name LIKE 'R%';",'SAVEPOINT before_delete;',"DELETE FROM actor WHERE first_name = 'Victor' AND last_name = 'Roberts';","SELECT * FROM actor WHERE last_name LIKE 'R%';",'ROLLBACK TO before_delete;',"SELECT * FROM actor WHERE last_name LIKE 'R%';",'COMMIT;']}),
ch9b_qsave:ch9b_go('qsave','savepoint',{table:{name:'Item',cols:['ID','Name'],pk:['ID'],rows:[[1,'Pen'],[2,'Book']]},lines:['START TRANSACTION;',"INSERT INTO Item VALUES (3, 'Lamp');",'SAVEPOINT P;',"INSERT INTO Item VALUES (4, 'Bag');",'ROLLBACK TO P;','COMMIT;']},true)
});
