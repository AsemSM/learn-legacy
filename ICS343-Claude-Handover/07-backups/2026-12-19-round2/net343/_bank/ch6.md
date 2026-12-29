# ch6: 59 bank questions (Practice MCQs, Ch. 4 and 6). * marks the key. Text came from a PDF: exponents are flattened (2 32, 106 = 10^6), figures are missing.

64. In full-duplex switched Ethernet, a station connects to the switch with one 10-Mbps link for sending and one for receiving. What is the total capacity of the station's connection?
  *a) 20 Mbps
   b) 100 Mbps
   c) 10 Mbps
   d) 5 Mbps
   why: Two separate links, one to send and one to receive, double the capacity from 10 to 20 Mbps. CSMA/CD is not needed.

65. Twelve stations share one 10-Mbps Ethernet segment. A bridge splits them into 4 segments of 3 stations each. Ignoring the bridge, what is the average bandwidth per station before and after?
   a) 0.83 Mbps before, 2.5 Mbps after
  *b) 0.83 Mbps before, 3.33 Mbps after
   c) 10 Mbps before, 40 Mbps after
   d) 3.33 Mbps before, 0.83 Mbps after
   why: Before: 10 ÷ 12 ≈ 0.83 Mbps. After: each segment has its own 10 Mbps shared by 3 stations: 10 ÷ 3 ≈ 3.33 Mbps.

66. In the figure, all links are half-duplex. How many collision domains and broadcast domains are there?  [FIGURE?]
   a) 6 collision domains and 1 broadcast domain
  *b) 3 collision domains and 1 broadcast domain
   c) 1 collision domain and 1 broadcast domain
   d) 3 collision domains and 3 broadcast domains
   why: Each switch port is a separate collision domain (the hub-1 segment, the hub2 segment and F's link) = 3. A switch forwards broadcasts out of all ports, so there is 1 broadcast domain.

67. A datagram travels from host N1 through two routers to host N8. What stays the same in every frame along the way?
  *a) The source and destination IP addresses
   b) The source MAC address only
   c) The source and destination MAC addresses
   d) The destination MAC address only
   why: Each frame carries the same datagram with the same IP addresses, but the link-layer addresses change from link to link.

68. IEEE Project 802 divides the data-link layer into which two sublayers?
   a) MAC and IP
   b) ARP and CRC
   c) DLC and PHY
  *d) LLC and MAC
   why: IEEE splits the data-link layer into logical link control (LLC) and media access control (MAC).

69. Fast Ethernet must connect five stations. Which diagram shows the topology it uses for three or more stations?  [PICTURE OPTIONS; FIGURE?]
   a) 
   b) 
  *c) 
   d) 
   why: [Diagram] star around a hub Three or more Fast Ethernet stations are connected in a star topology with a hub or switch at the centre. The coaxial bus belongs to the old Standard Ethernet.

70. What do we mean when we say that a link-layer switch filters traffic?
  *a) It forwards a frame only out of the needed port
   b) It changes the MAC addresses in each frame
   c) It blocks all broadcast frames
   d) It removes corrupted bits from every frame
   why: Filtering means the switch checks the destination MAC address and sends the frame only out of the port that leads to it.

71. Why is filtering by a link-layer switch important?
   a) It makes every station receive every frame
  *b) It keeps unneeded frames off other links
   c) It lets the switch change IP addresses
   d) It removes the need for MAC addresses
   why: Frames go only where they are needed, so the other links stay free. This reduces load and collisions.

72. A frame with destination 5E:21:07:AB:00:10 arrives at port 1 of the switch in the figure. What does the switch do?  [FIGURE?]
   a) Sends it back out of port 1
   b) Sends it out of ports 2, 3 and 4
  *c) Sends it out of port 3 only
   d) Sends it out of all four ports
   why: The table maps 5E:21:07:AB:00:10 to port 3, so the switch sends the frame only through port 3.

73. What is a transparent switch?
  *a) A switch whose presence the stations are unaware of
   b) A switch that changes MAC addresses
   c) A switch that has no MAC address table
   d) A switch that works only with fiber
   why: Stations are completely unaware of a transparent switch. Adding or removing one needs no station reconfiguration.

