# ch10-4-email (261-04-Ch10-3-3_Email.pdf, 26 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Application Layer:
Electronic Email
These slides are based on:
Chapter 10.3.3, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy & IPutu Danu Raharja

## s02
Outline
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
 Explain why e-mail needs a different architecture from HTTP or FTP
 Describe the roles of the UA, MTA, and MAA agents
 Explain e-mail addressing and message structure
 Describe SMTP's commands and its three transfer phases
 Compare POP3, IMAP4, and web-based mail
 Explain why MIME is needed and what its headers define
 Encode and decode data using Base64 and Quoted-Printable
10.3.3-2

## s03
The E-mail Paradigm
 Email is a single channel, asynchronous and store-and-forward 
application that allows users to exchange messages
 One-way transaction (unlike HTTP/FTP that uses request/response)
 The idea of client/server programming for email should be implemented 
in different way: using some intermediate computers (servers)
 Neither feasible not logical that the receiver run a server and wait 
until someone sends an email to him 
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-3

## s04
Email Architecture
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-4
Mailbox is part of server hard drive, a special file with permission restrictions
Spool: queue containing messages waiting to be sent
Sender Recipient 
Pull program/protocol?
Push program/protocol?

## s05
Core Agents: UA, MTA, and MAA
USER AGENT 
(UA)
• Composes, 
reads, replies to, 
and forwards 
messages.
• Handles local 
mailboxes on the 
user's computer.
• Command-driven
(mail, pine, elm) 
or GUI-based
(Outlook).
MESSAGE 
TRANSFER 
AGENT (MTA)
• Moves a 
message from 
sender to a mail 
server, and 
server to server.
• A PUSH program: 
the client pushes 
the message to 
the server.
• Protocol: SMTP
• The server must 
run continuously.
MESSAGE 
ACCESS AGENT 
(MAA)
• Retrieves a 
message from 
the receiver's 
mailbox to the 
receiver's UA.
• A PULL program. 
The client pulls 
the message 
from the server.
• Protocol: POP3
or IMAP4.
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-5

## s06
Format of E-mail Message & Address & Mail List 
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-6

## s07
SMTP Overview
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-7
Property Detail
Well-known port 25 (SMTP)
Direction Push — the client always initiates, sending data toward the server.
Format Plaintext commands and 3-digit responses, each line ending in CRLF.

## s08
Mail Transfer Phases & Commands
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-8

## s09
SMTP Commands
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-9
Keyword Argument(s) Description
HELO Sender’s host name Identifies itself
MAIL FROM Sender of the message Identifies the sender of the message
RCPT TO Intended recipient Identifies the recipient of the message
DATA Body of the mail Sends the actual message
QUIT Terminates the message
RSET Aborts the current mail transaction
VRFY Name of recipient Verifies the address of the recipient
NOOP Checks the status of the recipient
TURN Switches the sender and the recipient
EXPN Mailing list Asks the recipient to expand the mailing list
HELP Command name Asks the recipient to send information about the command 
sent as the argument
SEND FROM Intended recipient Specifies that the mail be delivered only to the terminal of the 
recipient, and not to the mailbox
SMOL FROM Intended recipient Specifies that the mail be delivered to the terminal or the 
mailbox of the recipient
SMAL FROM Intended recipient Specifies that the mail be delivered to the terminal and the 
mailbox of the recipient

## s10
SMTP Responses
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-10
Code Description
Positive Completion Reply
211 System status or help reply
214 Help message
220 Service ready
221 Service closing transmission channel
250 Request command completed
251 User not local; the message will be forwarded
Positive Intermediate Reply
354 Start mail input
Transient Negative Completion Reply
421 Service not available
450 Mailbox not available
451 Command aborted: local error
452 Command aborted; insufficient storage

## s11
SMTP Responses
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-11
Permanent Negative Completion Reply
500 Syntax error; unrecognized command
501 Syntax error in parameters or arguments
502 Command not implemented
503 Bad sequence of commands
504 Command temporarily not implemented
550 Command is not executed; mailbox unavailable
551 User not local
552 Requested action aborted; exceeded storage location
553 Requested action not taken; mailbox name not allowed
554 Transaction failed

## s12
Message Access with POP3 Commands
 Delete mode: remove mail from server after retrieval (typical on PC)
 Keep mode: keep mail on server for later retrieval (typical for commuting).
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-12

