/* ICS 343 midterm revision: own items in the written forms of the midterm, after the bank (bank.js).
   Every number is recomputed by _verify/keys.js (net-small for Base64 and UDP, a small protocol simulation for the rest). */
var QB_INFO={title:'Practice questions',chapter:'Midterm revision',skipped:''};
var rev_G={from:'new',src:'Written for this course (chapters 1, 9 and 10)',ansFrom:'ours'};
function rev_q(o){for(var k in rev_G)if(!(k in o))o[k]=rev_G[k];QB.push(o)}

/* ---------- 1 across the network ---------- */
rev_q({id:'GR-2',sec:1,kind:'np-grid',form:'Generated: fill the stages',
 prompt:'<p>A browser message goes down through the layers. Fill in what each layer makes of it and which address its header carries.</p>',
 a:{head:['Layer','Name of the unit','Address in its header'],rows:[
  ['Transport (TCP)',{a:'segment',sel:['bits','datagram','frame','segment']},{a:'port numbers',sel:['IP addresses','link-layer addresses','port numbers']}],
  ['Network',{a:'datagram',sel:['bits','datagram','frame','segment']},{a:'IP addresses',sel:['IP addresses','link-layer addresses','port numbers']}],
  ['Data link',{a:'frame',sel:['bits','datagram','frame','segment']},{a:'link-layer addresses',sel:['IP addresses','link-layer addresses','port numbers']}]],chain:false},
 steps:['Transport delivers to a program, so its header needs port numbers. TCP calls its unit a segment.','Network delivers to a machine: IP addresses, in a datagram.','Data link delivers to the next device on the link: link-layer addresses, in a frame.'],
 why:'Program, machine, next device: port, IP address, link-layer address.'});
rev_q({id:'GR-3',sec:1,kind:'np-grid',form:'Generated: fill the table',
 prompt:'<p>How many links does each network need? Every device is one computer; the star has an extra device in the middle.</p>',
 a:{head:['Computers','Full mesh','Star','Ring'],rows:[
  [4,{a:'6',norm:'num',w:5,slips:{'12':{why:'Each link was counted at both of its ends. Divide by 2.',tag:'mesh-count'}},ask:'How many links leave one computer, and how often is each link counted?'},{a:'4',norm:'num',w:5},{a:'4',norm:'num',w:5}],
  [5,{a:'10',norm:'num',w:5,slips:{'20':{why:'Each link was counted at both of its ends. Divide by 2.',tag:'mesh-count'}}},{a:'5',norm:'num',w:5},{a:'5',norm:'num',w:5}],
  [10,{a:'45',norm:'num',w:5,slips:{'90':{why:'Each link was counted at both of its ends. Divide by 2.',tag:'mesh-count'},'50':{why:'That is 10 × 10 / 2. A computer has no link to itself, so it has 9.',tag:'mesh-count'}}},{a:'10',norm:'num',w:5},{a:'10',norm:'num',w:5}]],chain:false},
 steps:['Mesh with 4: 4 × 3 / 2 = 6. With 5: 5 × 4 / 2 = 10. With 10: 10 × 9 / 2 = 45.','Star: one link from each computer to the middle.','Ring: each computer has a link to the next one, and the last closes the circle.'],
 why:'The mesh grows with the square of the number of computers, the star and the ring only with the number itself.'});
