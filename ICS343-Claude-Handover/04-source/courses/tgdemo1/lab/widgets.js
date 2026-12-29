/* TGDEMO 1 Chapter 1: the test-graph figures on the slides' and the book's examples. */
var lab_TG=K.use('test-graph');
var lab_D4={nodes:[0,1,2,3,4,5,6],edges:[[0,1],[0,2],[1,2],[2,3],[2,4],[3,6],[4,6],[4,5],[5,4]],init:[0],final:[6]};
var lab_D4L={0:[147,287],1:[82,355],2:[147,430],3:[80,505],4:[208,505],5:[245,573],6:[147,600]};
var lab_F72={nodes:[1,2,3,4,5,6,7,8,9,10],edges:[[1,4],[1,5],[2,5],[3,6],[3,7],[4,8],[5,8],[5,9],[6,2],[6,10],[7,10],[9,6]],init:[1,2,3],final:[8,9,10]};
var lab_F72L={1:[196,655],2:[278,655],3:[364,655],4:[155,781],5:[236,781],6:[321,781],7:[406,781],8:[196,908],9:[278,908],10:[364,908]};
var lab_F710={nodes:[1,2,3,4,5,6,7],edges:[[1,2],[1,5],[2,3],[2,6],[3,4],[4,2],[5,5],[5,7],[6,7]],init:[1],final:[7]};
var lab_ST={nodes:[1,2,3,4,5,6,7,8],edges:[[1,2],[2,3],[3,4],[4,3],[3,5],[5,6],[6,7],[7,6],[6,8]],init:[1],final:[8],
  defs:{1:['numbers','sum','length'],2:['i'],4:['sum','i'],5:['med','mean','varsum','i'],7:['varsum','i'],8:['var','sd']},
  uses:{4:['sum','numbers','i'],5:['numbers','length','sum'],7:['varsum','numbers','i','mean'],8:['varsum','length','mean','med']},
  edgeUses:{'3,4':['i','length'],'3,5':['i','length'],'6,7':['i','length'],'6,8':['i','length']}};
var lab_STL={1:[495,172],2:[495,272],3:[495,373],4:[407,474],5:[580,474],6:[580,575],7:[495,676],8:[650,676]};
Object.assign(AFTER,{
  lab_graph:function(){lab_TG.figure('lab-graph',{G:lab_D4,layout:lab_D4L,highlight:{path:[0,1,2,4,5,4,6]},caption:'The test path [0, 1, 2, 4, 5, 4, 6] on the prime path example.',src:'Deck 4, Finding Prime Test Paths Example'})},
  lab_f72:function(){lab_TG.figure('lab-f72',{G:lab_F72,layout:lab_F72L,highlight:{path:[2,5,9,6,2],role:'b'},caption:'The loop [2, 5, 9, 6, 2] is a path; it starts at an initial node but does not end at a final one.',src:'Book Figure 7.2'})},
  lab_prime:function(){lab_TG.primeStepper('lab-prime',{G:lab_D4,layout:lab_D4L,caption:'Back and Next replay the table one length at a time. Click a path to see why it is marked or struck.',src:'Deck 4, Finding Prime Test Paths Example'})},
  lab_matrix:function(){lab_TG.matrix('lab-matrix',{G:lab_F710,crit:'PPC',tests:'[1,2,3,4,2,6,7] [1,2,3,4,2,3,4,2,6,7] [1,2,6,7] [1,5,7] [1,5,5,7]',caption:'+ means the test path tours the prime path directly. The # column counts the tests that tour each one.',src:'Book Figure 7.10 and its five test paths'})},
  lab_ncec:function(){lab_TG.matrix('lab-ncec',{G:{nodes:[0,1,2],edges:[[0,1],[0,2],[1,2]],init:[0],final:[2]},layout:{0:[0,0],1:[1,1],2:[0,2]},crit:'EC',tests:'[0,1,2]',graphWidth:'30%',caption:'One test path covers every node, yet (0, 2) is never taken.',src:'Deck 4, Edge Coverage'})},
  lab_tours:function(){lab_TG.tourFigure('lab-tours',{G:{nodes:[0,1,2,3,4,5],edges:[[0,1],[1,2],[2,4],[4,5],[2,3],[3,2],[3,4]],init:[0],final:[5]},
    layout:{0:[420,213],1:[538,213],2:[655,213],4:[773,213],5:[893,213],3:[655,308]},req:[0,1,2,4,5],paths:'[0,1,2,4,5] [0,1,2,3,2,4,5] [0,1,2,3,4,5]',caption:'The requirement is drawn heavy; the dashed, numbered line is the test path.',src:'Deck 4, Sidetrips and Detours Example'})},
  lab_df:function(){lab_TG.dataflow('lab-df',{G:lab_ST,layout:lab_STL,v:'i',path:[1,2,3,4,3,4,3,5,6,7,6,8],caption:'Back and Next walk the test path; the strip shows the current def of i under each node.',src:'Deck 6, CFG for Stats with defs and uses'})}
});
