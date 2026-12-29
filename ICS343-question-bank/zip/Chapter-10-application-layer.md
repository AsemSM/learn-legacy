# Chapter 10 · Application Layer

## 10.7.2 Questions

### Q10-1

Assume we add a new protocol to the application layer. What changes do we need to make to other layers?

### Q10-2

Explain which entity provides service and which one receives service in the client/server paradigm.

### Q10-3

In the client/server paradigm, explain why a server should be run all the time, but a client can be run when it is needed.

### Q10-4

Can a program written to use the services of UDP be run on a computer that has installed TCP as the only transport-layer protocol? Explain.

### Q10-5

During the weekend, Alice often needs to access files stored on her office desktop, from her home laptop. Last week, she installed a copy of the FTP server process on her desktop at her office and a copy of the FTP client process on her laptop at home. She was disappointed when she could not access her files during the weekend. What could have gone wrong?

### Q10-6

Most of the operating systems installed on personal computers come with several client processes, but normally no server processes. Explain the reason.

### Q10-7

A new application is to be designed using the client/server paradigm. If only small messages need to be exchanged between the client and the server without the concern for message loss or corruption, what transport-layer protocol do you recommend?

### Q10-8

Which of the following can be a source of data?

- **a.** keyboard
- **b.** monitor
- **c.** socket

### Q10-9

A source socket address is a combination of an IP address and a port number. Explain what each section identifies.

### Q10-10

Explain how a client process finds the IP address and the port number to be inserted in a remote socket address.

### Q10-11

If an HTTP request needs to run a program at the server site and downloads the result to the client server, the program is an example of which of the following?

- **a.** static document
- **b.** dynamic document
- **c.** active document

### Q10-12

Assume we design a new client/server application program that requires persistent connection. Can we use UDP as the underlying transport-layer protocol for this new application?

### Q10-13

Alice has a video clip that Bob is interested in getting; Bob has another video clip that Alice is interested in getting. Bob creates a web page and runs an HTTP server. How can Alice get Bob’s clip? How can Bob get Alice’s clip?

### Q10-14

When an HTTP server receives a request message from an HTTP client, how does the server know when all headers have arrived and the body of the message is to follow?

### Q10-15

In a nonpersistent HTTP connection, how can HTTP inform the TCP protocol that the end of the message has been reached?

### Q10-16

Can you find an analogy in our daily life as to when we use two separate connections in communication similar to the control and data connections in FTP?

### Q10-17

FTP uses two separate well-known port numbers for control and data connection. Does this mean that two separate TCP connections are created for exchanging control information and data?

### Q10-18

FTP uses the services of TCP for exchanging control information and data transfer. Could FTP have used the services of UDP for either of these two connections? Explain.

### Q10-19

In FTP, which entity (client or server) starts (actively opens) the control connection? Which entity starts (actively opens) the data transfer connection?

### Q10-20

What do you think would happen if the control connection were severed before the end of an FTP session? Would it affect the data connection?

### Q10-21

In FTP, if the client needs to retrieve one file from the server site and store one file on the server site, how many control connections and how many data transfer connections are needed?

### Q10-22

In FTP, can a server retrieve a file from the client site?

### Q10-23

In FTP, can a server get the list of the files or directories from the client?

### Q10-24

FTP can transfer files between two hosts using different operating systems with different file formats. What is the reason?

### Q10-25

Does FTP have a message format for exchanging commands and responses during control connection?

### Q10-26

Does FTP have a message format for exchanging files or a list of directories/ files during the file transfer connection?

### Q10-27

Can we have a control connection without a data transfer connection in FTP? Explain.

### Q10-28

Can we have a data transfer connection without a control connection in FTP? Explain.

### Q10-29

Assume we need to download an audio using FTP. What file type should we specify in our command?

### Q10-30

Both HTTP and FTP can retrieve a file from a server. Which protocol should we use to download a file?

### Q10-31

