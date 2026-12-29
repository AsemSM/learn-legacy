/* SWE 326 Chapter 10: Fuzz testing (deck 10 only; fuzzing is not in the book). Final exam: multiple choice only, so the
   chapter is short: the three kinds of fuzzer, the black-box and grey-box loops, coverage instrumentation, input mutation
   and seeds, all on one small C reader, parse, whose crash sits behind three header checks. Plan: STORY.md.
   Ids are stable; never rename them. Reading system (systems/reading/README.md): notation is a token, words that name a
   figure part link to it, beats only on the one procedure slide (gb-climb). */
var LESSON={name:'Fuzz testing',
  sections:['Start','Why fuzz','Black-box fuzzing','Grey-box fuzzing','Input mutation','White box and the three kinds'],
  keyPoints:[
   'Fuzz testing: an automated technique that feeds random inputs to a program to find bugs; an input that makes the program crash is saved. It dates from 1988 (Barton Miller, Unix tools).',
   'Black box: no knowledge of the internals. Loop: random input, run, crash? save it : discard it. Each check for one exact byte passes 1 input in 256, so deep code is rarely reached.',
   'Grey box: lightweight feedback, usually code coverage. Instrument, run many inputs, measure coverage, keep inputs that increase it, mutate those, repeat. Finds deeper bugs faster than blind random fuzzing.',
   'Instrumentation: at compile time each basic block gets an ID and cov[id]++; at run time the fuzzer runs a mutated input and collects the map. One cell per block: node coverage.',
   'Mutation operators: bit or byte flipping, insertion or deletion, arithmetic (increment, decrement), duplication. Start from seed inputs that are valid or known cases.',
   'White box: explores paths systematically with symbolic execution or program analysis, solving the condition each branch needs.'],
  reading:'Fuzzing is not covered in Introduction to Software Testing, 2nd edition'};