rev_q({id:'GR-4',sec:1,kind:'np-grid',form:'Generated: follow the packet',
 prompt:'<p>Alice sends a packet to Bob through two routers. Her IP address is N1 and her link-layer address L1; Bob has N8 and L8. Router 1 has L2 on Alice\'s link and L4 on the middle link. Router 2 has L5 on the middle link and L7 on Bob\'s link. Fill in the addresses in the frame on each link.</p>',
 a:{head:['Link','Link-layer source','Link-layer destination','IP source','IP destination'],rows:[
  ['Alice to router 1',{a:'L1',w:4},{a:'L2',w:4,slips:{L8:{why:'Bob is not on this link. The frame goes to the next device, router 1.',tag:'next-hop'}},ask:'Which device is next on this link?'},{a:'N1',w:4},{a:'N8',w:4}],
  ['Router 1 to router 2',{a:'L4',w:4,slips:{L1:{why:'The frame of the first link is gone. Router 1 is the sender here.',tag:'next-hop'},L2:{why:'L2 belongs to router 1 on the other link.',tag:'interface'}}},{a:'L5',w:4},{a:'N1',w:4,slips:{N4:{why:'IP addresses do not change on the way.',tag:'ip-vs-link-address'}}},{a:'N8',w:4}],
  ['Router 2 to Bob',{a:'L7',w:4},{a:'L8',w:4},{a:'N1',w:4},{a:'N8',w:4}]]},
 steps:['The IP addresses are the two ends of the trip, N1 and N8, on every link.','On each link the link-layer addresses are the two devices of that link: L1 to L2, L4 to L5, L7 to L8.'],
 why:'New link-layer addresses on every link, the same IP addresses all the way.'});
rev_q({id:'GR-5',sec:1,kind:'fill',form:'Generated: matching',
 prompt:'<p>Match each job with the layer of the OSI model that does it.</p>',
 parts:[{label:'Translates between data formats, encrypts and compresses',sel:['Session','Presentation','Transport','Data link'],a:1},{label:'Keeps a dialogue synchronized',sel:['Session','Presentation','Transport','Data link'],a:0},{label:'Delivers from program to program',sel:['Session','Presentation','Transport','Data link'],a:2},{label:'Moves a frame across one link',sel:['Session','Presentation','Transport','Data link'],a:3}],
 why:'Presentation and session exist only in OSI. In TCP/IP the application layer does their work.'});

/* ---------- 2 finding the server ---------- */
rev_q({id:'GR-6',sec:2,kind:'order',imp:1,keyWhy:'Numbering the messages of a lookup is a written form of the midterm',form:'Generated: put in order',
 prompt:'<p>A laptop looks up a name under com. The local server works <b>iteratively</b>, and nothing is in any cache. Put the messages in order.</p>',
 items:['The laptop asks the local server','The local server asks the root server','The root server names the com server','The local server asks the com server','The com server names the authoritative server','The local server asks the authoritative server','The authoritative server gives the address','The local server tells the laptop'],
 why:'The local server makes three trips itself: root, com, authoritative.'});
rev_q({id:'GR-7',sec:2,kind:'order',form:'Generated: put in order',
 prompt:'<p>The same lookup, but now every server works <b>recursively</b>. Put the messages in order.</p>',
 items:['The laptop asks the local server','The local server asks the root server','The root server asks the com server','The com server asks the authoritative server','The authoritative server answers the com server','The com server answers the root server','The root server answers the local server','The local server tells the laptop'],
 why:'The question goes along a chain, and the answer returns through the same servers in reverse.'});
rev_q({id:'GR-8',sec:2,kind:'np-grid',imp:1,keyWhy:'Reading the four fields from hexadecimal is a written form of the midterm',form:'Generated: read the bytes',
 prompt:'<p>A UDP header in hexadecimal:</p>',fig:{sys:'net-small',show:'udp',hex:'CB84 000D 001C 001C',blank:true,max:480},
 a:{rows:[[{head:'Source port'},{a:'52100',norm:'num',w:8,ask:'CB84: 12 × 4096 + 11 × 256 + 8 × 16 + 4'}],[{head:'Destination port'},{a:'13',norm:'num',w:8}],[{head:'Total length in bytes'},{a:'28',norm:'num',w:8}],
  [{head:'Length of the data in bytes'},{a:'20',norm:'num',w:8,slips:{'28':{why:'The length field counts the header too. Take its 8 bytes off.',tag:'udp-length'},'36':{why:'The 8 bytes of header are already inside the 28.',tag:'udp-length'}}}],
  [{head:'Direction'},{a:'client to server',sel:['client to server','server to client'],ask:'Which of the two ports is a well-known one?'}]]},
 steps:['CB84 = 12 × 4096 + 11 × 256 + 8 × 16 + 4 = 52,100.','000D = 13.','001C = 16 + 12 = 28 bytes in total.','28 − 8 = 20 bytes of data.','The destination, 13, is a well-known port (the Daytime service), so a client is asking a server.'],
 why:'Source, destination, length, checksum: 2 bytes each.'});
