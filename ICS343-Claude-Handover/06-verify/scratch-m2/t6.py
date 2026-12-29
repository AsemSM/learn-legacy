def rem(v,g):
    gl=g.bit_length()
    while v.bit_length()>=gl: v^=g<<(v.bit_length()-gl)
    return v
def frac(g,L,n=14):
    tot=det=0
    for off in range(0,n-L+1):
        for mid in range(1<<max(L-2,0)):
            e=1 if L==1 else (1<<(L-1))|(mid<<1)|1
            e<<=off; tot+=1; det+= rem(e,g)!=0
    return det/tot
for g in ['1011','1100101','10111','100','110']:
    G=int(g,2); r=len(g)-1
    print(g,[(L,round(frac(G,L),6)) for L in range(1,r+5)])
