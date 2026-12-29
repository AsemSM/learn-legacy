# A1 read-through report, ch4 (whole chapter, 48 slides)

Reader: no prior networking knowledge, closed world. All 14 quick checks answered from the slides before reading the answer: 14/14 answerable.

## Per-slide findings (teaching slides; checks and launchers only where something was found)

**ch4:what-a-lan-is.** Lost: none. Undefined: "WAN", "the Internet", "hub or switch" (star row; hub first explained on ch4:10basex..., switch on ch4:a-switch-is-a-bridge...). Teaching: concrete (cut a cable) before the rule, good. Retell: a LAN covers a building or campus; Ethernet won among 1980s/90s LANs.

**ch4:which-layers-ethernet-lives-in.** Implied: "Chapter 3 split the data-link layer's work in two" (prior chapter assumed); "because where a packet is finally headed is IP's job" (IP, packet, network layer undefined); "drawn on the right of the figure below" (figure is labels only: "TCP/IP; IEEE 802; Data link; Physical; LLC; MAC", the layer stack of TCP/IP is never shown in words). Undefined: "CSMA/CD", "token passing" (CSMA/CD explained two slides later on ch4:what-standard-ethernet-promises; token passing never). Flow: picks up the last line of the previous slide. Retell: IEEE 802 covers physical + data link (LLC over MAC); the NIC does physical and MAC work.

**ch4:faster-every-time-same-frame.** Seam: opens with history ("Ethernet was developed in the 1970s") after a slide that ended on generations changing below LLC; low. Implied: "in the fastest ones the MAC" (which ones, why: only answered on ch4:1-gbps...). Retell: every generation keeps address, frame format, 64/1518 bytes, LLC.

**ch4:check-ieee-802-layers-d2b5.** Option D "All five TCP/IP layers": the number of TCP/IP layers is never stated in the module (low).

**ch4:what-standard-ethernet-promises.** Implied: "the cyclic redundancy check of Chapter 3", "divides the frame's bits by a fixed generator (mod-2 division)" (method assumed from Ch3). Undefined: "IP and UDP", "TCP", "jam signal", "random backoff time", "collision" (first use, never defined as two signals overlapping). Teaching: noise-burst worked example good. Retell: Ethernet is connectionless/unreliable; CRC-32 detects, frame dropped.

**ch4:the-seven-fields.** Undefined: "OSPF" (never defined anywhere), "ARP" (defined 9 slides later). Implied: "the arrow at the far left of the figure below" (figure is a label list). Retell: preamble 7 + SFD 1 not counted; frame 64 to 1518 bytes.

**ch4:change-the-data-size-watch-the-padding.** Wording: heading "Why a floor at all?." (double punctuation). Implied: "the frame-length section shows that a 64-byte frame lasts just long enough" (forward promise, kept on ch4:why-a-frame-cant-be-too-short). Retell: data under 46 padded to 46.

