import re,glob
s=open('_build/pace.py',encoding='utf-8').read();i=s.index('TG=r"')
E={'ch8a':[
("A controller inside the device translates between them and blocks, so the database never sees them.",""),
("That place can be files managed by the operating system, or a special storage area managed by the database.",""),
("It is still very common, since many databases are read far more than they are changed.",""),
("Loading a million employees in no particular order into a sorted table would cause splits again and again. So if you need it sorted, for example for many joins on EmployeeNumber, load into a heap first and restructure it into a sorted table afterwards.","Loading many unordered rows into a sorted table causes splits again and again, so load them into a heap first and sort it afterwards."),
("Reading only the airlines means passing over all the flights, a join on another column gains nothing, and a flight that changes its airline may have to move to another block.","Reading only the airlines means passing over all the flights, and a join on another column gains nothing."),
("Then the old entry is deleted and a new one inserted elsewhere, which can also split a block.","Then the old entry is deleted and a new one inserted."),
],'ch8b':[
("And a table pointer never has to move to another level when rows are inserted or deleted, which can happen in a B-tree and is hard to program.","And inserts and deletes are easier to program."),
("It comes after logical design, which decided the tables, columns and keys in Chapters 6 and 7.",""),
],'ch9a':[
("The database asks for locks by itself, depending on your isolation level.",""),
("Oracle and SQL Server have ordinary snapshot isolation, but two-phase locking is still most common.",""),
],'ch9b':[
("So the two UPDATE statements after it in the figure form one transaction.",""),
("Many also let you ask for one, as SQL Server and PostgreSQL do with CHECKPOINT, but this is not in the SQL standard.",""),
]}
exec(s[i:])
def rd(f):return open('courses/db321/'+f,encoding='utf-8',newline='').read()
def wr(f,t):open('courses/db321/'+f,'w',encoding='utf-8',newline='').write(t)
def sl(t,i):
    a=t.index("{id:'%s'"%i);b=t.find("\n{id:'",a+5);return a,b
def para(c,i,snip,new=None):
    t=rd(c+'/content.js');a,b=sl(t,i);L=t[a:b].split('\n');k=[n for n,l in enumerate(L) if snip in l]
    if len(k)!=1:print('MISS para',c,i,snip,len(k));return
    k=k[0];l=L[k];end=l.rstrip().endswith("'),") or l.rstrip().endswith("),") and L[k+1].lstrip().startswith('b:')
    if new is None:
        del L[k]
        if end:L[k-1]=re.sub(r",\s*$","),",L[k-1])
    else:L[k]="  "+new+("),"if end else",")
    wr(c+'/content.js',t[:a]+'\n'.join(L)+t[b:])
def add(c,i,p):
    t=rd(c+'/content.js');a,b=sl(t,i);m=re.search(r"\),\s*\n b:",t[a:b]);assert m,(c,i);x=a+m.start();wr(c+'/content.js',t[:x]+",\n  "+p+t[x:])
def drop(c,i,to):
    t=rd(c+'/content.js');a,b=sl(t,i);wr(c+'/content.js',t[:a]+t[b+1:])
    for f in glob.glob('courses/db321/**/*.js*',recursive=True):
        f=f.replace('\\','/')
        if 'ids.lock' in f or '_tools' in f or '_src' in f:continue
        t=open(f,encoding='utf-8',newline='').read();n=re.sub(r'''(["'])%s([:/])%s\1'''%(c,i),lambda m:m[1]+c+m[2]+to+m[1],t)
        if n!=t:print('links',f);open(f,'w',encoding='utf-8',newline='').write(n)
para('ch8a','column-storage','Be careful')
para('ch8a','index','A value that repeats')
para('ch8a','names','Some database systems use')
para('ch8a','count-scan','A faster disk')
para('ch8b','explain','For City')
para('ch9a','conflict','In the figure',"'In the figure, read X in T1 and write X in T2 are the only conflict.'")
para('ch9a','recoverable','So if T2 never')
para('ch9a','snapshot','In the figure')
add('ch8b','reads',"'The upper levels are small and used by every search, so they stay in main memory. Of the 3 index blocks, <b>only the bottom one comes from the disk</b>, and a question may ask for either number.'")
add('ch8b','tuning',"'An index can also help without reading fewer rows. A query with GROUP BY rating must count every film, so rows stays the same, but through an index on rating <b>the rows arrive in order</b>.'")
add('ch9a','locks',"'The '+ch9a_t('lock scope')+' is how much data a lock covers: a row, a block, the whole table, or a part of an index. A larger scope means fewer locks to manage but more waiting, because T2 can be locked out of a row in the same block that nobody uses.'")
add('ch9b','savepoint',"'A transaction always sees its own changes, even before the commit, but another session with READ COMMITTED or stricter does not.'")
drop('ch8b','top-in-memory','reads');drop('ch8b','lab','tuning');drop('ch9a','scope','locks');drop('ch9b','lab','savepoint')
for c in ['ch8a','ch8b','ch9a','ch9b']:
    t=rd(c+'/content.js');wr(c+'/content.js',re.sub(r",\s*'\s*'(?=\)?,)","",t))
