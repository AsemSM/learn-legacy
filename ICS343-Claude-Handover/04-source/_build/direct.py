import re,glob
def T(h,*r):return '<table class="d-t">'+('<tr>'+''.join('<th>%s</th>'%x for x in h)+'</tr>' if h else '')+''.join('<tr>'+''.join('<td>%s</td>'%x for x in y)+'</tr>' for y in r)+'</table>'
def L(*x):return '<ul class="d-l">'+''.join('<li>%s</li>'%i for i in x)+'</ul>'
def P(x):return '<p>'+x+'</p>'
Y,N='<b>yes</b>','no'
M={'ch8b':{
'start':('An index for the index',L('Put an index on the index, and again, until the top fits in <b>one block</b>.','A search reads <b>one block on each level</b>, then the table block.'),None),
'multi-level':('Levels of an index',L('Levels above the bottom are <b>always sparse</b>.','Bottom <b>sparse</b>: the table is sorted on this column (primary index).','Bottom <b>dense</b>: it is not (secondary index).','{{Fan-out|fan-out}} = index entries in one block. <b>Larger fan-out, fewer levels.</b> Longer entries, smaller fan-out.','A sparse {{multi-level index}} never has more levels than a dense one.'),None),
'reads':('Most blocks read to find one row',T(['Search','Reads'],['Table scan','all table blocks'],['Index scan','all index blocks + table block'],['Binary search','log base 2 of index blocks + table block'],['Multi-level','<b>one block per level</b> + table block'])+L('Upper levels stay in main memory, so only the bottom block comes from the disk.'),None),
'grow':('Splits move up',L('A full block splits and sends an entry <b>one level up</b>.','A new level is added only <b>at the top</b>, so every {{branch}} stays equally long: {{balanced}}.')+P('If all index blocks are full:')+T(['Index','Change','New level?'],['dense','insert','<b>always</b>'],['sparse','insert','not always: the table block may have room'],['dense','update','not always: the old entry frees a place']),'grow'),
'b-trees':('B-tree or B+tree',T(['{{B-tree}}','{{B+tree}}'],['table pointers at <b>any</b> level','table pointers <b>only at the bottom</b>'],['each value once, more compact','values repeat in upper levels'],['a search can stop early','the bottom level can be scanned alone'])+L('Most databases use B+tree. MySQL writes BTREE and means B+tree.'),None),
'physical':('Logical or physical design',T(['Logical','{{Physical|physical design}}'],['can change the <b>results</b>','changes only the <b>speed</b>'],['UNIQUE, primary key, foreign key','indexes, table structure, {{storage engine}}'])+P('<b>InnoDB</b>, the MySQL default:')+L('Primary key: sorted table and <b>primary index</b>, automatic. No primary key: heap.','Foreign key: <b>secondary index</b>, automatic.','Only B+tree indexes. MEMORY also has hash indexes.','CREATE INDEX is <b>not</b> in the SQL standard.'),'create'),
'show-index':('SHOW INDEX',P('<b>One row for each column of each index.</b>')+T(None,['Key_name','name of the index'],['Seq_in_index','position of the column in the index'],['{{Cardinality|Cardinality}}','number of <b>different values</b>'],['Non_unique','<b>0 = unique</b>, 1 = values may repeat'],['Null','YES if NULL is allowed'],['Index_type','always BTREE in InnoDB']),None),
'explain':('EXPLAIN',P('<b>One row for each table.</b>')+T(None,['possible_keys','indexes that <b>could</b> be used'],['key','the index <b>really used</b>, NULL = table scan'],['rows','estimated rows read'],['filtered','<b>percent of them that pass</b> WHERE'],['type','best to worst: const, eq_ref, range, <b>ALL</b> (full scan)'],['select_type','SIMPLE: no nested query<br>PRIMARY: the outer query<br>SUBQUERY: the inner query']),None),
'tuning':('Which index to create or drop',L('Order: automatic indexes, <b>slow query log</b>, <b>EXPLAIN</b>, create or drop indexes, {{partitions}} for very large tables.','<b>High rows, low filtered, key NULL: create an index.</b>','An extra index slows <b>inserts</b>, never a SELECT.','An index missing from all slow queries: <b>do not always drop it</b>. It may keep other queries fast.'),None)},
'ch9a':{
'start':('All or nothing',L('A {{transaction}} is completed or rejected <b>as a whole</b>.','{{Commit|commit}} saves the results.','{{Rollback|rollback}} puts the old values back.','<b>After a commit, no rollback is possible.</b>'),None),
'acid':('ACID',T(['Promise','Means','Mainly kept by'],['<b>Atomic</b>','all or nothing','recovery'],['<b>Consistent</b>','rules hold at the commit','both'],['<b>Isolated</b>','as if it ran alone','concurrency'],['<b>Durable</b>','never lost after the commit','recovery'])+L('{{Concurrency system|concurrency system}}: transactions at the same time. {{Recovery system|recovery system}}: failures.','An {{action}} also touches things outside, such as an email, so it <b>may break ACID</b>.'),None),
'levels':('Three wrong reads, four levels',L('{{Dirty|dirty read}}: reads <b>uncommitted</b> data.','{{Nonrepeatable|nonrepeatable read}}: same data read twice, <b>its value changed</b>.','{{Phantom|phantom read}}: <b>a row</b> enters or leaves the set.')+T(['{{Level|isolation level}} allows','Dirty','Nonrep.','Phantom'],['SERIALIZABLE',N,N,N],['REPEATABLE READ',N,N,Y],['READ COMMITTED',N,Y,Y],['READ UNCOMMITTED',Y,Y,Y]),'phantom'),
'serializable':('Schedules',T(None,['{{Conflict|conflict}}','different transactions, same data, <b>at least one write</b>'],['{{Equivalent|equivalent schedules}}','all conflicts in the same order, so the same result'],['{{Serial|serial schedule}}','one transaction after the other'],['{{Serializable|serializable schedule}}','mixed, but <b>equivalent to a serial one</b>'])+L('One conflict puts T1 first and another puts T2 first: <b>not serializable</b>.'),None),
'recoverable':('T2 read uncommitted data, and T1 rolls back',T(None,['{{Cascading|cascading schedule}}','T2 still running: it <b>rolls back too</b>'],['{{Nonrecoverable|nonrecoverable schedule}}','T2 <b>already committed</b>: the wrong result stays'],['{{Strict|strict schedule}}','T2 <b>could not touch</b> the data at all'])+L('Serializable is about the <b>result</b>, strict is about <b>rollback</b>. One can hold without the other.'),None),
'two-phase':('Locks',L('{{Shared|shared lock}} + shared: allowed. {{Exclusive|exclusive lock}} + anything: <b>wait</b>.','Larger {{lock scope}}: fewer locks, more waiting.','{{Two-phase locking|two-phase locking}}: <b>expand</b> (only take), then <b>contract</b> (only release). Always serializable.')+T(['Kind','Keeps to the end','Cascading'],['<b>Basic</b>','nothing required','possible'],['<b>{{Strict|strict two-phase locking}}</b>','<b>exclusive</b> locks',N],['<b>{{Rigorous|Rigorous two-phase locking}}</b>','<b>all</b> locks, longest waits',N]),None),
'deadlock-cures':('Deadlock',L('{{Deadlock|deadlock}} = <b>a cycle of waiting</b>. <b>One</b> rollback breaks it. Possible even at SERIALIZABLE.')+T(None,['Prevent','<b>Aggressive locking</b>: all locks at the start'],['Prevent','<b>Data ordering</b>: everybody locks in the same order'],['Repair','<b>Timeout</b>: may hit one that was only slow'],['Repair','<b>Cycle detection</b>: delays the fewest']),'deadlock'),
'snapshot':('Snapshot isolation',L('Private copy, <b>no locks, no waiting</b> ({{optimistic|optimistic technique}}).','Take the {{snapshot|snapshot isolation}}, work on it, check for conflicts, then commit or <b>restart</b>.','It checks only whether both <b>wrote the same data</b>, so the result <b>may not be serializable</b>.','Good for many reads and few updates.'),None)},
'ch9b':{
'start':('Why recovery is needed',L('Memory is saved to the disk at any time, <b>not at the commit</b>.','After a crash the disk may hold [[a value that was rolled back|v:Y]] and lack [[a committed value|v:X]].'),None),
'failures':('What was lost?',T(['Failure','Lost','Example'],['{{Transaction|transaction failure}}','<b>nothing</b>','deadlock, program error, full disk'],['{{System|system failure}}','<b>main memory</b>','database or operating system crash'],['{{Storage media|storage media failure}}','<b>the database</b>, or the way to it','broken disk, broken network']),None),
'log':('The recovery log',T(['Record','Holds'],['[[{{Update|update record}}|rec:3]]','original <b>and</b> new value, inserts and deletes too'],['[[{{Compensation|compensation record}}|rec:5]] (undo)','<b>only the original</b> value'],['{{Transaction|transaction record}}','start, commit or rollback'],['{{Checkpoint|checkpoint record}}','list of <b>active</b> transactions'])+L('A rollback reads the {{log|recovery log}} <b>backwards</b> and writes the rollback record <b>last</b>.','A {{checkpoint}} saves all memory to the disk.'),None),
'redo':('After a crash: redo, then undo',T(['1. {{Redo|redo phase}}','2. {{Undo|undo phase}}'],['<b>forward</b> from the last checkpoint','<b>backwards</b> from the end'],['repeats all updates and compensations','reverses those still on the list, here [[T1|t:T1]]'],['start adds to the active list, <b>commit or rollback removes</b>','<b>goes past the checkpoint</b> to the last one’s start record']),None),
'backups':('Backups',T(['{{Cold|cold backup}}','{{Hot|hot backup}}'],['copy made from time to time','second running database'],['then the log from the latest checkpoint','receives <b>log records</b> all the time'],['<b>minutes or hours</b>','<b>seconds</b>'])+L('{{Availability|availability}} = percent of time the system responds.'),None),
'set-level':('Transactions in SQL',T(['SET ... LEVEL','Counts for'],['SESSION','this connection ({{session}})'],['GLOBAL','only sessions that <b>begin later</b>'],['no word','the <b>next transaction</b> only'])+T(['{{autocommit}}',''],['ON','each single statement commits at once'],['OFF','always in a transaction until COMMIT or ROLLBACK'])+L('<b>AND CHAIN</b>: next transaction, same level. <b>RELEASE</b>: ends the session.','<b>CREATE and DROP commit immediately</b>, with everything open before them.'),None),
'savepoint':('Savepoint or checkpoint',P('A {{savepoint}} is <b>inside one transaction</b>:')+T(None,['ROLLBACK TO','undoes what came after, removes later savepoints, <b>continues</b>'],['RELEASE SAVEPOINT','removes one mark, <b>no data</b> changes'],['ROLLBACK','undoes everything'])+P('A checkpoint is for the <b>whole database</b>:')+L('Saves the log and the {{dirty blocks|dirty block}} (changed in memory, not on disk).','{{Fuzzy|fuzzy checkpoint}}: the database keeps working.','FLUSH LOGS saves the log, FLUSH TABLES the dirty blocks. <b>Neither writes a checkpoint record.</b>'),None)}}
TO={'fan-out':'multi-level','create-index':'physical','explain-type':'explain'}
for c,S in M.items():
    f=f'courses/db321/{c}/content.js';t=open(f,encoding='utf-8',newline='').read();nl='\r\n' if '\r\n' in t else '\n'
    def conv(s):
        s=s.replace("'","\\'")
        def term(m):
            a=m[1].split('|');return "'+%s_t('%s'%s)+'"%(c,a[0],",'%s'"%a[1] if len(a)>1 else '')
        def link(m):
            a,k=m[1].rsplit('|',1);return "'+%s_l('%s','%s')+'"%(c,a,k)
        s=re.sub(r'\[\[((?:\{\{.*?\}\}|[^\]])*)\]\]',link,s);return re.sub(r'\{\{(.*?)\}\}',term,s)
    head,rest=t.split('S.push(',1);out=[];seen=set()
    for p in re.split(r'(?=^\{id:)',rest,flags=re.M):
        m=re.match(r"\{id:'([^']+)'",p)
        if not m or m[1]=='finish':out.append(p);continue
        i=m[1]
        if i not in S:assert i in TO or i.startswith('q-'),i;continue
        seen.add(i);h,html,fig=S[i];p=re.sub(r" nostop:true,\s*\n","",p)
        p,k=re.subn(r" idea:.*?\),\s*\n b:",lambda _:" nostop:true,"+nl+" idea:'"+conv(html).replace('</tr><tr>',"</tr>'+"+nl+"  '<tr>").replace('</li><li>',"</li>'+"+nl+"  '<li>")+"',"+nl+' b:',p,flags=re.S);assert k==1,i
        p,k=re.subn(r"h:'[^']*'",lambda _:"h:'"+h+"'",p,count=1);assert k
        p=re.sub(r",\s*\n key:.*?\}(,?\s*)$",r"}\1",p,flags=re.S)
        if fig:p,k=re.subn(r" b:.*?,after:'[^']*'"," b:"+c+"_f('"+fig+"'),after:'"+c+"_"+fig+"'",p);assert k==1
        out.append(p)
    assert seen==set(S),set(S)-seen
    open(f,'w',encoding='utf-8',newline='').write(head+'S.push('+''.join(out))
