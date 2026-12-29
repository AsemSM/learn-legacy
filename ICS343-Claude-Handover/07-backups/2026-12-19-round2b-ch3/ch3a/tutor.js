/* ICS 343 Chapter 3A: tutor data. One note per hook; no calculator ops. */
var WIDGET_NOTE={
 ch3a_path:'Static: Alice, R2, R4, R5, R7, Bob joined by five links. The network layer and above work end to end, the data-link layer uses five node-to-node connections.',
 ch3a_wrap:'Static: the router takes the datagram out of the frame of link 1 and puts the same datagram in a new frame for link 2, which may have another format.',
 ch3a_layers:'Static: a point-to-point link has DLC only; a broadcast link has DLC and MAC.',
 ch3a_cost:'Static: one flipped bit makes one 20 MB frame go again, or only one of many small frames.',
 ch3a_sizes:'Static: ATM cells of 5 + 48 = 53 bytes, and frames of 80 and 1500 bytes between flags.',
 ch3a_cut:'Data D D F D D D. Without an escape the receiver stops at the F inside the data and hands up D D. With an escape E before that F it hands up all six bytes.',
 ch3a_bytes:'Byte stuffing of D E D D F D D E E D F D: D E E D D E F D D E E E E D E F D, 12 + 5 = 17 bytes. Tap a byte to change it.',
 ch3a_undo:'Static: D E E E F D is unstuffed to D E F D; two escapes are dropped.',
 ch3a_flagbits:'Static: the data 01111110 is sent as 011111010 between two flags 01111110, and the receiver removes the added 0.',
 ch3a_bits:'Static: the 40 bits 0001111111001111101000111111111110000111 become 44 bits, 00011111011001111100100011111011111010000111, with four added zeros. The small numbers count the 1s in a row.',
 ch3a_flow:'Static: the sender pushes frames, the buffer of the receiver is full, flow control tells the sender to wait.',
 ch3a_saw:'Static space-time diagram of Stop-and-Wait: one frame, one ACK, then the next frame.',
 ch3a_loss:'Stop-and-Wait with the frame lost or with the ACK lost. In both cases the timer runs out and the same frame goes again; after a lost ACK the receiver gets a copy and drops it.'
};
var OPDOC={};
var SCOPE="Nodes and links; node-to-node and end-to-end; encapsulation and frames; point-to-point and broadcast links; DLC and MAC sublayers; why messages are cut into frames; fixed-size and variable-size framing, ATM cells; flags; character-oriented framing, byte stuffing and unstuffing; bit-oriented framing, bit stuffing and unstuffing; flow control, error control, ARQ; Stop-and-Wait with a timer, a lost frame and a lost ACK.";