rev_q({id:'GR-9',sec:2,kind:'fill',form:'Generated: matching',
 prompt:'<p>Choose the transport protocol for each application.</p>',
 parts:[{label:'A DNS question',sel:['UDP','TCP'],a:0},{label:'Downloading a 40 MB file',sel:['UDP','TCP'],a:1},{label:'Positions of the players in an online game, 30 times a second',sel:['UDP','TCP'],a:0},{label:'Sending an e-mail with pictures',sel:['UDP','TCP'],a:1}],
 why:'Ask what a late packet costs. If it is only a nuisance, repair the loss with TCP. If it is useless when it arrives, use UDP. A DNS question fits in one packet, so a connection would only cost time.'});
rev_q({id:'GR-10',sec:2,kind:'mcq',form:'Generated: cause and effect',
 prompt:'<p>A UDP datagram arrives with a checksum that does not fit. What happens?</p>',
 o:['The receiver asks the sender to send it again','The receiver drops it and tells nobody','The receiver repairs the wrong bits with the checksum','The receiver delivers it with a warning to the program'],a:1,
 miss:{0:{why:'Asking again needs acknowledgments. UDP has none.',tag:'checksum-vs-recovery'},2:{why:'A checksum shows that something is wrong, not which bits.',tag:'detect-vs-correct'},3:{why:'Damaged data is not delivered by UDP. For the program it looks exactly like a loss.',tag:'checksum-vs-recovery'}},
 why:'UDP finds the damage and drops the datagram in silence. If the program needs to know, it has to check itself.'});

/* ---------- 3 connect and ask ---------- */
rev_q({id:'GR-11',sec:3,kind:'np-grid',imp:1,keyWhy:'Sequence and acknowledgment numbers of the handshake, one mark per number',form:'Generated: fill the stages',
 prompt:'<p>A client opens a TCP connection. Its first number is 3000, the server\'s first number is 9500. Then the client sends 200 bytes. Fill in the numbers.</p>',
 a:{head:['Segment','Flags','Sequence number','Acknowledgment number'],rows:[
  ['1. client to server','SYN',{a:'3000',norm:'num',w:7},'none'],
  ['2. server to client',{a:'SYN + ACK',sel:['ACK','SYN','SYN + ACK','FIN + ACK']},{a:'9500',norm:'num',w:7},{a:'3001',norm:'num',w:7,slips:{'3000':{why:'An acknowledgment names the next number expected. The SYN has used up 3000.',tag:'ack-next'}}}],
  ['3. client to server','ACK',{a:'3001',norm:'num',w:7,slips:{'3000':{why:'3000 was used by the SYN.',tag:'syn-uses-one'}}},{a:'9501',norm:'num',w:7,slips:{'9500':{why:'The SYN of the server has used up 9500, so 9501 is expected next.',tag:'ack-next'}}}],
  ['4. client to server, 200 bytes','ACK',{a:'3001',norm:'num',w:7,slips:{'3002':{why:'Segment 3 was an ACK without data. It uses up no number.',tag:'ack-uses-none'}},ask:'Did segment 3 carry any data?'},{a:'9501',norm:'num',w:7}],
  ['5. server to client','ACK',{a:'9501',norm:'num',w:7},{a:'3201',norm:'num',w:7,slips:{'3200':{why:'3200 is the last byte received. The next one expected is 3201.',tag:'ack-next'}}}]]},
 steps:['SYN uses one number: the server expects 3001 next, the client 9501.','An ACK without data uses no number, so the data starts at 3001.','200 bytes: 3001 to 3200. The next one expected is 3201.'],
 why:'SYN and FIN use one number each, a bare ACK uses none, data uses one per byte.'});
