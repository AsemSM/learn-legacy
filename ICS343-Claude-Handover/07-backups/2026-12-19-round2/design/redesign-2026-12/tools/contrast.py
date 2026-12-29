"""WCAG 2 ratio and APCA Lc (SAPC 0.0.98G) for the proposed token pairs. usage: python contrast.py"""
def lin(c): c=c/255; return c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4
def hexrgb(h): h=h.lstrip('#'); return [int(h[i:i+2],16) for i in (0,2,4)]
def wcag(a,b):
    L=lambda h: sum(k*lin(v) for k,v in zip((0.2126,0.7152,0.0722),hexrgb(h)))
    x,y=sorted((L(a),L(b)),reverse=True); return (x+0.05)/(y+0.05)
def apca(txt,bg):
    Y=lambda h: sum(k*(v/255)**2.4 for k,v in zip((0.2126729,0.7151522,0.0721750),hexrgb(h)))
    def cl(y): return y+(0.022-y)**1.414 if y<0.022 else y
    t,b=cl(Y(txt)),cl(Y(bg))
    if abs(b-t)<0.0005: return 0
    if b>t: s=(b**0.56-t**0.57)*1.14; o=0 if s<0.1 else s-0.027
    else: s=(b**0.65-t**0.62)*1.14; o=0 if s>-0.1 else s+0.027
    return round(o*100,1)
L={'canvas':'#FFFFFF','subtle':'#F9F9FB','sunken':'#F0F0F3','text':'#1C2024','body':'#2B2F35','muted':'#60646C','accent':'#2E4A66','accent-subtle':'#EBF0F5','good':'#2A7E3B','bad':'#CE2C31','use':'#A35200','mark':'#FFE36E','border-strong':'#8B8D98'}
D={'canvas':'#111113','subtle':'#18191B','sunken':'#212225','text':'#EDEEF0','body':'#D3D5D9','muted':'#B0B4BA','accent':'#AFC2D6','accent-subtle':'#1F2731','good':'#71D083','bad':'#FF9592','use':'#F1A45B','mark':'#DCC04F','border-strong':'#696E77'}
PAIRS=[('text','canvas'),('body','canvas'),('muted','canvas'),('muted','subtle'),('muted','sunken'),('body','sunken'),('accent','canvas'),('accent','accent-subtle'),('good','canvas'),('bad','canvas'),('use','canvas'),('use','sunken'),('text','mark'),('border-strong','canvas')]
for name,T in (('light',L),('dark',D)):
    print(name)
    for f,b in PAIRS:
        fg=T[f] if f!='text' or b!='mark' else ('#1C2024' if name=='light' else '#111113')
        print(f'  {f:14} on {b:14} WCAG {wcag(fg,T[b]):5.2f}  APCA Lc {apca(fg,T[b]):6.1f}')
# on-fill buttons
print('fill light #2E4A66 / #FFFFFF', round(wcag('#FFFFFF','#2E4A66'),2), apca('#FFFFFF','#2E4A66'))
print('fill dark  #3E576F / #F1F4F7', round(wcag('#F1F4F7','#3E576F'),2), apca('#F1F4F7','#3E576F'))
print('current dark topbar vs page', '#0F1626 over #141518')
