"""Pages of the source as ONE picture. python -X utf8 -I courses/db321/_src/page.py 8 "39,43,56" out.png   (book chapter 6..9, page numbers from the @@ lines of the txt)"""
import sys;sys.path.append(r'C:\Users\Asems\AppData\Local\Packages\PythonSoftwareFoundation.Python.3.11_qbz5n2kfra8p0\LocalCache\local-packages\Python311\site-packages')
import pypdfium2 as P; from PIL import Image
f={'6':'zyBooks (1).pdf','7':'zyBooks7.pdf','8':'zyBooks8.pdf','9':'zyBooks9.pdf'}[sys.argv[1]]
d=P.PdfDocument('C:/Users/Asems/Downloads/'+f); I=[d[int(n)-1].render(scale=1.1).to_pil().convert('RGB') for n in sys.argv[2].split(',')]
c=min(2,len(I)); w,h=I[0].size; s=Image.new('RGB',(w*c,h*(-(-len(I)//c))),'white')
for k,i in enumerate(I): s.paste(i,(k%c*w,k//c*h))
s.save(sys.argv[3]); print(sys.argv[3],s.size)