for i,to in TO.items():
    for f in glob.glob('courses/db321/**/*.js*',recursive=True):
        f=f.replace('\\','/')
        if 'ids.lock' in f or '_tools' in f or '_src' in f:continue
        t=open(f,encoding='utf-8',newline='').read();n=re.sub(r'''(["'])ch8b([:/])%s\1'''%i,lambda m:m[1]+'ch8b'+m[2]+to+m[1],t)
        if n!=t:open(f,'w',encoding='utf-8',newline='').write(n)
f='courses/db321/_tools/short_set.js';t=open(f,encoding='utf-8',newline='').read()
for a,b in [("'multi-level':'B8-4-2-1','fan-out':'X8B-52'","'multi-level':'B8-4-2-1 X8B-52'"),("physical:'B8-5-2-2','create-index':'X8B-51'","physical:'B8-5-2-2 X8B-51'"),("explain:'B8-5-6-2','explain-type':'B8-5-6-1'","explain:'B8-5-6-2 B8-5-6-1'")]:
    assert a in t;t=t.replace(a,b)
open(f,'w',encoding='utf-8',newline='').write(t)
f='courses/db321/course.css';t=open(f,encoding='utf-8',newline='').read()
t+='''
/* 28. Direct slides (8B, 9A, 9B): short tables and lists in the text column */
.d-t{width:100%;border-collapse:collapse;margin:0 0 18px;font-size:.94em;line-height:1.4}
.d-t th{text-align:left;font:600 .84em/1.3 var(--f-ui);color:var(--ink);padding:0 12px 8px 0;border-bottom:1px solid var(--line-ctl);vertical-align:bottom}
.d-t td{padding:9px 12px 9px 0;border-bottom:1px solid var(--line);vertical-align:top}.d-t :is(td,th):last-child{padding-right:0}
.d-l{margin:0 0 18px;padding:0 0 0 1.1em;list-style:disc}.d-l li{margin:0 0 9px;line-height:1.45}.d-l li::marker{color:var(--muted)}
'''
open(f,'w',encoding='utf-8',newline='').write(t)
