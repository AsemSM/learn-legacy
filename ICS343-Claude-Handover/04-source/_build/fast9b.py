import re,glob
src=open('_build/fast9.py',encoding='utf-8').read()
f='design/qbank.js';t=open(f,encoding='utf-8',newline='').read();a="if(last<0)return;";assert t.count(a)==1
open(f,'w',encoding='utf-8',newline='').write(t.replace(a,"if(last<0||S[last].nostop)return;/* nostop:true on a section's last slide: no practice stop after it */"))
# id: (heading or None, paragraphs, figure or None to keep)
N={'ch9a':{
'start':(None,["A {{transaction}} is one or more operations that are completed or rejected <b>as a whole</b>, like both steps of a money transfer.","{{Commit|commit}} saves the results. {{Rollback|rollback}} puts the old values back. <b>After a commit, no rollback is possible.</b>"],None),
'acid':('Four promises: ACID',["<b>Atomic:</b> all or nothing.<br><b>Consistent:</b> all rules hold at the commit.<br><b>Isolated:</b> as if it ran alone.<br><b>Durable:</b> once committed, never lost.","The {{concurrency system}} is mainly responsible for isolated, the {{recovery system}} for atomic and durable. Both support consistent. Only durable gets nothing from the concurrency system.","An {{action}} also touches things outside the database, such as an email, so it may break ACID."],None),
'levels':('Three wrong reads, four levels',["{{Dirty read|dirty read}}: reads data that is <b>not committed yet</b>.<br>{{Nonrepeatable read|nonrepeatable read}}: reads the same data twice and <b>its value has changed</b>.<br>{{Phantom read|phantom read}}: a <b>row enters or leaves</b> the set being read, by an insert, a delete or even an update.","Each transaction picks its {{isolation level}}. <b>SERIALIZABLE</b> allows none of them, <b>REPEATABLE READ</b> allows phantoms, <b>READ COMMITTED</b> also nonrepeatable reads, and <b>READ UNCOMMITTED</b> also dirty reads."],None),
'serializable':('Is a mixed order still safe?',["A {{schedule}} is the order of the operations. Two of them {{conflict}} if they are in <b>different transactions, use the same data, and at least one writes</b>.","{{Equivalent schedules|equivalent schedules}} have all conflicts in the same order, so they give the same result. Otherwise they are {{conflicting schedules}}.","{{Serial|serial schedule}}: one transaction after the other. {{Serializable|serializable schedule}}: mixed, but <b>equivalent to a serial one</b>. If one conflict puts T1 first and another puts T2 first, it is not serializable."],None),
'recoverable':('What if T1 rolls back after T2 read its data?',["{{Cascading|cascading schedule}}: T2 is still running, so it <b>rolls back too</b>.<br>{{Nonrecoverable|nonrecoverable schedule}}: T2 <b>has already committed</b>, so the wrong result stays.<br>{{Strict|strict schedule}}: T2 <b>could not touch</b> the data before T1 ended. Most databases permit only this.","Serializable is about the result, strict is about rollback. A schedule can be one without the other."],None),
'two-phase':('Locks, and when to release them',["A {{shared lock}} is for reading, and many can stand together. An {{exclusive lock}} is for writing and <b>stands alone</b>. The {{lock scope}} is what a {{lock}} covers, such as a row, a block or a table: larger means fewer locks but more waiting. The {{lock manager}} grants and releases them.","{{Two-phase locking|two-phase locking}} first only takes locks (expand), then only releases them (contract). This makes schedules serializable.","<b>Basic:</b> may release before the commit, so rollbacks can cascade.<br><b>{{Strict|strict two-phase locking}}:</b> keeps <b>exclusive</b> locks to the end.<br><b>{{Rigorous|Rigorous two-phase locking}}:</b> keeps <b>all</b> locks to the end, so it waits longest."],'strict'),
'deadlock-cures':('Deadlock: each waits for the other',["A {{deadlock}} is a <b>cycle of waiting</b>. Rolling back one transaction breaks it. It can happen even at SERIALIZABLE.","<b>Prevent it:</b> aggressive locking takes all locks at the start, and data ordering makes everybody lock in the same order.","<b>Repair it:</b> timeout rolls back whoever waits too long, even if it was only slow. Cycle detection acts only on a real cycle, so it delays the fewest."],None),
'snapshot':('Snapshots: no locks, no waiting',["In {{snapshot isolation}} each transaction works on a private copy. Before the commit the database checks whether another one <b>wrote the same data</b>. If so, the transaction restarts. This is an {{optimistic technique}}, good for many reads and few updates.","It checks only writes. If T1 copies X to Y while T2 copies Y to X, both commit, and the result is <b>not serializable</b>. {{Serializable snapshot isolation|serializable snapshot isolation}} fixes this."],None)},
'ch9b':{
'start':(None,["Data is changed in memory and reaches the disk at any time, <b>not at the commit</b>. So after a crash the disk may hold [[a value that was rolled back|v:Y]] and lack [[a committed one|v:X]]. Recovery repairs both."],None),
'failures':('What was lost?',["{{Transaction failure|transaction failure}}: <b>nothing</b>. One transaction rolls back, for example after a deadlock or a full disk.<br>{{System failure|system failure}}: <b>main memory</b>, because the database, the application or the operating system crashed.<br>{{Storage media failure|storage media failure}}: <b>the database</b> is damaged or cannot be reached, even if only the network is broken."],None),
'log':('The log: four kinds of record',["The {{recovery log}} lies on a different medium.","[[{{Update|update record}}|rec:3]]: original <b>and</b> new value, also for inserts and deletes.<br>[[{{Compensation|compensation record}}|rec:5]] (undo): <b>only the original</b> value, written when a change is reversed.<br>{{Transaction|transaction record}}: start, commit, rollback.<br>{{Checkpoint|checkpoint record}}: the list of <b>active transactions</b>.","A rollback reads the log <b>backwards</b> and writes the rollback record <b>last</b>. At a {{checkpoint}} the database pauses and saves all memory to the disk."],None),
'redo':('After a crash: redo, then undo',["{{Redo|redo phase}} reads <b>forward from the last checkpoint</b> and repeats every update and compensation record. It keeps the list of active transactions: a start adds one, <b>a commit or a rollback removes one</b>.","{{Undo|undo phase}} reads <b>backwards from the end</b> and reverses those still on the list, here [[T1|t:T1]]. It writes compensation records, and it goes <b>past the checkpoint</b> to the start of the last one on the list."],None),
'backups':('If the disk is destroyed',["{{Cold backup|cold backup}}: a copy made from time to time. Restore it, then process the log from the latest checkpoint. <b>Minutes or hours.</b>","{{Hot backup|hot backup}}: a second running database that receives the <b>log records</b> all the time. <b>Seconds.</b>","{{Availability|availability}} is the percentage of time the system works for its users."],None),
'set-level':('Transactions in SQL',["<b>SET SESSION TRANSACTION ISOLATION LEVEL</b> counts for this {{session}} (connection). With <b>GLOBAL</b> it counts only for sessions that begin later. With <b>neither word</b>, only for the next transaction.","{{Autocommit|autocommit}} <b>ON</b> (normal): each statement outside START TRANSACTION and COMMIT is committed at once. <b>OFF</b>: a transaction is always open until COMMIT or ROLLBACK.","<b>AND CHAIN</b> starts the next transaction at once with the same level. <b>RELEASE</b> ends the session. <b>CREATE and DROP commit immediately</b>, with everything open before them."],None),
'savepoint':('Savepoint or checkpoint?',["A {{savepoint}} is a mark <b>inside one transaction</b>. <b>ROLLBACK TO</b> it undoes what came after, removes later savepoints, and the transaction goes on. <b>RELEASE SAVEPOINT</b> removes one mark and no data.","A checkpoint concerns the <b>whole database</b>. It saves the log and all {{dirty blocks|dirty block}}, changed in memory but not on the disk yet. A {{fuzzy checkpoint}} does not stop the work.","MySQL makes fuzzy checkpoints by itself. <b>FLUSH LOGS</b> saves the log, <b>FLUSH TABLES</b> the dirty blocks, and neither writes a checkpoint record."],None)}}
TO={'ch9a':dict(transaction='start',dirty='levels',nonrepeatable='levels',phantom='levels',conflict='serializable',equivalent='serializable',locks='two-phase',deadlock='deadlock-cures',swap='snapshot',outside='acid'),
 'ch9b':{'rollback':'log','checkpoint':'log','read-log':'redo','boundaries':'set-level','chain':'set-level','flush':'savepoint'}}