rev_q({id:'GR-12',sec:3,kind:'fill',form:'Generated: matching',
 prompt:'<p>Match each service with its well-known port.</p>',
 parts:[{label:'HTTP',sel:['21','22','25','53','80'],a:4},{label:'DNS',sel:['21','22','25','53','80'],a:3},{label:'SMTP',sel:['21','22','25','53','80'],a:2},{label:'FTP, control connection',sel:['21','22','25','53','80'],a:0},{label:'SSH',sel:['21','22','25','53','80'],a:1}],
 why:'All are below 1024, the range of the well-known ports.'});
rev_q({id:'GR-13',sec:3,kind:'fill',form:'Generated: matching',
 prompt:'<p>What does each status code tell the browser?</p>',
 parts:[{label:'200',sel:['All is well','Use your own copy','The page does not exist','The server failed'],a:0},{label:'304',sel:['All is well','Use your own copy','The page does not exist','The server failed'],a:1},{label:'404',sel:['All is well','Use your own copy','The page does not exist','The server failed'],a:2},{label:'500',sel:['All is well','Use your own copy','The page does not exist','The server failed'],a:3}],
 why:'2 success, 3 look elsewhere, here in the cache, 4 the client asked for something wrong, 5 the server failed.'});
rev_q({id:'GR-14',sec:3,kind:'np-grid',form:'Generated: fill the table',
 prompt:'<p>How many TCP connections does a browser open for these pages? Everything is on one server.</p>',
 a:{head:['Page','Nonpersistent','Persistent'],rows:[
  ['A page without pictures',{a:'1',norm:'num',w:5},{a:'1',norm:'num',w:5}],
  ['A page with 7 pictures',{a:'8',norm:'num',w:5,slips:{'7':{why:'The page itself is an object too.',tag:'forgot-the-page'}}},{a:'1',norm:'num',w:5}],
  ['A page with 2 pictures and 1 style file',{a:'4',norm:'num',w:5,slips:{'3':{why:'The page itself is an object too.',tag:'forgot-the-page'}}},{a:'1',norm:'num',w:5,slips:{'4':{why:'A persistent connection stays open for all of them.',tag:'persistent-vs-nonpersistent'}}}]],chain:false},
 steps:['Count the objects: the page, plus everything it refers to.','Nonpersistent: one connection per object, so 1, 8 and 4.','Persistent: one connection for all objects of one server.'],
 why:'Nonpersistent: as many connections as objects.'});
rev_q({id:'GR-15',sec:3,kind:'mcq',form:'Generated: cause and effect',
 prompt:'<p>Opening a TCP connection takes three segments, closing it can take four. Why the difference?</p>',
 o:['Closing needs one extra segment to delete the buffers','FIN does not use up a sequence number, so it must be confirmed twice','The client must prove its address once more before it leaves','The server may still have data to send, so its FIN cannot always travel with its ACK'],a:3,
 miss:{0:{why:'Buffers are freed inside each machine. No segment is sent for that.',tag:'close-reason'},1:{why:'FIN uses one number, exactly like SYN, and it is confirmed once.',tag:'fin-uses-one'},2:{why:'TCP has no such step.',tag:'close-reason'}},
 why:'Each direction is closed alone. When the server has nothing left to send, it can join its ACK and FIN, and three segments are enough.'});

