# rev: 52 bank questions (Midterm, term 252). * marks the key. Text came from a PDF: exponents are flattened (2 32, 106 = 10^6), figures are missing.

1. What does the term "telecommunication" refer to________
  *a) Communication at a distance
   b) Local communication
   c) Communication within a network
   d) Communication between devices
   why: 

2. In a fully connected mesh topology with six computers, we need ________ links.
   a) 6
   b) 36
  *c) 15
   d) None of the choices are correct
   why: 

3. The main function of a router in a network is to:
  *a) Direct data packets between different networks
   b) Connect computers within a LAN
   c) Provide wireless connectivity
   d) Encrypt data for transmission
   why: 

4. The presentation layer in the OSI model does not ensure ___
  *a) Synchronization
   b) Compression
   c) Translation
   d) Encryption
   why: 

5. IMAP4 follows the following strategy _____
   a) Both push and pull
   b) Either push or pull
   c) Push
  *d) Pull
   why: 

6. What is the main characteristic of a circuit-switched network?
   a) It uses packet switching.
  *b) It provides a dedicated communication path.
   c) It allows multiple devices to share the same link.
   d) It operates asynchronously.
   why: 

7. Which layer in the TCP/IP model adds a header with the source and destination IP  addresses?
   a) Application layer
   b) Transport layer
  *c) Network layer
   d) Data-link layer
   why: 

8. The term "port number" is associated with which layer in the TCP/IP model?
   a) Physical layer
   b) Data-link layer
   c) Network layer
  *d) Transport layer
   why: 

9. Which layer of the TCP/IP model is primarily responsible for error detection and  correction?
   a) Physical layer
  *b) Data-link layer
   c) Network layer
   d) Application layer
   why: 

10. In the context of socket programming, what does the AF_INET constant represent?
   a) Address Family for IPv6
   b) Asynchronous File Input
  *c) Address Family for IPv4
   d) Advanced File Integrity
   why: 

11. Which protocol is connection-oriented and provides reliable, ordered data delivery?
   a) UDP (`SOCK_DGRAM`)
  *b) TCP (`SOCK_STREAM`)
   c) ICMP
   d) HTTP
   why: 

12. To create a UDP socket, you would use:….?
   a) s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
  *b) s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
   c) s = socket.socket(socket.UDP, socket.DATAGRAM)
   d) s = socket.socket(socket.IP, socket.UDP)
   why: 

13. Which of the following scenarios necessarily requires the operating system to assign an  ephemeral port?
   a) A server binds to a well-known port (e.g., 80) to listen for HTTP requests
  *b) A client initiates a TCP connection to a remote server
   c) A DNS server listens on port 53 for incoming UDP requests
   d) A raw socket is created for direct IP access
   why: 

14. A zone is defined by:……?
   a) A single IP address
   b) Root server configuration
   c) The top-level domain only
  *d) The portion of the DNS namespace managed by one server
   why: 

15. In recursive resolution, if a resolver does not know the IP, it:
  *a) Queries other DNS servers until an answer is found
   b) Returns an error immediately
   c) Waits for client to provide IP
   d) Stops resolution
   why: 

16. In iterative resolution, the client:
   a) Requests the resolver to find IP recursively
  *b) Contacts each server in sequence using referrals
   c) Waits for resolver to resolve fully
   d) Does not contact any server
   why: 

17. In FTP active mode, which side opens the data connection?
   a) Client
   b) Both simultaneously
  *c) Server
   d) Proxy
   why: 

18. What is the primary function of the SMTP protocol?
   a) Deliver emails to the recipient's inbox
   b) Encrypt emails for secure transmission
   c) Store emails on the mail server
  *d) Transfer emails between mail servers
   why: 

19. Observe the following diagram: What are the A, B, and C protocols used in the above diagram?  [FIGURE?]
  *a) SMTP – SMTP – POP3 or IMAP4
   b) SMTP – POP3 – IMAP4
   c) POP3 – SMTP – IMAP4
   d) HTTP – POP3 - SMTP
   why: 

20. Which of the following is true for passive mode?
   a) Server initiates data connection
  *b) Client initiates data connection to server’s chosen port
   c) Server listens only on port 20
   d) Control and data use same socket
   why: 

21. Which TCP port is used by default for FTP control connection?
   a) 20
   b) 22
   c) 23
  *d) 21
   why: 

22. Which of the following correctly describes the sender’s sliding window movement in  Go-Back-N?
   a) Moves by one for every ACK
   b) Moves backward on timeout
  *c) Moves by number of packets acknowledged cumulatively
   d) Moves independently of ACKs
   why: 

23. In Go-Back-N, the sender window size is 4, and the receiver window size is 1. What  happens if packet 2 arrives in the receiver while packet 1 is missing?
   a) Packet 2 is buffered
   b) Receiver sends ACK(3)
  *c) Receiver drops packet 2 and sends ACK(1)
   d) Receiver sends NAK(2)
   why: 

24. Why does FTP separate control and data connections?
   a) To simplify authentication
  *b) To allow simultaneous file and command exchange
   c) To reduce TCP port usage
   d) To avoid using SSL
   why: 

25. In Go-Back-N, suppose packets 0, 1, 2, 3 and 4 are sent; packet 1 and ACK(2) are both  lost. Which packets are re-transmitted after timeout?
   a) Packet 1 only
   b) Packets 2, 3, 4
   c) Packet 0 only
  *d) Packets 1, 2, 3, 4
   why: 