TO['ch9a'].update({'two-systems':'acid','two-questions':'recoverable'})
def conv(s,c):
    s=s.replace("'","\\'")
    def term(m):
        a=m[1].split('|');return "'+%s_t('%s'%s)+'"%(c,a[0],",'%s'"%a[1] if len(a)>1 else '')
    def link(m):
        a,k=m[1].rsplit('|',1);return "'+%s_l('%s','%s')+'"%(c,a,k)
    s=re.sub(r'\[\[((?:\{\{.*?\}\}|[^\]])*)\]\]',link,s);return re.sub(r'\{\{(.*?)\}\}',term,s)
tot=0
for c,M in N.items():
    f=f'courses/db321/{c}/content.js';t=open(f,encoding='utf-8',newline='').read();nl='\r\n' if '\r\n' in t else '\n'
    head,rest=t.split('S.push(',1);out=[];seen=set()
    for p in re.split(r'(?=^\{id:)',rest,flags=re.M):
        m=re.match(r"\{id:'([^']+)'",p)
        if not m or m[1]=='finish':out.append(p);continue
        i=m[1]
        if i not in M:assert i in TO[c],i;continue
        seen.add(i);h,ps,fig=M[i];tot+=sum(len(re.sub(r'<br>',' ',re.sub(r'\{\{|\}\}|\[\[|\|[^\]}]*','',x)).split()) for x in ps)
        body=(','+nl+'  ').join("'"+conv(x,c)+"'" for x in ps)
        p,k=re.subn(r" idea:.*?\),\s*\n b:",lambda _:' nostop:true,'+nl+' idea:'+c+'_p('+nl+'  '+body+'),'+nl+' b:',p,flags=re.S);assert k==1,i
        if h:p,k=re.subn(r"h:'[^']*'","h:'"+h+"'",p,count=1);assert k
        if i=='levels':p=re.sub(r"s:4,t:'[^']*'","s:2,t:'Three wrong reads'",p)
        if fig:p,k=re.subn(r" b:.*?,after:'[^']*'"," b:"+c+"_f('"+fig+"'),after:'"+c+"_"+fig+"'",p);assert k==1
        out.append(p)
    assert seen==set(M),set(M)-seen
    if c=='ch9a': # levels stands in section 2 now
        k=[i for i,p in enumerate(out) if p.startswith("{id:'levels'")][0];L=out.pop(k);k=[i for i,p in enumerate(out) if p.startswith("{id:'acid'")][0];out.insert(k+1,L)
    t=(head+'S.push('+''.join(out)).replace("(''+","(").replace("  ''+","  ");t=re.sub(r"\+''(?=[,)\n])",'',t)
    open(f,'w',encoding='utf-8',newline='').write(t)
print('words',tot)
for c,M in TO.items():
  for i,to in M.items():
    for f in glob.glob('courses/db321/**/*.js*',recursive=True):
        f=f.replace('\\','/')
        if 'ids.lock' in f or '_tools' in f or '_src' in f:continue
        t=open(f,encoding='utf-8',newline='').read();n=re.sub(r'''(["'])%s([:/])%s\1'''%(c,i),lambda m:m[1]+c+m[2]+to+m[1],t)
        if n!=t:open(f,'w',encoding='utf-8',newline='').write(n)
f='courses/db321/_tools/short_set.js';t=open(f,encoding='utf-8',newline='').read()
import json
for c,M in TO.items():
    m=re.search(r"^"+c+r":\{.*?\}(?=,$|\};?$)",t,flags=re.M);e={}
    for a,b,v in re.findall(r"(?:'([\w-]+)'|(\w+)):'([^']*)'",m[0]):
        i=a or b;k=M.get(i,i);e.setdefault(k,[]);[e[k].append(x) for x in v.split(' ') if x not in e[k]]
    t=t.replace(m[0],c+':{'+','.join("'%s':'%s'"%(k,' '.join(v)) for k,v in e.items())+'}')
open(f,'w',encoding='utf-8',newline='').write(t)
