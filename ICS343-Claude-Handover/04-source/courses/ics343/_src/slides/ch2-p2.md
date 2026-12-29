# ch2-p2 (261-Ch02-PHY-P2.pdf, 49 pages)

## s01
Physical Layer (Part 2) 
El-Sayed El-Alfy | I Putu Raharja | Hani Al-Mohair
These slides are based on:
Chapter 2, Data Communications and Networking with TCP/IP Protocol Suite, 6
th Edition 
As well as slides from previous semesters 
King Fahd University of Petroleum & Minerals
College of Computing & Mathematics
Information & Computer Science Department
T261 - ICS 343
Fundamentals of Computer Networks

## s02
Outline
 1. Digital-to-Digital Transmission: Line Coding Concepts and Criteria
 2. Line-Coding Schemes: unipolar, polar, and bipolar
 3. Practice: encoding and decoding bit streams
 4. Block Coding: 4B/5B and 8B/10B
 5. Physical-Layer Devices and Modems
 6. Multiplexing: FDM, WDM, and TDM
 7. Spread Spectrum and Code Division
 8. Switching: circuit, time-division, and packet switching
 9. Integrated review and comparisons
ICS 343: Forouzan-6E-Chapter 3
10.3.5-2

## s03
Digital-to-Digital Transmission: Line Coding
 Line coding/encoding is the process of converting a sequence of bits (binary 
data) into a digital signal at the sender (the reverse at the receiver is called 
decoding)
• Several schemes exist with different characteristics in terms of
– Signal level vs. data level – Pulse rate vs. bit rate
– Bandwidth – Baseline Wandering (drift up/down) 
– DC component – Self Synchronization
– Built-in error detection – Complexity
– Immunity to noise and interference 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-3

## s04
Signal elements versus data elements
r = number of data elements (bits) carried by each signal element (symbol or baud)
Signal rate (baud rate) S = N/r where N is the data rate 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-4

## s05
Effect of lack of synchronization
ICS 343: Forouzan-6E-Chapter 3
10.3.5-5

## s06
Line Coding Schemes
 Line coding schemes can be roughly divided into five broad categories
 There are several schemes in each category
ICS 343: Forouzan-6E-Chapter 3
10.3.5-6

## s07
Unipolar Scheme
 Uses only two signal levels: a nonzero value to represent ‘1’ and zero 
to represent ‘0’ (polarity is either positive or negative)
 Also known as Unipolar NRZ Scheme – i.e. signal does not return to zero 
in the middle of 1 bit
 Pros
 Very simple 
 Cons
 Costly in terms of normalized power to send one bit per unit line resistance
 Has several problems (e.g. DC component and lack of sync) that make it undesirable 1 1 1 2 2 2 (0)
2 2 2
VV +=
Normalized power: 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-7

## s08
Polar Coding
 Has two signal levels {+ve value, -ve value}
 There are many variations of polar coding
NRZ: Non-Return to Zero
NRZ-L: NRZ-Level
NRZ-I: NRZ-Invert
RZ: R to Zero
ICS 343: Forouzan-6E-Chapter 3
10.3.5-8

## s09
Polar Schemes (NRZ-L and NRZ-I)
 Non-Return to Zero – Level (NRZ-L) 
 +ve value  ‘0’; -ve value  ‘1’
 Non-Return to Zero – Invert (NRZ-I) 
 transition of the signal level  ‘1’; No change  ‘0’
 NRZ-I is superior to NZR-L due to self-sync when having a ‘1’ bit but still 
lack sync when having ‘0’ bit
 Both have average signal rate = N/2 Bd. Have DC component problem
ICS 343: Forouzan-6E-Chapter 3
10.3.5-9

## s10
Polar Scheme (RZ)
• Has three signal levels {+ve, 0, -ve}
– To encode ‘1’ ➔ use change from +ve to 0
– To encode ‘0’ ➔ use a change from -ve to 0
1 0
ICS 343: Forouzan-6E-Chapter 3
10.3.5-10

## s11
Polar Biphase
• Manchester Coding (MC)
– Uses two signal levels 
{+ve, -ve}
– To encode ‘0’ use a transition from +ve to -ve
– To encode ‘1’ use a transition from –ve to +ve
– Used by Ethernet LANs
• Differential MC
– ‘1’ is represented by no transition 
at the beginning of the bit interval
– ‘0’ is represented by a transition at 
the beginning of the bit interval
– Always there is a transition in the 
middle to allow self sync.
– Used by token ring LANs
– Better noise immunity but is more 
complicated
+ Both have Self-sync 
- The minimum bandwidth is 2 times that of NRZ
ICS 343: Forouzan-6E-Chapter 3
10.3.5-11

