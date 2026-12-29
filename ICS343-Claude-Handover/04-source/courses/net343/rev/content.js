/* ICS 343 midterm revision: one request from a browser to a server and back. Story and sources in STORY.md. */
var LESSON={name:'Midterm revision',
  sections:['Start','Across the network','Finding the server','Connect and ask','When a packet is lost','Not too fast','After the first page'],
  keyPoints:['A full mesh of n devices needs n(n − 1)/2 links. The Internet shares links instead: it cuts data into packets, and routers pass them on.',
   'Port numbers pick the program (transport), IP addresses pick the machine (network), link-layer addresses pick the next device (data link). Only the last kind changes on the way.',
   'Recursive: each server finds the whole answer for the one who asked. Iterative: each server only says whom to ask next.',
   'UDP: 8 bytes of header, no connection, no acknowledgment, no resending. TCP: connection, numbered bytes, acknowledgments, flow and congestion control.',
   'SYN, SYN + ACK, ACK opens a connection. An acknowledgment number is the next byte expected.',
   'HTTP/1.0 closes after each response, HTTP/1.1 keeps the connection open.',
   'After a loss, Go-Back-N sends the lost packet and all after it; Selective Repeat sends only the lost one, because the receiver kept the rest.',
   'rwnd protects the receiver, cwnd protects the network; the sender obeys the smaller one.',
   'Mail is pushed with SMTP and pulled with POP3 or IMAP4. Base64 turns 3 bytes into 4 characters.',
   'FTP: control on port 21, data apart. Active: the server opens the data connection. Passive: the client does.'],
  reading:'Data Communications and Networking with TCP/IP Protocol Suite, 6th edition: chapters 1, 9 and 10'};

