# Chapter 12 · Network Management

## 12.5.2 Questions

### Q12-1

Which of the following is not one of the five areas of network management defined by ISO?

- **a.** fault
- **b.** performance
- **c.** personnel

### Q12-2

Which of the following is not part of configuration management?

- **a.** reconfiguration
- **b.** encryption
- **c.** documentation

### Q12-3

A network manager decides to replace the old router that connects the organization to the Internet with a more powerful one. What area of network management is involved here?

### Q12-4

A network manager decides to replace a version of accounting software with a new version. What area of network management is involved here?

### Q12-5

Distinguish between reactive fault management and proactive fault management.

### Q12-6

If network management does not replace a component whose lifetime has been expired, what area in network management has been ignored?

### Q12-7

Distinguish between internal and external data traffic in an organization.

### Q12-8

If a student in a college can monopolize access to a piece of software, causing other students to wait for a long time, which area of network management has failed?

### Q12-9

Which of the following devices cannot be a manager station in SNMP?

- **a.** router
- **b.** host
- **c.** switch

### Q12-10

Does an SNMP manager run a client SNMP program or a server SNMP program?

### Q12-11

Show how the textual name “iso.org.dod” is numerically encoded in SMI.

### Q12-12

Is it possible to have a textual name in SMI as “iso.org.internet”? Explain.

### Q12-13

Find the type (simple, sequence, sequence of) of the following objects in SMI.

- **a.** unsigned integer
- **b.** IP address
- **c.** object name
- **d.** list of integers
- **e.** record defining an object name, an IP address, and an integer
- **f.** list of records in which each record is an object name followed by a counter

### Q12-14

What is the length of the value field in the following BER encoding?

```text
04  09  48  65  6C  4C  …
```

### Q12-15

Distinguish between SMI and MIB.

### Q12-16

What does the if object in MIB define? Why does this object need to be managed?

### Q12-17

Assume an object identifier in MIB has three simple variables. If the object identifier is x, what is the identifier of each variable?

### Q12-18

Can SNMP reference the entire row of a table? In other words, can SNMP retrieve or change the values in the entire row of a table? Explain.

### Q12-19

Can an SNMP message reference a leaf node in the MIB tree? Explain.

### Q12-20

Assume a manageable object has only three simple variables. How many leaves can be found in the MIB tree for this object?

### Q12-21

Assume a manageable object has a table with three columns. How many leaves are there in the MIB tree for this table?

### Q12-22

Distinguish between a GetRequest PDU and a SetRequest PDU.

### Q12-23

In SNMP, which of the following PDUs are sent from a client SNMP to a server SNMP?

- **a.** GetRequest
- **b.** Response
- **c.** Trap

### Q12-24

What are the source and destination port numbers when an SNMP message carries one of the following PDUs?

- **a.** GetRequest
- **b.** Response
- **c.** Trap
- **d.** Report

## 12.5.3 Problems

### P12-1

Assume object x has two simple variables: an integer and an IP address. What is the identifier for each variable?

### P12-2

Assume object x has only one table with two columns. What is the identifier for each column?

### P12-3

Assume object x has two simple variables and one table with two columns. What is the identifier for each variable and each column of the table? We assume that simple variables come before the table.

### P12-4

Assume object x has one simple variable and two tables with two and three columns, respectively. What is the identifier for the variable and each column of each table? We assume that the simple variable comes before the tables.

### P12-5

Object x has two simple variables. How can SNMP refer to the instance of each variable?

### P12-6

Object x has one table with two columns. The table at this moment has three rows with the contents shown. If the table index is based on the values in the first column, show how SNMP can access each instance.

![P12-6 Object x table](figures/p12-6-object-x-table.png)

Object x

|  |  |
| --- | --- |
| a | aa |
| b | bb |
| c | cc |

### P12-7

One of the objects (groups) that can be managed is the ip group with the object identifier (1.3.6.1.2.1.4) in which (1.3.6.1.2.1) is the identifier of MIB-2 and (4) defines the ip group. In an agent, this object has 20 simple variables and three tables. One of the tables is the routing (forwarding) table with the identifier (1.3.6.1.2.1.4.21). This table has 11 columns, the first of which is called the ipRouteDes, which means the destination IP address. Assume that the indexing is based on the first column. Assume the table has four rows at the moment with the destination IP addresses (201.14.67.0), (123.16.0.0), (11.0.0.0), and (0.0.0.0). Show how SNMP can access all four instances of the second column, called ipRouteIfIndex, which defines the interface numbers through which the IP should be sent out.

### P12-8

Show the encoding for the INTEGER 1456 using BER.

### P12-9

Show the encoding for the OCTET STRING “Hello world.” using BER.

### P12-10

Show the encoding for the IPAddress 112.56.23.78 using BER.

### P12-11

Show the encoding for the object identifier 1.3.6.1.2.1.7.1 (the udpInDatagram variable in udp group) using BER.

### P12-12

Using BER, show how we can encode a structured data type made up of an INTEGER of value (2371), an OCTET STRING of value (“Computer”), and an IPAddress of value (185.32.1.5) as shown.

```text
SEQUENCE
{
        INTEGER 2371
        OCTET STRING “Computer”
        IP Address 185.32.1.5
}
```

### P12-13

Assume a data structure is made up of an INTEGER of value (131) and another structure made up of an IPAddress of value (24.70.6.14) and an OCTETSTRING (“UDP”). Using BER, encode the data structure.

### P12-14

Given the code 02040000C738, decode it using BER.

### P12-15

Given the code 300C02040000099806040A05030E, decode it using BER.

### P12-16

Given the code 300D04024E6F300706030103060500, decode it using BER.

### P12-17

Assume a manager needs to know the number of user datagrams an agent has sent out (a udpOutDatagrams counter with the identifier 1.3.6.1.2.1.7.4). Show the code for a Varbind that is sent in a GetRequest message and the code that the agent will send in the Response message if the value of the counter at this moment is 15.

### P12-18

Define an SNMP message (see Figure 12.19) using the syntax defined for structured data types in ASN.1.

![Figure 12.19](figures/figure-12.19.png)

### P12-19

Define a GetRequest PDU (see Figure 12.18) using the syntax defined for structured data types in ASN.1.

![Figure 12.18](figures/figure-12.18.png)

### P12-20

Define a Response PDU (see Figure 12.18) using the syntax defined for structured data types in ASN.1.

![Figure 12.18](figures/figure-12.18.png)

### P12-21

Define a VarbindList (see Figure 12.19) using the syntax defined for structured data types in ASN.1.

![Figure 12.19](figures/figure-12.19.png)