## s12
Bipolar: AMI, Pseudoternary, BnZS
– Developed as alternative to NRZ with the same signal rate 
– Bipolar alternating mark inversion (AMI); common for long-distance communication
• Like RZ has three levels {+ve, 0, -ve}
• To encode ‘0’ use 0 level
• To encode ‘1’ use alternating +ve and –ve levels
• No DC component but lacks sync for 0’s
– Pseudoternary: similar but bit ‘1’ encoded as 0, and bit ‘0’ alternates 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-12

## s13
Activity 1
◼ Which line encoding scheme is used? 
◼ Choose another method and apply it for the same data sequence. 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-13

## s14
Activity 2 
 Find the 8-bit data stream for each case
ICS 343: Forouzan-6E-Chapter 3
10.3.5-14

## s15
Block Coding
◼ Common block codes ◼ 4B/5B ◼ 8B/10B ◼ Changes a block of m bits 
into a block of n bits, 
where n is larger than m 
(referred to as mB
/nB
)
◼ Used before line coding to 
improve its performance
◼ Adds redundancy to ensure 
sync and to provide some 
kind of inherent error 
detecting
ICS 343: Forouzan
-
6
E
-Chapter 
3
10.3.5
-15

## s16
Example: 4B/5B Substitution Table
ICS 343: Forouzan-6E-Chapter 3
10.3.5-16

## s17
Summary
ICS 343: Forouzan-6E-Chapter 3
10.3.5-17

## s18
Summary: Physical Layer Devices & Cables 
 NIC– network interface card installed computers and network devices (partly 
operate in physical and data link layers)
 Media converters – convert one type of physical signal (like copper to fiber)
 Cables and connectors: UTP, STP, Coax, Fiber optic, RJ-45 for copper cables and 
SC/ST for fiber optic 
 Repeater – a physical hardware device to extend the LAN segment beyond its 
physical limits; its primary function is to regenerate, amplify and reshape the 
signal to travel for longer distances
 Extenders to extend coverage area (Wi-Fi extenders, Ethernet extender); can operate on multiple 
layers
 Hub – a physical layer broadcast device (also called a multiport repeater) to 
connect several LAN segments (some hubs can perform diagnostic tests are called 
smart or intelligent hubs)
 Modem – to allow a dial-up user to connect to the Internet over the telephone line
 Multiplexer/De-multiplexer – used to reduce the number of wires and increase the 
bandwidth utilization by transmitting multiple data streams over a common wire
 L1 Switch – is a hardware device that performs the switching operation in the 
physical layer
ICS 343: Forouzan-6E-Chapter 3
10.3.5-18

## s19
Modems
 Dial up users need a modem to connect to a remote computer through a 
telephone line. Why?
 Telephone lines (from homes to telecom) have bandwidth of ~3kHz 
for voice transmission but can not be used for transmitting digital 
signals (due to high distortion)
 A modem is device that converts a digital signal into analog signal 
that can travel through the telephone line and vice versa (through a 
process called modulation and demodulation)
ICS 343: Forouzan-6E-Chapter 3
10.3.5-19

## s20
Modems …
Various modems from Australian history, from 300bit/s telephone dial￾up modems to DSL and cable-modems
http://www.clark￾tele.com/Broadband/Guide%20to%20Broadband%20&%20ADSL_May06.pdf
Voiceband
Broadband modems, e.g.
DSL, ADSL, ADSL 2+, Cable TV
ICS 343: Forouzan-6E-Chapter 3
10.3.5-20

## s21
Multiplexing/Demultiplexing 
◼ A set of techniques that allows 
the simultaneous transmission of 
multiple signals across a single 
data link 
◼ Sharing the medium bandwidth 
reduces the number of required 
point-to-point links and also 
increases bandwidth utilization
◼ Basic categories of multiplexing
ICS 343: Forouzan-6E-Chapter 3
10.3.5-21

## s22
Frequency Division Multiplexing (FDM)
 Analog technique that can be applied when the link bandwidth is greater than 
the combined bandwidths of the signals to be transmitted
 Allows several signals to be transmitted over a single medium simultaneously
without interference.
 Conceptually FDM divides the available bandwidth into a number of separate 
‘‘channels’’
 Note: this is the same principle that allows a cable TV company to send multiple TV signals 
across a single cable
 When applied to light, FDM is called wave division multiplexing (WDM) or 
