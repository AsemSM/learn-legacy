import sys,re
from PIL import Image
out=sys.argv[1]; fs=sys.argv[2:]
ims=[Image.open('shots/m-'+f+'.png').convert('RGB') for f in fs]
W=300;ims=[im.resize((W,int(im.height*W/im.width))) for im in ims]
H=max(i.height for i in ims);H=min(H,2600)
S=Image.new('RGB',(W*len(ims)+10*(len(ims)-1),H),'white')
for i,im in enumerate(ims):S.paste(im.crop((0,0,W,min(im.height,H))),(i*(W+10),0))
S.save(out)
