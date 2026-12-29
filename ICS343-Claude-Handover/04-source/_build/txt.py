import re,sys
t=open(f'courses/db321/{sys.argv[1]}/content.js',encoding='utf-8').read()
t=re.sub(r'<[^>]+>',' ',t);t=re.sub(r'[ \t]+',' ',t);t=re.sub(r'\n\s*\n+','\n',t)
sys.stdout.reconfigure(encoding='utf-8');print(t)
