/* ICS 343 midterm revision: tutor data. One note per hook; no calculator ops. */
var WIDGET_NOTE={
 rev_topos:'Static: six devices in a full mesh (15 links), star (6), ring (6) and bus (one shared cable).',
 rev_switching:'Static: circuit switching reserves A to D through two switches; packet switching lets packets of A and B share the link R1 to R2.',
 rev_wrap:'Static: the five layers with unit and address: message; segment with H4 (ports); datagram with H3 (IP addresses); frame with H2 and trailer T2 (link-layer addresses); bits.',
 rev_tree:'Static: name tree root, com and org, besttoys, www and mail, with the zones of the root server, the com server and the shop\'s server.',
 rev_resolve:'Recursive (opens) or iterative lookup, messages 1 to 8. Recursive: laptop, local, root, com, shop and back. Iterative: the local server asks root (2, 3), com (4, 5), shop (6, 7).',
 rev_udp:'Static: UDP header CB84 0035 002A 9C3F: source port 52100, destination 53 (DNS), total length 42, so 34 bytes of data.',
 rev_sockets:'Static: laptop 192.0.2.15 with browser on port 52100, shop 203.0.113.80 with web server on 80; the Python socket call; the three port ranges.',
 rev_open:'Open: SYN seq 8000; SYN + ACK seq 15000 ack 8001; ACK seq 8001 ack 15001. Close: FIN 8500, ACK 8501, FIN 17000, ACK 17001.',
 rev_http:'Static: request GET /index.html HTTP/1.1 with Host and Accept, and response HTTP/1.1 200 OK with Content-Length 2048 and a body.',
 rev_conn:'A page and one picture over nonpersistent (two connections) or persistent HTTP (one connection).',
 rev_win:'Static: send window of size 4 with 3-bit numbers: 0 and 1 acknowledged, 2 to 4 outstanding, 5 may be sent, Sf = 2, Sn = 5.',
 rev_gbn:'Static: Go-Back-N, packet 1 lost; 2 and 3 dropped, ACK 1 repeated; after the time-out 1, 2, 3 are sent again, then ACK 4.',
 rev_sr:'Static: Selective Repeat, packet 1 lost; 2 and 3 buffered with ACK 2 and ACK 3; only 1 is sent again.',
 rev_tcp:'Static: TCP segments of 100 bytes from 501; 701 to 800 lost; 801 to 900 buffered, ACK 701 repeated; after resending, ACK 901.',
 rev_flow:'Static: 800-byte receiving buffer; rwnd 800, 600, 400, 600 after each event.',
 rev_cwnd:'cwnd over 20 rounds, Tahoe (opens) or Reno. ssthresh 16, time-out at round 3 (cwnd 8, ssthresh 4), three duplicate ACKs at round 13 (cwnd 12, ssthresh 6): Tahoe to 1, Reno to 9, then 6.',
 rev_visit:'Static: Set-Cookie 12343, Cookie 12343 on the next request, and the next day If-Modified-Since answered by 304 without a body.',
 rev_mail:'Static: shop to its mail server (SMTP, push), to the student\'s mail server (SMTP, push), to the student (POP3 or IMAP4, pull).',
 rev_b64:'Base64 of 11001100 10000001 00111001 = zIE5; with two bytes zIE=; with one byte zA==.',
 rev_ftp:'Active: PORT 6121, the server connects from port 20 to 6121. Passive: PASV, the server names 1025, the client connects to it.'
};
var OPDOC={};
var SCOPE="Midterm revision of chapters 1, 10 and 9: topologies and mesh links, LAN and WAN, circuit and packet switching, five layers, encapsulation and addresses, OSI extras; DNS tree, zones, recursive and iterative resolution, caching; UDP header; ports and sockets; TCP opening and closing; HTTP messages, methods, status codes, persistent and nonpersistent connections; sliding window, Go-Back-N, Selective Repeat, TCP acknowledgments and fast retransmission; rwnd, cwnd, slow start, Tahoe and Reno; cookies, caching and proxies; SMTP, POP3, IMAP4, MIME, Base64; FTP active and passive, TELNET and SSH.";
