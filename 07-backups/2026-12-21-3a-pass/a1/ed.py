import sys, shutil
base='C:/Users/Asems/OneDrive/Desktop/University/ICS343-Claude-Handover/ICS343-Claude-Handover/04-source/courses/swe326/'
E={
'ch7':[
(r"""idea:'<p>The most common graph for testing a design\'s structure is the '+ch7_tm('call graph')+'.""",
 r"""idea:'<p>The first of those graphs, and the most common for testing a design\'s structure, is the '+ch7_tm('call graph')+'."""),
(r"""With every path known, coverage becomes the table:""",
 r"""With every test\'s path known (the list of methods it calls), coverage becomes the table:"""),
(r"""'<p>No test takes '+ch7_pa(['f1','f2','f3','f5','f6'])+'.</p>',""",
 r"""'<p>No test takes '+ch7_pa(['f1','f2','f3','f5','f6'])+', so the five tests leave one prime path untoured.</p>',"""),
(r"""idea:'<p>A '+ch7_tm('module')+' is a collection""",
 r"""idea:'<p>Call graphs miss more than values. A '+ch7_tm('module')+' is a collection"""),
(r"""At the interface, two kinds of node are enough:""",
 r"""At the interface, where the actual parameter\'s value is handed to the formal parameter, two kinds of node are enough:"""),
(r"""The data flow criteria now apply to coupling du-paths.""",
 r"""The unit-level data flow criteria (All-Defs, All-Uses, All-du-Paths) now apply to coupling du-paths."""),
(r"""one value from each range, satisfy""",
 r"""one value from each range of '+ch7_V('x')+' (0 or less, 1 to 5, above 5), satisfy"""),
],
'ch8':[
(r"""idea:'<p>Here are two methods of a queue, each with one comment.""",
 r"""idea:'<p>Some rules are only implied. Here are two methods of a queue, each with one comment."""),
(r"""Each is found like a static question.""",
 r"""Each is found like a static path question, by searching the client\'s graph."""),
(r"""and a test stops there, so at least four tests.</p>""",
 r"""and a test stops at SE, its final state, so each of those four needs its own test: at least four tests.</p>"""),
(r"""p:'Here this is done in full for the TIME row""",
 r"""p:'Here the procedure is done in full for the TIME row"""),
(r"""The 81-state model would not have it.""",
 r"""The 81-state model, which keeps all three times, would not have it."""),
],
'ch9':[
(r"""On the first visit it is 1, so the edge""",
 r"""On the first visit to branch 11 the count is 1, so the edge"""),
(r"""Each guard is one condition in the users\' words, such as '+ch9_g('card expired','6,8')+', so the logic criteria""",
 r"""Each guard is one condition in the users\' words, such as '+ch9_g('card expired','6,8')+', so the logic criteria, which test how several conditions combine,"""),
],
'rev':[
(r"""'+rev_lk('a fix costs ten times as much','row:Systemtesting')+' (right).""",
 r"""'+rev_lk('a fix costs ten times as much','row:Systemtesting')+'."""),
(r"""'+rev_lk('five levels','col:Level')+' (right).""",
 r"""'+rev_lk('five levels','col:Level')+'."""),
(r"""('+rev_lk('table, right','col:Serves')+')""",
 r"""('+rev_lk('table','col:Serves')+')"""),
(r"""('+rev_lk('table, right','col:Needs')+')""",
 r"""('+rev_lk('table','col:Needs')+')"""),
(r"""'+rev_lk('four structures','col:Structure')+'</b> (right).""",
 r"""'+rev_lk('four structures','col:Structure')+'</b>."""),
(r"""Follow the figure from the top left: '+""",
 r"""Follow the figure from its start: '+"""),
(r"""<p>The top half is the '+rev_lk('<b>design abstraction level</b>','md:design')+', the bottom the '+rev_lk('<b>implementation abstraction level</b>','md:implevel')+'.""",
 r"""<p>The steps up to the refined specs work at the '+rev_lk('<b>design abstraction level</b>','md:design')+', with no code in sight; the steps from the values on work at the '+rev_lk('<b>implementation abstraction level</b>','md:implevel')+'."""),
(r"""Sidetrips are allowed, as before.""",
 r"""Sidetrips are allowed, as in best effort touring."""),
],
}
for ch,eds in E.items():
    f=base+ch+'/content.js'
    s=open(f,encoding='utf-8').read()
    shutil.copy(f,'C:/Users/Asems/AppData/Local/Temp/claude/s/382426937431/scratchpad/a1/'+ch+'.content.js.bak')
    for o,n in eds:
        c=s.count(o)
        if c!=1: print('FAIL',ch,c,o[:60]); sys.exit(1)
        s=s.replace(o,n)
    open(f,'w',encoding='utf-8',newline='').write(s)
    print(ch,len(eds))
