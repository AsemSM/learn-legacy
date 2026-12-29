import glob,re,sys
from PIL import Image
mode=sys.argv[1]
for ch in sys.argv[2:]:
    T=[]
    for f in sorted(glob.glob(f's/{ch}-{mode}-[0-9]*.png'),key=lambda f:int(re.findall(r'-(\d+)\.png',f)[0])):
        S=Image.open(f); th=534
        for r in range(S.height//(th+6)):
            for c in range(2):
                t=S.crop((956*c,(th+6)*r,956*c+950,(th+6)*r+th))
                if t.getextrema()!=((136,136),)*3: T.append(t.crop((150,28,950,500)))
    for n in range(0,len(T),12):
        G=T[n:n+12]; w,h=660,389; O=Image.new('RGB',((w+5)*3,(h+5)*-(-len(G)//3)),'#f80')
        for k,t in enumerate(G): O.paste(t.resize((w,h),Image.LANCZOS),((w+5)*(k%3),(h+5)*(k//3)))
        O.save(f's/{ch}-{mode}x-{n//12}.png')
