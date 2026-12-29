# ch10-2-http (261-02_Ch10-3-1_WWW-and-HTTP.pdf, 28 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Application Layer: WWW & HTTP
These slides are based on:
Chapter 10.3.1, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy & I Putu Raharja

## s02
Learning Objectives
 Describe the Web's client-server architecture and how a browser 
assembles a page
 Explain URLs and the three broad categories of web documents
 Read and construct HTTP request and response messages
 Interpret HTTP methods, status codes, and common headers
 Contrast persistent and nonpersistent connections.
 Explain how cookies add state to a stateless protocol
 Explain how proxy servers and web caching improve performance
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.2

## s03
Introduction 
 WWW is the distributed application of interlinked web resources over the 
Internet --- proposed by Tim Berners-Lee in 1989 at CERN 
 HTTP is the application-layer protocol that browsers (web client) and 
web servers use to exchange those resources
 What happens when you visit a website, e.g. www.kfupm.edu.sa? 
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.3
 Who translates the website name? 
 How does the browser find the server? 
 What message does the browser send? 
 What does the server return? 
 Why might one webpage require many exchanges?

## s04
WWW Client/Server Interactions
(Web Server) (Web Server) Web Client (Browser)
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.4

## s05
Web Architecture
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.5

## s06
Uniform Resource Locator (URL)
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.6
http
Protocol
www.mhhe.com
Host
80
Port
/compsci/forouzan/
Path
protocol://host/path (most of the time) — protocol://host:port/path (when a non-default port is needed)
Piece What it identifies
Protocol The client/server program needed — usually HTTP, sometimes FTP or telnet
Host The server's IP address or domain name (resolved via DNS if a name is given)
Port A 16-bit number for the service — defaults to 80 for HTTP if omitted
Path The location and name of the file within the server's file system

## s07
Web Documents
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.7
STATIC
❑ Fixed content, created and 
stored on the server ahead 
of time.
❑ Every client gets the exact 
same file.
❑ Written in HTML, XML, 
XSL, XHTML.
DYNAMIC
❑ Created by the server at 
request time, by running a 
program or script.
❑ Content can differ on every 
request (e.g., current 
date/time).
❑ Built with server-side scripting 
— JSP, PHP, ASP.NET, 
Node.js/ Express, Python 
(Django/ Flask).
ACTIVE
❑ A program or script is sent to 
run at the CLIENT (browser) 
site.
❑ Used for animation or direct 
interaction with the user.
❑ Built with Java applets, 
JavaScript, or client-side 
frameworks like React.
All three can appear on the same page —
a static layout can embed a dynamic widget and an active script.

## s08
Web Documents
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.8

## s09
HyperText Transfer Protocol (HTTP)
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.9
❑HTTP is a protocol that is used to define how the client-server 
programs can be written to retrieve web pages from the Web. 
❑An HTTP client sends a request.
❑An HTTP server returns a response.
❑The server uses the default port number 80
❑The client uses a temporary port number. 
❑Two connection types 
❑Nonpersistent Connections
❑Persistent Connections

## s10
Nonpersistent Connection
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.10
 In a nonpersistent connection, one TCP connection is made for 
each request/response.
 The following lists the steps in this strategy:
1. The client opens a TCP connection and sends a request.
2. The server sends the response and closes the connection.
3. The client reads the data until it encounters an end-of-file 
marker; it then closes the connection.

## s11
Nonpersistent Connection
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.11

## s12
Persistent Connection
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.12
 In a persistent connection:
 The server leaves the connection open for more requests 
after sending a response.
 The server can close the connection at the request of a client 
or if a time-out has been reached. The sender usually sends 
the length of the data with each response. 
 Time and resources are saved using persistent connections. 
 Only one set of buffers and variables needs to be set for the 
connection at each site.

## s13
Persistent Connection
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.13

