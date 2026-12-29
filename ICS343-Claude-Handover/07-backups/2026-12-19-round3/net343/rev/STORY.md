# rev story: midterm revision (Chapters 1, 10, 9)

**Guiding question.** A student types www.besttoys.com and presses Enter. What has to happen, in which order, before the page is on the screen?

**Chain of ideas**
1. The server is far away. A cable to every machine is impossible (mesh, 15 links for 6), so links are shared: routers and packets. Five layers split the job.
2. The network needs an address, the student typed a name: DNS. The tree of names, zones, recursive and iterative. The question is short, so UDP carries it.
3. The address is known, but which program on that machine? Ports and sockets. The page must arrive whole: TCP opens a connection. Then HTTP asks. A page has several objects: one connection or many.
4. The answer comes back as packets, and one gets lost: window, Go-Back-N, Selective Repeat, and TCP, which mixes them.
5. Packets can also come too fast, for the laptop (rwnd) or for the network (cwnd, Tahoe and Reno).
6. After the first page: cookies and caching on the next visit, the confirmation mail (SMTP, IMAP4, Base64), and the files that FTP and SSH carry.

**Professors' examples used.** Topologies (ch1-p1 s15, s16), wrapping (ch1-p2 s9), addresses per hop (s15), resolution 1 to 8 (ch10-3 s17, s18, with the shop's name), UDP header CB84 (ch9-2 s12; port 53 on the slide, the original 13 in Practice), port ranges (ch10-1 s13), handshake 8000 and 15000 (ch9-3 s25, s26), closing (s33, s34), page and image over two kinds of connection (ch10-2 s11, s13), cookie 12343 (s24), 304 (s23), lost segment 701 to 800 (ch9-3 s70), three duplicates (s71), rwnd 800, 600, 400, 600 (s54), Tahoe and Reno graphs (s79, s81), mail path (ch10-4 s4), Base64 zIE5, zIE=, zA== (s19 to s21), FTP 6121 and 1025 (ch10-5 s9, s10).

**Left out on purpose (compact, MCQ level).** RFC levels, standards bodies, web document kinds, full command and header tables, resource records beyond the idea, silly window rules, TCP state list, SYN flooding, port forwarding. Practice touches a few with the answer explained.

**Tools.** net-switch `topo` and `stage` (networks, the graph), net-small `udp` (real bytes), one small time ladder in widgets.js (every exchange of messages looks the same).
