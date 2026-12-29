"""Builds demo.html = a copy of the built course (base.html) + demo.css + demo.js appended at the end.
Refresh base.html from _build/ics343/index.html (python -P tools/build.py ics343) or 08-publish/ics343-course.html."""
import os
D=os.path.dirname(os.path.abspath(__file__))
r=lambda f:open(os.path.join(D,f),encoding='utf-8').read()
html=r('base.html')+'\n<!-- wide-layout demo: design/wide/demo.css + demo.js -->\n<style id="wd-demo-css">\n'+r('demo.css')+'\n</style>\n<script id="wd-demo-js">\n'+r('demo.js')+'\n</script>\n'
open(os.path.join(D,'demo.html'),'w',encoding='utf-8').write(html)
print('demo.html',len(html)//1024,'KB')
