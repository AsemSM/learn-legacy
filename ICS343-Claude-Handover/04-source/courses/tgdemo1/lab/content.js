/* TGDEMO 1 Chapter 1: a private demo of the test-graph figures (not shipped). Each slide shows one figure on the
   professor's or the book's example, so the figures can be measured (tests/test_figures.py) and screenshot. */
var LESSON={name:"Graph lab figures",
  sections:['Start','Figures'],
  keyPoints:['A prime path is a simple path that no longer simple path contains.'],
  reading:'Ammann and Offutt, Introduction to Software Testing, 2nd ed., chapter 7'};

S.push(
{id:'start',s:0,t:"TGDEMO 1",h:"Graph lab figures",hero:true,
 idea:'<p>A private page that shows each graph figure of the test-graph system on a real example from the slides and the book.</p>'},

{id:'graph-d4',s:1,t:'Figures',h:'A graph at the slide\'s coordinates',
 idea:'<p>The graph from the prime path example, drawn where the slide draws it: node 0 is initial (the short arrow), node 6 is final (the heavy ring). The highlighted path is the test path [0, 1, 2, 4, 5, 4, 6].</p>',
 b:'<div id="lab-graph"></div>',after:'lab_graph',key:'Initial nodes get an arrow in; final nodes get a heavy ring.'},

{id:'graph-f72',s:1,t:'Figures',h:'Three initial nodes and a loop',
 idea:'<p>Figure 7.2 of the book: three initial nodes (1, 2, 3) and three final nodes (8, 9, 10). The loop 2, 5, 9, 6, 2 is drawn with the back edges 9 to 6 and 6 to 2.</p>',
 b:'<div id="lab-f72"></div>',after:'lab_f72',key:'A final node may still have outgoing edges (9 goes to 6).'},

{id:'prime-steps',s:1,t:'Figures',h:'Growing the simple paths',
 idea:'<p>List the simple paths by length. A path marked ! cannot grow; a path marked * is a cycle. Unmarked paths grow by one edge at the next length. At the end, strike out every path that sits inside a longer one: what is left are the prime paths.</p>',
 b:'<div id="lab-prime"></div>',after:'lab_prime',key:'38 simple paths, 9 prime paths.'},

{id:'coverage-matrix',s:1,t:'Figures',h:'Which test tours which prime path',
 idea:'<p>The prime paths of the book\'s Figure 7.10 down the side, the five test paths from the book across the top. Click a cell to see the prime path inside the test path. Leave a test out to see what is lost.</p>',
 b:'<div id="lab-matrix"></div>',after:'lab_matrix',key:'Test path 1 tours nothing that test path 2 misses, so the five are not minimal.'},

{id:'nc-not-ec',s:1,t:'Figures',h:'Node coverage without edge coverage',
 idea:'<p>On the slide\'s small graph, the test path [0, 1, 2] visits every node, but the edge (0, 2) is never taken.</p>',
 b:'<div id="lab-ncec"></div>',after:'lab_ncec',key:'Node coverage does not subsume edge coverage.'},

{id:'tours',s:1,t:'Figures',h:'Direct tour, sidetrip, detour',
 idea:'<p>One requirement, [0, 1, 2, 4, 5], and three test paths. A sidetrip leaves the path at 2 and comes back to 2; a detour leaves at 2 and comes back at 4, skipping the edge (2, 4).</p>',
 b:'<div id="lab-tours"></div>',after:'lab_tours',key:'Sidetrip: every edge in order. Detour: every node in order.'},

{id:'dataflow',s:1,t:'Figures',h:'Following the current def of i',
 idea:'<p>The Stats graph. Walk the test path and watch which def of i is current: i1 at node 2, i2 at node 4, i3 at node 5, i4 at node 7. Each use pairs with the current def.</p>',
 b:'<div id="lab-df"></div>',after:'lab_df',key:'A use pairs with the def that reached it def-clear.'},

{id:'finish',s:1,t:'Finish',finish:true}
);