function rev_n(k,h,ln){return '<span class="nt" data-k="'+k+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function rev_hx(h,ln){return rev_n('hex',h,ln)}
function rev_ad(h,ln){return rev_n('addr',h,ln)}
function rev_lk(h,ln){return '<span class="lk" data-ln="'+ln+'">'+h+'</span>'}
function rev_tm(h,t,ln){return '<span class="'+(ln?'lk ':'')+'tm" data-t="'+(t||('rev '+h))+'"'+(ln?' data-ln="'+ln+'"':'')+'>'+h+'</span>'}
function rev_disp(h){return '<p class="nt-disp">'+h+'</p>'}
function rev_p(){return [].map.call(arguments,function(h){return /^<p/.test(h)?h:'<p>'+h+'</p>'}).join('')}
function rev_fig(id){return '<div id="rev-'+id+'"></div>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'ICS 343 · Midterm revision',h:'One click, from a browser to a server and back',hero:true,
 idea:rev_p('A student opens a laptop, types www.besttoys.com and presses Enter. A second later the page of a toy shop is on the screen.',
  '<b>This revision follows that one click.</b>',
  'These three chapters are not on the final. Read this only to bring back an idea that a later chapter leans on.',
  'The name must become an address. Two programs on two machines must find each other. The page must arrive complete, although the network loses packets, and not faster than the laptop or the network can take.',
  'Every topic of the first part of the course has its place somewhere on this trip: layers, DNS, UDP, TCP, HTTP, and at the end e-mail, FTP and SSH.'),
 key:'Ask at every step: what is still missing before the page can appear?'},

/* ===================== 1 Across the network ===================== */
{id:'road',s:1,t:'Across the network',h:'No cable runs from you to the shop',
 idea:rev_p('The shop\'s server is in another country. Communication at a distance is called '+rev_tm('telecommunication')+'.',
  'The simplest network has a cable between every two devices, '+rev_tm('a full mesh','rev mesh','tp:mesh')+'. Six devices have five cables each, and every cable is counted at both ends: 6 × 5 / 2 = 15. For '+rev_tm('n','rev n')+' devices:',
  rev_disp('links = '+rev_tm('n','rev n')+' × ('+rev_tm('n','rev n')+' − 1) / 2'),
  'For the whole world that is hopeless, so devices share. Inside one building, in a '+rev_tm('local area network (LAN)','rev LAN')+', they form '+rev_lk('a star','tp:star')+', '+rev_lk('a ring','tp:ring')+' or '+rev_lk('a bus','tp:bus')+'. A '+rev_tm('wide area network (WAN)','rev WAN')+' spans cities and countries.',
  '<b>A '+rev_tm('router')+' joins networks and directs data from one to the next.</b> Thousands of networks joined this way are the Internet.'),
 b:rev_fig('topos'),after:'rev_topos',
 key:'A full mesh of six needs 6 × 5 / 2 = 15 links. Routers join different networks.'},

{id:'packets',s:1,t:'Across the network',h:'Reserve the road, or share it',
 idea:rev_p('Many users now share the links. There are two ways.',
  'The old telephone network used '+rev_tm('circuit switching')+'. Before anyone speaks, '+rev_lk('one path from end to end','e:A-S1 e:S1-S2 e:S2-D')+' is reserved. It belongs to this call until the end, even while both sides are silent.',
  'A student who reads a page for a minute sends nothing in that minute. A reserved path would be wasted. So the Internet uses '+rev_tm('packet switching')+': data is cut into blocks called packets, and every packet travels on its own. '+rev_lk('One link','e:R1-R2')+' carries packets of many users in turn.',
  '<b>The price is waiting.</b> A router receives a whole packet, stores it in a queue, then forwards it. If the queue is full, the packet is lost. Remember that for later.'),
 b:rev_fig('switching'),after:'rev_switching',
 key:'Circuit switching reserves one path for one pair. Packet switching shares every link, packet by packet.'},

{id:'wrapping',s:1,t:'Across the network',h:'Five layers, each with its own envelope',
 idea:rev_p('The browser should not care about cables. So the work is split into five layers, and each layer uses the one below it.',
  'From the top: the browser hands down a '+rev_lk('message','l:5')+'. The transport layer puts a header in front with port numbers: '+rev_lk('which program','l:4')+'. The network layer adds IP addresses: '+rev_lk('which machine','l:3')+'. The data-link layer adds link-layer addresses, '+rev_lk('which device is next on this link','l:2')+', and a trailer for finding errors.',
  'This wrapping is '+rev_tm('encapsulation')+'. The receiver unwraps in the opposite order.',
  '<b>A router opens the packet only up to the network layer.</b> It reads the IP address and makes a new frame for the next link. So the link-layer addresses change on every link, and the IP addresses do not.'),
 b:rev_fig('wrap'),after:'rev_wrap',
 key:'Port: which program. IP address: which machine. Link-layer address: which device is next, new on every link.'},

{id:'check-hop',s:1,t:'Check · Layers',h:'At the router',
 q:'<p>The packet of our click reaches a router and leaves it on the next link. What does the router change?</p>',
 o:['The port numbers in the transport header','The source and destination IP addresses','The link-layer addresses of the frame','Nothing, it only repeats the bits'],a:2,
 why:'A router works up to the network layer. It reads the IP address to choose the way, then builds a new frame with the link-layer addresses of the next link.',
 miss:{0:{why:'Ports belong to the transport layer. A router never opens that header; only the two end machines do.',tag:'router-opens-transport'},1:{why:'The IP addresses name the two ends of the trip. They must stay the same, or the packet could not be delivered or answered.',tag:'ip-vs-link-address'},3:{why:'A device that only repeats bits works at the physical layer. A router reads the packet and builds a new frame.',tag:'router-vs-repeater'}},
 hint:'Which address names the next device, and which names the far end?',src:'deck ch1-p2 s15'},

/* ===================== 2 Finding the server ===================== */
{id:'dns-tree',s:2,t:'Finding the server',h:'A phone book too big for one machine',
 idea:rev_p('The packet needs an IP address, but the student typed a name. The '+rev_tm('Domain Name System (DNS)','rev DNS')+' turns one into the other.',
  'One computer could never answer for all the names. So the names form a tree, and many servers hold a piece each.',
  'Read www.besttoys.com from the right. At the top is the '+rev_lk('root','z:root')+', below it '+rev_lk('com','z:com')+', then '+rev_lk('besttoys','z:shop')+', then the machine www. A '+rev_tm('domain')+' is a whole branch: com and everything under it.',
  '<b>A '+rev_tm('zone')+' is the part that one server is responsible for</b>, a dashed box in the figure. The root server does not know the shop. It only knows which server looks after com. The server of the last zone holds the address itself; it is called authoritative.'),
 b:rev_fig('tree'),after:'rev_tree',
 key:'Domain: a branch of the name tree. Zone: the part of the tree one server manages.'},

{id:'ask-around',s:2,t:'Finding the server',h:'Who does the asking?',
 idea:rev_p('The laptop asks one machine only: the '+rev_lk('local server','n:L')+', usually run by the Internet provider. If that one does not know the name, the question climbs the tree. The figure numbers the messages.',
  'In '+rev_tm('recursive resolution','rev recursive')+', each server must bring back the full answer. It asks the next server itself, and the answer returns along the same chain.',
  'In '+rev_tm('iterative resolution','rev iterative')+', a server replies at once with what it knows: "ask that one". This reply is a referral. The local server contacts one server after another itself.',
  '<b>In practice one lookup uses both:</b> the laptop asks its local server recursively, and the local server goes on iteratively.',
  'The local server also keeps a copy of the answer, a cache. Its '+rev_tm('time to live (TTL)','rev TTL')+' says for how many seconds the copy may be used.'),
 b:rev_fig('resolve'),after:'rev_resolve',
 key:'Recursive: find it for me. Iterative: tell me whom to ask next.'},

{id:'udp',s:2,t:'Finding the server',h:'One short question, one datagram',
 idea:rev_p('The DNS question is tiny, and so is the answer. Arranging a connection first would take longer than asking. So it travels with '+rev_tm('UDP','rev UDP')+', the simplest transport protocol.',
  'UDP puts 8 bytes in front of the data and sends the result, a '+rev_tm('user datagram')+'. The 8 bytes are four numbers of 2 bytes each, shown here in hexadecimal. '+rev_hx('0035','f:destination')+' is 53, the port of DNS. '+rev_hx('002A','f:total')+' is 42 bytes for header and data, so the question itself has 42 − 8 = 34 bytes.',
  'The '+rev_lk('checksum','f:checksum')+' lets the receiver notice damage: a damaged datagram is dropped, and nobody is told. It is optional: all zeros means it was not computed.',
  '<b>There is nothing else:</b> no connection, no acknowledgment, no resending, no "slow down". If no answer comes, the program asks again. Live video uses UDP too, because a picture that arrives late is useless.'),
 b:rev_fig('udp'),after:'rev_udp',
 key:'UDP header: source port, destination port, total length, checksum; always 8 bytes. Data = length − 8.'},

{id:'check-dns',s:2,t:'Check · DNS',h:'A question to the root',
 q:'<p>The local server asks the root server for www.besttoys.com, iteratively. What does the root server send back?</p>',
 o:['The IP address of www.besttoys.com','The address of a server for com','The address of the server for besttoys.com','An error, since the root does not know the name'],a:1,
 why:'Each server knows its own zone and the level right below it. The root refers the local server to the com server, which refers it to the server of besttoys.com.',
 miss:{0:{why:'That would be the final answer in recursive resolution. Here the root only answers with what it knows itself.',tag:'recursive-vs-iterative'},2:{why:'That is two levels down. The root knows the servers one level below it, such as com; the com server knows besttoys.com.',tag:'dns-level'},3:{why:'Not knowing the full name is normal. The reply is a referral, not an error.',tag:'referral-vs-error'}},
 hint:'What does a server know besides its own zone?',src:'deck ch10-3 s8, s18'},

/* ===================== 3 Connect and ask ===================== */
{id:'sockets',s:3,t:'Connect and ask',h:'Which program on that machine?',
 idea:rev_p('DNS answered: the shop is at '+rev_ad('203.0.113.80','sv')+'. That finds the machine, but several programs run on it. A '+rev_tm('port number')+', 16 bits long, picks one.',
  'The shop\'s web server waits at port '+rev_lk('80','pt:80')+'. Servers sit at '+rev_tm('well-known ports','rev well-known port','pr:0')+', so every client knows where to knock. The browser starts the conversation, so nobody needs to know its port in advance. The operating system lends it a free one, here '+rev_lk('52100','pt:52100')+', for this one session: an '+rev_tm('ephemeral port','rev ephemeral port','pr:2')+'.',
  '<b>An IP address together with a port is a '+rev_tm('socket address')+'.</b> A program gets its end of the line by creating a socket. In the code, '+rev_lk('AF_INET','c:af')+' means IPv4 addresses. '+rev_lk('SOCK_STREAM','c:st')+' means the protocol TCP, our next step; SOCK_DGRAM would mean UDP.'),
 b:rev_fig('sockets'),after:'rev_sockets',
 key:'Ports 0 to 1023 well-known, 1024 to 49,151 registered, 49,152 to 65,535 dynamic. The client gets a dynamic one.'},

{id:'handshake',s:3,t:'Connect and ask',h:'Three segments open, four close',
 idea:rev_p('A page is long, and no byte of it may be missing. That needs '+rev_tm('TCP','rev TCP')+', which numbers every byte, confirms what arrived and sends again what did not. Its packets are called segments.',
  'First both sides agree where their numbers start: this is the connection. The laptop sends '+rev_lk('a start signal, SYN','r:1')+', with number 8000. A SYN uses up one number, as if it were one byte. So the server\'s '+rev_lk('acknowledgment, ACK','r:2')+', says 8001: "I expect 8001 next". The same segment carries the server\'s own SYN, 15,000, and '+rev_lk('the last ACK','r:3')+' answers 15,001.',
  '<b>An ACK number is always the next number expected.</b>',
  'Press Close. The end signal, FIN, also uses up one number. Each direction is closed alone, because the other may still be sending: FIN, ACK, FIN, ACK. A server with nothing left to send puts its ACK and FIN into one segment, and three are enough.'),
 b:rev_fig('open'),after:'rev_open',
 key:'Open: SYN, SYN + ACK, ACK. Close: FIN in each direction. SYN and FIN each use up one number.'},

{id:'http-message',s:3,t:'Connect and ask',h:'Asking for the page',
 idea:rev_p('The connection is open. Now the browser speaks '+rev_tm('HTTP','rev HTTP')+', the language of the Web: the client sends a request, the server returns a response. Both begin with lines of plain text.',
  'The first line of the request holds '+rev_lk('a method, a path and a version','h:req')+'. The '+rev_tm('method','rev method')+' GET reads a page. POST sends data, such as a filled form. PUT replaces something on the server, DELETE removes it. '+rev_lk('Header lines','h:hdr')+' follow, each a name and a value. An empty line ends them.',
  'The first line of the response has a '+rev_tm('status code','rev status code','h:sts')+'. <b>Its first digit says how it went:</b> 2 all is well, 3 look elsewhere, 4 the client made a mistake, such as 404 for a missing page, 5 the server failed. After the headers and an empty line comes '+rev_lk('the body','h:body')+', the page itself.'),
 b:rev_fig('http'),after:'rev_http',
 key:'Request: method, path, version. Response: version, status code, phrase. 2xx good, 3xx elsewhere, 4xx client, 5xx server.'},

{id:'connections',s:3,t:'Connect and ask',h:'One connection, or one for each picture?',
 idea:rev_p('The page arrives, and the browser finds that it needs a picture as well. That is a second request. Does the connection still exist?',
  'With HTTP/1.0 it does not: the server closes after every response. This is a '+rev_tm('nonpersistent connection','rev nonpersistent')+'. The picture needs a new connection with a new handshake. A page with three pictures makes 4 objects, so 4 connections.',
  'HTTP/1.1 made the '+rev_tm('persistent connection','rev persistent')+' the default. The server leaves the connection open until the client asks to close it or nothing happens for a while. <b>All objects from one server can use one connection</b>, and only one handshake is paid.',
  'Switch the figure between the two and count the handshakes.'),
 b:rev_fig('conn'),after:'rev_conn',
 key:'Nonpersistent (HTTP/1.0): one connection per object. Persistent (HTTP/1.1): one connection for many.'},

{id:'check-http',s:3,t:'Check · HTTP',h:'Counting connections',
 q:'<p>A page contains five pictures, all on the same server. The browser uses nonpersistent connections. How many TCP connections are opened in total?</p>',
 o:['1','2','5','6'],a:3,
 why:'Every object needs its own connection: the page itself and the five pictures make 6.',
 miss:{0:{why:'One connection for everything is the persistent case, the default of HTTP/1.1.',tag:'persistent-vs-nonpersistent'},1:{why:'That counts one for the page and one for all pictures. A nonpersistent connection closes after a single response.',tag:'persistent-vs-nonpersistent'},2:{why:'The page itself is an object too, and it has to come first.',tag:'forgot-the-page'}},
 hint:'What is the first object the browser asks for?',src:'deck ch10-2 s10'},

/* ===================== 4 When a packet is lost ===================== */
{id:'window',s:4,t:'When a packet is lost',h:'Sending ahead without losing track',
 idea:rev_p('The response is cut into packets, and any of them may get lost. So the receiver acknowledges with an ACK, and the sender keeps a copy until the ACK comes.',
  'Waiting after each packet would leave the line idle most of the time. Instead the sender may send a few packets ahead. How many is set by its '+rev_tm('window','rev send window','w:win')+', 4 in the figure.',
  'Packets '+rev_lk('2, 3 and 4','w:out')+' are sent and not yet acknowledged. The oldest of them is marked '+rev_tm('S<sub>f</sub>','rev S_f','w:sf')+', the next one to send '+rev_tm('S<sub>n</sub>','rev S_n','w:sn')+'. The window covers 2 to 5, so only '+rev_lk('packet 5','w:can')+' may still go out.',
  '<b>When the ACK for packet 2 arrives, the window slides one place to the right</b>, and packet 6 may go too.',
  'The numbers here have 3 bits: after 7 they start again at 0. There must be more numbers than the window is wide, or an old packet could pass for a new one.'),
 b:rev_fig('win'),after:'rev_win',
 key:'The window starts at the oldest unacknowledged packet. It slides when that packet is acknowledged.'},

{id:'go-back-n',s:4,t:'When a packet is lost',h:'Packet 1 is lost: go back and repeat',
 idea:rev_p('The sender has a window of 4 and sends packets 0 to 3. '+rev_lk('Packet 1 gets lost','r:2')+'. What should the receiver do with 2 and 3?',
  'The first answer keeps the receiver simple. It accepts only the packet it expects, so its own window is 1. '+rev_lk('Packets 2 and 3','r:4 r:6')+' are dropped, although they arrived well. Each time it sends '+rev_lk('ACK 1','r:5 r:7')+': "I still expect 1".',
  'Such an ACK is '+rev_tm('cumulative','rev cumulative ACK')+': ACK 1 says that everything before 1 has arrived. So one ACK can confirm many packets and slide the window by several places.',
  'ACK 2 never comes, and the sender\'s timer runs out. <b>It goes back to packet 1 and sends 1, 2 and 3 again.</b> That is why the method is called '+rev_tm('Go-Back-N','rev GBN')+'.'),
 b:rev_fig('gbn'),after:'rev_gbn',
 key:rev_tm('Go-Back-N','rev GBN')+': receiver window 1, cumulative ACKs, everything from the lost packet on is sent again.'},

{id:'selective-repeat',s:4,t:'When a packet is lost',h:'The same loss, but nothing is thrown away',
 idea:rev_p('Sending 2 and 3 twice is a waste. '+rev_tm('Selective Repeat','rev SR')+' avoids it with more memory at the receiver.',
  'Packet 1 is lost again. This time the receiver\'s window is as wide as the sender\'s, so it '+rev_lk('keeps 2 and 3 in a buffer','r:4 r:6')+' and acknowledges each one. Here ACK 2 means something else than before: packet 2 itself has arrived, and nothing about the others.',
  'Only packet 1 stays without an ACK. <b>Its timer runs out, and '+rev_lk('only packet 1','r:8')+' is sent again.</b> When it arrives, the receiver delivers 1, 2 and 3 in order.',
  'If packet 1 is lost once more, the receiver waits with 2 and 3 in the buffer. If an ACK is lost, the timer of that packet runs out too, and the packet is sent again.'),
 b:rev_fig('sr'),after:'rev_sr',
 key:'Selective Repeat: the receiver buffers, an ACK confirms one packet alone, only the lost packet is repeated.'},

{id:'check-arq',s:4,t:'Check · Loss',h:'What is sent again?',
 q:'<p>A sender with window 4 sends packets 4, 5, 6 and 7. Packet 5 is lost, the others arrive. What is sent again after the time-out?</p>',
 o:['Go-Back-N: 5, 6, 7. Selective Repeat: 5','Go-Back-N: 4, 5, 6, 7. Selective Repeat: 5','Go-Back-N: 5. Selective Repeat: 5, 6, 7','Both: only 5'],a:0,
 why:'Packet 4 arrived and was acknowledged. Go-Back-N dropped 6 and 7, so it repeats 5, 6 and 7. Selective Repeat kept them and repeats only 5.',
 miss:{1:{why:'Packet 4 was received and acknowledged, so the window has already moved past it.',tag:'gbn-from-lost'},2:{why:'The two are swapped. The method that buffers is Selective Repeat, so it needs only packet 5.',tag:'gbn-vs-sr'},3:{why:'A Go-Back-N receiver dropped 6 and 7, so they must be sent again as well.',tag:'gbn-vs-sr'}},
 hint:'Which of the two receivers still has 6 and 7?',src:'deck ch9-3 s3'},

{id:'tcp-bytes',s:4,t:'When a packet is lost',h:'TCP takes something from both',
 idea:rev_p('Our page travels with TCP, and TCP numbers bytes, not packets. <b>The number of a segment is the number of its first byte.</b>',
  'In the figure each segment carries 100 bytes. '+rev_lk('Bytes 701 to 800','r:4')+' are lost. The next segment, '+rev_lk('801 to 900','r:5')+', arrives and is kept, as in Selective Repeat. But the ACK says '+rev_lk('701','r:6')+' again: cumulative, as in '+rev_tm('Go-Back-N','rev GBN')+'.',
  'After the time-out only 701 to 800 is sent again. It fills the gap, and '+rev_lk('the ACK jumps to 901','r:8')+'.',
  'There is a faster sign of loss. If three more ACKs repeat the same number, the sender resends at once, without waiting for the timer. This is '+rev_tm('fast retransmission')+'.',
  'Both ends need buffers: for the copies, and because one program writes faster than the other reads.'),
 b:rev_fig('tcp'),after:'rev_tcp',
 key:'TCP = cumulative ACKs ('+rev_tm('Go-Back-N','rev GBN')+') + buffering (Selective Repeat), counted in bytes.'},

/* ===================== 5 Not too fast ===================== */
{id:'flow-control',s:5,t:'Not too fast',h:'When the laptop reads too slowly',
 idea:rev_p('The server is fast. The laptop is busy, and its browser reads slowly. Bytes pile up in the receiving buffer, 800 bytes in the figure. When it is full, new ones would be lost.',
  'So the laptop writes into every segment it sends how many bytes it can still take: the '+rev_tm('receive window, rwnd','rev rwnd')+'.',
  'Follow the rows. 200 bytes arrive, and rwnd falls from '+rev_lk('800','b:1')+' to '+rev_lk('600','b:2')+'. Then 300 arrive, while the browser reads 100: '+rev_lk('400','b:3')+'. It reads 200 more, and rwnd grows to '+rev_lk('600','b:4')+'.',
  '<b>The sender never has more unacknowledged bytes on the way than rwnd.</b> With rwnd = 0 it stops, and only sends one byte now and then to ask whether there is room again.',
  'This is '+rev_tm('flow control','rev flow control')+'. It protects the receiver.'),
 b:rev_fig('flow'),after:'rev_flow',
 key:'rwnd = free space in the receiver\'s buffer. Flow control keeps the sender from flooding the receiver.'},

{id:'congestion',s:5,t:'Not too fast',h:'When the network itself is full',
 idea:rev_p('The laptop has room, but a router on the way does not, and no router tells TCP. So the sender keeps a limit of its own, the '+rev_tm('congestion window, cwnd','rev cwnd')+'. It obeys the smaller of rwnd and cwnd.',
  'cwnd starts at one full segment, 1 '+rev_tm('MSS','rev MSS')+'. Each round trip, out with the data and back with the ACKs, doubles it: 1, 2, 4, 8. This is '+rev_tm('slow start','rev slow start','g:ss')+'. Once cwnd reaches a limit called '+rev_tm('ssthresh','rev ssthresh','g:th')+', it grows by only 1 per round trip: '+rev_tm('congestion avoidance','rev congestion avoidance','g:ca')+'.',
  '<b>When a loss is noticed, ssthresh is set to half of the cwnd of that moment.</b> After a '+rev_lk('time-out','g:to')+' at cwnd 8 it is 4, and cwnd itself goes back to 1.',
  'After '+rev_lk('three repeated ACKs','g:dup')+' the case is milder, since segments still arrive. The older TCP, Tahoe, falls to 1 anyway. The newer one, Reno, goes on from about half.'),
 b:rev_fig('cwnd'),after:'rev_cwnd',
 key:'The sender obeys the smaller of rwnd and cwnd. Time-out: cwnd = 1. Three repeated ACKs: Tahoe 1, Reno about half.'},

{id:'check-rate',s:5,t:'Check · Speed',h:'After a time-out',
 q:'<p>The receiver advertises rwnd = 20 MSS, and cwnd is 16 MSS. Now a time-out occurs. How much may the sender send next?</p>',
 o:['8 MSS','1 MSS','16 MSS','20 MSS'],a:1,
 why:'A time-out sets cwnd to 1 MSS, and the sender obeys the smaller of cwnd and rwnd. The threshold becomes 16 / 2 = 8 MSS.',
 miss:{0:{why:'8 MSS is the new threshold, ssthresh. cwnd itself starts again from 1.',tag:'ssthresh-vs-cwnd'},2:{why:'That was the window before the time-out. A time-out is the strongest sign that the network is full.',tag:'timeout-ignored'},3:{why:'That is what the receiver could take. The network\'s limit is smaller now.',tag:'rwnd-vs-cwnd'}},
 hint:'Two limits hold at once. What does a time-out do to the one the sender keeps?',src:'deck ch9-3 s74, s79'},

/* ===================== 6 After the first page ===================== */
{id:'second-visit',s:6,t:'After the first page',h:'The shop remembers, the browser too',
 idea:rev_p('The student puts a toy in the cart. But HTTP is '+rev_tm('stateless')+': the server treats each request as if it were the first. How can it know whose cart this is?',
  'In its first response the shop adds a line: '+rev_lk('Set-Cookie: 12343','r:2')+'. The browser stores this small '+rev_tm('cookie')+' and returns it '+rev_lk('with every later request','r:3')+'. With Max-Age=3600 it would live for 3600 seconds.',
  'The browser also keeps a copy of the picture, a cache. The next day it asks for the picture only '+rev_lk('if it has changed','r:5')+' since then. It has not, so the answer is '+rev_lk('304, with no body','r:6')+', and the copy is used.',
  '<b>A '+rev_tm('proxy server')+' keeps such copies for a whole company.</b> If it has the page, it answers itself (a hit). If not (a miss), it fetches the page, stores it and passes it on.'),
 b:rev_fig('visit'),after:'rev_visit',
 key:'Cookies give the stateless Web a memory. Caches save fetching the same thing twice.'},

{id:'email',s:6,t:'After the first page',h:'A letter for someone who is offline',
 idea:rev_p('The shop sends a confirmation by e-mail. The pattern of the Web does not fit here: the student\'s laptop may be switched off, so it cannot wait for mail like a server.',
  'Therefore two mail servers stand in between, and they are always on. The shop\'s mail program gives the message to '+rev_lk('its own server','e:U-M1')+', which passes it to '+rev_lk('the student\'s server','e:M1-M2')+'. Both steps use '+rev_tm('SMTP','rev SMTP')+', and in both the sender pushes.',
  'There the message waits in a mailbox. <b>The last step is turned around: '+rev_lk('the student\'s laptop pulls it','e:M2-V')+'</b> when it is ready, with '+rev_tm('POP3','rev POP3')+' or '+rev_tm('IMAP4','rev IMAP4')+'.',
  'POP3 simply downloads. IMAP4 keeps the mail on the server, with folders and search, so a phone and a laptop show the same.'),
 b:rev_fig('mail'),after:'rev_mail',
 key:'SMTP pushes, twice. POP3 or IMAP4 pulls, at the end.'},

{id:'base64',s:6,t:'After the first page',h:'A picture in a system built for letters',
 idea:rev_p('The confirmation has a small picture. But SMTP was made for plain English text and carries only 7-bit characters. An addition called '+rev_tm('MIME','rev MIME')+' turns other data into such text before sending, and back after arrival.',
  'One way is '+rev_tm('Base64','rev Base64')+'. Take '+rev_lk('three bytes','b64:bytes')+', 24 bits, and cut them into '+rev_lk('four groups of 6','b64:groups')+'. Six bits are a '+rev_lk('value','b64:vals')+' from 0 to 63, and a table gives '+rev_lk('one safe character','b64:chars')+' for each: A to Z are 0 to 25, a to z are 26 to 51, the digits 0 to 9 are 52 to 61, then + and /.',
  '<b>So 3 bytes become 4 characters.</b>',
  'If only two bytes or one are left, the last group is filled up with zeros, and a sign = stands for each missing group. Press the other two cases.'),
 b:rev_fig('b64'),after:'rev_b64',
 key:'3 bytes = 24 bits = 4 groups of 6 = 4 characters. Two bytes left: one =. One byte left: two.'},

{id:'ftp',s:6,t:'After the first page',h:'Two connections for one file',
 idea:rev_p('The shop\'s owner uploads new pictures with '+rev_tm('FTP','rev FTP')+', the File Transfer Protocol. Commands go over the '+rev_lk('control connection','r:1')+' to port 21, open for the whole session. Each file gets its own data connection, so commands and files can move at the same time.',
  'Who opens the data connection? In '+rev_tm('active mode')+' the client names a port of its own, and '+rev_lk('the server connects','r:3')+' to it from port 20. Firewalls, which guard a network, often block such a visitor from outside. In '+rev_tm('passive mode')+' the server names a port, and <b>the client opens both connections</b>.',
  'FTP sends even the password as plain text. So does TELNET, the old way to log in to a distant machine. '+rev_tm('SSH','rev SSH')+', on port 22, replaced it: it encrypts the login, and file transfers too.'),
 b:rev_fig('ftp'),after:'rev_ftp',
 key:'FTP control: port 21. Active: the server opens the data connection, from port 20. Passive: the client opens it.'},

{id:'check-ftp',s:6,t:'Check · FTP',h:'Behind a firewall',
 q:'<p>A laptop behind a firewall switches FTP to passive mode. How is the data connection opened now?</p>',
 o:['By the server, from its port 20','By the client, to port 21 of the server','By the client, to a port the server has named','By the server, to a port the client has named'],a:2,
 why:'After the command PASV the server answers with a port number, and the client connects to it. From the laptop\'s side both connections go outward, so its firewall lets them pass.',
 miss:{0:{why:'Port 20 belongs to active mode, where the server comes to the client.',tag:'active-vs-passive'},1:{why:'Port 21 is the control connection. Files never travel there.',tag:'control-vs-data'},3:{why:'That is active mode, and it is exactly what the firewall blocks.',tag:'active-vs-passive'}},
 hint:'Firewalls like connections that start inside.',src:'deck ch10-5 s10, s11'},

{id:'finish',s:6,t:'Finish',finish:true}
);