74. According to IEEE 802.1d, a system of transparent switches must meet which three criteria?
   a) Forwarding, routing and fragmentation
   b) Filtering, tagging and routing
   c) Flooding, aging and encryption
  *d) Forwarding, learning and loop prevention
   why: Frames must be forwarded, the table must be learned automatically, and loops must be prevented.

75. When a learning switch receives a frame, which address does it use to add or update a table entry?  [FIGURE?]
  *a) The source MAC address
   b) The destination MAC address
   c) The broadcast address
   d) The destination IP address
   why: The destination address is used for the forwarding decision; the source address is used to add and update entries.

76. A switch starts with an empty table. Hosts A, B, C and D are on ports 1 to 4. The frames A→B, B→A, C→A and D→C are sent in that order. How many of these frames are flooded?  [FIGURE?]
   a) 0
   b) 2
   c) 4
  *d) 1
   why: Only A→B is flooded (B is unknown). A, then B, then C are learned as they send, so B→A, C→A and D→C all go to known ports.

77. Hosts A to D are on ports 1 to 4 of the switch in the figure, and its table starts empty. The frames A→ D, D→ B and B→ A are sent in that order. Which table is correct now?  [PICTURE OPTIONS; FIGURE?]
   a) 
  *b) 
   c) 
   d) 
   why: [Table] A-1, D-4, B-2 The switch learns only from source addresses: A (port 1), then D (port 4), then B (port 2). C has not sent a frame, so it is not in the table.

78. A switch has hosts A to D on ports 1 to 4. Its table holds only A (port 1) and D (port 4). D sends a frame to B. Out of which ports does the frame leave?  [FIGURE?]
  *a) Ports 1, 2 and 3
   b) No port; it is dropped
   c) Ports 1, 2, 3 and 4
   d) Port 2 only
   why: B is unknown, so the frame is flooded out of every port except the one it arrived on (port 4).

79. A switch learned station A on port 1. Station A is then moved to port 3 and sends a frame. What happens to the table?  [FIGURE?]
   a) Every entry in the table is deleted
  *b) A's entry is updated to port 3
   c) A stays on port 1 forever
   d) A is listed on both port 1 and port 3
   why: The source address is used for adding and for updating entries, so A's entry now points to port 3.

80. A printer on a switched LAN only receives frames and never sends any. What is the effect?
   a) The switch learns it from destination addresses
  *b) It is never learned, so frames to it flood
   c) The switch asks the printer for its address
   d) The switch blocks all frames sent to it
   why: A switch learns only from source addresses. A station that never sends will never have an entry, so frames to it are always flooded.

81. How is a hub related to a repeater?
  *a) A hub is a multiport repeater at the center of a star
   b) A hub is a router that regenerates signals
   c) A hub is a repeater that filters by MAC address
   d) A hub is a repeater that works at the network layer
   why: In a star topology a repeater is a multiport device called a hub: it is the connecting point and regenerates the signal.

82. Station A sends a frame to station C through a hub. Which diagram shows the stations that receive the signal? (Blue = receives.)  [PICTURE OPTIONS; FIGURE?]
   a) 
   b) 
  *c) 
   d) 
   why: [Diagram] B, C and D receive A hub has no filtering. It regenerates the signal and sends it out of every port except the one it came from. B and D receive it but discard it; only C keeps it.

83. Which statement about a hub (repeater) is correct?
  *a) It neither has nor checks MAC addresses
   b) It changes the source MAC address of each frame
   c) It blocks frames that contain errors
   d) It keeps a table of MAC addresses
   why: A hub is a physical-layer device. It has no link-layer address and does not check the addresses in a frame; it only regenerates bits.

84. In an office, a message is shouted so that everyone hears it, but only the named person keeps it. Which device works like this?
   a) A router
   b) A link-layer switch
   c) A VLAN-aware switch
  *d) A hub
   why: A hub sends every frame out of all other ports; all stations receive it and only the addressed station keeps it.

85. What is the difference between a forwarding port and a blocking port?
   a) A forwarding port connects hosts; a blocking port connects routers
   b) A forwarding port is full-duplex; a blocking port is half-duplex
  *c) A forwarding port is on the spanning tree; a blocking port is not
   d) A forwarding port floods; a blocking port filters
   why: Forwarding ports are part of the spanning tree and forward frames. Blocking ports are not part of the tree and block the frames they receive.

