from itertools import combinations as C, permutations
import math
def cl(s,F):
    s=set(s)
    while 1:
        n=set(s)
        for l,r in F:
            if set(l)<=n: n|=set(r)
        if n==s: return s
        s=n
def an(name,cols,F,pks):
    cols=cols.split(); F=[(l.split(),r.split()) for l,r in F]; A=set(cols); K=[]
    for n in range(1,len(cols)+1):
        for c in C(cols,n):
            if cl(c,F)==A and not any(set(k)<=set(c) for k in K): K.append(c)
    prime=set().union(*map(set,K)); non=A-prime
    subs=[c for n in range(1,len(cols)) for c in C(cols,n)]
    t3=all(not((cl(s,F)-set(s))&non) or cl(s,F)==A for s in subs)
    bc=all(cl(s,F)==set(s) or cl(s,F)==A for s in subs)
    print('\n'+name,'\n keys',K,'\n nonkey',sorted(non),' 3NF',t3,' BCNF',bc)
    for pk in pks:
        pk=pk.split(); part=[(p,sorted((cl(p,F)-set(p))&non)) for n in range(1,len(pk)) for p in C(pk,n) if (cl(p,F)-set(p))&non]
        print('  PK',pk,'2NF' if not part else 'NOT 2NF '+str(part))
an('Booking','P Name F Fare Zone',[('P','Name'),('Fare','Zone'),('P F','Fare')],['P F'])
an('Booking minus Zone (agent Q6)','P Name F Fare',[('P','Name'),('P F','Fare')],['P F'])
an('Employee','ID Lic State Name Zip',[('ID','Lic State Name Zip'),('Lic State','ID'),('Zip','State')],['ID','Lic State','Lic Zip'])
an('Employee minus State','ID Lic Name Zip',[('ID','Lic Name Zip'),('Lic Zip','ID')],['ID'])
an('Course','Code Dept CName Chair',[('Code','Dept CName Chair'),('Dept CName','Code'),('Dept','Chair')],['Code','Dept CName'])
an('EmployeeProjectTask','E Proj Task',[('E Proj','Task'),('Task','Proj')],['E Proj','E Task'])
an('Registration','R S CN T Name Cr',[('R','S CN T'),('S CN T','R'),('CN','Name Cr')],['R','S CN T'])
an('Shipment','T O P PN Sh SN',[('T','O P Sh'),('O P','T'),('P','PN'),('Sh','SN')],['T','O P'])
an('StudentCourse lab','S D N Term Cr G Prof PName',[('S D N Term','G Prof'),('D N','Cr'),('Prof','PName'),('Prof Term','D N')],['S D N Term'])
an('Country','TLD CN CC CoN',[('TLD','CN CC CoN'),('CC','CoN'),('CoN','CC')],['TLD'])
def lev(n,f=400):
    L=0
    while 1:
        n=math.ceil(n/f); L+=1
        if n==1: return L
print('\nQ7 dense',lev(6400000),lev(6400001),'sparse',lev(160000),lev(math.ceil(6400001/40)),'| 250000 sparse',lev(250000),'10M dense',lev(10**7))
def ser(s):
    e={(a[0],b[0]) for i,a in enumerate(s) for b in s[i+1:] if a[0]!=b[0] and a[2]==b[2] and 'w' in a[1]+b[1]}
    return [o for o in ((1,2),(2,1)) if all(o.index(x)<o.index(y) for x,y in e)]
print('Q10 before',ser([(1,'r','X'),(1,'w','Y'),(2,'r','Y'),(2,'w','X')]),'after',ser([(2,'r','Y'),(1,'r','X'),(1,'w','Y'),(2,'w','X')]))
import sqlite3
d=sqlite3.connect(':memory:',isolation_level=None); x=d.execute
x('create table a(n)');x("insert into a values('A')");x('begin');x("insert into a values('B')");x('savepoint s');x("delete from a where n='A'");x('rollback to s');x('commit');x('begin');x("delete from a where n='B'");x('rollback')
print('Q12',x('select n from a').fetchall())