/* ---------- 4 when a packet is lost ---------- */
rev_q({id:'GR-16',sec:4,kind:'np-grid',imp:1,keyWhy:'The same loss under both methods, the most asked comparison of the midterm',form:'Generated: fill the table',
 prompt:'<p>A sender with window 4 sends packets 0, 1, 2 and 3. Packet 1 is lost, the others arrive in order. What happens in each method?</p>',
 a:{head:['','Go-Back-N','Selective Repeat'],rows:[
  [{head:'Packet 2 at the receiver'},{a:'dropped',sel:['dropped','stored']},{a:'stored',sel:['dropped','stored']}],
  [{head:'ACK sent when packet 2 arrives'},{a:'1',norm:'num',w:5,slips:{'2':{why:'In Go-Back-N an ACK names the packet expected next, and that is still 1.',tag:'cumulative-ack'},'3':{why:'ACK 3 would say that 1 and 2 have both arrived.',tag:'cumulative-ack'}}},{a:'2',norm:'num',w:5,slips:{'1':{why:'In Selective Repeat an ACK names the packet that has arrived.',tag:'cumulative-ack'}}}],
  [{head:'Packets sent again'},{a:'1, 2, 3',norm:'set',w:10,slips:{'0, 1, 2, 3':{why:'Packet 0 was confirmed. Start at the lost one.',tag:'gbn-from-lost'},'1':{why:'The receiver dropped 2 and 3, so they must go again too.',tag:'gbn-vs-sr'}}},{a:'1',norm:'set',w:10}],
  [{head:'Last ACK after the repair'},{a:'4',norm:'num',w:5,ask:'Which packet is expected after 0 to 3?'},{a:'1',norm:'num',w:5,ask:'Which packet was the last to arrive?'}]]},
 steps:['Go-Back-N accepts only packet 1, so 2 and 3 are dropped and ACK 1 is repeated.','Selective Repeat stores 2 and 3 and answers ACK 2 and ACK 3.','Repeated: 1, 2, 3 against only 1.','At the end Go-Back-N expects packet 4: ACK 4. Selective Repeat confirms the packet that came, 1: ACK 1.'],
 why:'No buffer and cumulative ACKs against a buffer and one ACK per packet.'});
rev_q({id:'GR-17',sec:4,kind:'np-grid',form:'Generated: move the window',
 prompt:'<p>Go-Back-N with window 4. S<sub>f</sub> is the oldest packet without an ACK, S<sub>n</sub> the next to send. Fill in the state after each event. At the start both are 0.</p>',
 a:{head:['Event','S<sub>f</sub>','S<sub>n</sub>','Packets that may still be sent'],rows:[
  ['Packets 0, 1 and 2 are sent',{a:'0',norm:'num',w:4},{a:'3',norm:'num',w:4,slips:{'2':{why:'2 is the last one sent. The next one to send is 3.',tag:'sn-next'}}},{a:'3',norm:'set',w:8,ask:'The window covers four packets, starting with the oldest one without an ACK.'}],
  ['ACK 2 arrives',{a:'2',norm:'num',w:4,slips:{'1':{why:'ACK 2 confirms everything before 2, so packets 0 and 1.',tag:'cumulative-ack'},'3':{why:'ACK 2 says that 2 is still expected.',tag:'cumulative-ack'}}},{a:'3',norm:'num',w:4},{a:'3, 4, 5',norm:'set',w:8,slips:{'3, 4, 5, 6':{why:'The window starts at 2, and packet 2 fills one of the four places.',tag:'window-start'}}}],
  ['Packets 3, 4 and 5 are sent',{a:'2',norm:'num',w:4},{a:'6',norm:'num',w:4},{a:'none',w:8,ask:'How many packets are waiting for an ACK now?'}]]},
 steps:['After sending: S<sub>f</sub> = 0, S<sub>n</sub> = 3. The window is 0 to 3, so packet 3 may go.','ACK 2 confirms 0 and 1: S<sub>f</sub> = 2. The window is 2 to 5, so 3, 4 and 5 may go.','After sending them S<sub>n</sub> = 6. The window 2 to 5 is full: none.'],
 why:'The window always starts at S<sub>f</sub> and is 4 wide.'});
rev_q({id:'GR-18',sec:4,kind:'np-grid',form:'Generated: fill the table',
 prompt:'<p>TCP sends a file of 5000 bytes in five segments of 1000 bytes. The first byte has the number 10,001. Fill in the numbers of the segments.</p>',
 a:{head:['Segment','Sequence number','Last byte','ACK if all is well'],rows:[
  [1,{a:'10001',norm:'num',w:8},{a:'11000',norm:'num',w:8,slips:{'11001':{why:'1000 bytes starting at 10,001 end at 11,000.',tag:'off-by-one'}}},{a:'11001',norm:'num',w:8,slips:{'11000':{why:'An ACK names the next byte expected, not the last one received.',tag:'ack-next'}}}],
  [2,{a:'11001',norm:'num',w:8},12000,{a:'12001',norm:'num',w:8}],
  [5,{a:'14001',norm:'num',w:8,slips:{'15001':{why:'Four segments come before it: 10,001 + 4 × 1000.',tag:'off-by-one'}}},{a:'15000',norm:'num',w:8},{a:'15001',norm:'num',w:8}]]},
 steps:['A segment has the number of its first byte: 10,001, then 1000 more for each segment.','Segment 5 starts at 10,001 + 4 × 1000 = 14,001.','Each ACK is the last byte plus 1.'],
 why:'TCP counts bytes, not segments.'});