informally called color division multiplexing.
ICS 343: Forouzan-6E-Chapter 3
10.3.5-22

## s23
FDM Multiplexing/Demultiplexing
◼ FDM is implemented by sending signals using different non-overlapping carrier 
frequencies (modulation) 
Multiplexing
Demultiplexing
ICS 343: Forouzan-6E-Chapter 3
10.3.5-23

## s24
Example 1
◼ Assume that a voice channel occupies a bandwidth of 4 kHz. We need to combine 
three voice channels into a link with a bandwidth of 12 kHz, from 20 to 32 kHz. Show 
the configuration, using the frequency domain. Assume there are no guard bands.
ICS 343: Forouzan-6E-Chapter 3
10.3.5-24

## s25
Example 2
◼ Five channels, each with a 100-kHz bandwidth, are to be multiplexed 
together. What is the minimum bandwidth of the link if there is a need for a 
guard band of 10 kHz between the channels to prevent interference?
For five channels, we need at least four guard bands. This 
means that the required bandwidth is at least 
5 × 100 + 4 × 10 = 540 kHz,
ICS 343: Forouzan-6E-Chapter 3
10.3.5-25

## s26
Analog Hierarchy
◼ Telephone companies have traditionally multiplexed signals from lower￾bandwidth lines onto higher-bandwidth lines to maximize the efficiency of 
their infrastructure
◼ A typical example of these hierarchies is used by AT&T
ICS 343: Forouzan-6E-Chapter 3
10.3.5-26

## s27
Wavelength-division multiplexing (WDM)
 The optical fiber data rate is higher than the data rate of metallic 
transmission cable, but using a fiber-optic cable for a single line wastes 
the available bandwidth
 Multiplexing allows us to combine several lines into one
 WDM is designed to use high-data-rate capability of fiber-optic cable
ICS 343: Forouzan-6E-Chapter 3
10.3.5-27

## s28
Time Division Multiplexing (TDM)
◼ TDM is a digital multiplexing technique that allows a link to carry data from 
multiple data streams by time sharing
◼ Forming frames of n time slots; each slot carries data unit from one stream
◼ Although only one stream is occupying the link at a time, the time slot is very 
short and from the user perspective multiple streams are transported 
simultaneously 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-28

## s29
TDM
◼ Asynchronous/Statistical TDM – time slots are allocated based on the need
• Synchronous TDM – time slots are fixed and permanently allocated to 
sending devices
the data rate of the link is n times faster, and the unit 
duration is n times shorter
ICS 343: Forouzan-6E-Chapter 3
10.3.5-29

## s30
Example 1
◼ The data rate for each input connection is 1 kbps. If 1 bit at a time is 
multiplexed (a unit is 1 bit), what is the duration of (a) each input slot, (b) 
each output slot, and (c) each frame?
Ans. 
a) data rate = 1 kbps  bit duration = 1/1000 s or 1 ms
 duration of input time slot = 1 ms (same as bit duration).
a) duration of output time slot = 1/3 of the input time slot = 1/3 ms.
b) each frame carries 3 output time slots  frame duration = 3 × 1/3 ms = 1 ms (same as duration of input unit)
 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-30

## s31
Example 2
◼ 4 channels are multiplexed using TDM. If each channel sends 100 bytes /s 
and we multiplex 1 byte per channel, show the frame traveling on the link, 
the size of the frame, the duration of a frame, the frame rate, and the bit 
rate for the link.
◼ Solution 
Because each channel is sending 100 bytes/s and a frame carries 1 byte from each channel, 
the frame rate must be 100 frames per second. The bit rate is 100 × 32, or 3200 bps. 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-31

## s32
DS Hierarchy
Service Line Rate 
(Mbps)
Voice 
Channels
DS-1 T-1 1.544 24
DS-2 T-2 6.312 96
DS-3 T-3 44.736 672
DS-4 T-4 274.176 4032
US system based on DS format
Europe (ITU-T)
ICS 343: Forouzan-6E-Chapter 3
10.3.5-32

## s33
DS1
ICS 343: Forouzan-6E-Chapter 3
10.3.5-33

## s34
DS1
ICS 343: Forouzan-6E-Chapter 3
10.3.5-34

## s35
Multilevel Mux, Multislot Mux, Pulse stuffing
Pulse stuffing
Multiple-slot multiplexing 
Multilevel multiplexing
ICS 343: Forouzan-6E-Chapter 3
10.3.5-35