function ch10_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch10_tab(head,rows,cls){return '<table class="plain ch10-tab'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
/* a code listing with line numbers in a gutter; each line carries the key <pre>:N (line:N for parse, sh:N for the script) */
function ch10_code(lines,pre,hl,cls){hl=hl||[];return '<pre class="code ch10-pre'+(cls?' '+cls:'')+'">'+lines.map(function(l,k){var n=k+1;
  return '<span class="ch10-l'+(hl.indexOf(n)>=0?' on':'')+'" data-ln="'+pre+':'+n+'"><span class="ch10-n">'+n+'</span>'+ch10_esc(l)+'</span>'}).join('')+'</pre>'}
var ch10_PARSE=['int parse (unsigned char *b) {','  unsigned char buf[16];','  if (b[0] == 0xFF)','    if (b[1] == 0xD8)','      if (b[2] == 0xFF) {',
  '        int len = b[5];            // length, read from the file','        memcpy (buf, b + 6, len);  // copy len bytes into buf','      }','  return 0;','}'];
var ch10_SCRIPT=['mkdir -p inputs crashes','for i in $(seq 1 1000); do','  f="inputs/input_$i.bin"','  head -c $((RANDOM % 1024 + 1)) /dev/urandom > "$f"',
  '  timeout 1 ./target < "$f" > /dev/null 2>&1','  rc=$?','  if [ "$rc" -eq 139 ]; then','    mv "$f" "crashes/segfault_$i.bin"; echo "segfault $i"','  else echo "ok $i"; fi','done'];

/* notation tokens and linked words (systems/reading; ch11 and ch12 are the worked examples) */
function ch10_n(k,h,v,ln,t){return '<span class="nt" data-k="'+k+'"'+(t?' data-t="'+t+'"':'')+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch10_v(h,ln){return ch10_n('val',h,'',ln)}
function ch10_P(h,ln){return ch10_n('path','['+h+']',ln||'path:'+h.replace(/\s/g,''))}
function ch10_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch10_tm(h,t,v,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch10_L(h,a,b){var k=[];for(var i=a;i<=(b||a);i++)k.push('line:'+i);return ch10_lk(h,k.join(' '))}
function ch10_para(h){var m=h.search(/<(p|div|ol|ul)\b/);return m<0?'<p>'+h+'</p>':m===0?h:'<p>'+h.slice(0,m)+'</p>'+h.slice(m)}
/* beats: only for the procedure slide. [{t, p, show, build, press}] */
function ch10_beats(list){return '<ol class="beats">'+list.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.build?' data-build="'+b.build+'"':'')+(b.press?' data-press="'+b.press+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb">'+ch10_para(b.p)+'</div></li>'}).join('')+'</ol>'}
var ch10_C=ch10_tm('C','C language');
function ch10_code1(h){return '<code>'+h+'</code>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 326 · Chapter 10',h:'Fuzz testing: let a machine find the inputs',hero:true,
 idea:'<p>The coverage criteria of the earlier chapters ask for inputs that reach chosen nodes, edges and paths of a program\'s graph. Finding those inputs by hand works for a ten-line method and fails on a real program.</p>'+
  '<p><b>Fuzz testing hands that search to a machine.</b> It runs the program on input after input and keeps the inputs that make it crash.</p>'+
  '<p>This chapter shows three kinds of fuzzer, from blind random input to tools that watch coverage or read the code, all on one small file reader.</p>',
 b:ch10_tab(['Section','What you will be able to do'],[
   ['Why fuzz','Say why picking inputs by hand does not scale, and what fuzz testing is'],
   ['Black-box fuzzing','Describe the random-input loop and why it rarely reaches deep code'],
   ['Grey-box fuzzing','Describe the coverage feedback loop and what instrumentation records'],
   ['Input mutation','Name the mutation operators from an input and its mutant; choose seeds'],
   ['White box and the three kinds','Tell black, grey and white box fuzzing apart from what each sees']]),
 key:'Fuzzing automates the search for inputs; the three kinds differ in how much of the program the fuzzer sees.'},

/* ===================== 1 Why fuzz ===================== */
{id:'why-fuzz',s:1,t:'Why fuzz',h:'Coverage needs inputs, and inputs are hard to find',
 idea:'<p>Coverage criteria are stated on graphs of a program: a control flow graph, a call graph or a data flow graph. The goal is a set of test inputs that covers the graph\'s nodes, its edges or its paths.</p>'+
  '<p>Choosing those inputs by hand does not scale. '+ch10_lk('The number of paths','why:paths')+' grows exponentially with the size of the program. '+ch10_lk('Complex input conditions','why:cond')+' make it hard to tell which inputs reach which paths, so even node coverage can be hard to reach.</p>'+
  '<p>'+ch10_lk('XPDF','why:xpdf')+', an open source PDF viewer, has over 65,000 lines of code, and that counts as a small to medium program. Asked for a PDF file that reaches one chosen function deep inside it, a tester faces a puzzle with no obvious start.</p>'+
  '<p><b>Picking inputs by hand cannot keep up with the size of real programs.</b></p>',
 b:'<div id="ch10-why"></div>',after:'ch10_why',
 key:'Coverage needs inputs that reach code; paths grow exponentially, so choosing them by hand is infeasible.'},

{id:'parse-example',s:1,t:'Why fuzz',h:'A small reader with a crash behind three checks',
 idea:'<p>The function, '+ch10_code1('parse')+', is written in '+ch10_C+', the language of most programs fuzzers are pointed at. It reads the start of an image file, handed to it as an array of bytes '+ch10_code1('b')+'. Each byte is written as two hex digits: '+ch10_v('FF')+' is 255, '+ch10_v('D8')+' is 216, '+ch10_v('10')+' is 16. The code writes a hex byte with 0x in front: '+ch10_code1('0xFF')+'.</p>'+
  '<p>'+ch10_L('Lines 3 to 5',3,5)+' check the first three bytes against '+ch10_v('FF D8 FF')+', the start of every JPEG image (a common photo file format). Only then does '+ch10_L('line 6',6)+' read a length, '+ch10_code1('len')+', from byte 5, and '+ch10_L('line 7',7)+' copy that many bytes into '+ch10_lk(ch10_code1('buf'),'line:2')+', which holds 16.</p>'+
  '<p><b>A file whose byte 5 is more than 16 makes line 7 write past the end of buf, and the program crashes.</b> To find that bug, a test needs an input that passes all three checks first.</p>',
 b:ch10_code(ch10_PARSE,'line',[7]),
 key:'parse crashes only for an input that starts FF D8 FF and has byte 5 above 16: the bug hides behind three checks.'},

{id:'what-is-fuzz',s:1,t:'Why fuzz',h:'Fuzz testing, and its three kinds',
 idea:'<p>'+ch10_tm('<b>Fuzz testing</b>','fuzz testing')+' is an automated testing technique that feeds random inputs to a program to find bugs. The program runs again and again, and any input that makes it crash is kept, so a developer can replay the crash.</p>'+
  '<p>The technique is old. Barton Miller used it in 1988 to test Unix tools.</p>'+
  '<p><b>Fuzzers differ in how much of the program they see.</b> '+ch10_lk('A black-box fuzzer','kind:black')+' sees nothing inside and feeds random or structured inputs (inputs that follow the file format), like a user. '+ch10_lk('A grey-box fuzzer','kind:grey')+' gets lightweight feedback, such as the code each input covered, and steers toward paths not yet explored. '+ch10_lk('A white-box fuzzer','kind:white')+' reads the program itself and explores its paths systematically.</p>',
 b:'<div id="ch10-kinds"></div>',after:'ch10_kinds',
 key:'Fuzz testing: automated, random inputs, crashes saved. Black box sees nothing, grey box sees coverage, white box sees the code.'},

/* ===================== 2 Black-box fuzzing ===================== */
{id:'bb-loop',s:2,t:'Black-box fuzzing',h:'Black-box fuzzing: random input, run, check for a crash',
 idea:'<p>A '+ch10_tm('black-box fuzzer','black-box fuzzing')+' treats the program as a closed box. Its loop has four steps: '+ch10_lk('make a random input','bb:rand')+', '+ch10_lk('feed it to the program','bb:run')+', '+ch10_lk('watch for a crash','bb:crash')+', then '+ch10_lk('save the input','bb:save')+' if it crashed and '+ch10_lk('discard it','bb:discard')+' if not.</p>'+
  '<p>The script under the loop is a whole black-box fuzzer for a program called target. '+ch10_lk('Line 4','sh:4')+' writes 1 to 1,024 random bytes into a file: '+ch10_code1('$RANDOM')+' is a random number the shell supplies, which picks the length, and '+ch10_code1('/dev/urandom')+' is the system\'s endless source of random bytes. '+ch10_lk('Line 5','sh:5')+' runs target on that file and stops it after one second. '+ch10_lk('Line 7','sh:7')+' checks the exit code: 139 means the program died of a segmentation fault, a bad memory access, so '+ch10_lk('line 8','sh:8')+' moves the file into the crashes folder.</p>'+
  '<p><b>All a black-box fuzzer watches is whether the program crashed.</b></p>',
 b:'<div id="ch10-bb"></div>',after:'ch10_bb',
 key:'Black box: random input, run, crash? save it : discard it. No knowledge of the program\'s internals.'},

{id:'bb-odds',s:2,t:'Black-box fuzzing',h:'Why random input rarely gets deep',
 idea:'<p>To see why this loop struggles, point a black-box fuzzer at '+ch10_code1('parse')+', six random bytes per input. Each check on '+ch10_L('lines 3 to 5',3,5)+' wants one exact value out of 256. So about '+ch10_lk('1 input in 256','odds:3')+' passes line 3, and '+ch10_lk('1 in 65,536','odds:4')+' passes lines 3 and 4.</p>'+
  '<p>All three checks pass for about 1 input in 16.7 million, which is 256 × 256 × 256. The counter runs the inputs: after '+ch10_lk('a million','odds:7')+', the copy on line 7 has not run once, so the crash stays hidden.</p>'+
  '<p><b>Random inputs pile up at the first check the program makes.</b> Real file formats begin with checks like these, so blind random fuzzing finds shallow bugs and misses deep ones.</p>',
 b:'<div id="ch10-odds"></div>',after:'ch10_odds',
 key:'A check for one exact byte passes 1 random input in 256; three such checks pass 1 in 16.7 million.'},

{id:'check-bb',s:2,t:'Check · Black box',h:'How many reach the copy?',
 q:'<p>The function below crashes on line 7 when byte 5 of the input is more than 16. A black-box fuzzer runs it on one million inputs of six random bytes each. About how many of those inputs reach line 7?</p>'+ch10_code(ch10_PARSE,'q',[7]),
 o:['About 500,000, since each check is true or false','About 3,900, the inputs that pass the check on line 3','About 15, the inputs that pass lines 3 and 4','Almost none: 0.06 expected, so most likely zero'],a:3,
 why:'Each check wants one exact byte out of 256. All three hold for 1 input in 256 × 256 × 256 = 16,777,216, so a million inputs expect about 0.06 hits: almost certainly none.',
 miss:{0:{why:'That treats a branch as a coin flip. A branch has two outcomes, but a random byte equals FF only 1 time in 256.',tag:'branch-coin-flip'},1:{why:'That stops after the first check. Reaching line 7 also needs bytes 1 and 2 to match, each 1 time in 256.',tag:'odds-one-check'},2:{why:'That counts two checks. Line 7 sits inside a third check on byte 2, which divides the 15 by 256 again.',tag:'odds-one-check'}},
 whyNot:{0:'A random byte matches one value 1 time in 256, not 1 in 2.',1:'Only the first check is counted.',2:'Only two of the three checks are counted.'},
 hint:'Multiply the chance of each exact byte, 1 in 256, once per check.'},

/* ===================== 3 Grey-box fuzzing ===================== */
{id:'gb-loop',s:3,t:'Grey-box fuzzing',h:'Grey-box fuzzing: keep what reaches new code',
 idea:'<p>A '+ch10_tm('grey-box fuzzer','grey-box fuzzing')+' gets past checks like those in parse by adding feedback to the black-box loop: it measures the code each input covered (instrumentation, shown next) and uses that to improve the next inputs. Its loop runs as follows.</p>'+
  '<p>It starts from a '+ch10_tm('corpus','corpus','','gb:corpus')+', a set of '+ch10_tm('seed','seed')+' inputs. It picks one, '+ch10_lk('mutates','gb:mutate')+' it (changes it a little) and '+ch10_lk('runs the program','gb:run')+' on the mutant. '+ch10_lk('A crash','gb:crash gb:save')+' saves the mutant, as before. Otherwise one question decides: '+ch10_lk('<b>did this input increase code coverage?</b>','gb:cov')+' If yes, the mutant '+ch10_lk('joins the corpus','gb:add')+' to be mutated further; if no, it is '+ch10_lk('discarded','gb:discard')+'.</p>'+
  '<p>Keeping only coverage-raising mutants means effort goes to inputs that exercise new edges and branches of the program graph, and a grey-box fuzzer finds deeper bugs faster than blind random fuzzing.</p>',
 b:'<div id="ch10-gb"></div>',after:'ch10_gb',
 key:'Grey box: instrument, run, measure coverage, keep inputs that increase it, mutate those, repeat.'},

{id:'instrumentation',s:3,t:'Grey-box fuzzing',h:'Instrumentation: how the fuzzer sees coverage',
 idea:'<p>To see what an input covered, the fuzzer adds code to the program. This '+ch10_tm('coverage instrumentation','instrumentation')+' has two halves.</p>'+
  '<p>At compile time, each '+ch10_tm('basic block','basic block')+', a run of statements that always execute together, gets an ID, and an instruction is added at each block that increments a global '+ch10_tm('coverage map','coverage map')+'. Here, the three-block graph before and after: '+ch10_lk('block 0 gets '+ch10_code1('cov[0]++'),'ctr:0')+', '+ch10_lk('block 1 '+ch10_code1('cov[1]++'),'ctr:1')+', and '+ch10_lk('both arrows into block 2 get '+ch10_code1('cov[2]++'),'ctr:2a ctr:2b')+'.</p>'+
  '<p>At run time, the fuzzer runs the program on a mutated input and collects the map. Here, input X takes the path through block 1 and input Y skips it: run each and read its map.</p>'+
  '<p>Which coverage criterion does the map measure? '+ch10_lk('The map','map:0 map:1 map:2')+' has one cell per block, so it records how often each node of the graph ran: <b>node coverage</b>, which asks that every node run. Both arrows into block 2 add to the same '+ch10_code1('cov[2]')+', so the map cannot tell those edges apart, and a count keeps no order of blocks: it measures neither edge coverage nor path coverage.</p>',
 b:'<div id="ch10-instr"></div>',after:'ch10_instr',
 key:'Compile time: block IDs and cov[id]++. Run time: run the input, collect the map. One cell per block measures node coverage.'},

{id:'gb-climb',s:3,t:'Grey-box fuzzing',h:'Coverage feedback, run by run on parse',
 idea:ch10_beats([
  {t:'The seed',press:'Run 1',show:'node:0 node:4',p:'The graph is '+ch10_code1('parse')+': '+ch10_lk('blocks 0, 1 and 2','node:0 node:1 node:2')+' are the three checks, '+ch10_lk('block 3','node:3')+' the copy, '+ch10_lk('block 4','node:4')+' the return. The only seed is six letters A, each the byte '+ch10_v('41')+' (hex 41 is the code of the letter A). Run 1 covers '+ch10_P('0, 4')+': new coverage, so it forms the corpus.'},
  {t:'Nothing new',press:'Run 2',show:'node:0 node:4',p:'Run 2 changes byte 3 of the seed. The first check still fails, the same blocks run, and the mutant is discarded. Most runs end like this one.'},
  {t:'One check further',press:'Run 3',show:'node:1',p:'Run 3 changes byte 0 of the seed to '+ch10_v('FF')+'. '+ch10_lk('Block 1','node:1')+' runs for the first time, so this mutant joins the corpus.'},
  {t:'Building on a keeper',press:'Run 4',show:'node:2',p:'Run 4 mutates run 3\'s input, not the seed: byte 1 becomes '+ch10_v('D8')+', and '+ch10_lk('block 2','node:2')+' runs for the first time. Kept.'},
  {t:'The crash',press:'Run 5',show:'node:3',p:'Run 5 sets byte 2 of run 4\'s input to '+ch10_v('FF')+'. '+ch10_lk('Block 3','node:3')+' runs with len '+ch10_v('41')+' hex, 65, and parse crashes: saved. <b>Each kept input was one lucky byte away from the next.</b> A try picks one of 6 bytes and one of 256 values, so a step takes about 6 × 256 = 1,536 tries, and three steps about 4,600 runs, not 16.7 million.'}]),
 b:'<div id="ch10-climb"></div>',after:'ch10_climb',
 key:'Keeping each input that reaches a new block turns one impossible jump into several small steps.'},

{id:'check-gb',s:3,t:'Check · Grey box',h:'Which mutant joins the corpus?',
 q:'<p>A grey-box fuzzer is testing a program whose graph has blocks 0 to 4. So far its inputs have covered blocks 0, 1 and 4. Four mutants have just run. Which one is added to the corpus?</p>',
 o:['A mutant that ran cleanly and covered blocks 0 and 4','A mutant that ran cleanly and covered blocks 0, 1, 2 and 4','A mutant that crashed inside block 3, which nothing had reached','A mutant that covered blocks 0, 1 and 4 but ran twice as long'],a:1,
 why:'Only the second mutant increased coverage: block 2 ran for the first time. It joins the corpus to be mutated further.',
 miss:{0:{why:'That keeps any input that runs cleanly. Blocks 0 and 4 were covered already, so coverage did not grow: it is discarded.',tag:'gb-keep-valid'},2:{why:'That mixes the two outputs of the loop. A crashing input is saved to the crash files; the corpus holds inputs to mutate.',tag:'gb-crash-corpus'},3:{why:'That counts effort as coverage. Running longer over the same blocks adds no new coverage, so it is discarded.',tag:'gb-time-coverage'}},
 whyNot:{0:'No new block: discarded.',2:'Crashes go to the crash files.',3:'Same blocks, no new coverage.'},
 hint:'The corpus grows only when coverage grows.'},

/* ===================== 4 Input mutation ===================== */
{id:'mut-ops',s:4,t:'Input mutation',h:'Mutation operators: small changes to a real input',
 idea:'<p>'+ch10_tm('<b>Input mutation</b>','mutation')+' generates new test inputs from existing ones, to explore paths the corpus has not covered yet. A mutation operator is one kind of change, and there are four basic kinds. Here, each is applied to the same seed, the first eight bytes of a JPEG file.</p>'+
  '<p>'+ch10_lk('Bit flipping','mut:flip')+' inverts random bits or bytes. '+ch10_lk('Insertion and deletion','mut:ins mut:del')+' add or remove bytes at random positions, which shifts every byte after them. '+ch10_lk('Arithmetic mutation','mut:arith')+' increments or decrements a number. '+ch10_lk('Duplication','mut:dup')+' repeats a section, to push sizes toward boundary cases: values at the edge of a limit, such as a length just above what a buffer holds.</p>'+
  '<p>Press each operator: the changed bytes are marked, with what '+ch10_code1('parse')+' does with the mutant. <b>Deleting one byte or adding 1 to byte 5 is enough to crash parse</b>, though neither touches the three checks. Adding 1 turns byte 5 from '+ch10_v('10')+' (16) into '+ch10_v('11')+' (17). Deleting byte 3 moves every later byte left, so byte 5 is now the old byte 6, '+ch10_v('4A')+' (74), far above 16.</p>',
 b:'<div id="ch10-mut"></div>',after:'ch10_mut',
 key:'Operators: bit or byte flip, insertion or deletion, arithmetic (increment, decrement), duplication or repetition.'},

{id:'seeds',s:4,t:'Input mutation',h:'Seeds: start from valid inputs',
 idea:'<p>Every mutation operator needs an input to change, and the first such input is a seed. The mutation workflow has four steps. Start with seed inputs, valid files or known cases. Apply mutation operators to create variants. Feed the variants to the program. Keep the variants that exercise new paths, and mutate them further.</p>'+
  '<p>So the seed decides where the search starts. The table compares this chapter\'s two seeds on '+ch10_code1('parse')+'. '+ch10_lk('The six letters A','row:AAAAAA')+' stop at line 3, so the fuzzer needed three lucky mutations to get past the checks. '+ch10_lk('The JPEG header','row:JPEGheader')+' passes all three checks on its first run, and one arithmetic mutation, '+ch10_v('10')+' to '+ch10_v('11')+', takes len from 16 to 17.</p>'+
  '<p><b>A valid seed starts the search past the format checks, close to the boundaries where bugs live.</b></p>',
 b:ch10_tab(['Seed','Bytes 0 to 5','parse on the seed','Mutations to the crash'],[
   ['AAAAAA','41 41 41 41 41 41','stops at line 3','three (bytes 0, 1, 2)'],
   ['JPEG header','FF D8 FF E0 00 10','reaches line 7, copies 16','one (byte 5 + 1)']],'ch10-seeds'),
 key:'Seeds are valid or known inputs; a valid seed already passes the format checks, so mutations start near deep code.'},

/* ===================== 5 White box ===================== */
{id:'whitebox',s:5,t:'White box and the three kinds',h:'White-box fuzzing, and the three kinds side by side',
 idea:'<p>A grey-box fuzzer still waits for lucky mutations. A '+ch10_tm('white-box fuzzer','white-box fuzzing')+' skips the luck: it reads the program and explores its paths systematically, with program analysis (reasoning over the code without running it) or '+ch10_tm('symbolic execution','symbolic execution')+'. Symbolic execution treats the input bytes as unknowns, collects the condition each branch needs, and solves those conditions for an input that takes the branch.</p>'+
  '<p>On '+ch10_code1('parse')+' it would '+ch10_lk('solve','row:Whitebox')+' '+ch10_code1('b[0] == 0xFF')+', '+ch10_code1('b[1] == 0xD8')+', '+ch10_code1('b[2] == 0xFF')+' and '+ch10_code1('b[5] &gt; 16')+' and write the crashing file directly. Solving conditions for inputs returns in the logic coverage chapters.</p>'+
  '<p><b>The more of the program a fuzzer sees, the fewer runs it needs to reach deep code.</b> A real case: XPDF 3.02 has a known bug, listed as CVE-2019-13288 in the public catalogue of security flaws, and Fuzzing101, a public series of fuzzing exercises, shows a grey-box fuzzer finding an input that triggers it.</p>',
 b:ch10_tab(['Kind','What it sees','How it picks the next input','On parse'],[
   ['Black box','Nothing inside','Random or structured input','1 in 16.7 million reach line 7'],
   ['Grey box','Coverage of each run','Mutates inputs that reached new code','About 4,600 runs to the crash'],
   ['White box','The code itself','Solves each branch condition','Solved directly']],'ch10-kinds-tab'),
 key:'White box: symbolic execution or program analysis solves the branch conditions; it sees the most of the program.'},

{id:'check-kinds',s:5,t:'Check · The three kinds',h:'Which kind of fuzzer is it?',
 q:'<p>A testing tool reads a program\'s source code, writes down the condition each branch needs, and solves those conditions to build an input that takes each branch. Which kind of fuzzer is it?</p>',
 o:['A grey-box fuzzer, since it uses information about the branches','A white-box fuzzer, since it reasons over the program\'s code','A black-box fuzzer, since it never measures coverage','Not a fuzzer, since its inputs are not random'],a:1,
 why:'Solving branch conditions from the code is symbolic execution or program analysis: white-box fuzzing, which explores paths systematically.',
 miss:{0:{why:'That swaps grey and white. A grey-box fuzzer only reads coverage feedback from runs; it never reasons over the code\'s conditions.',tag:'fuzz-grey-white'},2:{why:'That takes "no coverage map" as black box. A black-box fuzzer sees nothing inside the program, and this tool reads the code.',tag:'fuzz-black-white'},3:{why:'That makes random input the definition. White-box fuzzing is one of the three kinds, and it builds inputs systematically.',tag:'fuzz-random-only'}},
 whyNot:{0:'Grey box uses run-time coverage, not the code\'s conditions.',2:'Black box sees nothing inside.',3:'White-box fuzzing is a kind of fuzzing.'},
 hint:'Ask what the tool looks at: nothing, coverage, or the code.'},

{id:'finish',s:5,t:'Finish',finish:true}
);
