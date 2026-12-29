/* test-logic twins: the book's Java examples as JS twins for the trace kit. Each src line is exactly as the book prints
   it; T.at(n) uses the book's line numbers. Checked by hand against the book in _verify/engine.test.js. */
var TL_TWINS=(function(define){
'use strict';
var T={};

/* Exercise 7.4 Q4 (book page 177): trash() calls takeOut(m, n). Lines 1 to 14 and 15 to 25 as printed in two columns. */
T.trash=define({name:'trash',title:'trash(x) and takeOut(a, b)',source:'Exercise 7.4 Q4',
  src:['public void trash (int x)','{','  int m, n;','','  m = 0;','  if (x > 0)','     m = 4;','  if (x > 5)','     n = 3*m;','  else',
       '     n = 4*m;','  int o = takeOut (m, n);','  System.out.println ("o is: " + o);','}',
       'public int takeOut (int a, int b)','{','  int d, e;','','  d = 42*a;','  if (a > 0)','     e = 2*b+d;','  else','     e = b+d;','  return (e);','}'],
  inputs:[{name:'x',type:'int'}],defaults:{x:6},
  preds:{'6':'x > 0','8':'x > 5','20':'a > 0'},
  run:function(inp,T){
    var x=inp.x,m,n;
    T.at(1,{x:x});
    m=0;T.at(5,{m:m});
    T.at(6);if(T.pred('6',x>0)){m=4;T.at(7,{m:m})}
    T.at(8);if(T.pred('8',x>5)){n=3*m;T.at(9,{n:n})}else{n=4*m;T.at(11,{n:n})}
    T.at(12);
    /* the call: takeOut(m, n) */
    var a=m,b=n,d,e;
    T.at(15,{a:a,b:b});
    d=42*a;T.at(19,{d:d});
    T.at(20);if(T.pred('20',a>0)){e=2*b+d;T.at(21,{e:e})}else{e=b+d;T.at(23,{e:e})}
    T.at(24);
    var o=e;
    T.at(12,{o:o});
    T.at(13);T.out('o is: '+o);
  }});

/* Book Figure 8.3 (section 8.3): Thermostat, lines 6 to 61 as printed. setting is the value the test stores with
   settings.setSetting(Period.MORNING, DayType.WEEKDAY, setting); line 26 reads it into dTemp. */
T.thermostat=define({name:'thermostat',title:'Thermostat.turnHeaterOn()',source:'Figure 8.3',first:6,
  src:['import java.io.*;','import java.util.*;','','// Programmable Thermostat','public class Thermostat','{',
'   private int curTemp;          // current temperature reading',
'   private int thresholdDiff;    // temp difference until we turn heater on',
'   private int timeSinceLastRun; // time since heater stopped',
'   private int minLag;           // how long I need to wait',
'   private boolean override;     // has user overridden the program',
'   private int overTemp;         // overriding temperature',
'   private int runTime;          // output of turnHeaterOn - how long to run',
'   private boolean heaterOn;     // output of turnHeaterOn - whether to run',
'   private Period period;        // period',
'   private DayType day;          // daytype',
'',
'   // Decide whether to turn the heater on, and for how long.',
'   public boolean turnHeaterOn (ProgrammedSettings pSet)',
'   {',
'      int dTemp = pSet.getSetting (period, day);',
'',
'      if (((curTemp < dTemp - thresholdDiff) ||',
'           (override && curTemp < overTemp - thresholdDiff)) &&',
'           (timeSinceLastRun > minLag))',
'      { // Turn on the heater',
'         // How long? Assume 1 minute per degree (Fahrenheit)',
'         int timeNeeded = curTemp - dTemp;',
'         if (override)',
'            timeNeeded = curTemp - overTemp;',
'         setRunTime (timeNeeded);',
'         setHeaterOn (true);',
'         return (true);',
'      }',
'      else',
'      {',
'         setHeaterOn (false);',
'         return (false);',
'      }',
'   } // End turnHeaterOn',
'',
'   public void setCurrentTemp (int temperature) { curTemp = temperature; }',
'   public void setThresholdDiff (int delta)      { thresholdDiff = delta; }',
'   public void setTimeSinceLastRun (int minutes) { timeSinceLastRun = minutes; }',
'   public void setMinLag (int minutes)           { minLag = minutes; }',
'   public void setOverride (boolean value)       { override = value; }',
'   public void setOverTemp (int temperature)     { overTemp = temperature; }',
'',
'   // for the ProgrammedSettings',
'   public void setDay (DayType curDay)          { day = curDay; }',
'   public void setPeriod (Period curPeriod)     { period = curPeriod; }',
'',
'   // outputs from turnHeaterOn - need corresponding getters to activate heater',
'   void setRunTime (int minutes)          { runTime = minutes; }',
'   void setHeaterOn (boolean value)       { heaterOn = value; }',
'} // End Thermostat class'],
  inputs:[{name:'setting',type:'int',label:'setting (dTemp)'},{name:'curTemp',type:'int'},{name:'thresholdDiff',type:'int'},{name:'override',type:'boolean'},
          {name:'overTemp',type:'int'},{name:'minLag',type:'int'},{name:'timeSinceLastRun',type:'int'}],
  /* the book's PC-true test, Figure 8.4 */
  defaults:{setting:69,curTemp:63,thresholdDiff:5,override:true,overTemp:70,minLag:10,timeSinceLastRun:12},
  clauses:{a:'curTemp < dTemp - thresholdDiff',b:'override',c:'curTemp < overTemp - thresholdDiff',d:'timeSinceLastRun > minLag'},
  preds:{'28-30':'(a || (b && c)) && d','34':'override'},
  view:[23,45],
  run:function(inp,T){
    var curTemp=inp.curTemp,thresholdDiff=inp.thresholdDiff,override=inp.override,overTemp=inp.overTemp,minLag=inp.minLag,timeSinceLastRun=inp.timeSinceLastRun;
    T.at(24,{curTemp:curTemp,thresholdDiff:thresholdDiff,override:override,overTemp:overTemp,minLag:minLag,timeSinceLastRun:timeSinceLastRun});
    var dTemp=inp.setting;T.at(26,{dTemp:dTemp});
    var a=curTemp<dTemp-thresholdDiff,b=override,c=curTemp<overTemp-thresholdDiff,d=timeSinceLastRun>minLag;
    /* Java evaluates left to right and stops early (short circuit): a clause that is skipped is still shown, marked not evaluated */
    T.at(28);T.clause('a',a,true);
    if(!a){T.at(29);T.clause('b',b,true);T.clause('c',c,b)}else{T.clause('b',b,false);T.clause('c',c,false)}
    var left=a||(b&&c);
    if(left){T.at(30);T.clause('d',d,true)}else T.clause('d',d,false);
    if(T.pred('28-30',left&&d)){
      var timeNeeded=curTemp-dTemp;T.at(33,{timeNeeded:timeNeeded});
      T.at(34);if(T.pred('34',override)){timeNeeded=curTemp-overTemp;T.at(35,{timeNeeded:timeNeeded})}
      T.at(36,{runTime:timeNeeded});T.at(37,{heaterOn:true});T.at(38);return T.ret(true);
    }
    T.at(42,{heaterOn:false});T.at(43);return T.ret(false);
  }});

/* Exercise 8.3 Q5: checkIt(). The book prints it without line numbers; the numbers here count its lines from 1. */
T.checkIt=define({name:'checkIt',title:'checkIt(a, b, c)',source:'Exercise 8.3 Q5',numbered:false,
  src:['public static void checkIt (boolean a, boolean b, boolean c)','{','  if (a && (b || c))','     System.out.println ("P is true");','  else','     System.out.println ("P isn’t true");','}'],
  inputs:[{name:'a',type:'boolean'},{name:'b',type:'boolean'},{name:'c',type:'boolean'}],defaults:{a:true,b:true,c:true},
  clauses:{a:'a',b:'b',c:'c'},preds:{'3':'a && (b || c)'},
  run:function(inp,T){
    T.at(1,{a:inp.a,b:inp.b,c:inp.c});T.at(3);
    var a=T.clause('a',inp.a,true),b=T.clause('b',inp.b,a),c=T.clause('c',inp.c,a&&!b);
    if(T.pred('3',a&&(b||c))){T.at(4);T.out('P is true')}else{T.at(6);T.out('P isn’t true')}
  }});

/* Exercise 8.3 Q6: twoPred(). Unnumbered in the book; numbered here from 1. z is an internal variable. */
T.twoPred=define({name:'twoPred',title:'twoPred(x, y)',source:'Exercise 8.3 Q6',numbered:false,
  src:['public String twoPred (int x, int y)','{','  boolean z;','','  if (x < y)','     z = true;','  else','     z = false;','','  if (z && x+y == 10)','     return "A";','  else','     return "B";','}'],
  inputs:[{name:'x',type:'int'},{name:'y',type:'int'}],defaults:{x:4,y:6},
  clauses:{z:'z','x+y == 10':'x+y == 10'},preds:{'5':'x < y','10':'z && x+y == 10'},
  run:function(inp,T){
    var x=inp.x,y=inp.y,z;
    T.at(1,{x:x,y:y});T.at(5);
    if(T.pred('5',x<y)){z=true;T.at(6,{z:z})}else{z=false;T.at(8,{z:z})}
    T.at(10);T.clause('z',z,true);T.clause('x+y == 10',x+y===10,z);
    if(T.pred('10',z&&x+y===10)){T.at(11);return T.ret('A')}
    T.at(13);return T.ret('B');
  }});

/* Exercise 8.3 Q7: fragment Q (unnumbered in the book; numbered here from 1). */
T.fragmentQ=define({name:'fragmentQ',title:'fragment Q',source:'Exercise 8.3 Q7',numbered:false,
  src:['if (A)','{','   m();','   return;','}','if (B)','{','   m();','   return;','}','if (C)','{','   m();','}'],
  inputs:[{name:'A',type:'boolean'},{name:'B',type:'boolean'},{name:'C',type:'boolean'}],defaults:{A:true,B:false,C:false},
  preds:{'1':'A','6':'B','11':'C'},
  run:function(inp,T){
    T.at(1);if(T.pred('1',inp.A)){T.at(3);T.out('m()');T.at(4);return}
    T.at(6);if(T.pred('6',inp.B)){T.at(8);T.out('m()');T.at(9);return}
    T.at(11);if(T.pred('11',inp.C)){T.at(13);T.out('m()')}
  }});
return T;
})(TL_TRACE.define);
