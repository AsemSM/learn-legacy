# ch10-1-apps (261-01_Ch10_NetworkApps-and-CSProgramming.pdf, 24 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Application Layer:
Client/Server Paradigm
These slides are based on:
Chapter 10.1-10.2, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy & I Putu Raharja

## s02
Outline
 Introduction to Net Apps & Protocols 
 Client-Server Paradigm 
 Socket Programming Interface (using Python)
 TCP Client/Server 
 UDP Client/Server
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.2

## s03
Introduction
 List the network applications that you are familiar with. Which of them 
you use daily? What happens behind the scenes? 
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.3

## s04
Where the Application Layer Fits?
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.4
Application
Transport
Network
Data Link
Physical
The other four layers exist to deliver
this layer's messages.
❑ L5 or the highest layer
❑ Provides communication services directly to 
network applications (does not include the 
application’s entire user interface or functionality)
❑ Receives/utilizes the services from the layer below 
it (transport layer) 
❑ New app layer protocols can be added without 
disturbing the rest of the stack
❑ This is why the Internet gained thousands of new 
applications over time (Web, e-mail, streaming, 
gaming…) without redesigning the lower four 
layers.

## s05
Network Applications vs. Application-Layer Protocols
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.5
NETWORK APPLICATION
❑ End-user software:
▪ What a user sees and interacts with
▪ A user opens and uses the network 
application
❑ Examples: 
▪ Google Chrome, Outlook, Zoom
❑ May rely on one or more application-layer 
protocols behind the scenes.
APPLICATION-LAYER PROTOCOL
❑ The set of rules two programs 
follow to exchange messages.
❑ Example: HTTP, SMTP, DNS.
❑ Invisible to the user — runs 
behind the interface.
❑ Defines message formats, order 
of exchange, and expected 
behavior.
❑ A single application can use many protocols at once.
❑ For example, a browser alone uses HTTP, DNS, and TLS just to load one page.

## s06
Client/Server Paradigm 
 What happens when you open the web browser and enters the URL of a 
web server, e.g. www.kfupm.edu.sa? 
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.6

## s07
Client/Server Paradigm 
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.7
TWO DISTINCT ROLES
Client
Initiates the communication by sending 
a request. Runs only when needed —
finite lifetime.
Server
Waits continuously for requests, 
handles them, and sends back a result 
— infinite lifetime; must be running 
before any client connects.
SERVER
(always on)
Client A
Client B
Client C
I
N
T
E
R
N
E
T

## s08
Examples of C/S Apps: Dedicated Servers 
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.8

## s09
Examples of C/S Apps: General Server
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.9

## s10
Socket Interface
a set of instructions that provide communication between
the application layer and the operating system
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.10

## s11
Socket Interface
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.11

## s12
Types of Sockets and C/S Apps
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.12

## s13
Sockets Address
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.13
IP Address
32 bits +
Port Number
16 bits
Socket Address
Port Range Category Examples
0 – 1023 Well-known ports HTTP 80 · HTTPS 443 · FTP 21 · SSH 22 · DNS 53
1024 – 49151 Registered ports Assigned to specific applications on request
49152 – 65535 Ephemeral (temporary) ports Assigned by the OS to a client for one session

## s14
Sockets for UDP communication
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.14

## s15
Flow diagram for iterative UDP communication
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.15

## s16
UDP C/S App (Python)
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.16

## s17
UDP C/S App (Python)
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.17

## s18
UDP C/S App (Python)
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.18

## s19
TCP Connection-Oriented Concurrent Server
Connection Setup and Data Transfer 
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.19

## s20
Flow diagram for iterative TCP communication
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.20

## s21
TCP C/S App (Python) 
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.21

## s22
TCP C/S App (Python) 
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.22

## s23
TCP C/S App (Python) 
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.23

## s24
The end
Important to do at home : 
Read chapter 10.1 and 10.2 of the textbook
ICS343-Fundamentals of Computer Networks - Chap-10 - Intro C/S paradigm
10.24