86. Four switches have the IDs 31, 12, 45 and 27. Which ID belongs to the root switch?
   a) 31
   b) 45
  *c) 12
   d) 27
   why: The switch with the smallest ID is chosen as the root of the spanning tree.

87. In the figure, S1 has the smallest ID and each hop costs 1. After the spanning tree algorithm runs, which switch has a blocking port?  [FIGURE?]
   a) S2
  *b) S4
   c) S3
   d) S1
   why: S1 is the root. S2 reaches it through LAN 1 and S3 through LAN 2. LAN 3 is served best by S2 and LAN 4 by S3. S4 keeps one port toward the root and must block the other, or a loop would remain.

88. Which switch in the figure becomes the root switch?  [FIGURE?]
   a) A (ID 50)
   b) D (ID 22)
  *c) B (ID 14)
   d) C (ID 37)
   why: The switch with the smallest ID (14) is selected as the root.

89. For the network in the figure (cost = 1 per link), which diagram shows the spanning tree? (Solid = forwarding, dashed = blocked.)  [PICTURE OPTIONS; FIGURE?]
   a) 
  *b) 
   c) 
   d) 
   why: [Diagram] B joined to A, C, D B (ID 14) is the root. A, C and D each connect directly to B (1 hop), so links B– A, B–C and B–D forward, and A–D and C–D are blocked.

90. Six switches are connected directly to each other by 9 links, with no LANs between them. After the spanning tree algorithm runs, how many links are blocked?
   a) 3
   b) 6
   c) 5
  *d) 4
   why: A tree that joins 6 switches has 6 − 1 = 5 links, so 9 − 5 = 4 links are blocked.

91. Redundant switches make a LAN more reliable but can create loops. What does the IEEE require switches to use to prevent loops?
   a) Carrier extension
   b) Autonegotiation
   c) Frame tagging
  *d) The spanning tree algorithm
   why: The IEEE specification requires the spanning tree algorithm, which creates a loop-free logical topology over the physical one.

92. According to the textbook, when can loops be created in a system of transparent switches?
   a) When stations send frames to multicast addresses
   b) When a single switch connects two separate hubs
  *c) When broadcast LANs are joined by more than one switch
   d) When a router connects two different VLANs
   why: Loops can be created only when two or more broadcasting LANs (those using hubs, for example) are connected by more than one switch.

93. In the figure, both switching tables are empty. Host F in LAN 2 sends a frame to host B in LAN 1. After both switches forward it once, how many copies of the frame are on LAN 1?  [FIGURE?]
   a) 1
  *b) 2
   c) 4
   d) 0
   why: Neither switch knows B, so both forward the frame from LAN 2 to LAN 1: two copies. Each copy is then sent back to LAN 2, and the loop goes on.

94. Two hub-based LANs, LAN 1 and LAN 2, are joined by two switches whose tables are empty. Host B in LAN 1 sends a frame to host C, also in LAN 1. What happens?  [FIGURE?]
   a) Only one switch forwards it, and the copy stops on LAN 2
   b) Neither switch forwards it because B and C share a LAN
   c) Both switches drop it because the source is unknown
  *d) Both switches forward it to LAN 2, and copies keep looping
   why: C still gets the frame on LAN 1, but with empty tables neither switch knows where C is, so both forward it to LAN 2. Each then gets the other's copy and sends it back: the loop problem.

95. A switch uses a filtering table and a router uses a routing table. How does a filtering table differ from a routing table?  [FIGURE?]
  *a) It uses MAC addresses; a routing table uses network-layer addresses
   b) It must always be typed in by hand
   c) It uses IP addresses; a routing table uses MAC addresses
   d) Both tables use MAC addresses only
   why: A switch decides by link-layer (MAC) address; a router decides by networklayer address. Switch tables are normally learned automatically.

96. Which device has more processing overhead, a switch or a router?
   a) Both have the same overhead
   b) A switch, because it rewrites MAC addresses
   c) A switch, because it checks IP addresses
  *d) A router, because it also processes network-layer addresses
   why: A router works in three layers, checks network-layer addresses and changes the MAC addresses of every packet. A switch works in two layers and does not change addresses.

97. Which device has more processing overhead, a hub or a switch?
   a) A hub, because it checks every MAC address
   b) Both have the same overhead
   c) A hub, because it changes MAC addresses
  *d) A switch, because it checks MAC addresses
   why: A hub only regenerates bits. A switch must check the MAC addresses of every frame and keep its table up to date.

