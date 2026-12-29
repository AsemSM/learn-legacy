/* SWE 326 Chapter 10: concept items for the final's multiple-choice part (fuzz testing is MCQ only; no problem sets).
   Generated from deck 10 (from:'new'); one miss reason and tag per wrong option. Every item shows the code or graph it
   names. Values: parse's odds are powers of 1/256; mutants were run through ch10_run in widgets.js. */
var QB_INFO={title:'Practice questions',chapter:'Chapter 10',skipped:'Fuzz testing is examined by multiple choice only, so this chapter has no written problem sets.'};

function ch10q_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function ch10q_pre(lines){return '<pre class="code">'+lines.map(function(l,i){return (i<9?' ':'')+(i+1)+'  '+ch10q_esc(l)}).join('\n')+'</pre>'}
var ch10q_PARSE=['int parse (unsigned char *b) {','  unsigned char buf[16];','  if (b[0] == 0xFF)','    if (b[1] == 0xD8)','      if (b[2] == 0xFF) {',
  '        int len = b[5];            // length, read from the file','        memcpy (buf, b + 6, len);  // copy len bytes into buf','      }','  return 0;','}'];
var ch10q_SCRIPT=['mkdir -p inputs crashes','for i in $(seq 1 1000); do','  f="inputs/input_$i.bin"','  head -c $((RANDOM % 1024 + 1)) /dev/urandom > "$f"',
  '  timeout 1 ./target < "$f" > /dev/null 2>&1','  rc=$?','  if [ "$rc" -eq 139 ]; then','    mv "$f" "crashes/segfault_$i.bin"; echo "segfault $i"','  else echo "ok $i"; fi','done'];
var ch10q_G3={sys:'test-graph',G:{nodes:[0,1,2],edges:[[0,1],[1,2],[0,2]],init:[0],final:[2],edgeLabels:{'0,1':'cov[1]++','1,2':'cov[2]++','0,2':'cov[2]++'}},
  layout:{0:[60,0],1:[0,90],2:[60,180]},notes:{0:'cov[0]++'},max:300,maxH:240};

