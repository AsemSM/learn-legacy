import sys
from PIL import Image
out=sys.argv[1]; fs=sys.argv[2:]
ims=[Image.open('shots/'+f+'.png').convert('RGB').resize((800,450)) for f in fs]
rows=(len(ims)+1)//2
S=Image.new('RGB',(1600,450*rows),'white')
for i,im in enumerate(ims): S.paste(im,((i%2)*800,(i//2)*450))
S.save(out)
