/* ICS 343 Chapter 3C: tutor data. One note per hook; no calculator ops. */
var WIDGET_NOTE={
 "ch3c_tree": "Static: three families: random access (ALOHA, CSMA, CSMA/CD, CSMA/CA), controlled access (reservation, polling, token passing), channelization (FDMA, TDMA, CDMA).",
 "ch3c_eight": "Static: four stations, eight frames in pure ALOHA; only the first frame of station 1 and the last of station 3 survive.",
 "ch3c_back": "Static: backoff choices with T_p = 2 ms: K = 1 gives 0, 2 ms; K = 2 gives 0 to 6 ms; K = 3 gives 0 to 14 ms.",
 "ch3c_danger": "Static: frame B starts at t; a start between t - T_fr and t + T_fr destroys it. Vulnerable time 2 x T_fr.",
 "ch3c_slots": "Static: slotted ALOHA, six slots. Slots 2 and 3 are lost; slots 1, 4, 5, 6 succeed.",
 "ch3c_curve": "S against G for pure and slotted ALOHA; pick G = 1/4, 1/2, 1 or 2. Pure peaks at 0.184 (G = 1/2), slotted at 0.368 (G = 1).",
 "ch3c_work": "Static table for 200-bit frames at 200 kbps: 1000, 500, 250 frames per second. Pure survivors 135, 184, 152; slotted 368, 303, 195.",
 "ch3c_collide": "Static cable diagram: B starts, C has not heard it yet and starts too; both signals overlap.",
 "ch3c_first": "Static: T_p = 5 us, T_fr = 10 us. First bit arrives at 5, last at 15 us.",
 "ch3c_patience": "Static: 1-persistent listens all the time and sends at once; nonpersistent comes back after random times.",
 "ch3c_dice": "Static: p-persistent with p = 0.3: draws 0.62 and waits a slot, draws 0.21 and sends.",
 "ch3c_detect": "Static: A starts at 0, C at 4 us, 10 us apart. C stops at 10 (sent 6 us), A stops at 14 (sent 14 us).",
 "ch3c_energy": "Static: energy zero (P, idle), normal (Q and S, one frame), double (R, collision).",
 "ch3c_min": "T_p = 25.6 us, B starts just before A arrives. With T_fr = 51.2 us A still sends when the news comes at about 51 us; with 30 us it has finished and misses it.",
 "ch3c_rates": "Static: T_p = 25.6 us; minimum frame 512, 5120, 51200 and 512000 bits at 10 Mbps, 100 Mbps, 1 Gbps, 10 Gbps.",
 "ch3c_who": "Static: T_fr = 40, T_p = 25, A at 0, B at 23 us. B hears A at 25 and notices; A hears B at 48, after it finished at 40, and does not notice.",
 "ch3c_flow": "Static flow of CSMA/CD: K = 0, listen, send and listen, jam, K + 1, give up at 15, wait R x T_fr, listen again.",
 "ch3c_avoid": "Static: CSMA/CA: gap, random slots, RTS, CTS, data, ACK.",
 "ch3c_reserve": "Static: five stations. Round 1: minislots 1 0 1 1 0, stations 1, 3, 4 send. Round 2: only station 1. Round 3: nobody.",
 "ch3c_poll": "Poll: A answers NAK, B answers with data, the primary sends ACK. Select: SEL, ACK, data, ACK.",
 "ch3c_token": "Static: ring of four stations; station 1 holds the token and sends, then passes it to station 2.",
 "ch3c_rings": "Static: physical ring, dual ring, bus ring, star ring.",
 "ch3c_split": "FDMA: four bands of 2.625 MHz with guard bands of 0.5 MHz in 12 MHz. TDMA: four slots of 5 ms in a 20 ms round.",
 "ch3c_chips": "c3 with c1 gives products +1 +1 -1 -1, sum 0; c3 with itself gives sum 4.",
 "ch3c_walsh": "Walsh table W1, W2, W4 or W8; opens on W4. The bottom right quarter has every sign turned.",
 "ch3c_send": "Static: bits 1, 0, silent, 1 give d = +1, -1, 0, +1 and the channel +1 +1 -1 +3.",
 "ch3c_read": "Decodes the channel +1 +1 -1 +3 for station 1 to 4; opens on station 2: sum -4, bit 0. Station 3: sum 0, silent.",
 "ch3c_families": "Static table: who decides, collisions, and the price of each family."
};
var OPDOC={};
var SCOPE="Collisions and the three families of multiple access; pure and slotted ALOHA, vulnerable time, load G, throughput S, backoff; CSMA and its vulnerable time; 1-persistent, nonpersistent and p-persistent; CSMA/CD, collision timing, jamming signal, energy level, minimum frame size; CSMA/CA with RTS and CTS; reservation, polling and select, token passing and ring topologies; FDMA, TDMA; CDMA chips, Walsh tables, encoding and decoding.";
