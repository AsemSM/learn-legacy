/* ICS 343 Chapter 2: The physical layer. Two parts: signals, then coding and multiplexing. Plan: STORY.md.
   Figures come from systems/net-line (README there); one-off figures are in widgets.js. Slide ids are stable. */
var LESSON={name:'The physical layer: signals, line codes and sharing a link',
  sections:['Start','Signals','Frequency and bandwidth','Damage and speed limits','Line codes','Block codes and devices','Sharing by frequency','Sharing by time','Spreading and switching','Mixed review'],
  keyPoints:[
   'The physical layer turns the bits of a frame into a signal, and the signal back into bits, again on every link.',
   'A sine wave is fixed by amplitude, frequency and phase. Period = 1 / frequency. Wavelength = propagation speed × period.',
   'Bandwidth is the highest frequency minus the lowest one in the signal.',
   'Attenuation loses energy, distortion changes the shape, noise adds something that was never sent. SNR in dB = 10 log10(SNR).',
   'Nyquist, no noise: 2 × B × log2(levels). Shannon, with noise: B × log2(1 + SNR), with SNR as a ratio.',
   'NRZ-L: 0 high, 1 low. NRZ-I: 1 inverts. Manchester: 0 falls in the middle, 1 rises. Differential Manchester: a change at the start means 0. AMI: 1s alternate. Pseudoternary: 0s alternate.',
   'Average signal rate: N/2 baud for the NRZ codes and AMI, N baud for RZ and the Manchester codes, the price of a clock in every bit.',
   '4B/5B swaps 4 bits for 5 so that no long run of 0s reaches the line code.',
   'FDM gives each channel a band: n channels need n − 1 guard bands. TDM gives each input a slot: frame rate = units per second of one input.',
   'T-1: 24 channels × 8 bits + 1 framing bit = 193 bits, 8000 frames per second, 1.544 Mbps.'],
  reading:'Data Communications and Networking with TCP/IP Protocol Suite, 6th edition: Chapter 2'};

