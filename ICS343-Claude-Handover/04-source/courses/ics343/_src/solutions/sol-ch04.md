Chapter 4
PRACTICE SET
Answers to Questions
Q4-1.	The rates are as follows:
	 [image] 
Q4-3.	The common Fast Ethernet implementations are 100Base-TX, 100Base-FX, and 100Base-T4.
Q4-5. 	The common Ten-Gigabit Ethernet implementations are 10GBase-SR, 10GBase-LR, 10GBase-EW, and 10GBase-X4.
Q4-7.	A unicast address identifies one of the addresses in a group. A multicast address identifies a group of stations. A broadcast address identifies all stations on the network.
Q4-9.	A piconet is the smallest ad hoc network. It is made of one primary (main) station and up to seven secondary (auxiliary) stations. A scatternet is a larger ad hoc network made by gluing two or more piconets using one of the secondary stations in one piconet to act as the primary station in another piconet.
Q4-11.	The allocated band for Bluetooth is the ISM 2.4 GHz band, which actually spans from 2.4 GHz to 2.4835 GHz. This means that the bandwidth is actually 0.0835 GHz or 83.5 MHz.
Q4-13. 	The 83.5 MHz bandwidth in Bluetooth is divided into 79 channels, each of 1 MHz. The rest of the bandwidth is used for guard bands.
Q4-15. 	The modulation technique is GFSK (FSK with Gaussian bandwidth filtering). The carrier frequencies are 2042 + n MHz, in which n can be 0 to 79 (in most countries).
Q4-17.	The L2CAP layer has a role similar to the LLC sublayer in a LAN. It provides multiplexing, segmentation and reassembly, quality of service, and group management.
Answers to Problems
P4-1.	We interpret each four-bit pattern as a hexadecimal digit. We then group the hexadecimal digits with a colon between the pairs:
	 [image] 
P4-3. 	The first byte in binary is 00000111. The least significant bit is 1. This means that the pattern defines a multicast address.
P4-5. 	We can calculate the load for each activity (as shown below) and add them together. The total load is 2,888,890 bps or almost 3 Mbps. However, we have not specified how fast we want the files we want to be downloaded. We have assumed that the employee is so patient to allow the file to be download at the portion of the rate assigned for part a. In real case, the total rate is much higher.
	a.
		load = (all employees) × (file size) × (number of times per second)
		load = (100) × (10,000,000 × 8) (10 / (8 × 3600))  277,778 bps
	b.
		load = (10 employees) × (rate) = (10) × (250 Kbps) = 2,500,000 bps
	c.
		load = (half) × (all employees) × (e-mails/hour) × (size × 8bits) / (an hour)
		load = (1/2) × (100) × (10) × (100,000 × 8) / (3600) × 111,112 bps
P4-7. 	Address 1 in 802.11 always defines the destination address in the current movement of the frame in the wireless environment (see Figure 4.1).
Figure 4.1  Solution to Problem P4-7
 [image] 
a.	When both To DS and From DS bits are 0s, the communication is confined to the BSS. The frame has not entered the BSS before the current movement and will not leave the BSS after the current movement. We have an ad hoc network; the communication is between two stations, which means address 1 is the address of the destination host.
b.	When To DS is 0 but From DS is 1, the frame is coming from a distribution system (DS). The frame has entered the BSS and is travelling from the AP to the destination station. Address1 is the address of the destination host.
c.	When To DS is 1 but From DS is 0, the frame is going to a distribution system (DS). The frame is travelling inside the BSS, but is supposed to leave the AP and go to the DS. Address 1 is the address destination in the current move, which is the AP.	
d. 	When both To DS and From DS bits are 1s, the frame is travelling in the DS itself, which is wireless. A frame is going from one AP in the source BSS to another AP in the destination BSS, but we are interested in the address field when the frame is travelling in the wireless DS. Address 1 is the address of the AP in the destination BSS.
P4-9.	In 802.11, what address 3 defines depends on the type of the network. In an ad hoc, address 3 defines the BSS identification. In an infrastructure network, it either defines the address of the source in the previous move or the address of the destination in the next move, whichever is appropriate. The Figure 4.3 shows address 3 in all four situations:
Figure 4.3  Solution to Problem P4.9
 [image] 