98. Which diagram shows the layers in which a link-layer switch operates (shaded)?  [PICTURE OPTIONS; FIGURE?]
   a) 
   b) 
  *c) 
   d) 
   why: [Diagram] physical and data link A link-layer switch works in the physical layer (it regenerates the signal) and in the data-link layer (it checks MAC addresses).

99. Which device operates in the physical, data-link and network layers?
  *a) Router
   b) Repeater
   c) Link-layer switch
   d) Hub
   why: Hub = layer 1, switch = layers 1–2, router = layers 1–3.

100. In the figure, host A sends a packet to host B. What are the MAC addresses in the frame that arrives at B?  [FIGURE?]
   a) Source R1, destination B
   b) Source A, destination R2
   c) Source A, destination B
  *d) Source R2, destination B
   why: A router changes both link-layer addresses when it forwards a packet. On the last link the frame goes from router interface R2 to B. The switches do not change addresses.

101. Which statement is one of the three differences between a router and a switch?
   a) A router never checks link-layer addresses
   b) A router forwards every frame out of all its ports
  *c) A router changes the source and destination MAC addresses
   d) A router has no network-layer address
   why: A router has a link-layer and a network-layer address on each interface, acts only on frames addressed to the arrival interface, and changes both MAC addresses.

102. Why must a router change the MAC addresses of a packet it forwards?
   a) Switches cannot read MAC addresses
   b) MAC addresses are encrypted on each link
  *c) MAC addresses have only local jurisdiction
   d) The CRC field holds the MAC address
   why: MAC addresses are meaningful only on one link (local jurisdiction), so the router writes new ones for the next link.

103. Can a link-layer switch connect a host using 10-Mbps twisted pair to a host using 100- Mbps fiber?
  *a) Yes, if the data-link frame format is the same
   b) Yes, but only if the switch rewrites the MAC addresses
   c) No, a router is always required for this
   d) No, both hosts must use the same medium
   why: A switch can connect devices with different data rates and media as long as the frame format at the data-link layer does not change.

104. Which advantage does a link-layer switch give over a hub?
   a) It needs no table to forward frames
   b) It joins independent networks into an internet
  *c) It removes collisions; hosts send any time
   d) It changes MAC addresses to hide hosts
   why: A switch eliminates collisions, which raises the average bandwidth per host; there is no need for carrier sensing and collision detection.

105. Two independent networks are connected by a router. What do they form?
  *a) An internetwork (internet)
   b) A virtual LAN
   c) A single collision domain
   d) A spanning tree
   why: A router is an internetworking device: two networks connected by a router form an internetwork, or internet.

106. Two engineers move from Group 1 to Group 3 for one week and then move back. The company uses VLANs. What must change each time?
   a) The cables to the engineers' computers
   b) The MAC addresses of the engineers' computers
  *c) Only the VLAN membership in the software
   d) The switch hardware in both groups
   why: With VLANs, group membership is defined by software, not hardware, so no rewiring is needed.

107. How does a VLAN save a company time and money?
   a) It removes the need for switches
  *b) Groups change by software, not by rewiring
   c) It lets hubs filter frames
   d) It doubles the data rate of every link
   why: Physical reconfiguration takes time and costs money. Moving a station to another VLAN by software is quicker and cheaper.

108. How does a VLAN provide extra security?
   a) It encrypts every frame on the LAN
   b) It hides MAC addresses from the switch
   c) It blocks all multicast traffic
  *d) Broadcasts in one group are not received by other groups
   why: Members of a group can send broadcast messages knowing that users in other groups will not receive them.

109. How can VLANs reduce network traffic?
   a) Switches stop learning MAC addresses
  *b) A broadcast reaches only the members of one VLAN
   c) Frames are compressed before they are sent
   d) Each station gets its own 10-Gbps link
   why: A VLAN is a broadcast domain, so broadcasts stay inside the group. Virtual work groups can also replace IP multicasting.

110. In the figure, the station on port 2 sends a broadcast frame. Out of which ports does the switch send it?  [FIGURE?]
   a) Port 5 only
   b) Ports 3, 4 and 6 only
  *c) Ports 1 and 5 only
   d) Ports 1, 3, 4, 5, 6, 7 and 8
   why: Port 2 is in VLAN 1 together with ports 1 and 5. A VLAN is a broadcast domain, so the broadcast goes only to the other VLAN 1 ports.

