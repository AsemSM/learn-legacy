"""sheet.py out.png cols cellw img..."""
import sys;from PIL import Image
o,c,w,*im=sys.argv[1:];c=int(c);w=int(w);L=[Image.open(i).convert('RGB') for i in im];L=[i.resize((w,int(i.height*w/i.width)),Image.LANCZOS) for i in L]
R=[L[i:i+c] for i in range(0,len(L),c)];H=[max(i.height for i in r) for r in R];S=Image.new('RGB',(c*(w+10)+10,sum(H)+10*len(R)+10),(128,128,128));y=10
for r,h in zip(R,H):
    x=10
    for i in r:S.paste(i,(x,y));x+=w+10
    y+=h+10
S.save(o)
