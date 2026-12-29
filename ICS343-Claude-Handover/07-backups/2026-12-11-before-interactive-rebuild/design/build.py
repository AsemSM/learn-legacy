import sys
css=open('/home/claude/design/lesson.css' if len(sys.argv)<4 else sys.argv[3]).read()
fonts=open('/home/claude/design/fonts.html').read()
s=open(sys.argv[1]).read().replace('<!--STYLE-->','<style>'+css+'</style>').replace('<!--FONTS-->',fonts)
open(sys.argv[2],'w').write(s)
