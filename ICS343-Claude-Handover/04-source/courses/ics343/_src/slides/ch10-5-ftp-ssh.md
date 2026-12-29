# ch10-5-ftp-ssh (261-Ch10-3-2-4-5_FTP-TELNET-SSH.pdf, 20 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Application Layer:
FTP, TELNET & SSH
These slides are based on:
Chapter 10.3.2, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy & IPutu Danu Raharja

## s02
Outline
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
 Explain FTP's purpose and its control/data connection 
architecture.
 Compare FTP's active and passive data connection modes.
 Describe FTP file types, data structures, and transmission modes.
 Explain the difference between local and remote login.
 Describe TELNET and the Network Virtual Terminal (NVT).
 Explain why TELNET is insecure and how SSH addresses this.
 Describe SSH's three components and how tunneling/port 
forwarding works.
10.3.2-2

## s03
FTP Basic model
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
 For control communication, FTP uses the Network Virtual Terminal 
(NVT) ASCII-based character set to send commands and responses. 
 Control connection is maintained during entire interactive FTP session.
 Data connection is opened & then closed for each file transferred.
10.3.2-3

## s04
Introduction to FTP
 FTP (File Transfer Protocol) is the standard TCP/IP 
protocol for copying files between hosts.
 Two systems may use different file-naming 
conventions, data representations, and directory 
structures. FTP resolves these differences so the 
transfer just works.
 FTP is generally a better choice than HTTP for large 
files or for transferring files that need special 
formatting (ASCII vs. binary, for example).
 Port 21 is used for the control connection.
 Port 20 is used for the data connection in active mode.
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
10.3.2-4

## s05
Command processing
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
 Access Commands
 File Management
 Data Formatting
 Port defining
 File transfer
 Miscellaneous
10.3.2-5

## s06
FTP Commands
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
Command Argument(s) Description
CDUP Change to parent directory
CWD Directory name Change to another directory
DELE File name Delete a file
LIST Directory name List subdirectories or files
PASS User password Password
PASV Server chooses a port (passive mode)
PORT port identifier Client chooses a port (active mode)
PWD Display name of current directory
QUIT Log out of the system
RETR File name(s) Retrieve files; files are transferred from server to client
RNFR File name (old) Identify a file to be renamed
STOR File name(s) Store files; file(s) are transferred from client to server
USER User ID User information
TYPE A, E, I Default file type (A: ASCII, E: EBCDIC, I: image)
10.3.2-6

## s07
Some responses in FTP
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
Code Description Code Description
125 Data connection open 250 Request file action OK
150 File status OK 331 Username OK; password is needed
200 Command OK 425 Cannot open data connection
220 Service ready 450 File action not taken; file not available
221 Service closing 452 Action aborted; insufficient storage
225 Data connection open 500 Syntax error; unrecognized command
226 Closing data connection 501 Syntax error in parameters or arguments
230 User login OK 530 User not logged in
10.3.2-7

## s08
Example
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
10.3.2-8

## s09
FTP Active Mode
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
ACTIVE mode: 
10.3.2-9

## s10
FTP Passive Mode
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
PASSIVE mode: 
10.3.2-10

## s11
Active Mode vs. Passive Mode
ACTIVE MODE
• The server initiates the 
data connection to the 
client.
• The client must accept 
an inbound connection 
on an ephemeral port.
• It will be blocked by 
client-side modern 
firewalls and NAT.
• Server is using port 20 
for data connection.
PASSIVE MODE
• The client initiates both 
the control (PASV 
command) and the 
data connection.
• The server just needs 
to open a listening port 
for data connection 
and wait.
• Works through client￾side firewalls/NAT.
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
10.3.2-11

## s12
Example PASV mode to download a file
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
$ ftp ftp.gnu.org
Connected to ftp.gnu.org.
220 GNU FTP server ready.
200 Always in UTF8 mode.
USER Anonymous
CWD /
250 Directory successfully changed.
PWD
257 "/" is the current directory
TYPE I
200 Switching to Binary mode.
PASV
227 Entering Passive Mode (209,51,188,20,88,30).
LIST
150 Here comes the directory listing.
226 Directory send OK.
TYPE A
200 Switching to ASCII mode.
PASV
227 Entering Passive Mode (209,51,188,20,116,103).
RETR robots.txt
150 Opening BINARY mode data connection for robots.txt (1674 bytes).
226 Transfer complete.
421 Timeout.
10.3.2-12

## s13
Security for FTP
 Although FTP requires a password, FTP is completely unencrypted and 
transmits all usernames, passwords, and data in plain text.
 FTPS (FTP Secure / FTP-SSL): It is an extension of standard FTP that's 
protected by Secure Sockets Layer/Transport Layer Security (SSL/TLS).
 SFTP (SSH File Transfer Protocol):
 It is built on the Secure Shell (SSH) 2.0 protocol.
 It runs over a single SSH port (usually port 22) and encrypts 
commands, authentication, and file data.
 It is completely different protocol than FTP.
 SCP (Secure Copy Protocol):
 Both SFTP and SCP run over SSH (Secure Shell) on port 22 by default, 
meaning they provide the exact same level of underlying encryption 
and security.
 SCP is suitable for one-time file transfers; SFTP is full comprehensive 
remote file management.
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
10.3.2-13

## s14
Remote Login: Local vs. Remote
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
10.3.2-14

## s15
Remote Login: Local vs. Remote
LOCAL LOGIN
• Keystrokes go to the terminal 
driver, which passes them to the 
operating system.
• The OS directly interprets the 
characters and invokes the 
application program.
• Everything happens on one 
machine.
REMOTE LOGIN
• The local OS does NOT interpret 
the keystrokes. It hands them to 
the TELNET client.
• The client converts them to a 
universal form (NVT) and sends 
them over the network.
• A pseudo-terminal driver on the 
remote machine pretends to be a 
real terminal, so the remote OS 
can pass characters to the 
application as usual.
• No need a separate client/server 
pair for every application on every 
remote machine.
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
10.3.2-15

## s16
Concept of NVT
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
NVT Concept Detail
The problem DOS uses Ctrl+Z for end-of-file; UNIX uses Ctrl+D. Every system is different.
The fix NVT defines one universal 8-bit character set that both ends translate to/from.
Data characters NVT ASCII: 7 low-order bits match US ASCII; the high-order bit is 0.
Control characters Same 8-bit format, but the high-order bit is set to 1.
10.3.2-16

## s17
SECURE SHELL (SSH)
 SSH replaced TELNET as the secure way to log in remotely.
 However, today SSH can be used for several purposes such as 
remote logging, file transfer and port forwarding.
 There are two SSH: SSH-1 vs. SSH-2; SSH-1 is deprecated due to 
security flaws, so all modern SSH is SSH-2.
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
10.3.2-17

## s18
Port Forwarding
 SSH port forwarding (also known as SSH tunneling) is a method of 
transport security that routes local network traffic through an 
encrypted SSH session to a remote destination.
 This technique allows you to bypass firewalls, secure unencrypted 
protocols, and access internal network resources without a VPN.
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
Type Use Case
Local Port Forwarding to pull a remote service down to your local 
machine.
Remote (Reverse) Port Forwarding to push a local service up to a remote server, 
making it accessible to the outside world.
Dynamic Port Forwarding to turn your SSH client into a local SOCKS proxy 
server.
10.3.2-18

## s19
SSH Tunneling
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
10.3.2-19

## s20
ICS343-Fundamentals of Computer Networks - Chap-10.3.2 - FTP
The end
Important to do at home : 
Read chapter 10.3.2 of the textbook
10.3.2-20