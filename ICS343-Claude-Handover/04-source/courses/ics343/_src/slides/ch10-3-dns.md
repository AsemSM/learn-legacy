# ch10-3-dns (261-03-Ch10-3-6-DNS.pdf, 28 pages)

## s01
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks
Application Layer:
Domain Name System (DNS)
These slides are based on:
Chapter 10.3.5, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
El-Sayed El-Alfy & IPutu Danu Raharja

## s02
Outline
 Purpose of DNS
 Domain Name Space 
 Name Resolution 
 DNS Caching 
 Dynamic DNS (DDNS) 
 Security of DNS
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
10.3.6-2

## s03
Purpose of DNS
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
❑ DNS is a directory system that turns a hostname into the IP address.
❑ One name can map to several servers (load balancing), or several 
names can point at the same server (aliasing).
10.3.6-3

## s04
Domain Name System (DNS)
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
 A lookup mechanism for translating objects into 
other objects
 A globally distributed, loosely coherent, scalable, 
reliable, dynamic database
 Consists of three components
 A "name space"
 DNS servers making that name space available
 Resolvers (clients) that query the servers about 
the name space
10.3.6-4

## s05
Name Space: Flat vs Hierarchical
FLAT NAME SPACE
• A name is assigned to an 
address as a single 
unstructured string
• Names must be assigned by 
one central authority to avoid 
duplicate/ambiguous names
• Cannot be used for a large 
system such as the Internet: 
One authority can't track 
every name, and names 
quickly run out or collide.
HIERARCHICAL NAME 
SPACE
• Each name is made of 
several parts (labels)
• Scales to the Internet:
• Authority over names can 
be delegated: a central 
authority assigns the first 
part and lets an 
organization manage 
everything under it
• No single authority needs 
to know every name, only 
the names one level below 
its own
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
A name space is the set of all valid names. It can be organized in one of two ways
10.3.6-5

## s06
The Domain Name Space
 Inverted tree with the root at the top
 Maximum 128 levels
 Each node has a label (maximum of 63 chars)
 Each node has a domain name.
 Root label is null (empty string)
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
10.3.6-6
 Domain names are read from the node up to the root
 Full domain name is a sequence of labels separated by dots
 Fully qualified domain name (FQDN) -- If domain name reaches the root
 Partially qualified domain name (PQDN) -- If domain names does not reach the root

## s07
Hierarchy of Name Servers
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
 A domain is a subtree of the domain name space.
 The information contained in the domain name space must be stored
 However, having just one computer store such a huge amount of 
information is inefficient and unreliable
 The solution is to distribute the information among many DNS servers
10.3.6-7