rev_q({id:'GR-19',sec:4,kind:'np-grid',form:'Generated: fill the stages',
 prompt:'<p>A TCP sender has sent everything up to byte 700, and it is confirmed. Now it sends four segments of 100 bytes. The first of them is lost, the other three arrive in order. Every segment is answered at once. Fill in the ACKs.</p>',
 a:{head:['Event','ACK sent by the receiver'],rows:[
  ['701 to 800 is lost','none'],
  ['801 to 900 arrives',{a:'701',norm:'num',w:7,slips:{'901':{why:'ACK 901 would say that everything up to 900 has arrived. 701 to 800 is missing.',tag:'cumulative-ack'},'801':{why:'The next byte the receiver needs is the first missing one, 701.',tag:'ack-next'}}}],
  ['901 to 1000 arrives',{a:'701',norm:'num',w:7}],
  ['1001 to 1100 arrives',{a:'701',norm:'num',w:7}],
  ['701 to 800 is sent again and arrives',{a:'1101',norm:'num',w:7,slips:{'801':{why:'The later segments were stored. With the gap filled, everything up to 1100 is there.',tag:'tcp-buffer'}}}]]},
 steps:['The receiver stores the segments after the gap, but its ACK stays at the first missing byte, 701.','These are three repeated ACKs, so the sender repeats 701 to 800 without waiting for the timer.','The gap is filled. Bytes up to 1100 are complete: ACK 1101.'],
 why:'Cumulative ACK and buffer together: the number stands still, then it jumps.'});

/* ---------- 5 not too fast ---------- */
rev_q({id:'GR-20',sec:5,kind:'np-grid',form:'Generated: fill the table',
 prompt:'<p>A receiver has a buffer of 2000 bytes, empty at the start. Fill in the window it advertises after each event.</p>',
 a:{head:['Event','Bytes waiting in the buffer','rwnd'],rows:[
  ['1200 bytes arrive',{a:'1200',norm:'num',w:7},{a:'800',norm:'num',w:7,slips:{'1200':{why:'rwnd is the free space, not the filled part.',tag:'rwnd-free'}}}],
  ['The program reads 500 bytes',{a:'700',norm:'num',w:7},{a:'1300',norm:'num',w:7}],
  ['1300 bytes arrive',{a:'2000',norm:'num',w:7},{a:'0',norm:'num',w:7,ask:'How much of the 2000 bytes is free now?'}],
  ['What may the sender do now?','',{a:'send only 1-byte probes',sel:['send 2000 bytes','send 1300 bytes','send only 1-byte probes','close the connection']}]]},
 steps:['1200 waiting: 2000 − 1200 = 800 free.','After reading 500: 700 waiting, 1300 free.','1300 more: the buffer is full, rwnd = 0.','The sender stops. With small probes it finds out when there is room again.'],
 why:'rwnd = buffer size − bytes waiting to be read.'});