## s14
HTTP Methods and Actions
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.14
Method Action
GET Requests a document from the server.
HEAD Requests only header information about a document, not the document itself.
POST Sends data to the server to be processed or added (e.g., a form submission).
PUT Sends a document from the client to the server, replacing it if it exists.
PATCH Applies a partial update to an existing resource.
DELETE Removes the named resource from the server.
TRACE Echoes the incoming request back — used for debugging.
OPTIONS Asks the server what methods/options are available for a resource.
CONNECT Reserved — used by proxy servers to establish a tunnel.

## s15
Formats of the request and response messages
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.15

## s16
The Big Four: GET, POST, PUT, DELETE
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.16
GET READ
❑ Retrieve a resource.
❑ Safe: never changes 
server state.
❑ Can be cached.
❑ No body.
POST CREATE
❑ Create a new resour￾ce,
❑ Or submit data for 
processing.
❑ Not safe, not idempo￾tent.
PUT REPLACE
❑ Replace a resource 
entirely with the 
supplied data.
❑ Idempotent: repeat￾ing it is safe.
DELETE REMOVE
❑ Remove a resource.
❑ Idempotent: deleting 
twice has the same 
effect as once.

## s17
HTTP Status Code Classification
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.17
Range Category Meaning
1xx Informational Request received, server is continuing to process it.
2xx Success The request was successfully received, understood, and 
accepted.
3xx Redirection Further action is needed by the client to complete the request.
4xx Client Error The request has bad syntax or cannot be fulfilled as sent.
5xx Server Error The server failed to fulfill an apparently valid request.

## s18
Common Request Headers
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.18
Header Description
User-agent Identifies the client program
Accept Shows the media format the client can accept
Accept-charset Shows the character set the client can handle
Accept-encoding Shows the encoding scheme the client can handle
Accept-language Shows the language the client can accept
Authorization Shows what permissions the client has
Host Shows the host and port number of the client
Date Shows the current date
Upgrade Specifies the preferred communication protocol
Cookie Returns the cookie to the server (explained later in this section)
If-Modified-Since Specifies if the file has been modified since a specific date

## s19
GET Scenario
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.19

## s20
PUT Scenario
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.20

## s21
POST Scenario
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.21

## s22
DELETE Scenario
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.22

## s23
If-Modified-Since and 304 Not Modified
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.23
A conditional request lets the client avoid re-downloading a page that 
hasn't changed.
1 Client asks:
is this page still fresh?
GET /information/file1 HTTP/1.1
If-Modified-Since: Thu, 04 Sep 2025 00:00:00 GMT
2
Server replies:
nothing has changed
HTTP/1.1 304 Not Modified
(empty body — the browser reuses its cached copy)
The body is never sent when the page hasn't changed — saving 
bandwidth and time on every repeat visit.

## s24
Cookies and State on a Stateless Web
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.24
HTTP itself is stateless — the cookie is what lets the server recognize a returning client 
across separate requests.

## s25
Proxy Servers and Web Cache
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.25
A proxy server is a computer that keeps copies of responses to recent requests.

## s26
Proxy Servers and Web Cache
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.26
Benefit Why it helps
Less load on the origin 
server
Popular pages are answered from the proxy, not re-fetched.
Lower latency for the 
client A nearby proxy answers faster than a distant web server.
Location Often installed on a LAN, at a company, or by an ISP.
CACHE HIT The proxy already has the page. It answers the client directly
CACHE MISS The proxy fetches from the real server, stores a copy, then 
answers the client

## s27
HTTP Security
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
10-3-1.27
❑HTTP per se does not provide security. 
❑HTTP can be run over the Secure Socket Layer (SSL).
❑In this case, HTTP is referred to as HTTPS.
❑HTTPS provides confidentiality, client and server 
authentication, and data integrity.

## s28
The end
Important to do at home: 
Read chapter 10.3.1 of the textbook
ICS343-Fundamentals of Computer Networks - Chap-10-3-1 – WWW & HTTP
1.28