## s08
Distribution of the Name Space
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
ONE SERVER 
(doesn't scale)
• A single computer would 
need to store every domain 
name in existence.
• Far too much data for one 
machine, and far too many 
queries for one machine to 
answer.
• A single point of failure: if it 
goes down, all name 
resolution on the Internet 
stops.
HIERARCHY OF NAME 
SERVERS
• Information is divided into 
zones, and each zone is 
stored on a different server
• Each server only needs to 
know its own zone, plus 
how to reach the servers 
one level up and one level 
down
• No single point of failure: 
Anycast Routing, 
Redundant Server 
Clusters, DNS Caching
10.3.6-8

## s09
Domain vs Zone
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
 A domain is a subtree of the domain name space.
 A zone is what one particular server is responsible for (has authority over).
 Name servers store information about the name space in units called “zones”
DOMAIN
• A domain is simply a 
subtree of the name space 
and everything beneath it, 
regardless of who 
manages it.
• Domains can nest inside 
domains, however deep 
the tree goes.
ZONE
• A zone is what a single 
server actually stores and 
is authoritative for.
• A large domain can be 
split across several 
zones/servers; a small 
domain can be one zone 
with no further delegation.
10.3.6-9

## s10
Domain vs Zone
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
DOMAIN
• “edu.sa” represents a second￾level domain category (under 
.sa) reserved for educational 
and training institutions in 
Saudi Arabia.
ZONE
• “edu.sa” is a distinct zone or 
sub-zone managed by Saudi 
Network Information Center 
(SaudiNIC) where records and 
registrations for educational 
entities are delegated and 
maintained.
10.3.6-10

## s11
Root Name Servers
ICS343
-Fundamentals of Computer Networks 
- Chap
-10.3.6 
- DNS
◼ Responsible for “root” zone ◼ Approx. 13 root name servers 
worldwide ◼ Currently {a
-m}.root
-
servers.net
◼ Local name servers contact root 
servers when they cannot resolve 
a name ◼ Configured with well
-known 
root servers
◼ Modern addition: each of the 13 
root name servers is served by 
many physical machines 
worldwide using anycast routing, 
so "13 root servers" today means 
13 logical addresses, not 13 
physical boxes
10.3.6
-11

## s12
DNS on the Internet
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
 On the Internet, the domain name space (tree) 
can be divided into two sections:
 Generic domains 
 Country domains
10.3.6-12

## s13
Generic Domains
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
 define registered hosts according to their generic behavior.
10.3.6-13

## s14
Generic Domain Labels
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
10.3.6-14

## s15
Country Domains
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
 Uses two-character country abbreviations (e.g., “sa” for Saudi Arabia)
10.3.6-15

## s16
Resolvers
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
 A resolver is a host that needs to map a domain 
name to an address
 A resolution can be either:
 Recursive or
 Iterative
10.3.6-16

## s17
Recursive Resolution
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
10.3.6-17

## s18
Iterative Resolution
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
10.3.6-18

## s19
Caching and the Real-World Resolution Path
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
In practice, recursive and iterative resolution both happen in the SAME lookup but just 
at different hops.
Browser cache OS / stub resolver
cache
Checked first — no network traffic if 
either has an unexpired answer. cache miss
Local / ISP Resolver 1
The browser/OS sends a RECURSIVE query here — it 
expects a final answer, not a referral.
Root server TLD server Authoritative
server
2
The resolver then does the 
ITERATIVE work itself: one 
referral at a time.
Same lookup, two resolution styles: hop ① (client → local resolver) is always recursive; hop ② (local 
resolver → root/TLD/authoritative) is usually iterative. "Recursive resolution" and "iterative 
resolution" describe different HOPS of one lookup, not two competing alternatives.
cache hit
10.3.6-19

## s20
Caching and TTL
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
❑ Searching the hierarchy on every single query is slow.
❑ DNS servers cache answers they've already resolved to save time on repeat lookups.
Query #1
(cache empty)
Full resolution
(root → TLD → 
authoritative)
Answer cached
with a TTL
Query #2
(same name)
Answered instantly from cache
(marked "unauthoritative")
TTL (Time To Live)
❑ A value in seconds attached to every cached record, telling the caching server how long the answer 
may be reused before it must be purged and re-resolved.
❑ Cached answers are unauthoritative — they came from a cache, not from the zone's authoritative 
server — but they save the full round trip through the hierarchy for as long as the TTL allows.
10.3.6-20

## s21
Resource Records
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
A zone's information is stored as a set of resource records (RRs) — each one a 5-tuple.
Domain Name Type Class TTL Value
Type Interpretation
A Name is a hostname; value is its IPv4 address.
AAAA Name is a hostname; value is its IPv6 address.
NS Name is a domain; value is the IP address of an authoritative name server for it.
CNAME Name is an alias for another ("canonical") real name; value is that real name.
MX Value is the name of the mail server that handles mail for this name.
SOA Marks the start of a zone's authority data — administrative info about the zone.
Class describes the network type (almost always "Internet"); TTL is how long the record may be cached before being refreshed
10.3.6-21

## s22
CNAME (Canonical Name)
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
A CNAME record lets one name act as an alias that points to another, "real" (canonical) name — the 
resolver follows the alias to find the actual host.
www.ibm.com
(alias name)
CNAME servereast.backup2.ibm.com
(canonical / real name)
Field Value
Name www.ibm.com — what users type; not the server's real name.
Type CNAME
Value servereast.backup2.ibm.com — the canonical name the resolver must look up next.
Why it matters: a company can rename or relocate its real servers freely — only the CNAME target needs updating, 
while the public-facing alias name stays the same.
10.3.6-22

## s23
DNS Message
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
message is a query 
or response
match the response with 
the query
10.3.6-23

## s24
Registrars
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
 How are new domains added to DNS? 
 This is done through a registrar, a commercial entity registered in ICANN 
(The Internet Corporation for Assigned Names and Numbers ). 
 A registrar first verifies that the requested domain name is unique and 
then enters it into the DNS database. 
10.3.6-24

## s25
Dynamic DNS
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
DDNS (Dynamic DNS)
◼ The master file is updated dynamically 
when a change is made to addresses 
◼ When a machine starts, a free IP address 
will be assigned to it using DHCP
(Dynamic Host Configuration Protocol); 
this binding information is sent to a 
primary DNS server to update its records
◼ Secondary servers are notified either 
actively (the primary server sends a 
message to the secondary server) or 
passively (the secondary server 
periodically checks for any changes)
◼ DDNS can use an authentication 
mechanism to prevent unauthorized 
changes in the DNS records
DNS
◼ If there is a change such as adding a new 
host, removing a host or changing an IP 
address of a host, the master file must be 
updated manually
◼ Impractical in complex networks such as 
the Internet (does not scale)
10.3.6-25

## s26
Security of DNS
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
DNS can be attacked in three ways:
❑Attacker reads responses to profile which sites a user visits. To stop this attack 
needs confidentiality.
❑Attacker intercepts/modifies a response to redirect the user (shown above). 
DNSSEC provides message origin authentication and integrity, using a digital 
signature to stop this attack.
❑Attacker floods DNS server to overwhelm or crash it (a denial-of-service attack)
10.3.6-26

## s27
Activity 1: nslookup
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
◼ Finding 'A' Record
nslookup –q=A kfupm.edu.sa
◼ Finding ‘SOA' Record
nslookup –q=SOA kfupm.edu.sa
◼ Finding ‘NS' Record
nslookup –q=NS kfupm.edu.sa
10.3.6-27

## s28
ICS343-Fundamentals of Computer Networks - Chap-10.3.6 - DNS
The end
Important to do at home : 
Read chapter 10.3.5 of the textbook
10.3.6-28