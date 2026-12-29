import sys, pypdfium2 as pdfium
pdf, tag, pages = sys.argv[1], sys.argv[2], [int(x) for x in sys.argv[3].split(',')]
d = pdfium.PdfDocument(pdf)
for p in pages:
    im = d[p-1].render(scale=1.1).to_pil()
    im.save(f"{tag}-p{p}.png")