26. GET /index.html HTTP/1.0 Host: www.example.com What will the server assume about the connection?
   a) It will keep the connection open by default
  *b) It will close the connection by default
   c) It depends on the Connection header
   d) It will always pipeline requests
   why: 

27. A sender is using Selective Repeat with a window size of 4. The sequence numbers  available are from 0 to 7. What is the maximum number of outstanding packets that can be unacknowledged at a time?
  *a) 4
   b) 8
   c) 7
   d) 3
   why: 

28. In non-persistent HTTP, downloading 4 objects from same server requires:…?
   a) 1 TCP connection
   b) 2 TCP connections
  *c) 4 TCP connections
   d) Unlimited reuse
   why: 

29. Which version of HTTP made persistent connection default?
   a) HTTP/0.9
   b) HTTP/1.0
  *c) HTTP/1.1
   d) HTTP/2
   why: 

30. In Selective Repeat, Sender sends packets 0–3. Packet 1 lost, packets 2 and 3 buffered.  If packet 1 retransmission is lost again, what happens?
   a) Receiver discards packets 2 and 3
   b) Receiver delivers packets 2 and 3 out of order
  *c) Receiver keeps waiting with packets 2 and 3 buffered
   d) Receiver sends cumulative ACK
   why: 

31. If Sf = 5, Sn = 8, and window size = 4, In Selective Repeat, which packets can the  sender still send?
  *a) Packet 8
   b) Packets 8 and 9
   c) Packets 8,9,10
   d) None
   why: 

32. Cookies are mainly used for:.?
   a) Multiplexing connections
  *b) Maintaining state/session
   c) Reducing packet size
   d) Upgrading protocols
   why: 

33. HTTP/1.1 200 OK Set-Cookie: theme=dark; Max-Age=3600 How long does this cookie persist?
   a) Until browser closes
  *b) 3600 seconds
   c) Forever
   d) Until logout
   why: 

34. What is the primary function of TCP flow control?
   a) To adjust the transmission rate based on congestion
   b) To detect and correct packet loss
  *c) To ensure that the sender does not overwhelm the receiver with too much data
   d) To terminate idle connections
   why: 

35. Which is TRUE about Selective Repeat?
   a) It always uses cumulative ACKs
   b) Receiver discards out-of-order packets
   c) Requires smaller buffer than Go-Back-N
  *d) Out-of-order packets are buffered
   why: 

36. Which protocol requires the largest buffer space at the receiver?
   a) Stop-and-Wait
   b) Go-Back-N
  *c) Selective Repeat
   d) All equally
   why: 

37. In Selective Repeat, an ACK for packet 5 means:?
   a) Packets 0–5 are received
  *b) Only packet 5 is received
   c) Packets 0–4 are received
   d) All previous packets are acknowledged
   why: 

38. UDP packets have a fixed-size header of _______ bytes.
  *a) 8
   b) 16
   c) 40
   d) 32
   why: 

39. Which of the following does UDP provide?
   a) flow control
   b) connection-oriented delivery
   c) error control
  *d) None of the choices are correct
   why: 

40. The ports ranging from 0 to 1,023 are called the ___________ ports. The ports ranging  from 1,024 to 49,151 are called ___________ ports. The ports ranging from 49,152 to 65,535 are called the ___________ ports.
   a) registered; dynamic or private; well-known
   b) private or dynamic; well-known; registered
  *c) well-known; registered; dynamic or private
   d) private or dynamic; registered; well-known
   why: 

41. A UDP packet is called a:
   a) Segment
   b) Frame
  *c) Datagram
   d) Cell
   why: 

42. Which application is best suited for UDP?
  *a) Real-time video call
   b) Email transfer
   c) File transfer
   d) Banking transaction
   why: 

43. The first step in TCP connection establishment sets which flag?
   a) ACK
   b) FIN
   c) RST
  *d) SYN
   why: 

44. TCP provides which type of delivery?
   a) Message-oriented
  *b) Stream-oriented
   c) Frame-based
   d) Datagram-based
   why: 

45. Which TCP field indicates how much data the receiver can accept?
   a) Sequence number
   b) ACK number
  *c) rwnd
   d) Urgent pointer
   why: 

46. TCP uses which mechanisms for reliability?
   a) GBN only
   b) SR only
  *c) Combination of GBN and SR
   d) None
   why: 

47. Which protocol balances features of TCP and UDP for multimedia?
   a) FTP
  *b) SCTP
   c) ARP
   d) HTTP
   why: 

48. Which TCP flag is used for connection termination?
   a) SYN
  *b) FIN
   c) ACK
   d) URG
   why: 

49. TCP buffers are necessary because:
   a) IP is unreliable
  *b) Applications write/read at different rates
   c) Ports are limited
   d) Segments are fixed size
   why: 

50. Which TCP feature limits the size of the receiver's buffer to avoid overwhelming it?
   a) Window Scaling
   b) Congestion Control
   c) Time-Wait Timer
  *d) Flow Control
   why: 

51. If an ACK is corrupted, how does Selective Repeat recover?
   a) Sender assumes success
   b) Receiver retransmits ACK
  *c) Sender retransmits the packet after timeout
   d) Deadlock occurs
   why: 

52. Which TCP/IP layer is responsible for packet delivery between networks?
   a) Application layer
  *b) Network layer
   c) Transport layer
   d) Data-link layer
   why: 