/* notation tokens, linked words, term peeks (systems/reading). Keys of symbols carry the chapter so they cannot meet another chapter's letter */
function ch2_n(k,h,ln,t,v){return '<span class="nt" data-k="'+k+'"'+(t?' data-t="'+t+'"':'')+(v?' data-v="'+v+'"':'')+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch2_s(h,t,ln,v){return ch2_n('sym',h,ln,t,v)}
function ch2_b(h,ln){return ch2_n('bits',h,ln)}
function ch2_f(h){return '<p class="nt-disp">'+ch2_n('pred',h)+'</p>'}
function ch2_fi(h){return ch2_n('pred',h)}
function ch2_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function ch2_tm(h,t,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||h)+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function ch2_beats(l){return '<ol class="beats">'+l.map(function(b){return '<li class="beat"'+(b.show?' data-show="'+b.show+'"':'')+(b.build?' data-build="'+b.build+'"':'')+'><p class="bt">'+b.t+'</p><div class="bb"><p>'+b.p.split('|').join('</p><p>')+'</p></div></li>'}).join('')+'</ol>'}
function ch2_tab(head,rows,cls){return '<table class="plain'+(cls?' '+cls:'')+'">'+(head?'<tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>':'')+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function ch2_host(n){return '<div id="ch2-'+n+'"></div>'}
var ch2_F=ch2_s('f','frequency f'),ch2_T=ch2_s('T','period T'),ch2_LAM=ch2_s('λ','wavelength'),ch2_V=ch2_s('v','propagation speed'),ch2_B=ch2_s('B','bandwidth B'),ch2_L=ch2_s('L','levels L'),ch2_N=ch2_s('N','data rate N'),ch2_S=ch2_s('S','signal rate S'),ch2_R=ch2_s('r','ratio r'),ch2_SNR=ch2_tm('SNR');

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'ICS 343 · Chapter 2',h:'The physical layer: how bits travel on a wire, and how many users can share it',hero:true,
 idea:'<p>Every chapter so far moved frames and packets. Neither can travel by itself. A copper cable carries electricity and a fibre carries light, nothing else.</p>'+
  '<p><b>So how does a row of bits become something a cable can carry, how fast can it go, and how do many conversations share one cable?</b></p>'+
  '<p>The first part follows one signal down a cable, from the numbers that describe it to the speed limit set by noise. The second part picks the voltages that stand for 0 and 1, then packs many users onto one link.</p>',
 b:ch2_tab(['Section','What you will be able to do'],[
  ['Signals','Read amplitude, frequency, phase and wavelength off a wave'],
  ['Frequency and bandwidth','Turn a signal into its spectrum and measure it'],
  ['Damage and speed limits','Name three impairments; use Nyquist and Shannon'],
  ['Line codes','Draw and decode eight waveforms'],
  ['Block codes and devices','Encode with 4B/5B; say what each device does'],
  ['Sharing by frequency, sharing by time','Compute guard bands, slots, frames and link rates'],
  ['Spreading and switching','Tell frequency hopping from chip codes; name the parts of a packet switch']]),
 key:'Bits become signals, signals have a speed limit, and one link can carry many of them.'},

/* ===================== 1 Signals ===================== */
{id:'bits-to-signals',s:1,t:'Signals',h:'The layer that turns bits into something physical',
 idea:'<p>In every chapter so far a frame simply went from one device to the next. How it got through the cable was left open. Alice sends Bob a file. When it leaves her data-link layer it is a frame, a row of bits in memory. Bits in memory cannot cross a room.</p>'+
  '<p>Her '+ch2_tm('physical layer')+' takes '+ch2_lk('the bits','bits')+' and makes '+ch2_lk('a signal','wave')+' out of them. A '+ch2_tm('signal')+' is a voltage, a light or a radio wave that changes with time. At the other end of the link, the next physical layer reads the bits back from it.</p>'+
  '<p>This happens on every link. Alice\'s signal ends at '+ch2_lk('the router','node:R')+', which recovers the bits and makes a fresh signal for the next link.</p>'+
  '<p><b>The physical layer is the only layer that deals with the connection itself:</b> the cables, the connectors, the frequencies and the pulses that stand for 0 and 1.</p>'+
  '<p>That signal is the subject of the whole chapter: first how to describe it, then how fast it can carry bits, and at the end how many users can share one cable.</p>',
 b:ch2_host('hop'),after:'ch2_hop',
 key:'The data-link layer hands over a frame; the physical layer carries its bits across one link as a signal.'},

{id:'analog-digital',s:1,t:'Signals',h:'Smooth or stepped: analog and digital',
 idea:'<p>The physical layer makes a signal. There are two kinds of signal, and they are measured in different ways, so we must tell them apart first. The hands of a wall clock pass through every position between 8:05 and 8:06. A digital clock jumps from 8:05 to 8:06 with nothing in between.</p>'+
  '<p>Information comes in both kinds. '+ch2_tm('Analog','analog')+' data is continuous, like the position of the hands or a voice. '+ch2_tm('Digital','digital')+' data has separate states, like the minutes on the display or the bits of a file.</p>'+
  '<p>Signals come in the same two kinds. '+ch2_lk('An analog signal','tr:an')+' passes through infinitely many levels. '+ch2_lk('A digital signal','tr:dg')+' uses only a limited number of them, often as few as 1, 0 and −1.</p>'+
  '<p><b>The data and its signal need not be the same kind.</b> A file is digital data, and a telephone line carries it as an analog signal.</p>',
 b:ch2_host('ad'),after:'ch2_ad',
 key:'Analog means any value in between; digital means a limited set of values. Data and signals can each be either.'},

{id:'periodic',s:1,t:'Signals',h:'Does the pattern repeat?',
 idea:'<p>Watch '+ch2_lk('the upper wave','wave:1')+'. It finishes a pattern and starts the same one again. A signal that does this is '+ch2_tm('periodic')+'. One complete pattern is a '+ch2_tm('cycle')+', and the time one cycle takes is the '+ch2_tm('period')+'. Here '+ch2_lk('the period','period:1')+' is 1/6 of a second.</p>'+
  '<p>'+ch2_lk('The lower signal','tr:np')+' carries the bits '+ch2_b('10110001')+'. Its level follows the data, and data does not repeat on a schedule, so this signal is '+ch2_tm('nonperiodic')+'.</p>'+
  '<p>Analog or digital, periodic or not, that makes four kinds of signal. <b>Networks mostly use two: periodic analog signals and nonperiodic digital signals.</b> The first kind is described by how often it repeats, the second by how many bits it sends each second. The next slides take the repeating kind.</p>',
 b:ch2_host('per')+ch2_host('per2'),after:'ch2_per',
 key:'A periodic signal repeats one cycle every period. A signal that carries data as levels is usually nonperiodic.'},

{id:'sine',s:1,t:'Signals',h:'The sine wave: how high and how often',
 idea:'<p>The simplest periodic analog signal is the '+ch2_tm('sine wave')+': one smooth arc above the time axis, one below it, again and again. It cannot be taken apart into simpler waves.</p>'+
  '<p>Three numbers describe the whole wave. The first is its '+ch2_tm('peak amplitude')+', the greatest height it reaches, '+ch2_lk('5 volts','peak:2')+' here. A higher wave carries more energy.</p>'+
  '<p>The second is its '+ch2_tm('frequency')+' '+ch2_F+', the number of cycles in one second, measured in hertz (Hz). '+ch2_lk('The upper wave','wave:1')+' fits 12 cycles into '+ch2_lk('one second','second:1')+', so it runs at 12 Hz. '+ch2_lk('The lower wave','wave:2')+' runs at 6 Hz, and '+ch2_lk('one cycle','period:2')+' takes 1/6 of a second.</p>'+
  '<p>Where does 1/6 come from? Six equal cycles share one second, so each gets 1/6 of it. <b>The time of one cycle is 1 divided by the number of cycles per second.</b> With '+ch2_T+' for the period in seconds and '+ch2_F+' for the frequency in hertz:</p>'+ch2_f('T = 1 / f &nbsp; and &nbsp; f = 1 / T')+
  '<p>The upper wave in the picture has 12 cycles in the second, so its period is 1 / 12 = 0.083 s. Half of the lower one, since it repeats twice as often.</p><p>Periods are often given in ms: 1 ms = 0.001 s, so 100 ms = 0.1 s, and f = 1 / 0.1 = 10 Hz.</p>',
 b:ch2_host('sine'),after:'ch2_sine',
 key:'Frequency counts cycles per second; the period is the time of one cycle. 6 Hz means a period of 1/6 s.'},

{id:'phase',s:1,t:'Signals',h:'Phase: where the wave stands at time 0',
 idea:'<p>Two waves can have the same height and the same frequency and still differ: one may start earlier. The third number says where the wave is in its cycle at time 0. It is the '+ch2_tm('phase')+'.</p>'+
  '<p>A full cycle is 360 degrees. '+ch2_lk('The first wave','wave:1')+' starts at zero and rises, so its phase is 0°. '+ch2_lk('The second','wave:2')+' is already a quarter of a cycle along, at its peak, so its phase is 90°. '+ch2_lk('The third','wave:3')+' is half a cycle along, at zero and falling, so its phase is 180°.</p>'+
  '<p>You can see the pattern in these three. A quarter of a cycle is a quarter of 360°, and half a cycle is half of 360°. So for any wave, find which part of a cycle it is ahead, and take the same part of 360°:</p>'+ch2_f('phase = part of a cycle × 360°')+
  '<p>A wave that is 1/6 of a cycle ahead has a phase of 1/6 × 360 = 60°. Some questions want radians. That is only another unit for the same angle, with 2π for a full cycle instead of 360°, so here it is 1/6 × 2π = π/3, about 1.05 radians.</p>'+
  '<p><b>Phase is a shift along the time axis, not a change of shape.</b></p>'+
  '<p>Height, frequency and phase: these three numbers describe a sine wave completely.</p>',
 b:ch2_host('phase'),after:'ch2_phase',
 key:'Phase = fraction of a cycle × 360°. A quarter of a cycle is 90°, half a cycle is 180°.'},

{id:'wavelength',s:1,t:'Signals',h:'Wavelength: the same wave measured with a ruler',
 idea:'<p>So far you stood at one point and measured the wave with a clock. Now look at the whole cable and use a ruler. The length of one cycle is the '+ch2_tm('wavelength')+' '+ch2_LAM+'.</p>'+
  '<p>Drag the time back to '+ch2_s('t','time t')+' and then forward. While one period passes, '+ch2_lk('the front of the wave','front')+' moves forward by '+ch2_lk('exactly one wavelength','lam')+'. So how long is it? The front moves with the speed of the signal, '+ch2_V+', for the time of one cycle, '+ch2_T+'. Distance is speed multiplied by time:</p>'+ch2_f('λ = v × T = v / f')+
  '<p>The second form is handy, since questions usually give the frequency.</p>'+
  '<p>Take a wave of 100 MHz in a cable where signals move at 2 × 10⁸ metres per second. In one second 100 million cycles leave the sender, and the first of them has moved 200 million metres. They share that distance equally: 200 million / 100 million = 2 metres for each cycle.</p>'+
  '<p><b>The sender sets the frequency; the medium sets the speed.</b> In air signals are faster, 3 × 10⁸ m/s, so the same wave stretches to 3 metres.</p>'+
  '<p>Now you can describe a single sine wave in every way. Signals that carry data contain many of them, and that is our next topic.</p>',
 b:ch2_host('lam'),after:'ch2_lam',
 key:'Wavelength is the distance a wave travels in one period: propagation speed divided by frequency.'},

{id:'check-period',s:1,t:'Check · Period',h:'A wave on the screen',src:'Generated',
 q:'One cycle of a sine wave takes 20 ms. What is its frequency?',o:['20 Hz','50 Hz','0.05 Hz','50 kHz'],a:1,
 miss:{0:{why:'That copies the number. The frequency is one divided by the period, 1 / 0.02 s.',tag:'period-frequency'},2:{why:'That divides 1 by 20 and forgets that 20 ms is 0.02 s.',tag:'unit-slip'},3:{why:'That turns milliseconds into microseconds: 1 / 0.00002 s would be 50 kHz.',tag:'unit-slip'}},
 whyNot:{0:'That copies the number. The frequency is one divided by the period.',2:'20 ms is 0.02 s, not 20 s.',3:'That treats 20 ms as 20 µs.'},
 why:'f = 1 / T = 1 / 0.02 s = 50 cycles per second.',hint:'Write the period in seconds first.'},

{id:'check-lambda',s:1,t:'Check · Wavelength',h:'The same wave, another medium',src:'Generated',
 q:'A 10 MHz wave passes from a cable (2 × 10⁸ m/s) into air (3 × 10⁸ m/s). What happens to it?',o:['Its frequency rises to 15 MHz and its wavelength stays the same','Both its frequency and its wavelength rise by half','Its frequency stays 10 MHz and its wavelength grows from 20 m to 30 m','Its frequency stays 10 MHz and its wavelength shrinks from 30 m to 20 m'],a:2,
 miss:{0:{why:'The sender sets the frequency. The medium only changes the speed, so the wavelength has to change.',tag:'wavelength-frequency'},1:{why:'If the frequency rose with the speed, the wavelength would not change at all.',tag:'wavelength-frequency'},3:{why:'The direction is reversed: the wave moves faster in air, so it covers more distance per period.',tag:'wavelength-direction'}},
 whyNot:{0:'The sender fixes the frequency; the medium fixes the speed.',1:'The frequency does not depend on the medium.',3:'The wave is faster in air, so each cycle covers more distance.'},
 why:'λ = v / f: 2 × 10⁸ / 10⁷ = 20 m in the cable and 3 × 10⁸ / 10⁷ = 30 m in air.',hint:'Which of the two numbers belongs to the sender, and which to the medium?'},

/* ===================== 2 Frequency and bandwidth ===================== */
{id:'domains',s:2,t:'Frequency and bandwidth',h:'From a wave to a single spike',
 idea:'<p>Drawing a sine wave cycle after cycle repeats the same news. Only two facts matter: how high and how often.</p>'+
  '<p>So draw those two facts instead. This will make it easy to see which frequencies a signal uses, and whether a cable can carry them. Put frequency on the horizontal axis and give each wave one spike, as tall as its peak. A plot over time is the '+ch2_tm('time domain')+'; this new one is the '+ch2_tm('frequency domain')+', also called the spectrum.</p>'+
  '<p>In the upper plot, three signals share one second. '+ch2_lk('One stays at 15 V','part:1')+' and never repeats, so its frequency is 0. '+ch2_lk('One reaches 10 V','part:2')+' at 8 Hz. '+ch2_lk('One reaches 5 V','part:3')+' at 16 Hz. They are hard to tell apart.</p>'+
  '<p>In the lower plot, the same three signals are '+ch2_lk('three','f:0')+' '+ch2_lk('separate','f:8')+' '+ch2_lk('spikes','f:16')+'. <b>One sine wave in time is one spike in frequency.</b></p>',
 b:ch2_host('dom')+ch2_host('dom2'),after:'ch2_dom',
 key:'Time domain: amplitude against time. Frequency domain: amplitude against frequency, one spike per sine wave.'},

{id:'composite',s:2,t:'Frequency and bandwidth',h:'One sine wave carries no message',
 idea:'<p>Why draw a spectrum for many waves, when one wave is so simple? Because one wave alone cannot carry data. The power company sends one 60 Hz sine wave to your house. It carries energy, and it tells you nothing new. A burglar alarm can use one too, and all it can say is "danger".</p>'+
  '<p>To carry data a signal has to keep changing, and a changing signal is more than one sine wave. It is a '+ch2_tm('composite signal')+', a sum of sine waves with different frequencies, amplitudes and phases.</p>'+
  '<p>The '+ch2_lk('dashed line','square:1')+' is the stepped signal we would like to send. Press the first button to see one sine wave at frequency '+ch2_F+'. Then add a smaller one at 3'+ch2_F+', and a smaller one still at 9'+ch2_F+'. '+ch2_lk('The sum','wave:1')+' gets closer to the steps each time.</p>'+
  '<p><b>Sharper corners need higher frequencies.</b> A link that cannot carry high frequencies cannot carry sharp steps.</p>',
 b:ch2_host('comp'),after:'ch2_comp',
 key:'Any composite signal is a sum of sine waves. Sending data needs several frequencies, not one.'},

{id:'bandwidth',s:2,t:'Frequency and bandwidth',h:'Bandwidth: how wide the spectrum is',
 idea:'<p>How wide is the range of frequencies a signal uses? A composite signal occupies a range of frequencies. The width of that range is its '+ch2_tm('bandwidth')+': the highest frequency minus the lowest. A single sine wave has one frequency, so its bandwidth is 0.</p>'+
  '<p>Both signals on the right run from 1000 Hz to 5000 Hz, so '+ch2_lk('both bandwidths','bw')+' are 5000 − 1000 = 4000 Hz.</p>'+
  '<p>They differ in one way. The first is periodic, and its spectrum is a row of '+ch2_lk('separate spikes','f:1000 f:1500 f:2000 f:2500 f:3000 f:3500 f:4000 f:4500 f:5000')+'. The second is nonperiodic, and its spectrum is '+ch2_lk('continuous','area')+': every frequency in the range is present. A human voice is like that, with frequencies from 0 to 4 kHz.</p>'+
  '<p>A cable or a radio channel has a bandwidth too, the range of frequencies it lets through. <b>A signal fits only if its whole range fits inside the channel\'s range.</b></p>',
 b:ch2_host('bw')+ch2_host('bw2'),after:'ch2_bw',
 key:'Bandwidth = highest frequency − lowest frequency. Periodic signals have spikes; nonperiodic ones have a continuous spectrum.'},

{id:'bandwidth-worked',s:2,t:'Frequency and bandwidth',h:'Three bandwidth problems, worked',
 idea:'<p>A signal gets through a channel only if its whole range fits. That is why questions ask for the width of the range, or for one of its ends. There is only one formula behind all of them:</p>'+ch2_f('bandwidth = highest frequency − lowest frequency')+
  '<p><b>How wide is it?</b> '+ch2_lk('A signal is the sum of five sine waves','f:100 f:300 f:500 f:700 f:900')+' at 100, 300, 500, 700 and 900 Hz. The highest is 900 and the lowest is 100, so the bandwidth is 900 − 100 = 800 Hz. The three waves in between change nothing.</p>'+
  '<p><b>Where does it begin?</b> A signal is 20 Hz wide and its highest frequency is 60 Hz. The lowest one lies 20 below the highest: 60 − 20 = 40 Hz.</p>'+
  '<p><b>Where are both ends?</b> '+ch2_lk('A nonperiodic signal','area')+' is 200 kHz wide, and its middle is at 140 kHz. Then half of the width, 100 kHz, lies below the middle and half above it. It begins at 140 − 100 = 40 kHz and ends at 140 + 100 = 240 kHz.</p>'+
  '<p><b>When the middle is given, go half the bandwidth each way, not the whole of it.</b></p>'+
  '<p>That is all you need about bandwidth. If the signal fits the channel it gets through, but not unharmed. What happens to it on the way comes next.</p>',
 b:ch2_host('bww')+ch2_host('bww2'),after:'ch2_bww',
 key:'Highest − lowest = bandwidth. From a middle frequency, go half the bandwidth to each side.'},

{id:'check-bandwidth',s:2,t:'Check · Bandwidth',h:'Read the range',src:'Generated',
 q:'A composite signal has a bandwidth of 60 kHz and its middle frequency is 150 kHz. What is its highest frequency?',o:['210 kHz','180 kHz','120 kHz','90 kHz'],a:1,
 miss:{0:{why:'That adds the whole bandwidth to the middle. Only half of it lies above the middle.',tag:'bandwidth-half'},2:{why:'That is the lowest frequency, 150 − 30.',tag:'bandwidth-edge'},3:{why:'That subtracts the bandwidth from the middle. The question asks for the highest frequency, above the middle.',tag:'bandwidth-edge'}},
 whyNot:{0:'Only half of the bandwidth lies above the middle.',2:'That is the lowest frequency.',3:'The highest frequency is above the middle.'},
 why:'Half of 60 kHz is 30 kHz, so the range is 120 to 180 kHz.',hint:'How much of the range lies on each side of the middle?'},

{id:'check-spectrum',s:2,t:'Check · Spectrum',h:'What kind of signal is it?',src:'Generated',
 q:'The spectrum of a signal is a filled, continuous shape from 300 Hz to 3400 Hz. What can you say about the signal?',o:['It is periodic, because its spectrum has no gaps','It is one sine wave with a frequency of 3100 Hz','It is nonperiodic, because it holds every frequency in a range','It is digital, because its spectrum has two edges'],a:2,
 miss:{0:{why:'A periodic signal has separate spikes. No gaps is the sign of a nonperiodic one.',tag:'periodic-spectrum'},1:{why:'A sine wave is a single spike. 3100 Hz is the bandwidth here, not a frequency.',tag:'one-sine-one-spike'},3:{why:'Every spectrum of limited width has two edges. They do not say whether the signal is stepped or smooth.',tag:'periodic-spectrum'}},
 whyNot:{0:'A periodic signal has separate spikes.',1:'A single sine wave is one spike.',3:'The edges only give the bandwidth.'},
 why:'Separate spikes mean periodic, a continuous shape means nonperiodic. A voice on a telephone line looks like this.',hint:'Compare the two spectra in the bandwidth slide.'},

/* ===================== 3 Damage and speed limits ===================== */
{id:'attenuation',s:3,t:'Damage and speed limits',h:'Attenuation: the signal gets weaker',
 idea:'<p>What is received is never exactly what was sent. The damage on the way, '+ch2_tm('transmission impairment','impairment')+', comes in three forms, and the next slides take them one at a time. The first is loss.</p>'+
  '<p>A cable resists the signal and turns part of its energy into heat. So the signal '+ch2_lk('arrives','pt:2')+' with the same shape as '+ch2_lk('the original','pt:1')+', only smaller. This loss is '+ch2_tm('attenuation')+', and the longer the cable, the more of it there is.</p>'+
  '<p>The fix is to make the signal large again before it becomes too weak to read. For an analog signal an '+ch2_tm('amplifier')+' does that: it multiplies whatever reaches it and '+ch2_lk('puts the height back','pt:3')+'. That has a price. What reaches the amplifier is the signal plus the noise it picked up on the way, so the noise is made just as large.</p>'+
  '<p>A digital link can do better. A repeater reads each bit, decides whether it was a 0 or a 1, and sends a fresh, clean copy. The noise is left behind instead of being made larger.</p>',
 b:ch2_host('att'),after:'ch2_att',
 key:'Attenuation: same shape, lower height. An amplifier enlarges the noise too; a repeater regenerates clean bits.'},

{id:'decibel',s:3,t:'Damage and speed limits',h:'Decibels: how much was lost or gained',
 idea:'<p>How much weaker is the signal at the end of a cable than at the start? The answer is given in '+ch2_tm('decibels','decibel')+' (dB).</p>'+
  '<p>Start with a plain ratio. You send 10 mW into a cable and 5 mW comes out. The power at the end divided by the power at the start is 5 ÷ 10 = 1/2. Half is left.</p>'+
  '<p>Decibels write the same ratio in another form:</p>'+ch2_f('dB = 10 × log10(P2 / P1)')+
  '<p>P1 is the power where the measured part begins. P2 is the power where it ends.</p>'+
  '<p>The log10 asks one question: 10 to which power gives this number? 10 is 10¹, so log10(10) = 1. 100 is 10², so log10(100) = 2. A number below 1 gives a negative answer: log10(0.5) = −0.3. Other values come from the calculator.</p>'+
  '<p>Now the cable that lets half through: 10 × log10(1/2) = 10 × (−0.3) = −3 dB.</p>'+
  '<p><b>The sign carries the meaning. Minus is a loss, plus is a gain. So −3 dB says that half of the power was lost.</b></p>',
 b:ch2_tab(['Power at the end is','In dB'],[['twice the start','+3 dB'],['the same as the start','0 dB'],['half of the start','−3 dB'],['10 times the start','+10 dB'],['one tenth of the start','−10 dB'],['100 times the start','+20 dB']]),
 key:'dB = 10 × log10(P2 / P1). Negative is a loss, positive a gain.'},

{id:'decibel-path',s:3,t:'Damage and speed limits',h:'A whole path in decibels: add the parts',
 idea:'<p>Why use decibels, when a ratio says the same thing? Because a real path is a chain: cable, then amplifier, then cable. With ratios you must multiply the parts. With decibels you add them.</p>'+
  '<p>Take a cable that lets half of the power through. In decibels it is 10 × log10(1/2) = −3 dB. After it comes an amplifier that makes the power 10 times as large: 10 × log10(10) = +10 dB.</p>'+
  '<p>For the whole path, add the two with their signs: −3 + 10 = +7 dB.</p>'+
  '<p>Check it with ratios. Half, then 10 times, is 5 times the power you sent. And 10 × log10(5) = 10 × 0.7 = 7 dB. The same answer, without multiplying anything.</p>'+
  '<p><b>If a question gives powers, divide the end by the start, take log10, and multiply by 10. If it gives each part in dB, add the parts with their signs.</b></p>',
 b:ch2_tab(['Part','Power is multiplied by','In dB'],[['cable','1/2','−3'],['amplifier','10','+10'],['whole path','1/2 × 10 = 5','−3 + 10 = <b>+7</b>']],'ch2-tab'),
 key:'Along a path, add the dB of each part. It gives the same answer as multiplying the ratios.'},

{id:'distortion',s:3,t:'Damage and speed limits',h:'Distortion: the parts arrive out of step',
 idea:'<p>An amplifier cannot repair everything. A composite signal is a sum of sine waves, and in a cable each frequency travels at its own speed.</p>'+
  '<p>At the sender '+ch2_lk('the parts','part:1 part:2')+' start together and add up to '+ch2_lk('a clean, square-looking shape','wave:1')+'. On the way the faster part gets ahead. Every part still arrives whole, but shifted against the others, so they no longer start their cycles together: their phases do not match any more.</p>'+
  '<p>Adding them up now gives '+ch2_lk('a different shape','wave:3')+'. A signal whose form has changed has suffered '+ch2_tm('distortion')+'.</p>'+
  '<p><b>Distortion needs at least two frequencies.</b> A single sine wave can be delayed, but it has no other part to fall out of step with.</p>',
 b:ch2_host('dist'),after:'ch2_dist',
 key:'Distortion changes the shape, because each frequency has its own speed and its own delay.'},

{id:'blur',s:3,t:'Damage and speed limits',h:'Why fast bits blur on a real cable',
 idea:'<p>Attenuation and distortion are not equal for all frequencies. A cable weakens high frequencies more than low ones, and delays them differently. That one fact connects the last slides into a single story.</p>'+
  '<p>A stream of bits is a staircase, and a staircase is a sum of sine waves, with the sharp corners in the high ones. The cable weakens and shifts exactly those. So the corners round off and each step spreads into the time of its neighbour.</p>'+
  '<p>At a slow bit rate each step is long, and a little spreading does not matter: in the middle of the bit the level is still clear. Make the bits faster and the steps shorter, and the same spreading now reaches into the next bit. The receiver can no longer tell a 1 from a 0. This mixing is called intersymbol interference.</p>'+
  '<p><b>So a channel that passes only a limited range of frequencies can carry only a limited number of steps per second.</b> The next slides turn this into numbers: Nyquist for the steps, Shannon for the noise.</p>',
 key:'High frequencies suffer most, so fast steps blur into each other. Bandwidth limits the bit rate.'},

{id:'noise',s:3,t:'Damage and speed limits',h:'Noise: something nobody sent',
 idea:'<p>The third form of damage adds to the signal. '+ch2_tm('Noise','noise')+' is an '+ch2_lk('unwanted signal','wave:2')+' that mixes with '+ch2_lk('the one you sent','wave:1')+', so the receiver gets '+ch2_lk('their sum','wave:3')+'.</p>'+
  '<p>'+ch2_tm('Thermal noise','thermal noise')+' comes from electrons moving at random in the wire. '+ch2_tm('Induced noise','induced noise')+' comes from outside sources such as motors. '+ch2_tm('Crosstalk','crosstalk')+' is the effect of one wire on the wire beside it.</p>'+
  '<p>A little noise does no harm to a strong signal. So what matters is how many times stronger the signal is, and you find that by dividing the two average powers. The result is the '+ch2_tm('signal-to-noise ratio (SNR)','SNR')+':</p>'+ch2_f('SNR = signal power / noise power')+
  '<p>Take a signal of 10 milliwatts and noise of 1 microwatt. You can divide only if both are in the same unit, so write the signal as 10 000 microwatts. Then the SNR is 10 000 / 1 = 10 000. The signal is ten thousand times as strong as the noise. <b>A high SNR means a clean signal.</b></p>'+
  '<p>It is a ratio of two powers, so it can be written in decibels too, with 10 × log10 of the ratio: 10 × log10(10 000) = 10 × 4 = 40 dB. Both numbers say the same thing.</p>'+
  '<p>Keep the SNR in mind. It decides how fast a channel can be.</p>',
 b:ch2_host('noise'),after:'ch2_noise',
 key:'SNR = average signal power / average noise power. In decibels it is 10 × log10 of that ratio.'},

{id:'check-impairment',s:3,t:'Check · Damage',h:'Which damage is it?',src:'Generated',
 q:'A signal built from three frequencies arrives at full strength, with nothing added, yet its shape is different because one frequency came late. What happened?',o:['Attenuation','Crosstalk','Thermal noise','Distortion'],a:3,
 miss:{0:{why:'Attenuation is a loss of energy. This signal arrived at full strength.',tag:'impairment-kind'},1:{why:'Crosstalk is noise from a neighbouring wire. Here nothing was added.',tag:'impairment-kind'},2:{why:'Thermal noise adds a random signal. Here nothing was added.',tag:'impairment-kind'}},
 whyNot:{0:'The signal kept its strength.',1:'Nothing was added from another wire.',2:'Nothing random was added.'},
 why:'Different delays for different frequencies change the sum, which is distortion.',hint:'Was something lost, added, or moved?'},

{id:'levels',s:3,t:'Damage and speed limits',h:'More levels, more bits in every step',
 idea:'<p>How many bits per second can a channel carry? First count the bits in a stepped signal. It is measured by its '+ch2_tm('bit rate')+', the number of bits sent in one second, in bits per second (bps).</p>'+
  '<p>'+ch2_lk('The upper signal','sig:1')+' has two levels. One level stands for one bit, 0 or 1. So eight steps in a second carry 8 bps.</p>'+
  '<p>'+ch2_lk('The lower signal','sig:2')+' also makes eight steps, but it has four levels. Four levels can name '+ch2_lk('the pairs 00, 01, 10 and 11','el:2,1 el:2,2 el:2,3 el:2,5')+'. Two bits per step give 8 × 2 = 16 bps.</p>'+
  '<p>What about 8 levels, or 16? Each extra bit doubles the number of patterns: 1 bit needs 2 levels, 2 bits need 4, 3 bits need 8. So count how many times you double 1 to reach the number of levels. This count is called log2. With '+ch2_L+' for the number of levels:</p>'+ch2_f('bits in each step = log2(L)')+
  '<p>To reach 8 you double three times, 2 × 2 × 2. So each step carries 3 bits, and eight steps a second make 8 × 3 = 24 bps.</p>'+
  '<p><b>To double the bits per step, you square the number of levels.</b> The levels crowd together, and a little noise can push one into the next.</p>',
 b:ch2_host('lev'),after:'ch2_lev',
 key:'Bit rate = bits per second. A signal with L levels carries log2(L) bits in each step.'},

{id:'pages-rate',s:3,t:'Damage and speed limits',h:'How fast must the line be for 100 pages a second?',
 idea:'<p>Bits per second is also how a job is measured. A program must download text at 100 pages per second. Nobody tells you the bit rate, so build it up from something you can picture: one page.</p>'+
  '<p>A page has about 24 lines with 80 characters in each. That is 24 × 80 = 1920 characters.</p>'+
  '<p>One character is stored in 8 bits, so one page is 1920 × 8 = 15,360 bits.</p>'+
  '<p>Every second 100 such pages must arrive: 15,360 × 100 = 1,536,000 bits per second.</p>'+ch2_f('1,536,000 bps = 1.536 Mbps')+
  '<p><b>When a question gives you pages, pictures or songs, first ask how many bits one of them has. Then multiply by how many you need in one second.</b></p>',
 b:ch2_tab(['Step','Work','Result'],[['characters on a page','24 × 80','1,920'],['bits on a page','1,920 × 8','15,360'],['bits in a second','15,360 × 100','<b>1,536,000</b>']],'ch2-tab'),
 key:'Bits of one page × pages per second = bit rate.'},

{id:'bit-length',s:3,t:'Damage and speed limits',h:'How long is one bit on the cable?',
 idea:'<p>A stepped signal moves along the cable like any other, so each bit takes up some length of it. That is the '+ch2_tm('bit length')+', the cousin of the wavelength. It tells you how many bits are on the cable at the same moment. While the sender is still busy with a bit, the front of that bit is already moving away. So the length of the bit is the distance its front covers in that time:</p>'+ch2_f('bit length = propagation speed × bit duration')+
  '<p>Let us find it for 1 Mbps. A million bits share one second, so one bit lasts a millionth of a second, 1 µs. In this cable signals move at 2 × 10⁸ metres per second, and in 1 µs that is 200 metres. The drawing shows exactly 200 metres of cable, so '+ch2_lk('one bit fills the whole cable','len:1')+'.</p>'+
  '<p>At 2 Mbps a bit lasts half as long, so '+ch2_lk('two bits','len:2')+' fit. At 10 Mbps each bit is 20 m long and '+ch2_lk('ten bits','len:3')+' are on the cable at once. You can also divide the speed by the bit rate directly, because a bit lasts 1 / bit rate.</p>'+
  '<p><b>A faster rate does not make the signal travel faster. It makes each bit shorter.</b></p>',
 b:ch2_host('len'),after:'ch2_len',
 key:'Bit length = propagation speed / bit rate. Ten times the rate means bits one tenth as long.'},

{id:'nyquist',s:3,t:'Damage and speed limits',h:'Bandwidth limits how often the signal can step',
 idea:'<p>How many steps per second can a channel pass? Take a noiseless channel that passes every frequency up to 3 kHz, and nothing above.</p>'+
  '<p>A step is a jump from one level to another. The fastest wave it passes is '+ch2_lk('a 3 kHz wave','wave')+', 3000 cycles a second. The drawing shows 1 millisecond of it, so 3 cycles.</p>'+
  '<p>Each cycle goes up once and down once, so it can hold '+ch2_lk('two steps','pair')+'. Closer steps would need higher frequencies, which the channel cuts off. So the 3 cycles hold 6 steps. A whole second holds 2 × 3000 = 6000.</p>'+
  '<p>With '+ch2_B+' for the bandwidth in hertz, a channel allows 2 × '+ch2_B+' steps per second. Only the width counts: 20 to 24 kHz is 4000 Hz wide, so 8000 steps.</p>'+
  '<p>'+ch2_lk('Each step','steps')+' in the drawing has 4 levels, so it carries 2 bits, such as 11. Press 8 and 16: still six steps, but more bits in each, log2('+ch2_L+') for '+ch2_L+' levels.</p>'+
  '<p>Steps per second times bits per step is the '+ch2_tm('Nyquist bit rate')+', the noiseless maximum:</p>'+ch2_f('bit rate = 2 × B × log2(L)')+
  '<p>For the drawing: 2 × 3000 × 2 = 12 000 bps. The word "noiseless" points to it.</p>'+
  '<p><b>Bandwidth fixes the number of steps. The levels fix the bits in each step.</b></p>',
 b:ch2_host('nyq'),after:'ch2_nyq',
 key:'Nyquist, noiseless channel: bit rate = 2 × bandwidth × log2(levels).'},

{id:'noise-levels',s:3,t:'Damage and speed limits',h:'Noise limits how many levels you can tell apart',
 idea:'<p>Why not use 1000 levels and go as fast as you like? Noise stops that. The sender has limited power, so its signal has a limited height. More levels must share that height, so they move closer together.</p>'+
  '<p>Noise shakes every level up and down. '+ch2_lk('The strip around each level','strip')+' shows where it can arrive. With 8 levels the strips just touch. Press 4: there is '+ch2_lk('clear space','gap')+' between them. Press 16: they overlap, and a value in the overlap could belong to two levels.</p>'+
  '<p>How many levels fit? The <span class="tm" data-t="SNR">SNR</span> tells us. An SNR of 63 means the signal has power 63 when the noise has power 1. The receiver gets both together, a power of 64.</p>'+
  '<p>The picture shows heights, and power is the square of the height. So take the square root. Everything together is √64 = 8 high, and the noise strip is √1 = 1 high. Each level needs its own strip, or the receiver mixes two up. Strips of height 1 fit into 8 exactly eight times. So this SNR allows about 8 levels, and 16 are too many.</p>'+
  '<p><b>The noise, not the bandwidth, decides how many levels are useful.</b> A cleaner channel has thinner strips and room for more of them.</p>',
 b:ch2_host('nlev'),after:'ch2_nlev',
 key:'Levels must be further apart than the noise shakes them. The higher the SNR, the more levels fit.'},

{id:'shannon',s:3,t:'Damage and speed limits',h:'Noise sets a ceiling',
 idea:'<p>What is the fastest a noisy channel can go? Take a channel 1 MHz wide with an SNR of 63, and apply both limits. The bandwidth allows 2 × 1 000 000 = 2 million steps a second. An SNR of 63 leaves room for about 8 levels, and 8 levels carry log2(8) = 3 bits per step. Together that is 2 million × 3 = '+ch2_lk('6 Mbps','ceil')+'.</p>'+
  '<p>Shannon proved this is a hard limit. No signal carries more bits per second through that channel. His formula, the '+ch2_tm('Shannon capacity')+', reaches the same number in one line:</p>'+ch2_f('capacity = B × log2(1 + SNR)')+
  '<p>'+ch2_B+' is the bandwidth in hertz. 1 + SNR is signal and noise together, a power of 64 at the receiver. log2 counts how many times you double 1 to reach it: 64 = 2⁶, so log2(64) = 6. The capacity is 1 000 000 × 6 = 6 Mbps.</p>'+
  '<p>Can more levels beat it? Try '+ch2_lk('16 levels','bar:16')+'. They carry 4 bits per step, so 2 million steps would give 8 Mbps, the bar above the line. But this noise does not let 16 levels be told apart.</p>'+
  '<p>Drag the slider to change the SNR, and watch the ceiling move.</p>'+
  '<p><b>Above the ceiling, more levels only bring more errors.</b></p>',
 b:ch2_host('cap'),after:'ch2_cap',
 key:'Shannon, noisy channel: capacity = bandwidth × log2(1 + SNR), with SNR as a ratio.'},

{id:'shannon-raise',s:3,t:'Damage and speed limits',h:'What raises the ceiling: a cleaner line or a wider one?',
 idea:'<p>The ceiling is B × log2(1 + SNR). Two numbers in it can grow: the bandwidth and the SNR. Which one pays more? Start from a channel 1 MHz wide with an SNR of 63. Its ceiling is 10⁶ × log2(64) = 6 Mbps.</p>'+
  '<p>First make the channel about twice as clean: an SNR of 127 instead of 63. Then 1 + SNR = 128 = 2⁷, so log2 gives 7 instead of 6. The capacity grows only from 6 to 7 Mbps. Doubling the SNR adds about 1 bit per second for each hertz.</p>'+
  '<p>Now double the bandwidth instead, to 2 MHz, and keep the SNR at 63. Then 2 000 000 × 6 = 12 Mbps. The whole result doubles, because B multiplies everything.</p>'+
  '<p><b>A wider band doubles the ceiling. A much cleaner line adds only a little.</b></p>',
 b:ch2_tab(['Channel','B × log2(1 + SNR)','Capacity'],[['1 MHz, SNR 63','10⁶ × 6','6 Mbps'],['1 MHz, SNR 127','10⁶ × 7','7 Mbps'],['2 MHz, SNR 63','2 × 10⁶ × 6','<b>12 Mbps</b>']],'ch2-tab'),
 key:'Doubling the bandwidth doubles the capacity. Doubling the SNR adds only about 1 bps per hertz.'},

{id:'shannon-db',s:3,t:'Damage and speed limits',h:'An SNR in decibels: turn it back into a ratio',
 idea:'<p>What if a question gives the SNR in decibels? Shannon needs the plain ratio, so convert first.</p>'+
  '<p>The decibel form is 10 × log10(SNR). Undo its two steps in reverse order. First divide by 10. Then raise 10 to that power.</p>'+
  '<p>For 30 dB: 30 ÷ 10 = 3, and 10³ = 1000. So the SNR is 1000. A 1 MHz channel with that SNR has a capacity of 10⁶ × log2(1001). That is about 10⁶ × 10 = 10 Mbps.</p>'+
  '<p>Two more points decide exam answers. If a question gives an SNR, or calls the channel noisy, it wants Shannon. And Shannon gives a ceiling, not a recipe. It says that no code can go faster, but not how to get close. Real links stay below it.</p>'+
  '<p><b>From dB to a ratio: divide by 10, then raise 10 to that power.</b></p>',
 b:ch2_tab(['SNR in dB','dB ÷ 10','SNR as a ratio'],[['10','1','10¹ = 10'],['20','2','10² = 100'],['30','3','10³ = <b>1000</b>']],'ch2-tab'),
 key:'SNR = 10^(dB / 10). Shannon always takes the ratio, never the dB value.'},

{id:'which-limit',s:3,t:'Damage and speed limits',h:'Nyquist or Shannon? Look for the noise',
 idea:ch2_beats([
  {t:'What the problem gives',show:'row:Given',p:'A channel is 1 MHz wide, with an SNR of 63. Find a suitable bit rate and the number of levels. <b>An SNR means noise, so Shannon comes first.</b> Its ceiling is '+ch2_fi('B × log2(1 + SNR)')+', with the SNR as a plain ratio. With no word about noise, use Nyquist alone.'},
  {t:'The ceiling',show:'row:Ceiling',p:'Capacity = 10⁶ × log2(1 + 63) = 10⁶ × 6 = 6 Mbps. No choice of levels beats this.'},
  {t:'Choose a rate',show:'row:Choice',p:'Right at the ceiling, errors are hard to avoid. Engineers stay below it, at 4 Mbps say.'},
  {t:'The levels',show:'row:Levels',p:'Which number of levels gives 4 Mbps? Nyquist links the rate to the levels: '+ch2_fi('bit rate = 2 × B × log2(L)')+'. Put in the numbers: 4 million = 2 × 1 million × log2('+ch2_L+'). So log2('+ch2_L+') = 2: each step carries 2 bits. Two bits need 2² = 4 levels, so '+ch2_L+' = 4.'},
  {t:'If both are given',show:'row:Both',p:'Some problems give the levels and the SNR. Compute both rates; the smaller one is the limit. With 16 levels here Nyquist says 8 Mbps and Shannon 6, so the answer is 6.|<b>Shannon says how fast the channel can go. Nyquist says how many levels reach that rate.</b>|Practice has this with new numbers: "Decibels, Nyquist and Shannon".'}]),
 b:ch2_tab(['Step','Work'],[['Given','B = 1 MHz, SNR = 63'],['Ceiling','Shannon: 10⁶ × log2(64) = <b>6 Mbps</b>'],['Choice','below it: <b>4 Mbps</b>'],['Levels','Nyquist: 4 = 2 × 1 × log2(L), so <b>L = 4</b>'],['Both','L = 16: Nyquist 8, Shannon 6, so <b>6 Mbps</b>']],'ch2-tab')+'<div class="ch2-gap"></div>'+
  ch2_tab(['The problem says','Use','It answers'],[['noiseless, with levels','Nyquist','the bit rate'],['SNR as a ratio','Shannon','the highest possible rate'],['SNR in dB','SNR = 10^(dB / 10), then Shannon','the highest possible rate'],['SNR, and asks for levels','Shannon, then Nyquist','a rate, then the levels']],'ch2-tab'),
 key:'Noiseless with levels: Nyquist. SNR: Shannon. Both given: compute both and take the smaller.'},

{id:'tell-limits',"s":3,"t":"Check · Nyquist or Shannon","h":"Which limit answers it?","q":"<p>Choose the formula for each question, then answer the last one.</p>","kind":"np-grid","a":{"chain":false,"rows":[[{"head":"A noiseless 4 kHz line with 8 levels: what is its bit rate?"},{"a":"Nyquist","norm":"text","sel":["Nyquist","Shannon","both, the smaller"]}],[{"head":"A 3 kHz line with an SNR of 31: what is its highest bit rate?"},{"a":"Shannon","norm":"text","sel":["Nyquist","Shannon","both, the smaller"]}],[{"head":"A 2 MHz line, SNR 15, and the sender uses 32 levels: what is the highest reliable bit rate?"},{"a":"both, the smaller","norm":"text","sel":["Nyquist","Shannon","both, the smaller"]}],[{"head":"The last answer in Mbps"},{"a":"8","norm":"num","slips":{"20":{"why":"That is Nyquist alone. The noise allows only 2 × log₂(16) = 8.","tag":"ignored-noise"}}}]]},"why":"Levels without noise: Nyquist. Noise without levels: Shannon. Both given: compute both. Nyquist 2 × 2 × 5 = 20, Shannon 2 × 4 = 8, so 8 Mbps.","hint":"What does the question give you: levels, noise, or both?","src":"Generated"},

{id:'check-capacity',s:3,t:'Check · Capacity',h:'A noisy line',src:'Generated',
 q:'A line has a bandwidth of 3 kHz and an SNR of 15. You raise the signal from 4 levels to 16. What happens to the highest rate the line can carry reliably?',o:['It doubles from 12 to 24 kbps, because log2(16) is twice log2(4)','It stays at 12 kbps, because the noise sets the limit','It stays at 45 kbps, because 3 kHz is multiplied by 15','It falls to 6 kbps, because the levels are closer together'],a:1,
 miss:{0:{why:'That is the Nyquist rate, which ignores noise. Shannon gives 3000 × log2(16) = 12 kbps.',tag:'nyquist-vs-shannon'},2:{why:'That multiplies by the SNR itself. The formula uses log2(1 + SNR).',tag:'shannon-no-log'},3:{why:'Closer levels cause errors near the limit, but the capacity depends only on the bandwidth and the SNR.',tag:'nyquist-vs-shannon'}},
 whyNot:{0:'That formula assumes no noise.',2:'The SNR goes inside a logarithm.',3:'The number of levels is not in the Shannon formula.'},
 why:'Capacity = 3000 × log2(1 + 15) = 3000 × 4 = 12 kbps. The number of levels does not appear in it.',hint:'Which of the two formulas contains the noise?'},

/* ===================== 4 Line codes ===================== */
{id:'line-coding',s:4,t:'Line codes',h:'Choosing a voltage for 0 and for 1',
 idea:'<p>The speed limit is known. Now the sender has to choose the signal itself. Turning a row of bits into a digital signal is '+ch2_tm('line coding')+', or encoding. Turning it back at the receiver is decoding.</p>'+
  '<p>The simplest choice uses a voltage for 1 and no voltage for 0. In the figure, the bits '+ch2_b('10110')+' become '+ch2_lk('high','bit:1')+', '+ch2_lk('zero','bit:2')+', '+ch2_lk('high, high','bit:3 bit:4')+', '+ch2_lk('zero','bit:5')+'. The voltage is never negative, so the code is '+ch2_tm('unipolar')+'. It holds its level for the whole bit and does not return to zero in the middle. Such codes are called '+ch2_tm('NRZ')+', non-return-to-zero.</p>'+
  '<p>Press a bit to flip it and watch the wave.</p>'+
  '<p><b>It is very simple, and hardly anyone uses it.</b> It wastes power, and it has two deeper problems. The next two slides show them.</p>',
 b:ch2_host('uni'),after:'ch2_uni',
 key:'Line coding turns bits into a digital signal. Unipolar NRZ: 1 is a positive voltage, 0 is zero volts.'},

{id:'sync',s:4,t:'Line codes',h:'The wire stayed high. How many 1s was that?',
 idea:'<p>The first of the two problems is counting. A receiver sees only a voltage. To cut it into bits it needs a clock that ticks once per bit, and no two clocks run at exactly the same speed.</p>'+
  '<p>This receiver\'s clock is a little fast. The sender sends '+ch2_lk('eight 1s','sent')+'. The wire stays high the whole time, the ticks creep ahead of the bits, and the receiver reads '+ch2_lk('nine','recv')+'. The voltage was perfect. The counting was wrong.</p>'+
  '<p>Press the second button. The clock is just as fast, but now the level changes every few bits. At '+ch2_lk('each change','fix')+' a new bit must begin, so the receiver sets its clock right there. The error never has time to grow, and all eight bits are correct.</p>'+
  '<p>A signal with enough changes to keep the two clocks in step is '+ch2_tm('self-synchronizing')+'.</p>'+
  '<p><b>First question for every line code: how long can the signal stay flat?</b></p>'+
  '<p>How long can a run be? If the receiver\'s clock is 1% fast, it gains 1% of a bit in every bit. After 50 equal bits it is half a bit off and starts to count wrongly, so a code must change at least that often for such a clock.</p>',
 b:ch2_host('sync'),after:'ch2_sync',
 key:'Receivers count bits with a clock and correct it at every level change. Long unchanged runs lose the count.'},

{id:'baseline',s:4,t:'Line codes',h:'What counts as high? The moving baseline',
 idea:'<p>The second problem is the voltage itself. The signal lost some height in the cable, so the receiver does not know in advance how high a 1 will be.</p>'+
  '<p>It compares instead. It keeps '+ch2_lk('the average of what arrived lately','base')+', the '+ch2_tm('baseline')+'. In this code, above it is a 1 and below it is a 0. With mixed bits the baseline stays near the middle.</p>'+
  '<p>Now send a long run of 1s. The average climbs after the signal, and '+ch2_lk('the distance between them','margin')+' shrinks until a little noise can turn a 1 into a 0. This is '+ch2_tm('baseline wandering')+'.</p>'+
  '<p>An average that is not zero also means that the signal has a constant part, a frequency of 0, called the '+ch2_tm('DC component')+'. Many links, such as telephone lines, do not pass it, so the signal arrives out of shape.</p>'+
  '<p><b>Second question for every line code: is it above zero as much as below?</b></p>',
 b:ch2_host('base'),after:'ch2_base',
 key:'Levels are judged against a running average. Long runs pull that baseline away. A nonzero average is a DC component.'},

{id:'nrz',s:4,t:'Line codes',h:'NRZ-L looks at the level, NRZ-I looks for a change',
 idea:'<p>So we are looking for a code that changes often, and that is above zero as much as below. A '+ch2_tm('polar')+' code uses a positive and a negative voltage, so mixed bits average close to zero. The first two hold their level for the whole bit, so both are NRZ.</p>'+
  '<p>In '+ch2_lk('NRZ-L','tr:nrzl')+' the Level is the bit. A positive voltage, at the + line, is a 0. A negative one, at the − line, is a 1.</p>'+
  '<p>In '+ch2_lk('NRZ-I','tr:nrzi')+' the Inversion is the bit. At the start of each bit the level either '+ch2_lk('flips, for a 1','inv')+', or '+ch2_lk('stays, for a 0','noinv')+'. To draw it you need the level just before the first bit, here high.</p>'+
  '<p>Flip '+ch2_lk('the second bit','b:2')+'. In NRZ-L only that bit changes. In NRZ-I everything after it turns over, because each bit builds on the one before.</p>'+
  '<p><b>A long run of 1s now changes in every bit under NRZ-I. A long run of 0s still does not.</b> NRZ-L loses the clock on both, and any flat run moves the baseline.</p>',
 b:ch2_host('nrz'),after:'ch2_nrz',
 key:'NRZ-L: 0 is positive, 1 is negative. NRZ-I: 1 inverts the level at the start of the bit, 0 keeps it.'},

{id:'step-nrzi',"s":4,"t":"Check · NRZ-I","h":"Draw four bits","q":"<p>The line was low (−) just before bit 1. Give the level of each bit in NRZ-I.</p>","kind":"np-grid","a":{"head":["Bit","0","1","1","0"],"rows":[[{"head":"Level"},{"a":"−","norm":"text","sel":["+","−"],"slips":{"+":{"why":"A 0 changes nothing.","tag":"nrzi-change-on-0"}}},{"a":"+","norm":"text","sel":["+","−"],"slips":{"−":{"why":"A 1 changes the level.","tag":"nrzi-no-change"}}},{"a":"−","norm":"text","sel":["+","−"],"slips":{"+":{"why":"Every 1 changes the level, also the second one.","tag":"nrzi-no-change"}}},{"a":"−","norm":"text","sel":["+","−"],"slips":{"+":{"why":"A 0 changes nothing.","tag":"nrzi-change-on-0"}}}]]},"why":"In NRZ-I a 1 changes the level and a 0 keeps it: −, +, −, −.","hint":"Ask only one thing at each bit: is it a 1?","src":"Generated"},

{id:'rz-manchester',s:4,t:'Line codes',h:'Put a change inside every bit',
 idea:'<p>A long run of 0s still defeats NRZ-I. The level never changes, so the receiver loses count of the bits, and the <span class="tm" data-t="baseline">baseline</span> drifts away. The cure is to change the level inside every bit, whatever its value.</p>'+
  '<p>'+ch2_lk('RZ','tr:rz')+', return-to-zero, does it with three levels. A 1 is positive and then returns to zero in the middle of the bit. A 0 is negative and then returns to zero.</p>'+
  '<p>'+ch2_lk('Manchester','tr:manchester')+' needs only two levels. You met it on Ethernet. It moves in the middle of the bit, and '+ch2_lk('the direction','mid:1 mid:2')+' is the data: high to low is 0, low to high is 1.</p>'+
  '<p>Both give the receiver a tick in every bit. The two halves of a Manchester bit also cancel, one above zero and one below, so the baseline stays put and there is no DC component.</p>'+
  '<p>Press bits to make a run of 0s: the wave never goes flat. It never rests either. NRZ-L changes once per bit at most, Manchester can change twice.</p>'+
  '<p><b>Manchester answers both questions and pays for it with extra changes.</b></p>',
 b:ch2_host('man'),after:'ch2_man',
 key:'RZ: 1 is + then 0, 0 is − then 0. Manchester: 0 goes high to low, 1 goes low to high, in the middle of the bit.'},

{id:'diff-manchester',s:4,t:'Line codes',h:'Differential Manchester: ask about the start',
 idea:'<p>Combine the two ideas, <span class="tm" data-t="Manchester">Manchester</span> and NRZ-I. Keep a change in the middle of every bit for the clock, and put the data in a change or no change, like NRZ-I. That is '+ch2_tm('Differential Manchester')+', used in token ring networks.</p>'+
  '<p>Here the middle says nothing about the bit. Look at '+ch2_lk('the start of each bit','inv noinv')+'. '+ch2_lk('A change there means 0','inv')+'. '+ch2_lk('No change means 1','noinv')+'.</p>'+
  '<p>Draw it bit by bit. The line is high before the first bit. Bit 1 is a 0, so it drops to low at the start, then rises in the middle. Bit 2 is a 1, so it stays high across the boundary, then falls in the middle. Bit 3 is a 0, so it changes at the start, to high, and falls in the middle.</p>'+
  '<p>It resists noise better than Manchester, since a change is easier to detect than a direction, but it is more complicated.</p>'+
  '<p><b>NRZ-I changes for a 1. Differential Manchester changes for a 0.</b> Mixing them up is the usual mistake.</p>',
 b:ch2_host('dm'),after:'ch2_dm',
 key:'Differential Manchester: always a change in the middle. A change at the start means 0, no change at the start means 1.'},

{id:'tell-manchester',"s":4,"t":"Check · The two Manchesters","h":"Is there a change at the start?","q":"<p>Both codes change in the middle of every bit. Is there also a change at the start of this bit? Manchester: 0 goes high to low, 1 goes low to high.</p>","kind":"np-grid","a":{"chain":false,"head":["This bit","Manchester","Differential Manchester"],"rows":[[{"head":"1 after a 1"},{"a":"yes","norm":"text","sel":["yes","no"],"slips":{"no":{"why":"The first 1 ended high, and the next 1 must begin low.","tag":"manchester-start"}}},{"a":"no","norm":"text","sel":["yes","no"],"slips":{"yes":{"why":"Here a 1 means: no change at the start.","tag":"dm-swap"}}}],[{"head":"0 after a 1"},{"a":"no","norm":"text","sel":["yes","no"],"slips":{"yes":{"why":"The 1 ended high, and a 0 begins high.","tag":"manchester-start"}}},{"a":"yes","norm":"text","sel":["yes","no"],"slips":{"no":{"why":"Here a 0 means: change at the start.","tag":"dm-swap"}}}],[{"head":"0 after a 0"},{"a":"yes","norm":"text","sel":["yes","no"],"slips":{"no":{"why":"The first 0 ended low, and the next 0 must begin high.","tag":"manchester-start"}}},{"a":"yes","norm":"text","sel":["yes","no"],"slips":{"no":{"why":"Here a 0 means: change at the start.","tag":"dm-swap"}}}]]},"why":"In Manchester the middle change carries the bit, and the start only gets the line ready for it. In Differential Manchester the start carries the bit: a change means 0.","hint":"Where does the line stand at the end of the bit before?","src":"Generated"},

{id:'signal-elements',s:4,t:'Line codes',h:'How many bits does one piece of the wave carry?',
 idea:ch2_beats([
  {t:'Two things to count',show:'case:a',p:'Manchester never loses the clock, but its wave changes more often. More changes need more bandwidth. How much more? To find out, count two things.|A '+ch2_tm('data element')+' is one bit: what you want to send. A '+ch2_tm('signal element')+' is the shortest flat piece of the wave: what travels on the wire.|Now ask: how many bits does one piece carry? Call that '+ch2_R+'. In '+ch2_lk('case a','case:a')+', NRZ-L, one piece carries one bit, so '+ch2_R+' = 1.'},
  {t:'More pieces, or fewer',show:'case:b case:c',p:ch2_lk('Case b','case:b')+' is Manchester. Every bit needs two pieces, so each piece carries half a bit: '+ch2_R+' = 1/2.|'+ch2_lk('Case c','case:c')+' has four levels. Each level can stand for two bits (00, 01, 10 or 11), so '+ch2_R+' = 2.'},
  {t:'Bits that share pieces',show:'case:d',p:ch2_lk('Case d','case:d')+' has three levels and uses three pieces together. That makes 3 × 3 × 3 = 27 patterns. Four bits have 2 × 2 × 2 × 2 = 16 values. Two pieces would give only 3 × 3 = 9 patterns, too few, but 27 are enough. So four bits travel on three pieces: '+ch2_R+' = 4/3.|<b>'+ch2_R+' can be a whole number, a half, or a fraction like 4/3. A small '+ch2_R+' means many pieces for each bit.</b>'}]),
 b:ch2_host('elem'),after:'ch2_elem',
 key:ch2_R+' is the number of bits one signal element carries: 1 for NRZ-L, 1/2 for Manchester, 2 for four levels.'},

{id:'signal-rate',s:4,t:'Line codes',h:'Signal rate: how often the wave changes',
 idea:'<p>How many pieces of wave leave the sender each second? That number is the '+ch2_tm('signal rate')+' '+ch2_S+', counted in baud. It decides the bandwidth a code needs.</p>'+
  '<p>The bit rate '+ch2_N+' is the number of bits sent per second. Each piece carries '+ch2_R+' bits. So divide the bits by the bits in each piece:</p>'+ch2_f('S = N / r')+
  '<p>Take Manchester at 1 Mbps. Each piece carries half a bit, so '+ch2_R+' = 1/2. Then 1 000 000 ÷ 1/2 = 2 000 000 pieces a second, or 2 Mbaud. NRZ-L has '+ch2_R+' = 1, so at the same bit rate it makes only 1 Mbaud.</p>'+
  '<p>That is the most. The average is half of it. When two neighbouring pieces have the same level, the wave does not change between them. In ordinary data the next bit matches the last one about half of the time. So the wave changes about half as often as '+ch2_fi('N&nbsp;/&nbsp;r')+' says.</p>'+
  '<p>So NRZ averages '+ch2_fi('N/2')+' and Manchester averages '+ch2_N+'. More changes per second need higher frequencies. <b>Manchester needs twice the bandwidth of NRZ. That is the price of its change in the middle of every bit.</b></p>',
 b:ch2_tab(['Code at 1 Mbps','r','Most: N / r','Average'],[['NRZ-L','1','1 Mbaud','0.5 Mbaud'],['Manchester','1/2','2 Mbaud','<b>1 Mbaud</b>']],'ch2-tab'),
 key:'Signal rate: at most '+ch2_fi('N&nbsp;/&nbsp;r')+' baud, and half of that on average, with '+ch2_R+' the bits per signal element.'},

{id:'bipolar',s:4,t:'Line codes',h:'AMI: silence and alternating pulses',
 idea:'<p>Can a code balance the voltage without doubling the signal rate? The '+ch2_tm('bipolar')+' codes do it with three levels, at the '+ch2_fi('N/2')+' of NRZ.</p>'+
  '<p>In '+ch2_lk('AMI','tr:ami')+' a 0 is zero volts. A 1 is a pulse, and the pulses take turns: positive, negative, positive. The name says so, alternate mark inversion, where "mark" is an old word for 1. Each pulse cancels the one before, so there is no DC component. This made AMI common on long-distance lines.</p>'+
  '<p>'+ch2_lk('Pseudoternary','tr:pseudo')+' swaps the roles. A 1 is zero volts, and the 0s alternate. So here a long run of 0s keeps changing and the clock is safe, while a long run of 1s sits on the zero line.</p>'+
  '<p>To draw either one, you need the last pulse before the first bit. Here it was negative, so the next one is positive.</p>'+
  '<p><b>A long run of 1s changes in every bit, but a long run of 0s in AMI is a flat line at zero,</b> and the clock is lost again.</p>',
 b:ch2_host('ami'),after:'ch2_ami',
 key:'AMI: 0 is zero volts, 1s alternate + and −. Pseudoternary: 1 is zero volts, 0s alternate.'},

{id:'which-code',s:4,t:'Line codes',h:'Somebody shows you a wave. Which code is it?',
 idea:'<p>You now know the codes by their rules. The same rules let you go the other way, from a wave to the name of its code. The bits 0 1 0 1 0 1 1 0 0 1 are written above the wave on the right, but not the name of the code. Find it by crossing out the codes that do not fit.</p>'+
  '<p><b>How many levels?</b> The wave uses three: above, below and zero. NRZ-L, NRZ-I and the two Manchester codes use only two. They are out. RZ, AMI and pseudoternary are left.</p>'+
  '<p><b>Does anything happen in the middle of a bit?</b> No, every pulse lasts the whole bit. RZ always returns to zero in the middle, so RZ is out.</p>'+
  '<p><b>Which bits are the pulses?</b> Every 0 lies on the zero line, and every 1 is a pulse. In pseudoternary it would be the other way around. So it is AMI.</p>'+
  '<p><b>Check it:</b> in AMI the pulses must take turns. Here they go up, down, up, down, up. It fits.</p>'+
  '<p>The same bits in NRZ-L are easy to add below: every 0 is high and every 1 is low.</p>',
 b:ch2_host('which'),after:'ch2_which',
 key:'Count the levels, look at the middle of a bit, then see which bit value makes the pulses.'},

{id:'check-nrzi',s:4,t:'Check · NRZ-I',h:'Read a waveform',src:'Generated',
 q:'<p>This NRZ-I signal was low just before bit 1. Which bits does it carry?</p>'+ch2_qwave([1,1,-1,-1,-1,1],'−'),o:['001110','101001','010110','110001'],a:1,
 miss:{0:{why:'That reads the levels as NRZ-L, positive as 0 and negative as 1. In NRZ-I only the changes count.',tag:'nrzi-as-nrzl'},2:{why:'That gives a 1 to every bit that stays and a 0 to every change. It is the other way round.',tag:'nl-invert'},3:{why:'That reads the levels, positive as 1. In NRZ-I only the changes count.',tag:'nrzi-as-nrzl'}},
 whyNot:{0:'That reads levels, as in NRZ-L.',2:'A change is a 1, no change is a 0.',3:'That reads levels, not changes.'},
 why:'Low to high: 1. Stays: 0. Falls: 1. Stays: 0. Stays: 0. Rises: 1. The bits are 101001.',hint:'At each dashed line, ask whether the level changed.'},

{id:'check-dm',s:4,t:'Check · Two Manchesters',h:'A run of 1s',src:'Generated',
 q:'Which description fits a long run of 1s in Differential Manchester?',o:['A change at the start and in the middle of every bit','A change only at the start of each bit, none in the middle','No change at all until the next 0 arrives','A change in the middle of every bit, none at the starts'],a:3,
 miss:{0:{why:'That is a run of 0s. A 0 adds the change at the start.',tag:'nl-dm-swap'},1:{why:'That is NRZ-I sending 1s. Differential Manchester always changes in the middle.',tag:'nrzi-vs-dm'},2:{why:'That is NRZ-I sending 0s. Differential Manchester never stays flat for a whole bit.',tag:'nrzi-vs-dm'}},
 whyNot:{0:'A change at the start means 0.',1:'The middle change is always there.',2:'The middle change is always there.'},
 why:'The middle change is in every bit. A 1 has no change at its start.',hint:'Separate the clock change from the data change.'},

{id:'all-codes',s:4,t:'Line codes',h:'One row of bits, five answers',
 idea:'<p>Every code was shown with bits that suit it. For a fair comparison all of them get the same bits. Here are the same bits in five codes. The note beside each name is its longest stretch without a change. Press <b>All 0s</b> and compare the notes.</p>'+
  '<p>With all 0s, '+ch2_lk('NRZ-L','tr:nrzl')+', '+ch2_lk('NRZ-I','tr:nrzi')+' and '+ch2_lk('AMI','tr:ami')+' are flat for the whole row. Now press <b>All 1s</b>. Only NRZ-L is flat this time, because in NRZ-I and AMI every 1 is a change.</p>'+
  '<p>'+ch2_lk('Manchester','tr:manchester')+' and '+ch2_lk('Differential Manchester','tr:dmanchester')+' never stay flat for longer than one bit, whatever you press. Compare how busy they are.</p>'+
  '<p><b>A wave gives back its bits only when you are told which code drew it.</b> Without the name of the code, a waveform has no meaning.</p>',
 b:ch2_host('all'),after:'ch2_all',
 key:'Long 0s flatten NRZ-L, NRZ-I and AMI. Long 1s flatten only NRZ-L. The Manchester codes never go flat.'},

{id:'code-families',s:4,t:'Line codes',h:'What each family pays and gets',
 idea:'<p>Which code should a link use? First sort the codes into families by the voltages they use. '+ch2_lk('Unipolar','row:Unipolar')+' stays on one side of zero. '+ch2_lk('Polar','row:Polar')+' uses both sides. '+ch2_lk('Bipolar','row:Bipolar')+' uses both sides and zero, with pulses that alternate.</p>'+
  '<p>Each code was judged by three questions: what does it cost, when does it lose the clock, and does its average leave zero? The table has a column for each. The cost is the signal rate: how often the wave changes per second, compared with the bit rate '+ch2_N+'.</p>'+
  '<p>The cost is the average signal rate, half of '+ch2_fi('N&nbsp;/&nbsp;r')+'. A code with one bit per piece averages '+ch2_fi('N/2')+'. A code with two pieces per bit averages '+ch2_N+'. At 1 Mbps, NRZ-I averages 500 kbaud and Manchester 1 Mbaud, twice as many changes.</p>'+
  '<p>Now compare the cost column with the clock column. <b>The codes that never lose the clock are exactly the ones that run at '+ch2_N+'.</b> Their change inside every bit is what keeps the receiver\'s clock right, and the same change is what doubles the signal rate. The '+ch2_fi('N/2')+' codes have no such change, so a long enough run leaves the clock with nothing to correct it.</p>'+
  '<p class="muted">Two more families exist: multilevel codes such as 2B/1Q, which pack several bits into each level, and the multitransition code MLT-3.</p>',
 b:ch2_tab(['Family','Codes','Average signal rate','Clock is lost on','DC component'],[['Unipolar','NRZ',ch2_fi('N/2'),'long 0s or 1s','always'],['Polar','NRZ-L',ch2_fi('N/2'),'long 0s or 1s','on long runs'],['','NRZ-I',ch2_fi('N/2'),'long 0s','on long runs'],['','RZ',ch2_N,'never','depends on the bits'],['','Manchester, differential',ch2_N,'never','none'],['Bipolar','AMI',ch2_fi('N/2'),'long 0s','none']],'ch2-tab'),
 key:'Codes that average '+ch2_fi('N/2')+' are cheap but can lose the clock. RZ and the Manchester codes run at '+ch2_N+' and never lose it.'},

{id:'draw-code',s:4,t:'Line codes',h:'On paper: draw a code bit by bit',
 idea:'<p>An exam gives you a row of bits and the name of a code. The layout is always the same.</p>'+
  '<p><b>First,</b> write the bits with one column for each. The Manchester codes need a line down the middle of every column too.</p>'+
  '<p><b>Second,</b> mark what came before bit 1. NRZ-I and Differential Manchester need the level, AMI needs the sign of the last pulse. Here the line was high, and the last pulse was negative.</p>'+
  '<p><b>Third,</b> go from left to right and ask the code\'s own question in every column. NRZ-L: which level? NRZ-I and Differential Manchester: a change at the start or not? Manchester: up or down in the middle? AMI: a pulse or nothing? Drag the slider back to bit 1, say what comes next, then move on one bit and compare.</p>'+
  '<p>One wrong bit in NRZ-I, Differential Manchester or AMI spoils what follows, so check each bit before the next. Practice has this with new bits: "One byte, four waveforms" and "Pulses: RZ, AMI and pseudoternary".</p>',
 b:ch2_host('draw'),after:'ch2_draw',
 key:'One column per bit, the level before bit 1, then the code\'s own question in every column.'},

{id:'decode',s:4,t:'Line codes',h:'From a waveform back to the bits',
 idea:ch2_beats([
  {t:'Know the rule first',show:'tr:a',p:'Now backwards: three 8-bit waveforms, and the bits are missing. Before reading one, say what carries the data: the level, a change at the start of the bit, or a pulse.'},
  {t:'NRZ-I',show:'tr:a ans:a',build:'ans:a',p:'Compare each bit with the level before it. The line was low before bit 1, so the jump up is a 1. Then two bits with no change, 0 and 0. A change, 1. A change, 1. Two bits flat, 0 and 0. A change, 1. The bits are '+ch2_b('10011001')+'.'},
  {t:'Differential Manchester',show:'tr:b ans:b',build:'ans:b',p:'Ignore the middles and look only at the starts. No change at the start of bit 1, so 1. None at bit 2, so 1. Changes at bits 3, 4 and 5, so 0, 0, 0. None at bit 6, so 1. Changes at bits 7 and 8. The bits are '+ch2_b('11000100')+'.'},
  {t:'AMI',show:'tr:c ans:c',build:'ans:c',p:'Zero volts is 0 and any pulse is 1, whatever its sign. The bits are '+ch2_b('01110001')+'. The signs are still useful: <b>two pulses in a row with the same sign mean that an error happened.</b>|The set "Reading waveforms" has more of these.|With this you can draw every code and read it back. One weakness is still open: the long runs of 0s in NRZ-I.'}]),
 b:ch2_host('dec'),after:'ch2_dec',
 key:'Ask what carries the bit: the level (NRZ-L), a change at the start (NRZ-I, Differential Manchester), the direction in the middle (Manchester), or a pulse (AMI).'},

{id:'check-identify',s:4,t:'Check · Which code?',h:'Name the code',src:'Generated',
 q:'<p>The bits 1 0 0 1 1 0 1 0 were sent as this signal. Which line code is it?</p>'+ch2_qwave([0,1,-1,0,0,1,0,-1],null,'10011010'),o:['Pseudoternary','RZ','AMI','NRZ-I'],a:0,
 miss:{2:{why:'In AMI the 1s are the pulses. Here every 1 is at zero volts.',tag:'ami-vs-pseudo'},1:{why:'RZ returns to zero in the middle of a bit. These pulses last the whole bit.',tag:'rz-vs-ami'},3:{why:'NRZ-I has no zero level. It only flips between positive and negative.',tag:'levels-of-code'}},
 whyNot:{2:'There the 1s would be the pulses.',1:'These pulses last a whole bit.',3:'NRZ-I never rests at zero volts.'},
 why:'1 is zero volts, and the 0s are pulses that alternate in sign. That is pseudoternary.',hint:'Which bit value has the pulses, and do they alternate?'},

/* ===================== 5 Block codes and devices ===================== */
{id:'block-coding',s:5,t:'Block codes and devices',h:'4B/5B: remove the long runs before they reach the wire',
 idea:'<p>NRZ-I is cheap and has one weakness, long runs of 0s. Instead of changing the line code, change the bits.</p>'+
  '<p>The order matters: block coding is done first, on the bits, and the line code then turns the new bits into the signal. '+ch2_tm('Block coding','line block coding')+' cuts the data into groups and replaces each group with a longer one. In 4B/5B every 4 bits become 5. No replacement starts with more than one 0 or ends with more than two, so at most three 0s can ever meet.</p>'+
  '<p>Here '+ch2_lk('twelve bits','in')+' contain a run of 0s nine bits long. '+ch2_lk('After the swap','out')+' the longest run is two. NRZ-I then gives the receiver '+ch2_lk('frequent changes','tr:nrzi')+'.</p>'+
  '<p>The cost is one extra bit in every five sent, so 100 Mbps of data needs a line of 125 Mbps. <b>That is far cheaper than Manchester, which doubles the signal rate.</b> 8B/10B does the same with groups of 8.</p>'+
  '<p>Why 5 bits? Five bits give 32 patterns, enough to pick 16 that never hold long runs of 0s. Four bits would leave no choice, because all 16 patterns are needed for the data.</p>',
 b:ch2_host('b45'),after:'ch2_b45',
 key:'4B/5B turns each 4 bits into 5, so long runs of 0s never reach NRZ-I. The line runs 5/4 times the data rate.'},

{id:'control-codes',s:5,t:'Block codes and devices',h:'The codes that are not data',
 idea:'<p><b>Beyond the final material:</b> the course covers 4B/5B itself; the names of the control codes on this slide are extra.</p>'+'<p>4B/5B uses five bits where four would do. What happens to the codes that are left over? Four bits have 16 values. Five bits have 32. So 4B/5B uses half of the five-bit codes for data and has 16 left over.</p>'+
  '<p>Eight of the spare ones carry '+ch2_lk('control messages','ctl')+' between the two ends. J and K mark the start of data, T marks its end, and I fills the line when nobody is sending. They cannot be confused with data, because no data group uses those five bits.</p>'+
  '<p>The other eight are never sent. If one arrives, some bit was damaged on the way. That is a small, built-in error check that comes free with the extra bit.</p>'+
  '<p>You do not need the table by heart to use it. Split the stream into groups of four, look each one up, and write the answers in a row. For example '+ch2_b('0100','d:0100')+' becomes '+ch2_b('01010','d:0100')+' and '+ch2_b('0000','d:0000')+' becomes '+ch2_b('11110','d:0000')+'.</p>'+
  '<p><b>Redundancy buys synchronization and some error detection.</b> The set "From data to 4B/5B to the wire" drills the look-up.</p>',
 b:ch2_host('t45'),after:'ch2_t45',
 key:'16 of the 32 five-bit codes carry data, 8 are control codes, and 8 are invalid, so receiving one reveals an error.'},

{id:'check-4b5b',s:5,t:'Check · 4B/5B',h:'What does the line see?',src:'Generated',
 q:'An application sends 40 Mbps. The network uses 4B/5B and then NRZ-I. At what rate do bits reach the NRZ-I encoder?',o:['32 Mbps','40 Mbps','50 Mbps','80 Mbps'],a:2,
 miss:{0:{why:'That multiplies by 4/5. The block code adds bits, so the rate goes up.',tag:'4b5b-inverted'},1:{why:'That ignores the extra bit in every group of five.',tag:'4b5b-ignored'},3:{why:'Doubling is what Manchester does to the signal rate. 4B/5B adds only a quarter.',tag:'4b5b-vs-manchester'}},
 whyNot:{0:'The block code adds bits.',1:'Every 4 data bits become 5.',3:'That is the cost of Manchester.'},
 why:'Every 4 bits become 5, so 40 × 5/4 = 50 Mbps.',hint:'How many bits leave the encoder for every 4 that enter?'},

{id:'modem',s:5,t:'Block codes and devices',h:'Modem: digital data over a telephone line',
 idea:'<p>All these codes produce sharp steps, and sharp steps need a cable that passes high frequencies. Not every line does. A home telephone line was built for voices. It passes about 3 kHz of bandwidth. The steps of a digital signal need high frequencies, so on this line they would arrive badly distorted.</p>'+
  '<p>A '+ch2_tm('modem')+' solves it. It changes the bits of '+ch2_lk('computer A','node:A')+' into '+ch2_lk('an analog signal','ana')+' that fits the line. At the other end a second modem turns the signal back into bits for '+ch2_lk('computer B','node:B')+'. The name joins the two jobs, <b>mo</b>dulation and <b>dem</b>odulation.</p>'+
  '<p>Inside the telephone company, between its offices, '+ch2_lk('the signal is digital','dig')+' again.</p>'+
  '<p>Voiceband modems stayed inside the voice channel and went from 300 bps up to 56 kbps, by using many different levels in each step. Broadband modems, such as DSL, ADSL and cable TV modems, use a much wider range of frequencies and reach megabits per second.</p>'+
  '<p><b>A modem converts digital to analog and back. It does not amplify or route anything.</b></p>',
 b:ch2_host('modem'),after:'ch2_modem',
 key:'Modem = modulator + demodulator: digital data out as an analog signal, and back.'},

{id:'devices',s:5,t:'Block codes and devices',h:'Walking along a link: the devices that only see signals',
 idea:'<p>The bits are now on their way, as a digital or as an analog signal. Which devices do they meet? Follow a cable out of a laptop. It starts at '+ch2_lk('the network interface card (NIC)','d:nic')+', which works partly in the physical layer and partly in the data-link layer. A copper cable of twisted pairs, called UTP, with a plug called RJ-45 leads to '+ch2_lk('a hub','d:hub')+', which sends every signal out of all its other ports.</p>'+
  '<p>The signal is now weak. '+ch2_lk('A repeater','d:rep')+' regenerates it: it reads the bits, then makes a fresh, clean signal. An amplifier would have made the noise bigger too. A hub is in fact a repeater with many ports.</p>'+
  '<p>'+ch2_lk('A media converter','d:mc')+' then changes the electrical signal into light for the fibre, whose plugs are of type SC or ST. '+ch2_lk('An L1 switch','d:sw')+' connects an input port to an output port without reading the frames.</p>'+
  '<p><b>None of them, except the NIC, knows what a frame or an address is.</b></p>'+
  '<p>Up to here one sender had the whole link. The rest of the chapter is about sharing it.</p>',
 b:ch2_host('dev'),after:'ch2_dev',
 key:'A repeater regenerates the signal, a hub is a repeater with many ports, and a media converter joins copper to fibre.'},

{id:'check-repeater',s:5,t:'Check · Devices',h:'Pick the device',src:'Generated',
 q:'A copper segment has reached its length limit. The signal is weak and a little noisy, and the next segment is copper too. Which device belongs there?',o:['A media converter, since the signal must change its form','An amplifier, since only the height of the signal is wrong','A modem, since the signal must be made digital again','A repeater, since the bits must be read and sent afresh'],a:3,
 miss:{0:{why:'A media converter joins two kinds of medium, such as copper and fibre. Both segments are copper.',tag:'device-role'},1:{why:'An amplifier would raise the noise together with the signal.',tag:'repeater-vs-amplifier'},2:{why:'A modem converts between digital and analog. Nothing here is analog.',tag:'device-role'}},
 whyNot:{0:'Both sides are copper.',1:'It would amplify the noise as well.',2:'The signal is already digital.'},
 why:'A repeater regenerates the signal, so the noise collected so far is left behind.',hint:'What happens to the noise in each case?'},

/* ===================== 6 Sharing by frequency ===================== */
{id:'multiplexing',s:6,t:'Sharing by frequency',h:'One wire for four conversations',
 idea:'<p>Four computers in one building talk to four in another. One cable per pair means '+ch2_lk('four cables','four')+', each idle most of the time.</p>'+
  '<p>'+ch2_tm('Multiplexing','multiplexing')+' sends several signals over '+ch2_lk('a single link','one')+' at the same time. A '+ch2_tm('multiplexer','mux')+' (MUX) combines the inputs at one end. A '+ch2_tm('demultiplexer','demux')+' (DEMUX) separates them at the other. Each conversation gets a share of the link, called a channel.</p>'+
  '<p>Analog signals share by frequency. This is frequency-division multiplexing (FDM), or wavelength-division multiplexing (WDM) when the signal is light. Digital signals share by time, which is time-division multiplexing (TDM).</p>'+
  '<p><b>FDM and WDM divide the bandwidth. TDM divides the time.</b></p>',
 b:ch2_host('mux'),after:'ch2_mux',
 key:'Multiplexing carries several signals over one link. Analog: FDM and WDM. Digital: TDM.'},

{id:'fdm',s:6,t:'Sharing by frequency',h:'FDM: move each voice to its own band',
 idea:'<p>Three callers share one link. Each voice occupies 0 to 4 kHz, so if they were simply added, they would mix beyond repair.</p>'+
  '<p>The link offers the range from 20 to 32 kHz. '+ch2_tm('FDM')+' shifts each voice to a different part of it. A device called a modulator multiplies the voice by a '+ch2_tm('carrier')+', a high-frequency sine wave. The result is the same voice, moved up by the frequency of the carrier. With a carrier of 20 kHz, 0 to 4 kHz becomes 20 to 24 kHz.</p>'+
  '<p>'+ch2_lk('The first voice','ch:1')+' moves to 20 to 24 kHz, '+ch2_lk('the second','ch:2')+' to 24 to 28, '+ch2_lk('the third','ch:3')+' to 28 to 32. All three now travel at the same time and do not overlap.</p>'+
  '<p>At the far end a filter passes one band and blocks the rest, and a demodulator shifts the voice back to 0 to 4 kHz.</p>'+
  '<p><b>FDM works only if the link\'s bandwidth is at least the sum of the signals\' bandwidths.</b> Cable TV sends its many channels down one cable this way.</p>',
 b:ch2_host('fdm'),after:'ch2_fdm',
 key:'FDM is analog: each signal modulates a different carrier, so all of them travel at once in separate bands.'},

{id:'guard-bands',s:6,t:'Sharing by frequency',h:'Leave a gap between neighbours',
 idea:'<p>Filters are not perfectly sharp, so channels that touch would leak into each other. FDM leaves an unused strip between neighbours, a '+ch2_tm('guard band')+'.</p>'+
  '<p>The link must have room for the channels and for the gaps between them, so we add up both. Take five channels of 100 kHz each, with '+ch2_lk('guard bands of 10 kHz','guard')+'. The channels need 5 × 100 = 500 kHz. Now count the gaps in the drawing: five channels side by side have only four gaps, and they need 4 × 10 = 40 kHz. Together:</p>'+ch2_f('5 × 100 + 4 × 10 = 540 kHz')+
  '<p>A link with less than 540 kHz cannot carry all five.</p>'+
  '<p>Move the slider to widen the guard bands. The channels keep their size and '+ch2_lk('the total','total')+' grows by four gaps each time.</p>'+
  '<p><b>There is always one guard band fewer than there are channels,</b> because nothing needs protecting at the two outer edges. The set "Packing channels into a band" has more.</p>',
 b:ch2_host('guard'),after:'ch2_guard',
 key:'Add up the channels, then one guard band for each gap. Five channels have four gaps.'},

{id:'analog-hierarchy',s:6,t:'Sharing by frequency',h:'Telephone companies did it again and again',
 idea:'<p><b>Not in the final material:</b> neither the course slides nor the book chapter has this ladder. It only shows how FDM is used again and again; questions will not test it.</p>'+'<p>A long-distance cable can carry thousands of calls, far more than one multiplexer combines. So telephone companies did it in levels: one multiplexed line becomes an input of a larger multiplexer.</p>'+
  '<p>At the bottom, 12 voice channels of 4 kHz make '+ch2_lk('a group','row:Group')+' of 48 kHz. Five groups make '+ch2_lk('a supergroup','row:Supergroup')+'. Ten supergroups make '+ch2_lk('a master group','row:Mastergroup')+', and six of those make '+ch2_lk('a jumbo group','row:Jumbogroup')+' of 3600 calls.</p>'+
  '<p>Check the arithmetic on the way up. Five groups of 48 kHz are exactly 240 kHz. But ten supergroups would be 2.4 MHz, and the master group uses 2.52 MHz. The extra 0.12 MHz is guard bands.</p>'+
  '<p><b>From the master group up, the bandwidth is more than the sum of its parts, because neighbours need gaps.</b></p>',
 b:ch2_tab(['Level','Made of','Voice channels','Bandwidth'],[['Group','12 voice channels','12','48 kHz'],['Supergroup','5 groups','60','240 kHz'],['Mastergroup','10 supergroups','600','2.52 MHz'],['Jumbogroup','6 master groups','3600','16.984 MHz']],'ch2-tab'),
 key:'Group 12 calls, supergroup 60, master group 600, jumbo group 3600. The analog ladder is FDM on FDM.'},

{id:'wdm',s:6,t:'Sharing by frequency',h:'WDM: the same idea with colours',
 idea:'<p>An optical fibre can carry far more data than a copper cable. One sender cannot fill it, so a fibre with a single signal wastes most of what it can do.</p>'+
  '<p>'+ch2_tm('WDM')+' puts several beams of light into one fibre, each with '+ch2_lk('its own wavelength','lam:1 lam:2 lam:3')+'. For light, a different wavelength is a different colour.</p>'+
  '<p>A glass prism bends each colour by a different angle. That is all a multiplexer needs. '+ch2_lk('One prism','pr:1')+' merges the beams into '+ch2_lk('the fibre','fib')+', and '+ch2_lk('a second one','pr:2')+' at the far end spreads them apart again.</p>'+
  '<p>Wavelength and frequency are two ways to name the same wave, since one is the speed divided by the other. <b>So WDM is FDM for light.</b> Both are analog techniques, and only the devices differ.</p>'+
  '<p>That was sharing by frequency. It works for analog signals. Digital signals share a link in another way: they take turns.</p>',
 b:ch2_host('wdm'),after:'ch2_wdm',
 key:'WDM combines light beams of different wavelengths in one fibre. It is FDM at the frequencies of light.'},

{id:'check-guard',s:6,t:'Check · Guard bands',h:'Count the gaps',src:'Generated',
 q:'Eight channels of 50 kHz each are multiplexed with FDM, with guard bands of 2 kHz. What is the smallest bandwidth the link can have?',o:['402 kHz','400 kHz','414 kHz','416 kHz'],a:2,
 miss:{0:{why:'That adds one guard band only. Every pair of neighbours needs one.',tag:'guard-count'},1:{why:'That leaves out the guard bands.',tag:'guard-count'},3:{why:'That counts eight guard bands. Eight channels have seven gaps between them.',tag:'guard-count'}},
 whyNot:{0:'There is a gap between every pair of neighbours.',1:'The guard bands are missing.',3:'Eight channels have seven gaps.'},
 why:'8 × 50 + 7 × 2 = 414 kHz.',hint:'Draw three channels and count the gaps. How many for eight?'},

/* ===================== 7 Sharing by time ===================== */
{id:'tdm',s:7,t:'Sharing by time',h:'TDM: take turns, very quickly',
 idea:ch2_beats([
  {t:'The deadline',show:'in u:A1 u:B1 u:C1',p:'Digital signals share in a different way. Each input gets the whole link, but only for a moment. Here three inputs each send one bit every millisecond. '+ch2_lk('A1','u:A1')+', '+ch2_lk('B1','u:B1')+' and '+ch2_lk('C1','u:C1')+' arrive together, and '+ch2_lk('one millisecond','in')+' later the next three arrive. So the first three must leave within that millisecond.'},
  {t:'Cut it into slots',show:'slot slot:1,1 slot:1,2 slot:1,3',build:'slot slot:1,1 slot:1,2 slot:1,3',p:'Three bits in 1 ms: each gets '+ch2_lk('1/3 ms','slot')+', its '+ch2_tm('time slot','slot')+'. The multiplexer sends A1, then B1, then C1. This is '+ch2_tm('TDM')+'.'},
  {t:'One round is a frame',show:'frame:1',build:'frame:1',p:'One full round of slots is a '+ch2_lk(ch2_tm('frame','TDM frame'),'frame:1')+'. It lasts 3 × 1/3 = 1 ms, exactly as long as one input bit. It is not the data-link layer\'s frame, only one round of turns.'},
  {t:'Repeat',show:'frame:2 frame:3',build:'frame:2 frame:3 slot:2,1 slot:2,2 slot:2,3 slot:3,1 slot:3,2 slot:3,3',p:'Every millisecond brings three new bits and one more frame: 1000 frames per second, 3 bits in each, 3 kbps. <b>With three inputs the link is three times faster and each slot three times shorter.</b>|Move the slider. More inputs make thinner slots, and the frame keeps its length.'}]),
 b:ch2_host('tdm'),after:'ch2_tdm',
 key:'One frame holds one slot per input and lasts as long as one input unit.'},

{id:'tdm-numbers',s:7,t:'Sharing by time',h:'TDM on paper: zoom from a second to a bit',
 idea:ch2_beats([
  {t:'The problem',show:'sec',p:'How fast must the shared link be, and how long does one slot last?|Four channels, P, Q, R and S, each send 100 bytes per second. The multiplexer takes 1 byte from each at a time. So one <span class="tm" data-t="TDM frame">frame</span> holds 4 slots of 1 byte, one per channel. '+ch2_lk('The top line','sec')+' is one second of the link.'},
  {t:'Frame size',show:'fr',p:'Open '+ch2_lk('one frame','fr')+'. It holds one unit from every channel: 4 bytes, or 4 × 8 = 32 bits.'},
  {t:'Frame rate',show:'sec',p:'Look at channel P only. It has 100 bytes to send each second, and every frame takes one of them. <b>So there must be 100 frames per second.</b>'},
  {t:'Frame duration',show:'frt',p:'100 frames share one second, so '+ch2_lk('a frame','frt')+' lasts 1/100 s = 10 ms.'},
  {t:'Link rate',show:'sec fr',p:'Frames per second × bits per frame = 100 × 32 = 3200 bps. Check it: each channel sends 800 bps, and 4 × 800 is also 3200.'},
  {t:'Slot and bit',show:'slt bit',p:'Keep dividing. Four slots share the 10 ms, so '+ch2_lk('one slot','slt')+' lasts 2.5 ms. Eight bits share the slot, so '+ch2_lk('one bit','bit')+' lasts 2.5 / 8 = 0.3125 ms. That is also 1 / 3200 s, one divided by the link rate.|Practice has this with new numbers: "TDM step by step".'}]),
 b:ch2_host('tdmn'),after:'ch2_tdmn',
 key:'Frame rate = one input\'s rate / unit. Link rate = frame rate × frame size. Each duration is 1 divided by its rate.'},

{id:'step-tdm',"s":7,"t":"Check · TDM numbers","h":"Work from the unit to the link","q":"<p>Three inputs send 60 kbps each. A frame takes 2 bits from every input.</p>","kind":"np-grid","a":{"rows":[[{"head":"Bits in a frame"},{"a":"6","norm":"num","slips":{"3":{"why":"Each input gives 2 bits.","tag":"unit-ignored"}}}],[{"head":"Frames per second"},{"a":"30000","norm":"num","w":9,"slips":{"10000":{"why":"The rate follows from one input, not from all three.","tag":"divided-by-inputs"},"60000":{"why":"Each frame carries 2 bits of an input, so half as many frames are enough.","tag":"unit-ignored"}}}],[{"head":"Link rate in kbps"},{"a":"180","norm":"num","slips":{"60":{"why":"All three inputs must fit.","tag":"one-input-only"},"90":{"why":"30,000 frames of 6 bits each.","tag":"unit-ignored"}}}]]},"why":"A frame has 3 × 2 = 6 bits. One input needs 60,000 ÷ 2 = 30,000 frames per second. 30,000 × 6 = 180 kbps.","hint":"How often must a frame leave so that one input does not fall behind?","src":"Generated"},

{id:'framing-bits',s:7,t:'Sharing by time',h:'Which slot is mine?',
 idea:'<p>All these numbers are useless if the receiver does not know which slot belongs to whom. Picture a switch at each end of the link. The sender\'s touches input A, then B, then C, which is called '+ch2_tm('interleaving')+'. The receiver\'s must touch output A, B, C at the same moments.</p>'+
  '<p>Press <b>One slot late</b>. The receiver\'s switch lags by a single slot, and '+ch2_lk('every output','out')+' gets somebody else\'s data. Nothing in the data reveals it.</p>'+
  '<p>So the multiplexer adds '+ch2_lk('an extra bit','fb')+' at the start of each frame, a '+ch2_tm('framing bit')+'. These bits follow a pattern known to both ends, such as 1, 0, 1, 0. A receiver that finds the pattern at equal distances knows where each frame starts.</p>'+
  '<p>The framing bits belong to no input, so the link runs a little faster than the inputs together. With 100 frames per second, one bit each adds 100 bps.</p>'+
  '<p><b>Add framing bits to the frame size, never to the frame rate.</b></p>',
 b:ch2_host('frb'),after:'ch2_frb',
 key:'Framing bits keep the two ends in step. They enlarge the frame and the link rate; the frame rate stays the same.'},

{id:'check-tdm',s:7,t:'Check · TDM',h:'Add a framing bit',src:'Generated',
 q:'Three inputs send 64 kbps each. TDM takes 8 bits from each input per frame and adds 1 framing bit. What is the link rate?',o:['192 kbps','193 kbps','216 kbps','200 kbps'],a:3,
 miss:{0:{why:'That leaves the framing bit out: 3 × 64 kbps.',tag:'framing-bit'},1:{why:'That adds 1 kbps. One framing bit is sent in each of the 8000 frames per second.',tag:'framing-bit'},2:{why:'That adds one framing bit per slot, 27 bits in each frame. The frame has 3 × 8 + 1 = 25.',tag:'framing-bit'}},
 whyNot:{0:'The framing bits are missing.',1:'There are 8000 framing bits per second, not 1000.',2:'There is one framing bit per frame, not per slot.'},
 why:'Frame rate = 64 000 / 8 = 8000 per second. Frame size = 3 × 8 + 1 = 25 bits. Link rate = 8000 × 25 = 200 kbps.',hint:'Find the frame rate from one input first.'},

{id:'t1',s:7,t:'Sharing by time',h:'The T-1 line, bit by bit',
 idea:'<p>The classic TDM link carries 24 telephone calls at once. How fast must it be? Work it out in three steps: the rate of one voice, the size of a frame, and the frames per second.</p>'+
  '<p>A voice reaches 4 kHz. To make it digital, measure the height of its wave 8000 times a second, twice its highest frequency. Why twice? A 4 kHz wave has 4000 cycles a second, each with one high and one low, and each needs its own measurement. Write each measurement, called a sample, as an 8-bit number. This is '+ch2_tm('PCM')+', pulse code modulation. One voice becomes 8000 × 8 = 64 kbps.</p>'+
  '<p>The multiplexer puts one 8-bit sample from each of the 24 channels into '+ch2_lk('a frame','frame')+' and adds '+ch2_lk('1 framing bit','fb')+'. The frame has 24 × 8 + 1 = 193 bits.</p>'+
  '<p>Each voice gives 8000 samples a second, so there are 8000 frames a second, one every 125 µs. Frames per second times bits per frame is the rate of the link:</p>'+ch2_f('8000 × 193 = 1 544 000 bps = 1.544 Mbps')+
  '<p><b>The voices take 24 × 64 = 1536 kbps. The other 8 kbps are the framing bits.</b></p>',
 b:ch2_host('t1'),after:'ch2_t1',
 key:'T-1: 24 × 8 + 1 = 193 bits per frame, 8000 frames per second, 1.544 Mbps.'},

{id:'ds-hierarchy',s:7,t:'Sharing by time',h:'The digital ladder: DS services and T lines',
 idea:'<p>T-1 lines are multiplexed again, as the analog groups were. In the American system the service is called a digital signal, '+ch2_tm('DS')+', and the line that carries it is a T line. A single 64 kbps voice is DS-0, and DS-1 travels on a T-1 line.</p>'+
  '<p>Four '+ch2_lk('DS-1','row:DS-1')+' signals make '+ch2_lk('a DS-2','row:DS-2')+'. Four times 1.544 is 6.176, yet the table says 6.312 Mbps. The difference is overhead, extra bits for framing at that level.</p>'+
  '<p>Europe has its own ladder, the E lines. '+ch2_lk('E-1','row:E-1')+' has 30 voice channels at 2.048 Mbps.</p>'+
  '<p><b>At every step the rate is a little more than the sum of its inputs, because each multiplexer adds its own framing.</b></p>',
 b:ch2_tab(['Service','Line','Rate (Mbps)','Voice channels'],[['DS-1','T-1','1.544','24'],['DS-2','T-2','6.312','96'],['DS-3','T-3','44.736','672'],['DS-4','T-4','274.176','4032']],'ch2-tab')+'<div class="ch2-gap"></div>'+
  ch2_tab(['Line (Europe)','Rate (Mbps)','Voice channels'],[['E-1','2.048','30'],['E-2','8.448','120'],['E-3','34.368','480'],['E-4','139.264','1920']],'ch2-tab'),
 key:'DS names the service, T names the line. T-1 carries 24 voices at 1.544 Mbps; E-1 carries 30 at 2.048 Mbps.'},

{id:'unequal-rates',s:7,t:'Sharing by time',h:'When the inputs have different speeds',
 idea:'<p>What if the inputs have different speeds? All slots are the same size. A fast input would fall behind, and a slow one would leave its slot half empty. So the rates are made equal before the frame is built. Three ways do it, one per button.</p>'+
  '<p>'+ch2_tm('Multilevel multiplexing','multilevel TDM')+' joins the slow inputs first. In the figure three inputs run at 40 kbps and two at 20 kbps. The two slow lines become one line of 20 + 20 = 40 kbps. Now there are four inputs of 40 kbps, so the link runs at 4 × 40 = 160 kbps.</p>'+
  '<p>'+ch2_tm('Multiple-slot multiplexing','multislot TDM')+' works the other way. A 50 kbps line sits among three 25 kbps lines. It sends twice as much, so it gets two slots in every frame. The frame has five slots of 25 kbps, 125 kbps in all.</p>'+
  '<p>Both tricks need whole multiples: 40 is 2 × 20, and 50 is 2 × 25. When the rates are not, '+ch2_tm('pulse stuffing')+' adds dummy bits to the slow line. A 46 kbps input beside two 50 kbps lines gets 4 kbps of dummy bits, up to 50. The receiver drops them. The link carries three inputs of 50 kbps, 150 kbps.</p>'+
  '<p><b>All three end in the same place: every slot in the frame carries the same rate.</b></p>',
 b:ch2_host('uneq'),after:'ch2_uneq',
 key:'Join slow inputs (multilevel), give a fast input more slots (multiple-slot), or pad with dummy bits (pulse stuffing).'},

{id:'statistical',s:7,t:'Sharing by time',h:'Empty slots, and how to avoid them',
 idea:'<p>In the TDM seen so far each slot belongs to one input forever. This is '+ch2_tm('synchronous TDM')+'. If an input has nothing to send, '+ch2_lk('its slot','empty')+' travels empty.</p>'+
  '<p>On the right '+ch2_lk('input 1','src:1')+' is busy, and the other two pause now and then. The synchronous link needs four frames of three slots, one slot per input, so it sends 4 × 3 = 12 slots, and 3 of them travel empty because their input had nothing to say.</p>'+
  '<p>'+ch2_tm('Statistical TDM','statistical TDM')+', also called asynchronous, hands out slots on demand. It looks at the inputs in turn and skips the silent ones. The same data fits into '+ch2_lk('three full frames','sframe:1 sframe:2 sframe:3')+' instead of four.</p>'+
  '<p>There is a price. The position of a slot no longer tells whose data it is, so each slot must also carry the address of its output.</p>'+
  '<p><b>Reserved slots need no address. Slots on demand need one.</b></p>'+
  '<p>It is not always better. When all inputs send at once, there are more units than slots, so some must wait in a buffer, which adds delay. And every slot carries an address, which costs bits. It wins when the inputs send in bursts and are often silent.</p>',
 b:ch2_host('stat'),after:'ch2_stat',
 key:'Synchronous TDM: fixed slots, some empty. Statistical TDM: slots on demand, each carrying an address.'},

{id:'circuit-switch',s:7,t:'Sharing by time',h:'Joining many lines: the circuit switch',
 idea:'<p>How do thousands of users reach each other? A line between every pair is impossible. So lines meet at switches. A switch connects one input to one output when needed.</p>'+
  '<p>The telephone network uses circuit switches. A circuit switch makes the connection before the call starts and keeps it for the whole call. It has many inputs and many outputs. While a call lasts, its path through the switch is reserved, even in silence.</p>'+
  '<p>The Internet uses packet switches instead. Nothing is reserved, and each packet is moved on its own. The end of this chapter looks inside one.</p>',
 key:'A circuit switch reserves a path for the whole call. A packet switch moves each packet on its own.'},

{id:'check-stat',s:7,t:'Check · Which TDM?',h:'Ten quiet terminals',src:'Generated',
 q:'Ten terminals share a link, and on average two of them have data at any moment. Which choice uses the link best, and what does it cost?',o:['Synchronous TDM, and each slot needs an address','Statistical TDM, and each slot needs an address','Synchronous TDM, and the link must run ten times faster','Statistical TDM, and eight slots in ten travel empty'],a:1,
 miss:{0:{why:'Synchronous TDM reserves ten slots and leaves about eight empty. Its slots need no address, since the position says whose they are.',tag:'sync-vs-stat'},2:{why:'That is true of synchronous TDM, and it wastes about eight slots in ten here.',tag:'sync-vs-stat'},3:{why:'Empty slots are the problem of synchronous TDM. The statistical kind skips silent inputs.',tag:'sync-vs-stat'}},
 whyNot:{0:'Most of its slots would be empty.',2:'It wastes most of the link here.',3:'Statistical TDM skips silent inputs.'},
 why:'Statistical TDM gives slots only to terminals with data. A slot no longer has a fixed owner, so it carries an address.',hint:'Who owns a slot in each kind?'},

/* ===================== 8 Spreading and switching ===================== */
{id:'box-or-rule',s:7,t:'Sharing by time',h:'One box joins them, or they share by a rule',
 idea:'<p>In FDM and TDM the signals meet at '+ch2_lk('one device','box')+'. The lines of A, B and C run into the multiplexer, and it alone decides which band or which slot each of them gets. A single signal leaves it.</p>'+
  '<p>Multiple access is a different setting. Stations in different places use '+ch2_lk('the same channel','chan')+', and no box stands in front of it. So every station must keep to its own band or slot by itself. That is '+ch2_tm('multiple access')+', and its names end in A: FDMA and TDMA.</p>'+
  '<p>The cut is the same: F cuts the band, T cuts the time. What differs is who makes it. <b>Multiplexing is done by a device, in the physical layer. Multiple access is a rule that all stations follow, in the data-link layer.</b></p>'+
  '<p>These are the ways to put many signals into one link without wasting bandwidth.</p>',
 b:'<div class="fk"><svg viewBox="0 0 416 340" role="img" aria-label="Above, lines A, B and C enter one multiplexer and leave on one link. Below, stations A to D are each attached to one shared channel." style="width:100%;max-width:460px;height:auto;display:block;margin:0 auto;font:15px var(--fk-f-label)"><g style="fill:var(--fk-ink)"><text x="20" y="24" text-anchor="start" style="font-weight:700">Multiplexing</text><rect x="20" y="42" width="44" height="28" rx="4" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><text x="42" y="61" text-anchor="middle">A</text><path d="M64 56H150" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><rect x="20" y="82" width="44" height="28" rx="4" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><text x="42" y="101" text-anchor="middle">B</text><path d="M64 96H150" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><rect x="20" y="122" width="44" height="28" rx="4" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><text x="42" y="141" text-anchor="middle">C</text><path d="M64 136H150" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><g data-ln="box"><rect x="150" y="40" width="58" height="112" rx="5" style="fill:var(--fk-a-fill);stroke:var(--fk-a);stroke-width:2"/><text x="179" y="101" text-anchor="middle" style="font-weight:700">MUX</text></g><path d="M208 96H330" style="fill:none;stroke:var(--fk-a);stroke-width:5"/><text x="269" y="84" text-anchor="middle">one link</text><rect x="330" y="40" width="66" height="112" rx="5" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><text x="363" y="101" text-anchor="middle">DEMUX</text><text x="20" y="206" text-anchor="start" style="font-weight:700">Multiple access</text><g data-ln="chan"><path d="M20 300H396" style="fill:none;stroke:var(--fk-b);stroke-width:5"/><text x="208" y="326" text-anchor="middle">one shared channel</text></g><rect x="38" y="232" width="48" height="28" rx="4" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><text x="62" y="251" text-anchor="middle">A</text><path d="M62 260V298" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><rect x="135" y="232" width="48" height="28" rx="4" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><text x="159" y="251" text-anchor="middle">B</text><path d="M159 260V298" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><rect x="232" y="232" width="48" height="28" rx="4" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><text x="256" y="251" text-anchor="middle">C</text><path d="M256 260V298" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><rect x="329" y="232" width="48" height="28" rx="4" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/><text x="353" y="251" text-anchor="middle">D</text><path d="M353 260V298" style="fill:none;stroke:var(--fk-ink);stroke-width:1.6"/></g></svg></div>',
 key:'FDM, TDM: one device joins the signals. FDMA, TDMA: the stations share a channel by a rule.'},

{id:'tell-multiplex',"s":7,"t":"Check · Multiplexing or multiple access","h":"One device, or many stations?","q":"<p>Choose the name for each case.</p>","kind":"np-grid","a":{"chain":false,"rows":[[{"head":"One multiplexer puts 12 voice channels side by side in the bands of a cable"},{"a":"FDM","norm":"text","sel":["FDM","TDM","FDMA","TDMA"]}],[{"head":"Every phone in a radio cell sends on its own band, and no device joins them"},{"a":"FDMA","norm":"text","sel":["FDM","TDM","FDMA","TDMA"]}],[{"head":"One multiplexer takes a byte from each of 24 lines in turn"},{"a":"TDM","norm":"text","sel":["FDM","TDM","FDMA","TDMA"]}],[{"head":"Ground stations take turns: each sends in its own slot"},{"a":"TDMA","norm":"text","sel":["FDM","TDM","FDMA","TDMA"]}]]},"why":"One device that joins signals before the link is multiplexing. Stations that share a channel by a rule of access have the A: FDMA, TDMA. The F and the T say whether they share the band or the time.","hint":"Who keeps the signals apart: one box, or the stations themselves?","src":"Generated"},

{id:'fhss',s:8,t:'Spreading and switching',h:'Frequency hopping: never stay in one place',
 idea:'<p>Why would a radio link use more bandwidth than it needs? A signal on one fixed frequency is easy to overhear and easy to ruin with noise. '+ch2_tm('Spread spectrum','spread spectrum')+' protects it by using much more bandwidth than it needs.</p>'+
  '<p>The first way is '+ch2_tm('FHSS')+', frequency hopping. The sender changes its carrier after every short interval. Both ends run the same generator, a program that produces a random-looking list of numbers, and both start it in the same way. It gives a new code of '+ch2_s('k','hop bits k')+' bits for every hop, and each code picks one frequency from a table. Here '+ch2_s('k','hop bits k')+' = 3. 3 bits give 2³ = 8 codes, so the table has 8 rows, one frequency for each. The first code is '+ch2_b('101')+'. Look up '+ch2_lk('its row','row:101')+': the first hop uses 700 kHz. The next code, '+ch2_b('111')+', gives 900 kHz.</p>'+
  '<p>The codes look random, but the receiver has the same ones and hops along. A listener without it hears only short pieces, and noise on one frequency spoils one hop out of many.</p>'+
  '<p>Compare the two grids. In '+ch2_lk('FDM','g:fdm')+' a user keeps one frequency all the time. In '+ch2_lk('FHSS','g:fh')+' four users still never collide, because they <b>hop to different frequencies in every interval</b>.</p>',
 b:ch2_host('fh'),after:'ch2_fh',
 key:'FHSS changes the carrier again and again, in an order that only the two ends know.'},

{id:'dsss',s:8,t:'Spreading and switching',h:'Direct sequence: spread each bit over many chips',
 idea:'<p>How else can a signal be spread? '+ch2_tm('DSSS')+', direct sequence, keeps the carrier and changes the bits. Each data bit becomes a row of shorter bits called chips, which follow a '+ch2_tm('spreading code')+'.</p>'+
  '<p>Here each '+ch2_lk('data bit','data')+' is combined with the six chips '+ch2_lk('of the code','code')+'. Write the two levels as +1 and −1. For a 1, '+ch2_lk('the code itself','chips')+' is sent. For a 0, every chip is turned around. The chips come six times as fast as the bits, so the bandwidth is six times as large.</p>'+
  '<p>The receiver multiplies each chip by the same chip of the code and adds the six results. Equal chips give +1, opposite chips give −1. So a 1 adds up to +6 and a 0 to −6. Without the code, the signal looks like noise.</p>'+
  '<p>Why spread at all? A narrow jammer hits only a few of the many chips. Those few wrong chips barely change the sum, and the bit survives.</p>'+
  '<p>Give every station its own code, and several can send at once in the same band. Each receiver multiplies by its own sender\'s code. That is CDMA, used in second and third generation mobile networks.</p>'+
  '<p><b>FHSS spreads by moving a narrow signal around. DSSS spreads by making the signal itself wide.</b></p>',
 b:ch2_host('ds'),after:'ch2_ds',
 key:'DSSS replaces each bit by several chips. Six chips per bit means six times the bandwidth. Different codes give code division.'},

{id:'packet-switch',s:8,t:'Spreading and switching',h:'Inside a packet switch',
 idea:'<p>Sharing one link is settled. But every link ends somewhere, and there the packets must change to another link. The device at the junction of many links, a switch or a router, must move each packet from the link it came in on to the link it goes out on. Such a device, a '+ch2_tm('packet switch')+', has four parts.</p>'+
  '<p>'+ch2_lk('An input port','p:in')+' does the physical and data-link work: it turns the signal into bits and takes the packet out of its frame.</p>'+
  '<p>'+ch2_lk('The routing processor','p:rp')+' works at the network layer. It looks up the destination address in the <span class="tm" data-t="forwarding table">forwarding table</span> to find the output port.</p>'+
  '<p>'+ch2_lk('The switching fabric','p:fab')+' is the hardware that carries the packet across, from the input side to the output side.</p>'+
  '<p>'+ch2_lk('An output port','p:out')+' does the reverse of an input port. Packets may wait there in a queue, then go out as a new frame and a new signal.</p>'+
  '<p><b>The processor decides, the fabric moves, the ports connect to the links.</b></p>',
 b:ch2_host('ps'),after:'ch2_ps',
 key:'A packet switch has input ports, output ports, a routing processor and a switching fabric.'},

{id:'check-spread',s:8,t:'Check · Spreading',h:'Two ways to spread',src:'Generated',
 q:'A 100 kbps signal is sent with DSSS using an 8-chip code. What changes on the air?',o:['The signal jumps between 8 frequencies, one for each chip','The rate falls to 12.5 kbps, because 8 chips replace one bit','Eight signals are sent in separate bands, with guard bands','The chip rate is 800 kbps, so the bandwidth grows 8 times'],a:3,
 miss:{0:{why:'Jumping between frequencies is FHSS. DSSS keeps the carrier and multiplies the bits by chips.',tag:'fhss-vs-dsss'},1:{why:'The data rate stays at 100 kbps. The chips are sent faster, 8 in the time of one bit.',tag:'chip-rate'},2:{why:'That describes FDM. DSSS sends one wide signal.',tag:'fhss-vs-dsss'}},
 whyNot:{0:'That is frequency hopping.',1:'The chips are faster; the data rate is unchanged.',2:'That is FDM.'},
 why:'Each bit becomes 8 chips in the same time: 8 × 100 = 800 thousand chips per second, and 8 times the bandwidth.',hint:'How many chips must fit into the time of one bit?'},

/* ===================== 9 Mixed review ===================== */
{id:'check-review-power',s:9,t:'Check · Decibels',h:'Along the path',src:'Generated',
 q:'A signal loses 3 dB on a cable, passes an amplifier of +7 dB, then loses 4 dB on a second cable. How does the final power compare with the power sent?',o:['It is the same','It is 14 times as large','It is 7 times as large','It is zero, because 0 dB means no power'],a:0,
 miss:{1:{why:'That adds the sizes and ignores the signs. Losses are negative.',tag:'decibel-sign'},2:{why:'That looks at the amplifier only. The cables take the gain away again.',tag:'decibel-sign'},3:{why:'0 dB is a ratio of 1, since 10 × log10(1) = 0. The power is unchanged.',tag:'zero-db'}},
 whyNot:{1:'Losses count as negative.',2:'The two cables also count.',3:'0 dB means a ratio of 1.'},
 why:'−3 + 7 − 4 = 0 dB, and 0 dB means that the power ratio is 1.',hint:'Add the decibels with their signs.'},

{id:'check-review-cost',s:9,t:'Check · Signal rate',h:'The price of a clock',src:'Generated',
 q:'You must send 10 Mbps. How do the average signal rates of NRZ-I and Manchester compare?',o:['Both are 10 Mbaud, because the bit rate is the same','NRZ-I needs 10 Mbaud and Manchester needs 5 Mbaud','NRZ-I needs 5 Mbaud and Manchester needs 10 Mbaud','NRZ-I needs 5 Mbaud and Manchester needs 20 Mbaud'],a:2,
 miss:{0:{why:'The bit rate is the same, but the signals change at different rates.',tag:'signal-vs-bit-rate'},1:{why:'That is reversed. Manchester changes in every bit, so it needs more.',tag:'signal-rate-average'},3:{why:'20 is four times as much. Manchester averages N, twice the N/2 of NRZ.',tag:'signal-rate-average'}},
 whyNot:{0:'Signal rate and bit rate are different things.',1:'Manchester changes more often, not less.',3:'Manchester averages N.'},
 why:'The average is half of N / r. NRZ-I has r = 1, so 5 Mbaud. Manchester has r = 1/2, so 10 Mbaud.',hint:'Which of the two changes in the middle of every bit?'},

{id:'check-review-t1',s:9,t:'Check · T-1',h:'A shorter T-1',src:'Generated',
 q:'A company builds a line like T-1 with 10 voice channels: 8 bits per channel and 1 framing bit in each frame, 8000 frames per second. What is its rate?',o:['640 kbps','648 kbps','641 kbps','720 kbps'],a:1,
 miss:{0:{why:'That is the ten voices alone, 10 × 64 kbps. Each frame also has a framing bit.',tag:'framing-bit'},2:{why:'That adds 1 kbps. There are 8000 framing bits per second.',tag:'framing-bit'},3:{why:'That gives every channel its own framing bit, 90 bits per frame.',tag:'framing-bit'}},
 whyNot:{0:'The framing bits are missing.',2:'8000 framing bits per second, not 1000.',3:'One framing bit per frame, not per channel.'},
 why:'The frame has 10 × 8 + 1 = 81 bits, and 8000 × 81 = 648 kbps.',hint:'Count the bits of one frame first.'},

{id:'story',s:9,t:'Review',h:'Can you tell the story without the slides?',
 idea:'<p>Each line on the right is a problem. Say what solves it and why it works, then open the line.</p>'+
  '<p>The order matters. Every answer leaves the next problem behind, so if you can go from top to bottom you hold the whole chapter.</p>'+
  '<p><b>If a line stops you, its section is the one to read again.</b></p>',
 b:'<div class="ch2-story">'+[['A cable carries voltages, not bits.','A line code: every bit becomes a level or a change of level.'],
  ['The channel passes only 3 kHz.','It can show 2 × 3000 steps per second. Nyquist: more bits need more levels.'],
  ['The levels crowd together and noise shakes them.','Only so many can be told apart. Shannon: no rate above B × log2(1 + SNR).'],
  ['A long run leaves the wire flat.','The clock loses count and the baseline drifts. Manchester changes inside every bit.'],
  ['Manchester needs twice the signal rate.','AMI alternates its pulses at N/2, and 4B/5B removes long runs of 0s before NRZ-I.'],
  ['Several analog voices, one cable.','FDM gives each its own carrier and band, with a guard band in every gap.'],
  ['Several digital inputs, one link.','TDM gives each a slot. One frame lasts as long as one input unit.'],
  ['The receiver slips by one slot.','Framing bits mark where each frame starts. They enlarge the frame, not the frame rate.'],
  ['Most slots travel empty.','Statistical TDM gives slots on demand, and each one then needs an address.'],
  ['Someone listens on the one radio frequency.','Hop between frequencies (FHSS), or spread every bit over many chips (DSSS).']].map(function(x){return '<details><summary>'+x[0]+'</summary><p>'+x[1]+'</p></details>'}).join('')+'</div>',
 key:'Signal, limits, code, sharing: each answer leaves the next problem.'},

{id:'finish',s:9,t:'Finish',finish:true}
);
/* keep a number with its unit, and NRZ-L, NRZ-I, T-1 in one piece */
S.forEach(function(x){['idea','key','q'].forEach(function(k){if(x[k])x[k]=x[k].replace(/(\d) ([kM]?Hz|[kM]?bps|ms|µs|s|V|m|m\/s|dB|mW|µW|Mbaud)(?![\w/])/g,'$1\u00a0$2').replace(/(NRZ-[IL]|T-1|[124]B\/\dB?)(?![\w])/g,'<span class="ch2-nb">$1</span>')});
 /* tokens on the yellow Remember line keep the line's own ink (they were pale on yellow in the dark theme) */
 if(x.key)x.key=x.key.replace(/class="nt"/g,'class="nt" style="color:inherit"')});

