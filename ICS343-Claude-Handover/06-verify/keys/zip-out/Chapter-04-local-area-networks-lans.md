# Chapter 4 · Local Area Networks: LANs

## 4.5.2 Questions

### Q4-1

Compare the data rates for Standard Ethernet, Fast Ethernet, Gigabit Ethernet, and 10 Gigabit Ethernet.

### Q4-2

What are the common Standard Ethernet implementations?

### Q4-3

What are the common Fast Ethernet implementations?

### Q4-4

What are the common Gigabit Ethernet implementations?

### Q4-5

What are the common 10 Gigabit implementations?

### Q4-6

How is the preamble field different from the SFD field?

### Q4-7

What is the difference between unicast, multicast, and broadcast addresses?

### Q4-8

What is the reason that Bluetooth is normally called a wireless personal area network (WPAN) instead of a wireless local area network (WLAN)?

### Q4-9

Compare a piconet and a scatternet in the Bluetooth architecture.

### Q4-10

Can a piconet have more than eight stations? Explain.

### Q4-11

What is the actual bandwidth used for communication in a Bluetooth network?

### Q4-12

What is the role of the radio layer in Bluetooth?

### Q4-13

Fill in the blanks: The 83.5-MHz bandwidth in Bluetooth is divided into\_\_\_\_\_ channels, each of \_\_\_\_\_\_ MHz.

### Q4-14

What is the spread spectrum technique used by Bluetooth?

### Q4-15

What is the modulation technique in the radio layer of Bluetooth? In other words, how are digital data (bits) changed to analog signals (radio waves)?

### Q4-16

What MAC protocol is used in the baseband layer of Bluetooth?

### Q4-17

What is the role of the L2CAP layer in Bluetooth?

## 4.5.3 Problems

### P4-1

What is the hexadecimal equivalent of the following Ethernet address?

```text
01011010 00010001 01010101 00011000 10101010 00001111
```

### P4-2

How does the Ethernet address 1A:2B:3C:4D:5E:6F appear on the line in binary?

### P4-3

If an Ethernet destination address is 07:01:02:03:04:05, what is the type of the address (unicast, multicast, or broadcast)?

### P4-4

Suppose the length of a 10Base5 cable is 2500 m. If the speed of propagation in a thick coaxial cable is 200,000,000 m/s, how long does it take for a bit to travel from the beginning to the end of the network? Assume there is a 10-μs delay in the equipment.

### P4-5

Suppose you are to design a LAN for a company that has 100 employees, each with a desktop computer attached to the LAN. Give the data rate of the LAN for the following typical uses of the LAN:

- **a.** Each employee needs to retrieve a file of average size of 10 Mbytes in a second. An employee may do this on average 10 times during the 8-hour working time.
- **b.** Each employee needs to access the Internet at 250 kbps. This can happen for 10 employees simultaneously.
- **c.** Each employee may receive 10 e-mails per hour with an average size of 100 kbytes. Half of the employees may receive e-mails simultaneously.

### P4-6

In a Standard Ethernet LAN, the average size of a frame is 1000 bytes. If a noise of 2 ms occurs on the LAN, how many frames are destroyed?

### P4-7

In a LAN based on IEEE 802.11, give the value of the address 1 field in each of the following situations (left bit defines To DS and right bit defines From DS).

- **a.** 00
- **b.** 01
- **c.** 10
- **d.** 11

### P4-8

In a LAN based on IEEE 802.11, give the value of the address 2 field in each of the following situations (left bit defines To DS and right bit defines From DS).

- **a.** 00
- **b.** 01
- **c.** 10
- **d.** 11

### P4-9

In a LAN based on IEEE 802.11, give the value of the address 3 field in each of the following situations (left bit defines To DS and right bit defines From DS).

- **a.** 00
- **b.** 01
- **c.** 10
- **d.** 11

### P4-10

In a LAN based on IEEE 802.11, give the value of the address 4 field in each of the following situations (left bit defines To DS and right bit defines From DS).

- **a.** 00
- **b.** 01
- **c.** 10
- **d.** 11

### P4-11

In a BSS with no AP (ad hoc network), we have five stations: A, B, C, D, and E. Station A needs to send a message to station B. Answer the following questions for the situation where the network is using the DCF protocol:

- **a.** What are the values of the To DS and From DS bits in the frames exchanged?
- **b.** Which station sends the RTS frame, and what is (are) the value(s) of the address field(s) in this frame?
- **c.** Which station sends the CTS frame, and what is (are) the value(s) of the address field(s) in this frame?
- **d.** Which station sends the data frame, and what is (are) the value(s) of the address field(s) in this frame?
- **e.** Which station sends the ACK frame, and what is (are) the value(s) of the address field(s) in this frame?

### P4-12

Assume that a frame moves from a wired network using the 802.3 protocol to a wireless network using the 802.11 protocol. Show how the field values in the 802.11 frame are filled with the values of the 802.3 frame. Assume that the transformation occurs at the AP that is on the boundary between the two networks.

### P4-13

Assume a frame moves from a wireless network using the 802.11 protocol to a wired network using the 802.3 protocol. Show how the field values in the 802.3 frame are filled with the values of the 802.11 frame. Assume that the transformation occurs at the AP that is on the boundary between the two -networks.

### P4-14

A BSS ID (BSSID) is a 48-bit address assigned to a BSS in an 802.11 network. Do some research and find what the use of the BSSID is and how BSSIDs are assigned in ad hoc and infrastructure networks.

### P4-15

Do some research and find out how flow and error control are accomplished in an 802.11 network using the DCF MAC sublayer.