rev_q({id:'GR-21',sec:5,kind:'np-grid',form:'Generated: fill the table',
 prompt:'<p>A TCP sender starts with cwnd = 1 MSS and ssthresh = 8 MSS. Fill in cwnd after each round trip. In round 6 three repeated ACKs arrive, so the sender reacts after reaching the value of round 6.</p>',
 a:{head:['After round','1','2','3','4','5','6'],rows:[[{head:'cwnd in MSS'},{a:'2',norm:'num',w:4},{a:'4',norm:'num',w:4},{a:'8',norm:'num',w:4},{a:'9',norm:'num',w:4,slips:{'16':{why:'From ssthresh = 8 on, cwnd grows by 1 per round.',tag:'ss-vs-ca'}}},{a:'10',norm:'num',w:4},{a:'11',norm:'num',w:4}],
  [{head:'New ssthresh'},'','','','','',{a:'5',norm:'num',w:4,ask:'Half of cwnd. Use whole numbers, rounded down.'}],
  [{head:'cwnd with Tahoe'},'','','','','',{a:'1',norm:'num',w:4}],
  [{head:'cwnd with Reno'},'','','','','',{a:'8',norm:'num',w:4,slips:{'1':{why:'Only a time-out sends Reno back to 1.',tag:'tahoe-vs-reno'},'5':{why:'That is ssthresh. While the repeated ACKs come in, Reno adds 3 to it.',tag:'reno-plus-3'}}}]]},
 steps:['Slow start doubles: 2, 4, 8.','At ssthresh = 8 it adds 1 per round: 9, 10, 11.','ssthresh = 11 / 2, rounded down, = 5.','Tahoe starts again from 1. Reno goes on from 5 + 3 = 8.'],
 why:'Double below the threshold, add 1 above it, halve the threshold after trouble.'});
rev_q({id:'GR-22',sec:5,kind:'mcq',form:'Generated: name the cause',
 prompt:'<p>A sender may send 12 MSS according to rwnd, but it sends only 5 MSS and waits. What is the reason?</p>',
 o:['Its congestion window is 5 MSS','The receiver\'s buffer has room for only 5 MSS','Seven of its segments have been lost','The server has only five ports free'],a:0,
 miss:{1:{why:'The receiver has just advertised room for 12.',tag:'rwnd-vs-cwnd'},2:{why:'Losses are answered by resending. They lower cwnd, but nothing here says that seven were lost.',tag:'window-vs-loss'},3:{why:'A connection uses one port, however much it sends.',tag:'port-vs-window'}},
 why:'The sender obeys the smaller of rwnd and cwnd: min(12, 5) = 5.'});

/* ---------- 6 after the first page ---------- */
rev_q({id:'GR-1',sec:6,kind:'np-grid',imp:1,keyWhy:'Base64 in stages is a written form of the midterm',form:'Generated: fill the stages',
 prompt:'<p>Base64 turns 24 bits into four characters. Fill in the missing stages for the three bytes <b>4E 65 74</b>. (A to Z are 0 to 25, a to z are 26 to 51, 0 to 9 are 52 to 61.)</p>',
 a:{head:['Stage','Group 1','Group 2','Group 3','Group 4'],rows:[[{head:'6 bits'},'010011',{a:'100110',norm:'bin',w:8,ask:'Which 6 bits come next, starting where group 1 stopped?'},{a:'010101',norm:'bin',w:8},'110100'],[{head:'Value'},19,{a:'38',norm:'num',w:8},{a:'21',norm:'num',w:8},{a:'52',norm:'num',w:8}],[{head:'Character'},'T',{a:'m',w:8,ask:'Values from 26 on are small letters: a = 26.'},{a:'V',w:8},{a:'0',w:8}]]},
 steps:['Write the bytes as bits: 0100 1110, 0110 0101, 0111 0100.','Cut the 24 bits into groups of six: 010011 100110 010101 110100.','Values: 19, 38, 21, 52.','38 − 26 = 12, the letter m. 21 is V. 52 is the digit 0.'],why:'24 bits cut into four groups of 6, each read as a number from 0 to 63.'});