**ch4:same-packet-new-frame-on-every-link.** Undefined: "router", "IP address", "packet". Implied: link-layer labels skip L3 and L6 ("from its L4 to R2's L5"; "R2 sends from L7"); the reader is not told who owns L3 and L6 (medium, guessed: other interfaces in the professor's figure). Teaching: passport / boarding pass analogy before the rule, good. Retell: IP addresses stay, link-layer addresses change per link; frames write destination first.

**ch4:how-an-address-goes-on-the-wire.** Lost (medium): hexadecimal is only "each digit stands for exactly 4 bits" and "A (ten)"; values of B to F are never given, so a reader with school maths cannot convert 1B, 2E, EE (needed later). Undefined: "the multicast bit" in the model description (defined next slide). Implied: the reverse direction (wire bits back to hex) is only "Reading back reverses the steps" for written bits, never for transmitted bits. Retell: bytes in order, bits inside each byte reversed.

**ch4:unicast-multicast-broadcast.** Undefined: how a station comes to be in a multicast "group" (join is mentioned next slide without mechanism, low). Teaching: rule then three examples, good. Retell: second hex digit even = unicast, odd = multicast, all 1s broadcast; source always unicast.

**ch4:who-keeps-the-frame.** "multicast group address that its station has joined": joining never explained (low). Retell: NIC keeps own unicast, joined multicast, broadcast; drops the rest.

**ch4:finding-a-mac-address-from-an-ip.** Lost (medium): opens with "Alice needed L2, the link-layer address of R1", then the figure uses "System A", "System B", "N2", "L2"; is System B R1? R1's IP address was never given as N2 on the link-addressing slide (the packet only carried N1 | N8). Undefined: "routing tells a station only the IP address of the next machine" (routing, next hop). Seam: reaches back three slides to Alice. Check ch4:check-arp-effe has no hint while neighbouring checks do (low). Retell: ARP request broadcast, reply unicast.

**ch4:the-clock-is-hidden-inside-the-signal.** Wording: "Encoding here means a line code in which each data bit is either low then high..." (defines the general word "encoding" as Manchester only). Undefined: "G. E. Thomas" (who/what), "Token Ring (IEEE 802.5)" mechanism. Implied: Differential Manchester example "does not change at the start of the first bit" depends on a previous level that is not given. Teaching: reason (long run of 0s, lost clock) before the rule, good. Retell: Manchester has a mid-bit transition (self-clocked); IEEE 802.3 1 = low-high; differential: transition at start = 0.

**ch4:10basex-the-name-tells-you-the-spec.** Undefined: "segment", "Nodes per segment" for a star (what is a segment in 10Base-T?), "transceiver", "terminator" briefly glossed. Wording: advantage "No hub needed" for 10Base2 while 10Base5 also needs no hub. Retell: 10Base5/2 coax buses, 10Base-T/F stars around a hub.

**ch4:how-much-of-the-time-is-useful.** Implied: "The 6.4 is a constant of the efficiency model ...; take it as given" (result without working; acceptable, flagged). Last sentence (equipment delay) is a side note unrelated to efficiency (flow). Retell: a = prop/trans; efficiency 1/(1+6.4a), 39% for the professor's case.

**ch4:stretch-the-cable-watch-efficiency-drop.** Good: reason for "large a hurts" given. Retell: longer cable or faster rate raises a and lowers efficiency.

**ch4:100-mbps-same-mac-new-physical-layer.** Undefined: "MLT-3" (only the name expanded), "8B/6T" (no meaning), "STP" (never expanded), "category 3". Lost (medium): "the 100 Mbps of data enter the encoder as four streams of 25 Mbps": why four streams is unexplained and unnecessary for 4B/5B. Lost (medium): table "Wires" column (2, 2, 4) vs text "4 category 3 UTP pairs" vs "two Cat 5 UTP cables": wires, pairs and cables are used interchangeably. Voice: "this last point is not from the course slides", "Follow the professor's values unless your instructor says otherwise" (meta, out of book voice; also flags a known factual error 185 m in the teaching table). Retell: Fast Ethernet kept the MAC, changed the physical layer, shrank the network.

**ch4:1-gbps-this-time-the-mac-changed.** Undefined: "8B/10B", "NRZ" (only NRZ-I was defined), "4D-PAM5", "half-duplex", "full-duplex" (defined only by example here). Voice: "The slide table writes '1000Base-T4' ... it is the 1000Base-T of his tree" (meta, "his" refers to the professor never introduced as a narrator). Implied: "Its physical layer also became complicated" (how, never said). Retell: Gigabit (802.3z) keeps frame, changes MAC, full duplex used.

**ch4:why-a-frame-cant-be-too-short.** Implied: "Chapter 3 wrote the same rule as T_fr >= 2 x T_p" (prior chapter). Teaching: worst case reasoned step by step before the rule, good. Retell: Fmin/R >= 2dmax/S, 5120 m at 10 Mbps.

**ch4:can-a-hear-the-collision.** Retell: numeric cases 3000 m (heard) and 6000 m (missed). Content largely restates the previous slide (see A3 delete test).

**ch4:same-frame-10-faster.** Implied (medium): "Chapter 3's class activity D5 kept the network size fixed ..." (an activity the reader has never seen). Retell: same 512 bits, dmax 5120 / 512 / 51.2 m.

**ch4:why-a-maximum-taking-turns.** Voice/implied: "The slide's figure writes F_max = 1500 Bytes. ... as his own bullet says" (refers to a figure not in the module and to an unnamed "his"). Retell: maximum frame for fairness; 1.21 ms per max frame at 10 Mbps.

**ch4:a-bridge-splits-the-collisions.** Lost (low): "It passes a frame to the other half only when the frame's destination is there": how the bridge knows is not said. Implied: "His collision-domain figure goes further, with a bridge of four ports" (a bridge was just defined as cutting a bus in two; a four-port bridge appears without definition). "when all 12 are busy each gets on average": the averaging assumption is stated, good. Retell: bridge separates collision domains; 0.83 / 1.67 / 3.33 Mbps.

**ch4:a-switch-is-a-bridge-with-many-ports.** Wording: "additional sophistication that allows faster handling of frames" (vague, unexplained). Retell: switch = N-port bridge; full duplex removes CSMA/CD, 20 Mbps.

**ch4:who-gets-how-much-bandwidth.** Teaching: the demand example uses "1 MB = 10^6 bytes" (stated) but not how to treat users "at the same time" vs spread over the day (needed for P4-5c). Retell: bandwidth = rate / stations per collision domain.

**ch4:how-lans-are-built-today.** Retell: modern LANs are stars of switches, same frame.

**Practice launchers (6, 11, 20, 24, 31, 38, 47).** "see the Practice part of this file": that part is not in the module, referred-to content absent (low).

**Systemic (voice).** The narrator names "the professor" or "his" about 15 times ("the professor's example", "as the professor puts it", "his own bullet", "his tree"). A good book's slides speak in one voice; these break it, and three of them exist only to flag disagreements between his table and figure.

## Findings table (condensed)

| Slide | Sev | Kind | Quote | Missing |
|---|---|---|---|---|
| which-layers-ethernet-lives-in | med | undefined | "Ethernet's MAC is CSMA/CD, Token Ring's is token passing" | CSMA/CD defined 4 slides later; token passing never |
| which-layers-ethernet-lives-in | low | implied | "where a packet is finally headed is IP's job" | IP / network layer |
| what-standard-ethernet-promises | low | implied | "the cyclic redundancy check of Chapter 3" | Ch3 dependency |
| what-standard-ethernet-promises | low | undefined | "sends a jam signal and waits a random backoff time" | jam, backoff, collision |
| the-seven-fields | low | undefined | "IP, ARP or OSPF" | OSPF never defined |
| change-the-data-size... | low | wording | "Why a floor at all?." | typo |
| same-packet-new-frame-on-every-link | med | implied | "from its L4 to R2's L5" | who owns L3, L6 |
| same-packet-new-frame-on-every-link | low | undefined | "two routers, R1 and R2" | router |
| how-an-address-goes-on-the-wire | med | lost | "A (ten)" | hex digit values B to F, wire-to-hex direction |
| finding-a-mac-address-from-an-ip | med | lost | "Alice needed L2 ... System B ... N2" | is System B R1? R1's IP never given |
| finding-a-mac-address-from-an-ip | low | undefined | "routing tells a station only the IP address of the next machine" | routing, next hop |
| the-clock-is-hidden-inside-the-signal | low | wording | "Encoding here means a line code in which each data bit is either low then high" | general vs Manchester meaning |
| the-clock-is-hidden-inside-the-signal | low | undefined | "G. E. Thomas" | who / what |
| 10basex-the-name-tells-you-the-spec | low | undefined | "Nodes per segment" (star rows) | segment in a star |
| how-much-of-the-time-is-useful | low | implied | "take it as given" | origin of 6.4 |
| how-much-of-the-time-is-useful | low | flow | "If equipment on the path ... adds its own delay" | digression at the seam |
| 100-mbps-same-mac-new-physical-layer | med | lost | "four streams of 25 Mbps" | why four streams |
| 100-mbps-same-mac-new-physical-layer | med | wording | Wires 2 / "4 category 3 UTP pairs" / "two Cat 5 UTP cables" | wires vs pairs vs cables |
| 100-mbps-same-mac-new-physical-layer | med | flow | "this last point is not from the course slides" | out of book voice; teaches a value it calls wrong |
| 100-mbps-same-mac-new-physical-layer | low | undefined | "MLT-3", "8B/6T", "STP" | meaning |
| 1-gbps-this-time-the-mac-changed | low | undefined | "8B/10B + NRZ", "4D-PAM5" | meaning |
| 1-gbps-this-time-the-mac-changed | low | flow | "the 1000Base-T of his tree" | meta, unnamed "his" |
| 1-gbps-this-time-the-mac-changed | low | implied | "Its physical layer also became complicated" | how |
| why-a-frame-cant-be-too-short | low | implied | "Chapter 3 wrote the same rule as T_fr >= 2 x T_p" | Ch3 dependency |
| same-frame-10-faster | med | implied | "Chapter 3's class activity D5" | activity unknown to reader |
| why-a-maximum-taking-turns | med | flow | "The slide's figure writes F_max = 1500 Bytes ... as his own bullet says" | figure not present; meta |
| a-bridge-splits-the-collisions | low | implied | "a bridge of four ports" | multi-port bridge undefined |
| a-bridge-splits-the-collisions | low | lost | "only when the frame's destination is there" | how the bridge knows |
| a-switch-is-a-bridge-with-many-ports | low | wording | "additional sophistication" | what it is |
| who-gets-how-much-bandwidth | low | teaching | demand example | concurrency ("at the same time") rule |
| check-ieee-802-layers-d2b5 | low | undefined | "All five TCP/IP layers" | layer count |
| practice launchers (x7) | low | implied | "see the Practice part of this file" | absent |
| systemic | med | flow | "the professor" / "his" (~15x) | one book voice |

## Counts
- By severity: high 0, medium 10, low 23 (33 findings).
- By kind: lost 4, implied 11, undefined 10, flow 5, wording 5, teaching 1 (systemic counted once).

## Five worst places
1. ch4:100-mbps-same-mac-new-physical-layer: "this last point is not from the course slides ... Follow the professor's values unless your instructor says otherwise" plus the wires/pairs/cables mix and "four streams of 25 Mbps".
2. ch4:finding-a-mac-address-from-an-ip: "Alice needed L2, the link-layer address of R1" then "System B, which owns N2": the reader cannot tell if System B is R1.
3. ch4:how-an-address-goes-on-the-wire: "A (ten)" is the only hex value given; B to F and the wire-to-hex direction are left to the reader.
4. ch4:same-frame-10-faster: "Chapter 3's class activity D5 kept the network size fixed".
5. ch4:why-a-maximum-taking-turns: "The slide's figure writes F_max = 1500 Bytes ... as his own bullet says".

## Verdict: does it read like lecture slides from a good book?
Mostly yes. Every teaching slide is continuous prose with a reason before the rule, seam sentences name the next question, and the worked examples carry full working. It falls short in three ways: the narrator repeatedly steps out to talk about "the professor" and his slide errors; the physical-layer slides (Fast, Gigabit) are lists of unexplained codes (MLT-3, 8B/6T, 8B/10B, NRZ, 4D-PAM5, STP); and several places lean on Chapter 3 by name (CRC method, T_fr >= 2T_p, activity D5).