## s13
Message Access with IMAP4
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-13
IMAP4 is similar to POP3, but keeps mail organized ON the server instead of just downloading it.
Check headers first
See who a message is from and 
its subject before downloading 
the body.
Search before downloading
Look for a specific string inside 
messages still on the server.
Partial download
Fetch only part of a message. It 
is useful for large multimedia 
attachments.
Manage folders
Create, delete, or rename 
mailboxes directly on the mail 
server.
Folder hierarchies
Organize mail into a nested 
structure of folders for long-term 
storage.

## s14
Activity: POP3 vs. IMAP4
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-14
Dimension POP3 IMAP4
Complexity Simple, limited 
functionality More powerful, more complex
Mail organization No server-side folders Full folder hierarchy on the server
Before downloading Cannot preview headers 
or search
Can check headers and search 
contents
Partial download Not supported Supported and useful for large 
attachments
Well-known port 110 143
Best fit One device, download￾and-go
Multiple devices, mail stays in sync

## s15
MIME Overview
 E-mail (SMTP) can only carry 7-bit NVT ASCII — no binary files, images, 
audio, or non-Latin languages, natively.
 MIME (Multipurpose Internet Mail Extensions) transforms non-ASCII data 
into 7-bit NVT ASCII at the sender's site, and back to the original data at 
the receiver's site.
 Think of MIME as a set of software functions layered on top of the UA —
the e-mail system itself never has to change.
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-15

## s16
MIME Headers
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-16
Header Defines
MIME-Version The version of MIME used (currently 1.1).
Content-Type The type and subtype of data in the body (e.g., image/jpeg, 
text/html).
Content-Transfer￾Encoding How the message is encoded into 0s and 1s for transport.
Content-ID A unique identifier for the message, in a multi-message 
environment.
Content-Description A textual explanation of non-text content (image, audio, 
video).

## s17
Data types and subtypes in MIME
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-17
Type Subtype Description
Text Plain Unformatted
HTML HTML format (see Appendix C)
Mixed Body contains ordered parts of different data types
Multipart Parallel Same as above, but no order
Digest Similar to Mixed, but the default is message/RFC822
Alternative Parts are different versions of the same message
RFC822 Body is an encapsulated message
Message Partial Body is a fragment of a bigger message
External-Body Body is a reference to another message
Image JPEG Image is in JPEG format
GIF Image is in GIF format
Video MPEG Video is in MPEG format
Audio Basic Single channel encoding of voice at 8 kHz
Application PostScript Adobe PostScript
Octet-stream General binary data (8-bit bytes)

## s18
content-transfer-encoding
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-18
Type Description
7-bit NVT ASCII characters with each line less than 1000 characters
8-bit Non-ASCII characters with each line less than 1000 characters
Binary Non-ASCII characters with unlimited-length lines
Base64 6-bit blocks of data encoded into 8-bit ASCII characters
Quoted-printable Non-ASCII characters encoded as an equal sign plus an ASCII code

## s19
Base64 conversion
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-19

## s20
Base64 conversion
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-20

## s21
Base64 conversion
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-21

## s22
Base64 converting table
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-22
Value Code Value Code Value Code Value Code Value Code Value Code
0 A 11 L 22 W 33 h 44 s 55 3
1 B 12 M 23 X 34 i 45 t 56 4
2 C 13 N 24 Y 35 j 46 u 57 5
3 D 14 O 25 Z 36 k 47 v 58 6
4 E 15 P 26 a 37 l 48 w 59 7
5 F 16 Q 27 b 38 m 49 x 60 8
6 G 17 R 28 c 39 n 50 y 61 9
7 H 18 S 29 d 40 o 51 z 62 +
8 I 19 T 30 e 41 p 52 0 63 /
9 J 20 U 31 f 42 q 53 1
10 K 21 V 32 g 43 r 54 2

## s23
Quoted-printable
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-23

## s24
WebMail
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-24

## s25
E-mail Security
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
10.3.3-25
THREE SECURITY SERVICES E-MAIL LACKS BY DEFAULT
Confidentiality
Keeps the message contents 
secret from anyone 
eavesdropping in transit.
Authentication
Confirms the message really 
came from the sender it claims 
to be from.
Integrity
Guarantees the message wasn't 
altered anywhere along the way.
TWO APPLICATION-LAYER PROTOCOLS ADD THESE SERVICES
PGP — Pretty Good Privacy
 A general-purpose encryption program 
using the sender's and receiver's own key 
pairs.
 No central authority required.
S/MIME (Secure/MIME)
 Built directly on top of MIME, adding 
security as extra content types
 Common in corporate and enterprise e￾mail systems.

## s26
ICS343-Fundamentals of Computer Networks - Chap-10.3.3 - Email
The end
Important to do at home : 
Read chapter 10.3.3 of the textbook
10.3.3-26