Are the HELO and MAIL FROM commands both necessary in SMTP? Why or why not?

### Q10-32

In Figure 10.20 in the text, what is the difference between the MAIL FROM in the envelope and the FROM in the header?

![Figure 10.20](figures/figure-10.20.png)

### Q10-33

Alice has been on a long trip without checking her e-mail. She then finds out that she has lost some e-mails or attachments her friends claim they sent to her. What could be the problem?

### Q10-34

Assume a TELNET client uses ASCII to represent characters, but the TELNET server uses EBCDIC to represent characters. How can the client log in to the server when character representations are different?

### Q10-35

The TELNET application has no commands such as those found in FTP or HTTP to allow the user to do something such as transfer a file or access a web page. In what way can this application be useful?

### Q10-36

Can a host use a TELNET client to get services provided by other client/server applications such as FTP or HTTP?

### Q10-37

In DNS, which of the following are FQDNs and which are PQDNs?

- **a.** xxx
- **b.** xxx.yyy.net
- **c.** zzz.yyy.xxx.edu

### Q10-38

In a DHT-based network, assume m = 4. If the hash of a node identifier is 18, where is the location of the node in the DHT space?

### Q10-39

In a DHT-based network, assume node 4 has a file with key 18. The closest next node to key 18 is node 20. Where is the file stored?

- **a.** in the direct method
- **b.** in the indirect method

### Q10-40

In a Chord network, we have node N5 and key k5. Is N5 the predecessor of k5? Is N5 the successor of k5?

### Q10-41

In a Kademlia network, the size of the identifier space is 1024. What is the height of the binary tree (the distance between the root and each leaf)? What is the number of leaves? What is the number of subtrees for each node? What is the number of rows in each routing table?

### Q10-42

In Kademlia, assume m = 4 and active nodes are N4, N7, and N12. Where is the key k3 stored in this system?

## 10.7.3 Problems

### P10-1

Assume there is a server with the domain name www.common.com.

- **a.** Show an HTTP request that needs to retrieve the document /usr/users/doc. The client accepts MIME version 1, GIF, or JPEG images, but the document should not be more than 4 days old.
- **b.** Show the HTTP response to part a for a successful request.

### P10-2

In HTTP, draw a figure to show the application of cookies in a scenario in which the server allows only the registered customer to access the server.

### P10-3

In HTTP, draw a figure to show the application of cookies in a web portal using two sites.

### P10-4

In HTTP, draw a figure to show the application of cookies in a scenario in which the server uses cookies for advertisement. Use only three sites.

### P10-5

Draw a diagram to show the use of a proxy server that is part of the client network.

- **a.** Show the transactions between the client, proxy server, and the target server when the response is stored in the proxy server.
- **b.** Show the transactions between the client, proxy server, and the target server when the response is not stored in the proxy server.

### P10-6

HTTP version 1.1 defines the persistent connection as the default connection. Using RFC 2616, find out how a client or server can change this default situation to nonpersistent.

### P10-7

In SMTP, a sender sends unformatted text. Show the MIME header.

### P10-8

Answer the following questions for SMTP.

- **a.** A non-ASCII message of 1000 bytes is encoded using base64. How many bytes are in the encoded message? How many bytes are redundant? What is the ratio of redundant bytes to the total message?
- **b.** A message of 1000 bytes is encoded using quoted-printable. The message consists of 90 percent ASCII and 10 percent non-ASCII characters. How many bytes are in the encoded message? How many bytes are redundant? What is the ratio of redundant bytes to the total message?
- **c.** Compare the results of the two previous cases in parts a and b. How much is the efficiency improved if the message is a combination of ASCII and non-ASCII characters?

### P10-9

Encode the following message in base64:

```text
01010111 00001111 11110000
```

### P10-10

Encode the following message in quoted-printable:

```text
01001111 10101111 01110001
```

### P10-11

