/* Extra set (not a numbered book exercise): the authors' classroom exercise on the Watch example, "draw a finite state
   machine to model Watch, including doTransition() and changeTime()", split into the steps of strategy 3 (state
   variables). Owner: ch8. Keys worked out here and checked by courses/swe326/ch8/_verify/keys.js (changeTime run on every
   time of day to find the edges between groups; the counts). */
BOOKLET={
 title:'Watch, one step further: draw its state machine',
 intro:'Not a numbered book exercise: a classroom exercise on the Watch example. Model Watch, including doTransition() and changeTime(), as a finite state machine built from its state variables.',
 booklet:{
  system:'test-practice', group:'Problem sets', chapter:'ch8', chip:'Extra set', unit:'part',
  label:'The exercise', hint:'the Watch code, kept open',
  ex:'Classroom exercise on the Watch example', key:'here',
  views:[
   {kind:'text', title:'The exercise', html:'<p>Draw a finite state machine to model class <code>Watch</code>, including the methods <code>doTransition()</code> and <code>changeTime()</code>. Build it from the state variables, one step per part.</p>'+
    '<p>For the sketch pad in part (c), name the three states of the TIME mode <code>T0</code> (watch = 12:00), <code>T1</code> (watch = 12:01..12:59) and <code>T2</code> (watch = 01:00..11:59).</p>'},
   {kind:'code', title:'Watch', name:'Watch.java', nums:false, code:
'public class Watch\n'+
'{\n'+
'   // Constant values for the button (inputs)\n'+
'   private static final int NEXT = 0;\n'+
'   private static final int UP   = 1;\n'+
'   private static final int DOWN = 2;\n'+
'   // Constant values for the state\n'+
'   private static final int TIME      = 5;\n'+
'   private static final int STOPWATCH = 6;\n'+
'   private static final int ALARM     = 7;\n'+
'   // Primary state variable\n'+
'   private int mode = TIME;\n'+
'   // Three separate times, one for each state\n'+
'   private Time watch, stopwatch, alarm;\n'+
'\n'+
'   public Watch ()  // Constructor\n'+
'   {\n'+
'      watch = new Time();\n'+
'      stopwatch = new Time();\n'+
'      alarm = new Time();\n'+
'   }\n'+
'\n'+
'   public void doTransition (int button)  // Handles inputs\n'+
'   {\n'+
'      switch (mode)\n'+
'      {\n'+
'         case TIME:\n'+
'            if (button == NEXT)\n'+
'               mode = STOPWATCH;\n'+
'            else\n'+
'               watch.changeTime (button);\n'+
'            break;\n'+
'         case STOPWATCH:\n'+
'            if (button == NEXT)\n'+
'               mode = ALARM;\n'+
'            else\n'+
'               stopwatch.changeTime (button);\n'+
'            break;\n'+
'         case ALARM:\n'+
'            if (button == NEXT)\n'+
'               mode = TIME;\n'+
'            else\n'+
'               alarm.changeTime (button);\n'+
'            break;\n'+
'         default:\n'+
'            break;\n'+
'      }\n'+
'   }  // end doTransition()\n'+
'}'},
   {kind:'code', title:'Time', name:'Watch.java (inner class Time)', nums:false, code:
'public class Time   // inner class of Watch\n'+
'{\n'+
'   private int hour   = 0;\n'+
'   private int minute = 0;\n'+
'\n'+
'   // Increases or decreases the time.\n'+
'   // Rolls around when necessary.\n'+
'   public void changeTime (int button)\n'+
'   {\n'+
'      if (button == UP)\n'+
'      {\n'+
'         minute += 1;\n'+
'         if (minute >= 60)\n'+
'         {\n'+
'            minute = 0;\n'+
'            hour += 1;\n'+
'            if (hour > 12)\n'+
'               hour = 1;\n'+
'         }\n'+
'      }\n'+
'      else if (button == DOWN)\n'+
'      {\n'+
'         minute -= 1;\n'+
'         if (minute < 0)\n'+
'         {\n'+
'            minute = 59;\n'+
'            hour -= 1;\n'+
'            if (hour <= 0)\n'+
'               hour = 12;\n'+
'         }\n'+
'      }\n'+
'   }  // end changeTime()\n'+
'}'}
  ],
  graph:{nodes:['T0','T1','T2'], edges:'T0-T1, T1-T0, T1-T2, T2-T1, T2-T0, T0-T2', initial:['T0'], final:[],
   label:{T0:'TIME, 12:00',T1:'TIME, 12:01..12:59',T2:'TIME, 01:00..11:59'},
   pos:{T0:[0,0],T1:[200,0],T2:[400,0]}}
 }
};