111. One switch is set up with three VLANs and is not connected to a router. How many broadcast domains are there?
   a) 1
   b) One for each switch port
   c) 2
  *d) 3
   why: Each VLAN is a separate broadcast domain, so three VLANs give three broadcast domains.

112. An administrator moves a station from VLAN 1 to VLAN 2 using software. Which broadcast messages does the station now receive?
   a) None until it is rewired
  *b) Only those sent to VLAN 2
   c) Only those sent to VLAN 1
   d) Those sent to both VLANs
   why: After the move it receives broadcasts sent to VLAN 2 and no longer receives broadcasts sent to VLAN 1.

113. An administrator states that stations on ports 1, 2, 3 and 7 belong to VLAN 1. Which membership characteristic is used?
   a) Frame tagging
   b) Time-division multiplexing
   c) MAC addresses
  *d) Interface (port) numbers
   why: Using switch interface numbers is one way to define VLAN membership.

114. A laptop user often plugs into different switch ports but must stay in the same VLAN with no action by the administrator. Which membership characteristic fits best?
   a) The time slot on the trunk
  *b) The laptop's MAC address
   c) The cable length
   d) The switch port number
   why: The 48-bit MAC address stays with the laptop, so it keeps the laptop in the same VLAN on any port. Port-based membership would change when the port changes.

115. VLAN stations are assigned by hand at setup, but later moves between VLANs happen automatically. What type of configuration is this?
   a) Automatic
   b) Manual
   c) Physical
  *d) Semiautomatic
   why: Semiautomatic configuration is between manual and automatic: the initializing is manual and migrations are automatic.

116. Stations join and leave VLANs only by a rule the administrator defined (for example, the project number). Nobody assigns stations by hand, even at setup. What type of configuration is this?
  *a) Automatic
   b) Manual
   c) Semiautomatic
   d) Physical
   why: In automatic configuration, stations are connected to or disconnected from a VLAN by criteria the administrator defined.

117. In a multiswitched backbone, each switch records a station's VLAN when the station broadcasts, and the switches send their tables to each other periodically. Which method is this?  [FIGURE?]
  *a) Table maintenance
   b) Time-division multiplexing
   c) Frame tagging
   d) The spanning tree algorithm
   why: In table maintenance, switches record membership in a table and exchange their tables periodically.

118. Which method adds an extra header to the MAC frame to show the destination VLAN while the frame travels between switches?
   a) Table maintenance
   b) Carrier extension
  *c) Frame tagging
   d) Time-division multiplexing
   why: Frame tagging adds a header that the receiving switches use to find the destination VLAN.

119. A backbone carries 6 VLANs using the time-division multiplexing method. How is the trunk organized, and how does the receiving switch find a frame's VLAN?
   a) 2 channels; the switches swap tables
  *b) 6 channels; the arrival channel shows the VLAN
   c) 1 channel; each frame carries a VLAN tag
   d) 6 channels; each frame also needs a VLAN tag
   why: The trunk is divided into one timeshared channel per VLAN (6 here). The receiving switch knows the VLAN from the channel the frame arrived on.

120. Which IEEE standard, passed in 1996, defines the format for VLAN frame tagging?
  *a) IEEE 802.1Q
   b) IEEE 802.1d
   c) IEEE 802.3ae
   d) IEEE 802.3z
   why: IEEE 802.1Q defines the frame-tagging format and enables multivendor VLAN equipment.

121. What is a virtual LAN (VLAN)?
   a) A LAN built from hubs only
  *b) A LAN configured by software, not by physical wiring
   c) A LAN that uses only wireless links
   d) A LAN connected to the Internet by a router
   why: A VLAN is a local area network configured by software, not by physical wiring; it divides a LAN into logical segments.

122. Prof. X (Computer Science building) and Prof. Y (Physics building) work on one project. Their PCs are on different switches joined by a backbone. How can they be put in one broadcast group?
  *a) Put both PCs in the same VLAN
   b) Move both PCs into one building
   c) Give both PCs the same MAC address
   d) Join the two switches with a hub
   why: VLANs can group stations connected to different switches, so the two professors can form one virtual work group.