## s36
TDM Visualization (Interleaving), Framing Bits
 Interleaving 
• Framing Bits (or sync bits, e.g. single alternating bits)
ICS 343: Forouzan-6E-Chapter 3
10.3.5-36

## s37
Spread Spectrum (SS): What & Why?
 Typically used for Code Division Multiplexing (CDM) in 2G/3G networks
 Direct Sequence Spread Spectrum (DSSS)
• Frequency hopping spread spectrum (FHSS)
ICS 343: Forouzan-6E-Chapter 3
10.3.5-37

## s38
Multiplexing: FDM vs FHSS
ICS 343: Forouzan-6E-Chapter 3
10.3.5-38

## s39
Switches
A scalable solution to connect multiple devices instead of making one-to-one connection 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-39

## s40
Circuit Switching
◼ A circuit switch is a device (hardware and/or software) with n inputs and m 
outputs that creates a temporary connection between an input and output links
◼ Reduces the number and cost of required connections for point-to-point 
communication between each pair of devices
ICS 343: Forouzan-6E-Chapter 3
10.3.5-40

## s41
Switch Fabrics/Structures
 Switch fabrics/structures: there are two technologies of circuit switches 
 Space-division switch 
– Crossbar switch
– Multistage switch
 Time-division switch
 Time-Space-Time (TST) switch 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-41

## s42
Space-Division Switch
◼ A crossbar switch connects N inputs to M outputs in a grid using electronic 
micro-switches at each crosspoint; 
◼ Disadvantages
◼ suffers from increased and impractical number of crosspoints (= N x M)
◼ inefficient utilization (because of dedication) 
Micro-switch
3 x 4 space 
division switch
Crossbar Switch
ICS 343: Forouzan-6E-Chapter 3
10.3.5-42

## s43
Multistage Switch
◼ Made of several stages (e.g. 3 stages) 
◼ First stage: L switches of order n x k
◼ Intermediate stage: k switches of order L x L
◼ Third stage: same number of switches as first stage but k x n
◼ Total number of crosspoints = 2kN + kL2 = 2kN + k(N/n)
2
ICS 343: Forouzan-6E-Chapter 3
10.3.5-43

## s44
… Multistage Switch
◼ Advantages
◼ Provides several options (pathways) to connect each pair of devices [Reliability]
◼ Alleviates the problem of crossbar switch (i.e. greatly reduce the total number of 
crosspoints, 2kN + k(N/n)
2 << N2
)
◼ Disadvantage
◼ More blocking especially during periods of heavy traffic 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-44

## s45
Clos Criterion 
 In large systems, e.g. having 10,000 inputs and outputs, the number of 
stages can be increased to reduce the number of crosspoints required
 But increasing number of stages increases possible blocking as well
 Clos investigated the condition of nonblocking in multistage switches 
and came up with the following formula
 For a nonblocking switch, the number of middle-stage switches k must be at least 
2n – 1, i.e. 
Must have k ≥ 2n – 1
 For fixed N, n should be chosen to minimize the total number of crosspoints, thus
ICS 343: Forouzan-6E-Chapter 3
10.3.5-45

## s46
Time-Division Switch
◼ Uses TDM (Time-Division Multiplexing) and TSI (Time-Slot Interchange) to achieve 
switching
◼ The function of TSI is to change the order of slots based on the desired connections
ICS 343: Forouzan-6E-Chapter 3
10.3.5-46

## s47
Time-Division Switch
◼ TSI consists of random access memory (RAM) with several locations (each 
location of the same size of a single time slot)
◼ RAM fills up with incoming data in the order received 
◼ Memory locations are then sent out in desired order by a control unit
◼ Does not need any crosspoints but suffers from processing delay
ICS 343: Forouzan-6E-Chapter 3
10.3.5-47

## s48
TST Switch
◼ TST (Time-Space-Time) switch is hybrid switch made of three stages: the first 
and third stages uses time-division switches but the intermediate stages uses 
space-division switches
◼ TST takes advantages of both space-division and time-division switches 
◼ Time division has no crosspoints but suffers from TSI processing delay
◼ Space division is instantaneous but suffers from crosspoints
There are other 
possible combinations 
such as STTS 
ICS 343: Forouzan-6E-Chapter 3
10.3.5-48

## s49
Structure of Packet Switches
 A switch used in a packet-switched network has a different 
structure from a switch used in a circuit-switched network.
 A packet switch has four components: input ports, output ports, 
the routing processor, and the switching fabric
ICS 343: Forouzan-6E-Chapter 3
10.3.5-49