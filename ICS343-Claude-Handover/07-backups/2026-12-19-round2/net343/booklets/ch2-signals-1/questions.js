function n(a,tol,slips,ask,w){return {a:a,norm:'num',tol:tol||0,slips:slips||{},ask:ask||'',w:w||8}}
function s(why,tag){return {why:why,tag:tag}}
function h(x){return {head:x}}
QB.push(
{id:'B-ch2-signals-1-1',part:'a',kind:'np-grid',ansFrom:'sol',src:'Book, Ch. 2, P2-1 and P2-2',prompt:'<p>Fill in the missing period or frequency. Watch the unit beside each blank. Three digits are enough.</p>',
 a:{head:['Wave','Frequency','Period'],chain:false,rows:[
  [h('1'),'24 Hz',{parts:[n('41.7',.1,{'0.0417':s('That is in seconds. The cell asks for milliseconds.','unit-slip'),'24':s('Divide 1 by the frequency.','period-frequency')},'What is 1/24 of a second, in milliseconds?'),'ms']}],
  [h('2'),'8 MHz',{parts:[n('0.125',.001,{'125':s('That is in nanoseconds. The cell asks for microseconds.','unit-slip')},'1 divided by 8 million, in millionths of a second?'),'µs']}],
  [h('3'),'140 kHz',{parts:[n('7.14',.02,{'0.00714':s('That is in milliseconds. The cell asks for microseconds.','unit-slip')},'1 divided by 140 000?'),'µs']}],
  [h('4'),{parts:[n('0.2',.001,{'5':s('Divide 1 by the period.','period-frequency')},'How many cycles of 5 s fit in one second?'),'Hz']},'5 s'],
  [h('5'),{parts:[n('83.3',.1,{'83333':s('That is in hertz. The cell asks for kilohertz.','unit-slip')},'1 divided by 12 millionths?'),'kHz']},'12 µs']]},
 steps:['Write the given value in basic units: 8 MHz = 8 000 000 Hz, 12 µs = 0.000012 s.','Divide 1 by it.','Change the result to the unit of the column. 1/8 000 000 s = 0.000000125 s = 0.125 µs.'],why:'Period and frequency are each one divided by the other.'},
{id:'B-ch2-signals-1-2',part:'b',kind:'np-grid',ansFrom:'sol',src:'Book, Ch. 2, P2-3',prompt:'<p>Give the phase of each sine wave in degrees, from 0 up to 360.</p>',
 a:{head:['At time 0','Phase'],chain:false,rows:[
  ['The wave is at its maximum',{parts:[n('90',0,{'0':s('Phase 0 starts at zero height, rising.','phase-fraction'),'180':s('At 180° the wave is at zero and falling.','phase-fraction')},'How much of a cycle has passed when a wave that started at zero reaches its top?'),'degrees']}],
  ['The wave reaches its maximum after 1/4 of a cycle',{parts:[n('0',0,{'90':s('It still needs a quarter cycle to reach the top, so it is only starting.','phase-fraction')},'Where is a wave that needs a quarter cycle to reach its top?'),'degrees']}],
  ['The wave reaches zero, rising, after 3/4 of a cycle',{parts:[n('90',0,{'270':s('3/4 of a cycle is still to come. How much has already passed?','phase-fraction')},'If 3/4 of the cycle is still to come, how much has passed?'),'degrees']}]]},
 steps:['A wave with phase 0 starts at zero and rises. It reaches its maximum after a quarter of a cycle.','A wave that is at its maximum at time 0 is already a quarter of a cycle along: 1/4 × 360° = 90°.','A wave that comes to its starting point only after 3/4 of a cycle has 1/4 behind it: 90° again. It is the same wave as the first.'],why:'Phase = the fraction of the cycle that has already passed × 360°.'},
{id:'B-ch2-signals-1-3',part:'c',kind:'np-grid',ansFrom:'sol',src:'Book, Ch. 2, P2-5 and P2-9',prompt:'<p>Complete the ranges.</p>',
 a:{head:['Signal','Lowest','Highest','Middle','Bandwidth'],chain:false,rows:[
  [h('A'),'100 Hz',{parts:[n('2100',0,{'2000':s('That is the bandwidth itself. Add it to the lowest frequency.','bandwidth-from-zero'),'1900':s('The highest frequency lies above the lowest, so add.','bandwidth-edge')},'Which frequency lies one bandwidth above the lowest?',6),'Hz']},{parts:[n('1100',0,{'1000':s('That is half the bandwidth. Start from the lowest frequency.','bandwidth-half')},'What is halfway between the two ends?',6),'Hz']},'2000 Hz'],
  [h('B'),'10 kHz','30 kHz',{parts:[n('20',0,{},'What is halfway between 10 and 30?',5),'kHz']},{parts:[n('20',0,{'30':s('That is the highest frequency. Subtract the lowest.','bandwidth-from-zero'),'40':s('That adds the ends. Subtract them.','bandwidth-sum')},'Highest minus lowest?',5),'kHz']}],
  [h('C'),{parts:[n('40',0,{'-60':s('Go down by half the bandwidth only.','bandwidth-half')},'How far below the middle is the lower end?',5),'kHz']},{parts:[n('240',0,{'340':s('Go up by half the bandwidth only.','bandwidth-half')},'How far above the middle is the upper end?',5),'kHz']},'140 kHz','200 kHz']]},
 steps:['A: the highest frequency is 100 + 2000 = 2100 Hz. The middle is (100 + 2100) / 2 = 1100 Hz.','B: the bandwidth is 30 − 10 = 20 kHz, and the middle is 20 kHz.','C: half of 200 is 100, so the range is 140 − 100 = 40 to 140 + 100 = 240 kHz.'],why:'One subtraction, or half the bandwidth to each side of the middle.'}
);