QB.push(
/* ---------- 1 Why fuzz ---------- */
{id:'F10-N1',from:'new',sec:1,kind:'mcq',form:'Generated: definition',src:'deck 10 s04',ansFrom:'ours',
 prompt:'<p>Which statement describes fuzz testing?</p>',
 o:['A manual technique in which a tester types unusual inputs to break the program','An automated technique that measures which statements a test set covers','An automated technique that feeds random inputs to a program to find bugs','A technique that changes the program\'s code to check whether the tests notice'],a:2,
 miss:{0:{why:'That keeps the human in the loop. Fuzz testing is automated: a program generates and runs the inputs.',tag:'fuzz-manual'},1:{why:'That is coverage measurement, a tool a grey-box fuzzer uses. Fuzzing itself is generating inputs to find bugs.',tag:'fuzz-is-coverage'},3:{why:'That is mutation testing of the program. Fuzzing mutates inputs, never the code under test.',tag:'fuzz-vs-mutation-testing'}},
 why:'Fuzz testing is an automated testing technique that feeds random inputs to a program to find bugs; crashing inputs are saved.',
 whyNot:{0:'Fuzzing is automated.',1:'Measuring coverage is not fuzzing.',3:'Fuzzing changes inputs, not code.'}},

{id:'F10-N2',from:'new',sec:1,kind:'mcq',form:'Generated: motivation',src:'deck 10 s02, s03',ansFrom:'ours',
 prompt:'<p>A team wants test inputs that give good node, edge or path coverage of a 65,000-line program. Why is choosing those inputs by hand infeasible?</p>',
 o:['Coverage criteria such as node and edge coverage are not defined for programs that large','Most paths of a large program are infeasible, so little is left to cover','Node coverage cannot be reached in a large program by any test set at all','Paths multiply exponentially and input conditions are hard to reason about'],a:3,
 miss:{0:{why:'That blames the criteria. Node, edge and path coverage are defined on any graph; the trouble is finding the inputs.',tag:'coverage-undefined'},1:{why:'That turns some infeasible paths into most. The problem is the opposite: far too many paths to reach by hand.',tag:'infeasible-all'},2:{why:'That turns "very hard" into "impossible". Node coverage can be hard to reach, not unreachable in general.',tag:'nc-infeasible'}},
 why:'The number of paths grows exponentially with the size of the program, and complex input conditions make it hard to reason about which inputs reach which paths; even node coverage can be very hard.',
 whyNot:{0:'The criteria apply to any graph.',1:'There are too many paths, not too few.',2:'Hard is not impossible.'}},

{id:'F10-N3',imp:1,keyWhy:'True or false on fuzzing types covers the whole chapter.',from:'new',sec:1,kind:'tf',form:'Generated: true or false',src:'deck 10 s04, s05',ansFrom:'ours',
 prompt:'<p>True or false?</p>',
 st:[{t:'Fuzz testing is an old technique: it was used in 1988 to test Unix tools.',a:true,why:'Barton Miller used it on Unix tools in 1988.',miss:{why:'That takes fuzzing for a recent invention. It dates from 1988.',tag:'fuzz-history'}},
  {t:'A grey-box fuzzer needs no information at all from the program it tests.',a:false,why:'That describes black box. A grey-box fuzzer uses lightweight feedback, such as code coverage.',miss:{why:'That merges grey and black box. Grey box reads coverage feedback from each run.',tag:'fuzz-grey-black'}},
  {t:'A white-box fuzzer explores paths systematically, using symbolic execution or program analysis.',a:true,why:'That is the definition of white-box fuzzing.',miss:{why:'That expects all fuzzing to be random. White box reasons over the code.',tag:'fuzz-random-only'}},
  {t:'A black-box fuzzer may feed structured inputs as well as random bytes.',a:true,why:'Black box feeds random or structured inputs, like a user; what makes it black box is seeing nothing inside.',miss:{why:'That ties black box to raw random bytes. Its mark is no knowledge of the internals, not the kind of input.',tag:'fuzz-black-random-only'}}]},

/* ---------- 2 Black box ---------- */
{id:'F10-N4',from:'new',sec:2,kind:'mcq',form:'Generated: reading the black-box script',src:'deck 10 s06',ansFrom:'ours',
 prompt:'<p>The script below is a black-box fuzzer for a program called target. Exit code 139 means the program died of a segmentation fault. Which input files end up in the crashes folder?</p>'+ch10q_pre(ch10q_SCRIPT),
 o:['Files on which target exited with code 139','Files on which target ran for more than one second','Files that made target print any output','Files that made target cover new code'],a:0,
 miss:{1:{why:'That reads the timeout as a crash. Line 5 stops a slow run, but only exit code 139 on line 7 moves the file.',tag:'bb-timeout-crash'},2:{why:'That reads output as failure. Line 5 throws the output away; only the exit code is checked.',tag:'bb-output'},3:{why:'That gives the black-box script a coverage map. It sees nothing inside target, only how it exited.',tag:'bb-coverage'}},
 why:'Line 7 tests the exit code; for 139, a segmentation fault, line 8 moves the file to crashes. Every other file is passed over with "ok".',
 whyNot:{1:'The timeout is not checked.',2:'Output is discarded.',3:'The script measures no coverage.'}},

{id:'F10-N5',from:'new',sec:2,kind:'mcq',form:'Generated: odds of random input',src:'deck 10 s06; parse example',ansFrom:'ours',
 prompt:'<p>A black-box fuzzer feeds inputs of six random bytes to the function below. About what fraction of them pass the checks on lines 3 and 4?</p>'+ch10q_pre(ch10q_PARSE),
 o:['About 1 in 256','About 1 in 65,536','About 1 in 512','About 1 in 4'],a:1,
 miss:{0:{why:'That counts only line 3. Byte 1 must also equal D8, another 1 in 256.',tag:'odds-one-check'},2:{why:'That adds the two chances. Both checks must hold, so the chances multiply: 256 × 256.',tag:'odds-add'},3:{why:'That treats each check as a coin flip. A random byte equals one exact value 1 time in 256.',tag:'branch-coin-flip'}},
 why:'Each check wants one exact byte out of 256, and both must hold: 1/256 × 1/256 = 1/65,536.',
 whyNot:{0:'Only one check.',2:'Chances multiply, not add.',3:'A byte has 256 values, not 2.'}},

{id:'F10-N6',from:'new',sec:2,kind:'mcq',form:'Generated: limit of black box',src:'deck 10 s06, s08',ansFrom:'ours',
 prompt:'<p>Why does blind random (black-box) fuzzing tend to find shallow bugs and miss deep ones?</p>',
 o:['Random inputs rarely satisfy the exact checks that guard deep code','It stops fuzzing at the first crash it finds and saves only that one','It cannot run a program unless it is given the program\'s source code','It gives each input at most one second, too short to reach deep code'],a:0,
 miss:{1:{why:'That misreads the loop. After a crash the input is saved and the fuzzer goes on to the next input.',tag:'bb-stops'},2:{why:'That reverses black box. It needs no source code at all; it only runs the program.',tag:'bb-needs-source'},3:{why:'That blames the timeout. A run that passes the checks reaches deep code in far less than a second; the inputs never pass them.',tag:'bb-timeout-depth'}},
 why:'Deep code sits behind conditions such as exact header bytes. Each exact byte passes 1 random input in 256, so random inputs pile up at the first checks.',
 whyNot:{1:'The loop continues after a crash.',2:'Black box needs no source.',3:'Time is not the limit; the checks are.'}},

/* ---------- 3 Grey box ---------- */
{id:'F10-N7',from:'new',sec:3,kind:'order',form:'Generated: ordering',src:'deck 10 s08',ansFrom:'ours',
 prompt:'<p>Put the steps of grey-box fuzzing in order. (After the last step, the fuzzer repeats.)</p>',
 items:['Instrument the program to measure coverage','Run many inputs','Measure the coverage of each run','Keep the inputs that increase coverage','Mutate the kept inputs'],
 miss:{1:{why:'Running before instrumenting gives no coverage to measure. The counters must be compiled in first.',tag:'gb-order-instrument'},3:{why:'Keeping comes after measuring: the fuzzer can only keep inputs that increased coverage once it has measured it.',tag:'gb-order-keep'},4:{why:'Mutating everything before choosing wastes runs. Only the kept inputs are mutated.',tag:'gb-order-mutate'}},
 why:'Instrument, run many inputs, measure coverage, keep the inputs that increase it, mutate those, repeat.'},

{id:'F10-N8',imp:1,keyWhy:'Keep or discard is the grey-box loop in one decision.',from:'new',sec:3,kind:'mcq',form:'Generated: keep or discard',src:'deck 10 s07, s08',ansFrom:'ours',
 prompt:'<p>In a grey-box fuzzer, a mutant has just run without crashing. What decides whether it joins the corpus?</p>',
 o:['Whether it is a valid input in the expected file format','Whether it ran faster than the input it came from','Whether its bytes differ from every input already in the corpus','Whether it increased code coverage'],a:3,
 miss:{0:{why:'That keeps clean, valid inputs. A valid input that covers nothing new is discarded.',tag:'gb-keep-valid'},1:{why:'That counts speed as progress. Only new coverage counts.',tag:'gb-time-coverage'},2:{why:'That counts new bytes as new behaviour. Most new mutants run the same blocks as their parents and are discarded.',tag:'gb-novel-input'}},
 why:'The loop asks one question of a non-crashing mutant: did code coverage increase? Yes, add it to the corpus; no, discard it.',
 whyNot:{0:'Validity is not checked.',1:'Speed is not measured.',2:'New bytes are not new coverage.'}},

{id:'F10-N9',from:'new',sec:3,kind:'mcq',form:'Generated: instrumentation',src:'deck 10 s09',ansFrom:'ours',
 prompt:'<p>Coverage instrumentation has a compile-time half and a run-time half. Which happens at compile time?</p>',
 o:['Each path of the program gets an ID and a counter','The mutated input is fed to the program and the coverage map is collected','Each basic block gets an ID and a cov[id]++ instruction','The fuzzer decides which inputs to keep in the corpus'],a:2,
 miss:{0:{why:'That counts paths. IDs go to basic blocks; there are far too many paths to number.',tag:'instr-path-ids'},1:{why:'That swaps the halves. Feeding inputs and collecting the map happen at run time.',tag:'instr-time-swap'},3:{why:'That puts the fuzzer\'s choice into the compiler. Keeping inputs is decided after each run, from its map.',tag:'instr-keep-compile'}},
 why:'At compile time each basic block is assigned an ID and gets an instruction such as cov[id]++. At run time the fuzzer runs a mutated input and collects the map.',
 whyNot:{0:'Blocks get IDs, not paths.',1:'That is run time.',3:'That happens after each run.'}},

{id:'F10-N10',from:'new',sec:3,kind:'mcq',form:'Generated: reading the coverage map',src:'deck 10 s10',ansFrom:'ours',
 prompt:'<p>The graph below has been instrumented: block 0 increments cov[0], the edge into block 1 increments cov[1], and both edges into block 2 increment cov[2]. After one run, the map reads cov[0] = 1, cov[1] = 0, cov[2] = 1. Which path ran?</p>',fig:ch10q_G3,
 o:['[0, 1, 2]','[0, 2]','[0, 1]','It cannot be told, since cov[2] has two counters'],a:1,
 miss:{0:{why:'That reads every block as run. cov[1] is 0, so block 1 never ran.',tag:'map-read-all'},2:{why:'That reads cov[2] as an edge to block 1. cov[2] counts runs of block 2, which ran once.',tag:'map-index-edge'},3:{why:'That gives up too soon. Block 1 did not run, so block 2 was reached by the edge from 0.',tag:'map-ambiguous'}},
 why:'Blocks 0 and 2 ran once and block 1 never ran, so the only path is [0, 2].',
 whyNot:{0:'Block 1 did not run.',2:'Block 2 ran.',3:'cov[1] = 0 settles it.'}},

{id:'F10-N11',imp:1,keyWhy:'Which coverage the instrumentation really measures.',from:'new',sec:3,kind:'mcq',form:'Generated: which coverage',src:'deck 10 s11',ansFrom:'ours',
 prompt:'<p>A fuzzer\'s coverage map has one cell per basic block, and the instruction cov[id]++ adds 1 to a block\'s cell each time that block runs. Which coverage does this map measure?</p>',fig:ch10q_G3,
 o:['Edge coverage, since the counters sit on the edges','Node coverage, since each cell counts one block','Path coverage, since every block of every run is recorded','Data flow coverage, since the map is a variable that is defined and used'],a:1,
 miss:{0:{why:'That reads the drawing, not the map. Both edges into block 2 add to the same cell, so the map has no cell per edge.',tag:'instr-edge'},2:{why:'That expects order to be kept. A count says how often each block ran, not in which order.',tag:'instr-path'},3:{why:'That mixes the tool with the criterion. The map counts blocks; it tracks no variable of the program under test.',tag:'instr-dataflow'}},
 why:'Each cell is indexed by a block ID, so the map records which nodes ran and how often: node coverage.',
 whyNot:{0:'No cell per edge.',2:'Counts keep no order.',3:'It counts blocks.'}},

/* ---------- 4 Input mutation ---------- */
{id:'F10-N12',from:'new',sec:4,kind:'mcq',form:'Generated: purpose of mutation',src:'deck 10 s12',ansFrom:'ours',
 prompt:'<p>What is the purpose of input mutation in a fuzzer?</p>',
 o:['To change the program\'s code and check whether the tests notice','To make new inputs from existing ones, to explore uncovered paths','To repair inputs that crashed the program so they run to the end','To shrink the corpus to the smallest set with the same coverage'],a:1,
 miss:{0:{why:'That is mutation testing of the code. Fuzzing mutates inputs.',tag:'fuzz-vs-mutation-testing'},2:{why:'That runs the search backward. Crashing inputs are saved as they are; that is the point.',tag:'mut-repair'},3:{why:'That shrinks instead of exploring. Mutation makes new inputs.',tag:'mut-minimize'}},
 why:'Input mutation generates new test inputs from existing ones to explore uncovered paths in the program.',
 whyNot:{0:'The code is not changed.',2:'Crashes are kept as found.',3:'Mutation adds inputs.'}},

{id:'F10-N13',from:'new',sec:4,kind:'fill',form:'Generated: name the operator',src:'deck 10 s12',ansFrom:'ours',
 prompt:'<p>Each line shows an input, in hex bytes, and a mutant made from it by one operator. Name the operator.</p>',
 parts:[{label:'FF D8 FF E0 becomes FF 27 FF E0',sel:['Arithmetic','Bit or byte flipping','Deletion'],a:1,miss:{0:{why:'That reads any changed value as arithmetic. D8 to 27 inverts every bit of the byte, far from a small step.',tag:'mut-op-name'},2:{why:'Nothing is removed: the mutant still has four bytes.',tag:'mut-op-name'}}},
  {label:'05 1F 30 becomes 05 20 30',sel:['Arithmetic','Bit or byte flipping','Insertion'],a:0,miss:{1:{why:'1F to 20 changes six bits at once; it is 31 to 32, an increment.',tag:'mut-op-name'},2:{why:'Nothing is added: the mutant still has three bytes.',tag:'mut-op-name'}}},
  {label:'41 42 43 44 becomes 41 42 43 44 43 44',sel:['Insertion','Duplication','Arithmetic'],a:1,miss:{0:{why:'The added bytes are a copy of the section 43 44, so this is repetition, not random insertion.',tag:'mut-op-name'},2:{why:'No value changed; bytes were added.',tag:'mut-op-name'}}},
  {label:'41 42 43 44 becomes 41 43 44',sel:['Deletion','Duplication','Bit or byte flipping'],a:0,miss:{1:{why:'The mutant is shorter; duplication makes it longer.',tag:'mut-op-name'},2:{why:'42 is gone, not changed: the length dropped by one.',tag:'mut-op-name'}}}],
 why:'Byte flip inverts bits; arithmetic adds or subtracts a small number; duplication repeats a section; deletion removes bytes.'},

{id:'F10-N14',from:'new',sec:4,kind:'mcq',form:'Generated: which mutant crashes',src:'deck 10 s12; parse example',ansFrom:'ours',
 prompt:'<p>The function below copies len bytes into buf, which holds 16, so it crashes when byte 5 is more than 16 (hex 10). The seed is FF D8 FF E0 00 10 4A 46 (bytes 0 to 7), on which it copies 16 bytes and returns. Which single mutation makes it crash?</p>'+ch10q_pre(ch10q_PARSE),
 o:['Insert a byte 00 at position 4','Repeat bytes 6 and 7 at the end','Increment byte 5 from 10 to 11','Flip one bit of byte 1'],a:2,
 miss:{0:{why:'That forgets the shift. Inserting at position 4 moves the old byte 4, 00, into position 5, so len becomes 0.',tag:'mut-shift'},1:{why:'That expects a longer file to overflow. Line 7 copies len bytes, and len is still 16.',tag:'mut-size-crash'},3:{why:'That breaks the header instead. Byte 1 is no longer D8, so parse stops at line 4.',tag:'mut-header-crash'}},
 why:'Byte 5 becomes 11, so len is 17, one more than buf holds: line 7 writes past buf.',
 whyNot:{0:'len becomes 0.',1:'len stays 16.',3:'parse stops at line 4.'}},

{id:'F10-N15',from:'new',sec:4,kind:'mcq',form:'Generated: seeds',src:'deck 10 s12',ansFrom:'ours',
 prompt:'<p>A grey-box fuzzer for an image reader can start from a file of six letters A or from a real JPEG file. Why is the JPEG file the better seed?</p>',
 o:['A fuzzer can only mutate files that are valid for the program','A valid file crashes the reader more often, even before any mutation','It passes the format checks, so its mutants start near deep code','A larger file gives the coverage map more cells to fill in'],a:2,
 miss:{0:{why:'That turns "better" into "required". Any bytes can be mutated; letters A work, only slower.',tag:'seed-must-valid'},1:{why:'That expects valid files to crash. A valid file normally runs cleanly; the mutants find the crash.',tag:'seed-crash'},3:{why:'That ties the map to the input. The map has one cell per block of the program, whatever the input size.',tag:'seed-size-map'}},
 why:'A valid seed passes the format checks on its first run, so its mutants explore the code behind them; a seed of letters needs lucky mutations just to get past the checks.',
 whyNot:{0:'Any input can be mutated.',1:'Valid files usually run cleanly.',3:'Cells belong to program blocks.'}},

/* ---------- 5 The three kinds ---------- */
{id:'F10-N16',from:'new',sec:5,kind:'mcq',form:'Generated: which kind',src:'deck 10 s05, s07',ansFrom:'ours',
 prompt:'<p>A tool compiles the program with a counter in every basic block, mutates inputs, and keeps each input that makes a counter fire for the first time. Which kind of fuzzer is it?</p>',
 o:['White box, since it adds code to the program it tests','Black box, since its inputs are mutated at random','Grey box, since it steers by coverage feedback','Not a fuzzer: mutating inputs makes this mutation testing'],a:2,
 miss:{0:{why:'That takes instrumenting for reading the code. White box reasons over the branch conditions; this tool only counts blocks.',tag:'fuzz-grey-white'},1:{why:'That looks only at the random mutations. Keeping inputs by coverage is feedback a black-box fuzzer never gets.',tag:'fuzz-grey-black'},3:{why:'That hears "mutate" as mutation testing. The inputs are mutated, not the program.',tag:'fuzz-vs-mutation-testing'}},
 why:'Coverage instrumentation plus keeping inputs that reach new blocks is grey-box (coverage-guided) fuzzing.',
 whyNot:{0:'It never reasons over the code.',1:'It uses coverage feedback.',3:'Inputs change, not code.'}}
);
