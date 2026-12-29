S.push(
{s:6,t:'Mixed review',h:'All five parts, shuffled',
 idea:`<p>Exams don't tell you which part of the chapter a question comes from. These checks jump between framing, error control, protocols and access methods on purpose, so you practise picking the right tool, not just using it.</p><p>If one trips you up, the explanation names the part to go back to, and the <b>Practice</b> tab has the book's questions for every part.</p>`},

{s:6,t:'Review · framing',src:'Written for this deck from Ch3 slides (261-Ch03-Module1_Datalink_Basics_Framing_1.pdf), slide 18',q:'A bit-oriented frame\'s payload happens to contain 01111110, the same pattern as the flag. What stops the receiver from ending the frame there?',
 o:['The sender stuffs a 0 after every five 1s in a row, so the pattern can\'t appear inside the data','The CRC at the end tells the receiver to ignore it','CSMA/CD detects it as a collision and resends the frame','The receiver counts bytes using the length in the header'],a:0,
 why:'That is <b>bit stuffing</b> (Basics and framing). After five 1s the sender adds a 0, so six 1s in a row only ever appear in a real flag. The receiver removes the stuffed 0s.',
 whyNot:{1:'The CRC is checked only after the frame has ended. It can\'t say where the frame ends.',2:'CSMA/CD is about two stations talking at once, not about the contents of one frame.',3:'A bit-oriented frame like HDLC\'s is delimited by flags, not by a length field.'},
 hint:'Which part is about where frames start and end?'},

{s:6,t:'Review · Hamming distance',src:'Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 42',q:'A code has d<sub>min</sub> = 3. What can it guarantee?',
 o:['Detect up to 2 errors, or correct up to 1','Detect up to 3 errors, or correct up to 2','Detect up to 1 error only','Correct up to 3 errors'],a:0,
 why:'Detecting s errors needs d<sub>min</sub> = s + 1, so s = 2. Correcting t errors needs d<sub>min</sub> = 2t + 1, so t = 1 (Error detection and correction).',
 whyNot:{1:'Off by one on both: 3 errors could turn one codeword into another when they are only 3 apart.',2:'d<sub>min</sub> = 2 already detects 1 error. A distance of 3 buys one more.',3:'Correcting 3 would need d<sub>min</sub> = 7.'},
 hint:'Use s + 1 for detecting and 2t + 1 for correcting.'},

{s:6,t:'Review · CRC',src:'Written for this deck from Ch3 slides (261-Ch03-Module2_Error_Detection_Correction_1.pdf), slide 27',q:'A receiver divides a received codeword by the generator and gets a non-zero remainder (syndrome). What does it know?',
 o:['The codeword was corrupted, but not which bits changed','Exactly which bit flipped, so it can fix it','Nothing, because only a zero syndrome means anything','That the sender used the wrong generator'],a:0,
 why:'A non-zero syndrome means <b>error detected</b>. CRC detects; it doesn\'t locate the error, so the frame is discarded (Ethernet\'s CRC-32 in Chapter 4 works the same way).',
 whyNot:{1:'That\'s error correction, which needs a code like Hamming with enough distance. CRC as used here only detects.',2:'It\'s the other way round: a non-zero syndrome is the definite signal. A zero syndrome means "no error found", which is almost always right.',3:'Both sides agree on the generator in advance. A remainder says the data changed, not that the generator did.'},
 hint:'Detection or correction?'},

{s:6,t:'Review · CSMA/CD and Chapter 4',src:'Written for this deck from Ch3 slides (261-Ch03-Module4_Random_access.pdf), slide 36',q:'Why must a CSMA/CD frame take at least 2 × T<sub>p</sub> to send?',
 o:['So the sender is still transmitting when news of a collision gets back to it','So the CRC has enough bits to work with','So the receiver has time to send an ACK','So stuffing can never make the frame too long'],a:0,
 why:'A collision at the far end needs T<sub>p</sub> to happen and another T<sub>p</sub> to come back. If the sender has already finished, it never learns its frame was destroyed. That rule is where Ethernet\'s 64-byte minimum comes from (Random access, then Chapter 4).',
 whyNot:{1:'The CRC field has a fixed size whatever the frame length.',2:'CSMA/CD has no ACKs. Detecting the collision while sending is the whole idea.',3:'Stuffing is a framing issue, unrelated to collision timing.'},
 hint:'What must the sender still be doing when the collision signal reaches it?'},

{s:6,t:'Review · access methods',src:'Adapted from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 12, class activity E1 (its second part as multiple choice; also book Q3-25)',q:'Which of these access methods can have collisions?',
 o:['Pure ALOHA','Polling','Token passing','CDMA'],a:0,
 why:'Only <b>random access</b> lets stations send whenever they decide to, so two can overlap. Controlled access gives the right to send to one station at a time, and channelization gives every station its own share of the channel.',
 whyNot:{1:'In polling, the primary tells each secondary when it may send. No two send at once.',2:'Only the station holding the token may send.',3:'All stations send at the same time, but their orthogonal codes keep the signals separable, so nothing is lost.'},
 hint:'Which family lets a station send whenever it wants?'},

{s:6,t:'Review · CDMA',src:'Written for this deck from Ch3 slides (261-Ch03-Module5_Controlled_access_Channelization.pdf), slide 20',q:'In CDMA, how does a receiver recover station 2\'s bit from the channel signal?',
 o:['Inner product of the channel signal with station 2\'s chip code, divided by the number of chips','By listening only during station 2\'s time slot','By filtering out every frequency except station 2\'s band','By subtracting the other stations\' codes one at a time until only station 2 is left'],a:0,
 why:'Multiply the channel signal by station 2\'s code chip by chip, add, and divide by N. Because the codes are orthogonal, every other station\'s part adds up to 0. A result of +1 means bit 1, −1 means bit 0, and 0 means silent (Controlled access and channelization).',
 whyNot:{1:'That\'s TDMA, which splits time.',2:'That\'s FDMA, which splits frequency.',3:'The receiver doesn\'t need the other stations\' codes. Orthogonality cancels them in one step.'},
 hint:'Which operation makes orthogonal codes cancel out?'},

{s:6,t:'Finish',finish:true}
);
LESSON.keyPoints.unshift('The data-link layer works <b>node to node</b>: it frames bits, detects errors and decides who may use a shared link.');
