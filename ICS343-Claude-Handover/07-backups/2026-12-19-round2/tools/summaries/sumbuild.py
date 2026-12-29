import sys,re
n=sys.argv[1]; tpl=open('tpl.html',encoding='utf-8').read()
body=open(f'm{n}.html',encoding='utf-8').read()
title=re.search(r'<h1>(.*?)</h1>',body).group(1)
out=tpl.replace('{TITLE}',f'ICS 343 Ch3 M{n} summary: '+re.sub('<.*?>','',title)).replace('{BODY}',body)
bad=[c for c in ('\u2014','\u2013') if c in out]
assert not ('\u2014' in out), 'em dash found'
p=f'C:/Users/Asems/OneDrive/Desktop/University/ICS343-Claude-Handover/ICS343-Claude-Handover/08-publish/summaries/ch3-m{n}-summary.html'
open(p,'w',encoding='utf-8').write(out); print('wrote',p,len(out),'en dash' if bad else '')