a.	When both the To DS and From DS bits are 0s, the communication is confined to the BSS. The frame has not entered the BSS before the current movement and will not leave the BSS after the current movement. We have an ad hoc network; the communication is between two stations. Address 3 will set to the BSS ID to emphasize that the frame belongs to this BSS. Other BSSs that may accidentally receive the frame will discard it.
b.	When To DS is 0 but From DS is 1, the frame is coming from a distribution system (DS). The frame has entered the BSS and is travelling from the AP to the destination station. Address 3 is the address of the device (station or router) that originally sent the 802.3 frame. This address is needed for the final destination in case a response is needed.
c. 	When To DS is 1 but From DS is 0, the frame is going to a distribution system (DS). The frame is travelling inside the BSS, but is supposed to leave the AP and go to the DS. Address 3 is the address of the device (host or router) in the DS. This address helps the AP to create an 802.3 frame to send to the DS.
P4-11.	We need to remember that the exchanged frames do not leave the BSS. All addresses are addresses of entities inside the BSS. With this in mind, we answer each question:
a.	Since the exchanged frames do not leave the BSS, the values of both the To DS and From DS bits in all frames are set to 0s. No frame comes from a distribution system (From DS = 0) and no frame goes to a distribution system (To DS = 0).
b. 	The RTS frame needs to be sent by the station that wants to send the data frame, station A in this case. There are two addresses in this frame (address 1 and address 2). The value of address 1 is the recipient of the data frame that follows (address 1 = B’s address); the value of address 2 is the address of the station that will send the data frame (address 2 = A’s station). Note that since the channel is a broadcast channel, every nonhidden station will receive the RTS frame, but address 1 emphasizes that station B needs to respond to the RTS frame.
c. 	The CTS frame needs to be sent by the future recipient of the data frame, which is station B in this case. The value of address 1 in this frame (the only address field) is the address of the intended recipient of the CTS frame, which is station A. All stations that are not hidden from B also receive this frame.
d. 	After receiving the CTS frame, station A can send the data frame. The value of the address 1 field in this frame is the address of the recipient of the frame, which is station B. The value of the address 2 field is the address of the station sending the frame, which is station A. Address 3 in this case is the address of any entity involved in the communication besides the sender and receiver. Since there is no other entity involved, the address chosen is the BSS identification, which has the same format as other MAC addresses. This identification is used here to show that the communication should be confined to this BSS. Stations in other BSSs should drop this frame if it is accidentally received by them. The value of the address 4 field is not used in this case because the frame does not leave the BSS.
e.	The ACK frame needs to be sent by the recipient of the data frame, station B in this case. The value of the address 1 in this frame is the address of the station that sent the data frame, address A.
P4-13. 	Figure 4.6 shows how the fields in the 802.3 frame are filled, by the AP, from the fields of the 802.3 frame. The values of some fields are discarded.
Figure 4.6  Solution to Problem P4.13
 [image] 
P4-15. 	DCF is using a version of the Stop-and-Wait protocol we discussed in Chapter 3. Each frame is considered as one or more fragments. In other words, if a frame is not fragmented, it is considered as the first and only fragment. Each fragment needs to be individually acknowledged by an ACK frame. The sender does not send the fragment until it receives the acknowledgment for the previous frame. The sender sets a timer, and if the acknowledgment for a fragment does not arrive, it resends it. The Stop-and-Wait protocol (used in this case), however, is simpler than the one we discussed in Chapter 3 because, in this case, no sequence number and no acknowledgment number is used. Although a data frame has the SC field, the sequence number and fragment number defined there are actually the identification number and offset that define each fragment uniquely for the purpose of reassembly.