rev_q({id:'GR-23',sec:6,kind:'np-grid',form:'Generated: fill the stages',
 prompt:'<p>Only two bytes are left at the end of a file: <b>01001000 01101001</b>. Encode them in Base64. (A to Z are 0 to 25, a to z are 26 to 51, 0 to 9 are 52 to 61.)</p>',
 a:{head:['Stage','Group 1','Group 2','Group 3','Group 4'],rows:[[{head:'6 bits'},{a:'010010',norm:'bin',w:8},{a:'000110',norm:'bin',w:8},{a:'100100',norm:'bin',w:8,ask:'Only four bits are left. What fills the group?',slips:{'001001':{why:'The zeros are added at the end of the group, not in front.',tag:'base64-pad'}}},'none'],[{head:'Value'},{a:'18',norm:'num',w:8},{a:'6',norm:'num',w:8},{a:'36',norm:'num',w:8},'none'],[{head:'Character'},{a:'S',w:8},{a:'G',w:8},{a:'k',w:8},{a:'=',w:8,slips:{A:{why:'A would mean six real zero bits. A group without any data is shown by the sign =.',tag:'base64-pad'}}}]]},
 steps:['16 bits: 010010 000110 1001. The last group needs two zeros: 100100.','Values 18, 6, 36, so S, G, k.','No data for the fourth group: the sign =.'],why:'Two bytes give three characters and one =.'});
rev_q({id:'GR-24',sec:6,kind:'fill',form:'Generated: matching',
 prompt:'<p>An e-mail goes from Alice to Bob. Which protocol does each step use?</p>',
 parts:[{label:'Alice\'s program to her mail server',sel:['SMTP','POP3 or IMAP4','MIME'],a:0},{label:'Alice\'s mail server to Bob\'s mail server',sel:['SMTP','POP3 or IMAP4','MIME'],a:0},{label:'Bob\'s mail server to Bob\'s program',sel:['SMTP','POP3 or IMAP4','MIME'],a:1},{label:'Turning the photo in the message into 7-bit text',sel:['SMTP','POP3 or IMAP4','MIME'],a:2}],
 why:'Push, push, pull. MIME is not a step on the way: it rewrites the content before the message leaves.'});
rev_q({id:'GR-25',sec:6,kind:'np-grid',form:'Generated: fill the table',
 prompt:'<p>FTP: compare the two modes of the data connection.</p>',
 a:{head:['','Active mode','Passive mode'],rows:[
  [{head:'Command of the client'},{a:'PORT',sel:['PASV','PORT','RETR']},{a:'PASV',sel:['PASV','PORT','RETR']}],
  [{head:'Who opens the data connection'},{a:'server',sel:['client','server']},{a:'client',sel:['client','server']}],
  [{head:'Who chose the port it goes to'},{a:'client',sel:['client','server']},{a:'server',sel:['client','server']}],
  [{head:'Works behind a client firewall'},{a:'often not',sel:['often not','yes']},{a:'yes',sel:['often not','yes']}]],chain:false},
 steps:['Active: the client says PORT and a number, and the server comes to it from port 20.','Passive: the client says PASV, the server answers with a number, and the client goes there.','A firewall lets out what starts inside, and stops what comes from outside.'],
 why:'The side that names the port is the side that waits.'});
rev_q({id:'GR-26',sec:6,kind:'mcq',form:'Generated: cause and effect',
 prompt:'<p>Two clients in one company ask the same proxy server for the same page, one after the other. The page has not changed. What happens at the second request?</p>',
 o:['The proxy passes the request on and returns the answer of the web server','The proxy refuses, because it has served the page already','The proxy answers from its own copy','The web server sends the page straight to the second client'],a:2,
 miss:{0:{why:'That is a miss, as at the first request. Now the proxy has a copy.',tag:'cache-hit-miss'},1:{why:'Serving the same page again and again is the purpose of a proxy.',tag:'cache-hit-miss'},3:{why:'The client asked the proxy. The web server does not even hear of the second request.',tag:'proxy-path'}},
 why:'A hit: the proxy has the page. The client gets it sooner, and the web server has less work.'});
rev_q({id:'GR-27',sec:6,kind:'order',form:'Generated: put in order',
 prompt:'<p>A student orders a toy on a shop\'s website for the first time. Put the steps in order.</p>',
 items:['The browser looks up the name of the shop in DNS','The browser and the server open a TCP connection','The browser sends GET for the first page','The server answers with 200 OK and a Set-Cookie line','The browser sends the order together with the cookie','The shop pushes a confirmation with SMTP','The student\'s laptop pulls the confirmation with IMAP4'],
 why:'Name, connection, request, response, and only then the things that follow the first page.'});
