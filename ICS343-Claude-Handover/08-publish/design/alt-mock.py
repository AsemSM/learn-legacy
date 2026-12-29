import os,sys
from playwright.sync_api import sync_playwright
D=sys.argv[1]; url='file:///'+os.path.abspath('_build/swe363/only-ch4.html').replace('\\','/')
GLASS_D='''
:root[data-theme="dark"],:root{--bg:#0E1420;--side:transparent;--card:rgba(255,255,255,.055);--soft:rgba(255,255,255,.07);--line:rgba(255,255,255,.10);--line2:rgba(255,255,255,.06);
 --ink:#EEF1F6;--text:#CBD2DC;--muted:#8E99A8;--accent:#9CC3FF;--accent-soft:rgba(120,170,255,.12);--accent-line:rgba(140,180,255,.30);--fill:#3D6FD9;--fill-hover:#4A7CE6;--raise:rgba(30,38,52,.7);--track:rgba(255,255,255,.10)}
body{background:radial-gradient(1200px 700px at 15% -10%,#1E2B45 0%,transparent 60%),radial-gradient(900px 600px at 100% 100%,#1A2338 0%,transparent 55%),#0E1420 fixed}
header.top,.side-wrap,.nav{background:rgba(18,24,36,.55)!important;backdrop-filter:blur(22px) saturate(1.5);-webkit-backdrop-filter:blur(22px) saturate(1.5);border-color:rgba(255,255,255,.08)!important}
.u1-card,.u1-cc,figure.wl,.panel{background:rgba(255,255,255,.05)!important;backdrop-filter:blur(18px) saturate(1.4);border:1px solid rgba(255,255,255,.10)!important;box-shadow:0 10px 40px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.06)!important;border-radius:16px}
.main,.u1-cp,.layout{background:transparent!important}
'''
GLASS_L='''
:root{--bg:#EEF1F6;--side:transparent;--card:rgba(255,255,255,.62);--soft:rgba(255,255,255,.5);--line:rgba(20,30,50,.10);--accent:#2C5BB8;--accent-soft:rgba(44,91,184,.08);--fill:#2C5BB8;--fill-hover:#244E9E}
body{background:radial-gradient(1200px 700px at 15% -10%,#DCE6F7 0%,transparent 60%),radial-gradient(900px 600px at 100% 100%,#E6E2F2 0%,transparent 55%),#EEF1F6 fixed}
header.top,.side-wrap,.nav{background:rgba(255,255,255,.55)!important;backdrop-filter:blur(22px) saturate(1.6);border-color:rgba(20,30,50,.08)!important}
.u1-card,.u1-cc,figure.wl,.panel{background:rgba(255,255,255,.6)!important;backdrop-filter:blur(18px) saturate(1.5);border:1px solid rgba(255,255,255,.8)!important;box-shadow:0 10px 30px rgba(30,40,70,.10)!important;border-radius:16px}
.main,.u1-cp,.layout{background:transparent!important}
'''
# (b) "Workbench": warm paper neutrals for long reading + one clear signal blue (links, Continue) and a code-green for output
WB_L='''
:root{--bg:#FBFAF7;--side:#F4F2ED;--card:#FFFFFF;--soft:#F1EFE9;--ink:#1B1A17;--text:#33312C;--muted:#6B675E;--line:#E2DED5;--line2:#ECE9E2;
 --accent:#1F5FBF;--accent-soft:#EAF1FB;--accent-line:#B9CDEB;--fill:#1F5FBF;--fill-hover:#184F9F;--track:#E6E2DA;--good:#1E7A4C}
'''
WB_D='''
:root[data-theme="dark"],:root{--bg:#121316;--side:#16171B;--card:#1A1C20;--soft:#202328;--ink:#ECEDEE;--text:#C9CBCF;--muted:#8D9198;--line:#2A2D33;
 --accent:#7FB0FF;--accent-soft:#1A2433;--accent-line:#2F4568;--fill:#2F6AD0;--fill-hover:#3A77DE;--track:#2A2D33;--good:#6CCB98}
'''
SETS={'a':{'dark':GLASS_D,'light':GLASS_L},'b':{'light':WB_L,'dark':WB_D}}
with sync_playwright() as p:
  b=p.chromium.launch()
  for th in ('light','dark'):
    pg=b.new_page(viewport={'width':1600,'height':900},color_scheme=th);pg.goto(url);pg.wait_for_timeout(600)
    for nm,js in (('home',"__u1.route('#home')"),('slide',"__u1.go(__u1.CH[0].first+15)")):
      pg.evaluate(js);pg.wait_for_timeout(400)
      pg.screenshot(path=os.path.join(D,'current-%s-%s.png'%(nm,th)))
      for k,v in SETS.items():
        h=pg.evaluate("(function(c){var s=document.createElement('style');s.id='alt';s.textContent=c;document.head.appendChild(s)})",v[th]) if False else None
        pg.evaluate("c=>{var s=document.createElement('style');s.id='alt';s.textContent=c;document.head.appendChild(s)}",v[th]);pg.wait_for_timeout(250)
        pg.screenshot(path=os.path.join(D,'alt-%s-%s-%s.png'%(k,nm,th)))
        pg.evaluate("document.getElementById('alt').remove()")
    pg.close()
  b.close()
