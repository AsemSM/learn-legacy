/* Problem set: book exercise 7.4 Q1 (Ammann and Offutt, 2nd ed., page 176), class Watch from Figures 7.38 and 7.39.
   The book prints Watch without line numbers; the authors' solution numbers it 1 to 100 and answers by those numbers, so the
   listing uses them. Lines 36 and 37 are the book's (if (hour > 12) hour = 1;); the solution's listing prints
   if (hour >= 12) hour = 0; on the same two lines, so no line number moves. Key: the authors' published solution
   (sol-7_4.md, parts b to d); part (a) has only the authors' discussion. Checked by ch7/_verify/keys.js (test-graph
   coupling engine for the six last-defs of changeTime and the button pair; a changeTime twin for which press tours which). */
BOOKLET={
 title:'Exercise 7.4, question 1: the Watch class',
 intro:'A class with an inner class: a watch with three times and three buttons. Draw the CFGs, list the call sites and the coupling du-pairs at each, then give tests for All-Coupling-Use.',
 booklet:{
  system:'test-practice', group:'Problem sets', chapter:'ch7', chip:'Problem set', unit:'part',
  label:'The exercise', hint:'the class, kept open',
  ex:'Book exercise 7.4, question 1', key:'sol',
  views:[
   {kind:'code', title:'Code', name:'Watch.java', start:1, nums:true, nodes:'line',
    code:
'public class Watch\n'+
'{\n'+
'   // Constant values for the button (inputs)\n'+
'   private static final int NEXT = 0;\n'+
'   private static final int UP   = 1;\n'+
'   private static final int DOWN = 2;\n'+
'\n'+
'   // Constant values for the state\n'+
'   private static final int TIME      = 5;\n'+
'   private static final int STOPWATCH = 6;\n'+
'   private static final int ALARM     = 7;\n'+
'\n'+
'   // Primary state variable\n'+
'   private int mode = TIME;\n'+
'\n'+
'   // Three separate times, one for each state\n'+
'   private Time watch, stopwatch, alarm;\n'+
'\n'+
'   // Inner class keeps track of hours and minutes\n'+
'   public class Time\n'+
'   {\n'+
'      private int hour   = 0;\n'+
'      private int minute = 0;\n'+
'\n'+
'      // Increases or decreases the time.\n'+
'      // Rolls around when necessary.\n'+
'      public void changeTime (int button)\n'+
'      {\n'+
'         if (button == UP)\n'+
'         {\n'+
'            minute += 1;\n'+
'            if (minute >= 60)\n'+
'            {\n'+
'               minute = 0;\n'+
'               hour += 1;\n'+
'               if (hour > 12)\n'+
'                  hour = 1;\n'+
'            }\n'+
'         }\n'+
'         else if (button == DOWN)\n'+
'         {\n'+
'            minute -= 1;\n'+
'            if (minute < 0)\n'+
'            {\n'+
'               minute = 59;\n'+
'               hour -= 1;\n'+
'               if (hour <= 0)\n'+
'                  hour = 12;\n'+
'            }\n'+
'         }\n'+
'      } // end changeTime()\n'+
'\n'+
'      public String toString ()\n'+
'      {\n'+
'         return (hour + ":" + minute);\n'+
'      } // end toString()\n'+
'   } // end class Time\n'+
'\n'+
'\n'+
'   public Watch () // Constructor\n'+
'   {\n'+
'      watch = new Time();\n'+
'      stopwatch = new Time();\n'+
'      alarm = new Time();\n'+
'   } // end Watch constructor\n'+
'\n'+
'   public String toString () // Converts values\n'+
'   {\n'+
'      return ("watch is: " + watch + "\\n"\n'+
'            + "stopwatch is: " + stopwatch + "\\n"\n'+
'            + "alarm is: " + alarm);\n'+
'   } // end toString()\n'+
'\n'+
'   public void doTransition (int button) // Handles inputs\n'+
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
'   } // end doTransition()\n'+
'} // end Watch'}
  ],
  after:'<p class="muted">The line numbers are the ones the published solution uses. A few printings roll the hour with <code>if (hour &gt;= 12) hour = 0;</code> on lines 36 and 37; the pairs are the same either way.</p>',
  /* the CFG of changeTime, nodes numbered by line (each part's steps draw the others) */
  graph:{nodes:['29','31','32','34','35','36','37','40','42','43','45','46','47','48','51'],
   edges:'29-31, 29-40, 31-32, 32-34, 32-51, 34-35, 35-36, 36-37, 36-51, 37-51, 40-42, 40-51, 42-43, 43-45, 43-51, 45-46, 46-47, 47-48, 47-51, 48-51',
   initial:['29'], final:['51'],
   pos:{29:[2,0],31:[1,1],32:[1,2],34:[0,3],35:[0,4],36:[0,5],37:[0,6],40:[3,1],42:[3,2],43:[3,3],45:[4,4],46:[4,5],47:[4,6],48:[4,7],51:[2,8]}}
 }
};