/* a small static NRZ-style waveform inside a check question (content.js runs before widgets.js; plain SVG, currentColor) */
function ch2_qwave(L,pre,bits){var n=L.length,u=Math.min(38,300/n),x0=26,y=function(v){return 46-v*18},d='',p=null,s='';
 if(pre!=null){p=pre==='+'?1:-1;d='M'+(x0-14)+' '+y(p)+'H'+x0}
 L.forEach(function(v,i){d+=(p==null?'M'+x0+' '+y(v):p!==v?'V'+y(v):'')+'H'+(x0+(i+1)*u);p=v;s+='<text x="'+(x0+(i+.5)*u)+'" y="14" text-anchor="middle" font-size="14">'+(bits?bits[i]:i+1)+'</text>'});
 for(var i=0;i<=n;i++)s+='<path d="M'+(x0+i*u)+' 20V72" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="3 3" fill="none"/>';
 return '<span class="ch2-qw"><svg viewBox="0 0 '+(x0+n*u+12)+' 76" width="'+(x0+n*u+12)+'" role="img" aria-label="Waveform, levels '+L.map(function(v){return v>0?'positive':v<0?'negative':'zero'}).join(', ')+'"><path d="M'+x0+' 46H'+(x0+n*u+8)+'" stroke="currentColor" stroke-opacity=".5"/>'+s+'<path d="'+d+'" stroke="currentColor" stroke-width="2.8" fill="none"/></svg></span>'}

/* Final exam scope (given by the course, 2026-12-21): Chapter 3 without 3.2.3 and 3.4, Chapter 4 only 4.1. These items teach or test what is outside it, so the page leaves them out. The items themselves stay in this file; delete an id from the list to bring it back. */
/* 2026-12-21: restored. The professor's Part 2 slides 16 (4B/5B table with control sequences) and 26 (Analog Hierarchy) are in the final; only slides 41 to 48 (switch fabrics) are out. */
