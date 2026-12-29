import os
exec(open('_build/wb/dom.py').read().split("    S('home'")[0]+"""
    g.evaluate('1')
    S('top',"__u1.go(__u1.S.findIndex(s=>s.ch=='ch6'&&s.id=='learning'))",'header.top',5,9)
    S('slide',"__u1.go(__u1.S.findIndex(s=>s.ch=='ch6'&&s.id=='learning'))",'.main',9,6)
    S('navbar',"__u1.go(246)",'.nav',5,9)
    S('cards',"document.getElementById('crumbBtn').click();document.querySelector('.u1-cp-top').remove()",'#courseBody',8,3)
    S('prac',"document.getElementById('qbBtn').click()",'.qp-chg',9,2)
    S('q',"QBK.openItem('Q3B-27');[...document.querySelectorAll('.opt')][0].click()",'.qb-work',9,9)
    S('set',"QBK.booklet('ch8-drill')",'.qbv',9,4)
""")