According to RFC 1939, a POP3 session is in one of the following four states: closed, authorization, transaction, or update. Draw a diagram to show these four states and how POP3 moves between them.

### P10-12

The POP3 protocol has some basic commands (that each client/server needs to implement). Using the information in RFC 1939, find the meaning and the use of the following basic commands:

- **a.** STAT
- **b.** LIST
- **c.** DELE 4

### P10-13

POP3 protocol has some optional commands (that a client/server can implement). Using the information in RFC 1939, find the meaning and the use of the following optional commands:

- **a.** UIDL
- **b.** TOP 1 15
- **c.** USER
- **d.** PASS

### P10-14

Using RFC 1939, assume a POP3 client is in the download-and-keep mode. Show the transaction between the client and the server if the client has only two messages of 192 and 300 bytes to download from the server.

### P10-15

Using RFC 1939, assume a POP3 client is in the download-and-delete mode. Show the transaction between the client and the server if the client has only two messages of 230 and 400 bytes to download from the server.

### P10-16

In FTP, assume a client with user name John needs to store a video clip called video2 on the directory /top/videos/general on the server. Show the commands and responses exchanged between the client and the server if the client chooses ephemeral port number 56002.

### P10-17

In FTP, a user (Jane) wants to retrieve an EBCDIC file named huge from the /usr/users/report directory using the ephemeral port 61017. The file is so large that the user wants to compress it before it is transferred. Show all the commands and responses.

### P10-18

In FTP, a user (Jan) wants to make a new directory called Jan under the directory /usr/usrs/letters. Show all the commands and responses.

### P10-19

In FTP, a user (Maria) wants to move a file named file1 from the /usr/users/report directory to the directory /usr/top/letters. Note that this is a case of renaming a file. We first need to give the name of the old file and then define the new name. Show all the commands and responses.

### P10-20

In Chord, assume the size of the identifier space is 16. The active nodes are N3, N6, N8, and N12. Show the finger table (only the target-key and the successor column) for node N6.

### P10-21

In Chord, assume that the successor of node N12 is N17. Find whether node N12 is the predecessor of any of the following keys.

- **a.** k12
- **b.** k15
- **c.** k17
- **d.** k22

### P10-22

In a Chord network using DHT with m = 4, draw the identifier space and place four peers with node ID addresses N3, N8, N11, and N13 and three keys with addresses k5, k9, and k14. Determine which node is responsible for each key. Create a finger table for each node.

### P10-23

In a Chord network with m = 4, node N2 has the following finger-table values: N4, N7, N10, and N12. For each of the following keys, first find if N2 is the predecessor of the key. If the answer is no, find which node (the closest predecessor) should be contacted to help N2 find the predecessor.

- **a.** k1
- **b.** k6
- **c.** k9
- **d.** k13

### P10-24

In Pastry, assume the address space is 16 and that b = 2. How many digits are in an address space? List some of the identifiers.

### P10-25

In a Pastry network with m = 32 and b = 4, what is the size of the routing table and the leaf set?

### P10-26

Show the outline of a routing table for Pastry with address space of 16 and b = 2. Give some possible entries for each cell in the routing table of node n21.

### P10-27

In a Pastry network using DHT, in which m = 4 and b = 2, draw the identifier space with four nodes, N02, N11, N20, and N23, and three keys, k00, k12, and k24. Determine which node is responsible for each key. Also show the leaf set and routing table for each node. Although it is unrealistic, assume that the proximity metric between each two nodes is based on numerical closeness.

### P10-28

Using the binary tree in Figure 10.55, show the subtree for node N11.

![Figure 10.55](figures/figure-10.55.png)

### P10-29

Using the routing tables in Figure 10.56, explain and show the route if node N0 receives a lookup message for the node responsible for K12.

![Figure 10.56](figures/figure-10.56.png)

### P10-30

In a Kademlia network with m = 4, we have five active nodes: N2, N3, N7, and N12. Find the routing table for each active node (with only one column).
