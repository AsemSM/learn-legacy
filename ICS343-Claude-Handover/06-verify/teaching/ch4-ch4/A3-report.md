# A3 flow report, ch4

## Pass 1. Retelling (from the spine)
A LAN covers a building or campus, and of the competing LANs Ethernet won, so the chapter asks which layers its rules live in. IEEE 802 defines only the physical and data-link layers, split into LLC and MAC, so later generations could change what is below LLC while keeping the 48-bit address, the frame and its 64 to 1518 bytes. Standard Ethernet is connectionless and unreliable: CRC-32 detects damage and the frame is dropped, so the frame carries seven fields, and short data is padded to 46 bytes. The frame's addresses are link-layer addresses that change on every link, so each NIC has a 48-bit address, sent with each byte's bits reversed, so the first bit on the wire tells unicast from multicast. But a sender knows only the next machine's IP address, so ARP broadcasts a request and gets a unicast reply. The bits then become a Manchester signal, carried by 10Base5, 10Base2, 10Base-T or 10Base-F. Because part of the shared cable's time is lost, efficiency 1/(1 + 6.4a) falls as the cable gets longer or the rate faster, so Fast Ethernet kept the MAC but shrank the network and Gigabit changed the MAC. Because CSMA/CD hears collisions only while sending, Fmin/R >= 2dmax/S, so 5120 m at 10 Mbps and ten times less at each step; the maximum exists for fairness. But a collision domain still shares its bandwidth, so bridges split domains, switches give each station its own, and full duplex removes CSMA/CD; today's LANs are stars of switches carrying the same frame.

## Seams

| Slide | Previous last sentence | This first sentence | Sev |
|---|---|---|---|
| ch4:faster-every-time-same-frame | "Ethernet could later change everything below LLC without disturbing them, and it did, generation after generation." | "Ethernet was developed in the 1970s at Xerox's Palo Alto Research Center" | low (history detour before the generations promised) |
| ch4:same-packet-new-frame-on-every-link | "The ceiling has a different reason, fairness, also taken up there." | "The frame's first two fields are a destination and a source address." | medium (section jump; padding to addresses with no bridge) |
| ch4:finding-a-mac-address-from-an-ip | (who-keeps-the-frame) "Flipping the last bit of byte 1 ... no station keeps the frame." | "To build the frame on Link 1 of her trip to Bob (L2 \| L1), Alice needed L2" | low (reaches back 4 slides) |
| ch4:stretch-the-cable-watch-efficiency-drop | "If equipment on the path ... the bit's end-to-end time is the propagation delay plus that equipment delay." | "Why should a large a hurt?" | medium (previous slide ends on a digression, not on a) |
| ch4:1-gbps-this-time-the-mac-changed | "100Base-T4 needs no 4B/5B: two 8B/6T encoders spread the 100 Mbps over 4 category 3 UTP pairs" | "Gigabit Ethernet, standard IEEE 802.3z, raised the data rate to 1 Gbps." | low (list end, no pointer forward) |
| ch4:why-a-frame-cant-be-too-short | "The longest reach of all three tables is 1000Base-LX, 5000 m of long-wave fiber." | "Two promises are now due" | low (recovers well, but previous end leads nowhere) |
| ch4:a-bridge-splits-the-collisions | "...the largest frame is 1518 bytes, as his own bullet says." | "Every rule of the last two sections exists because the stations of one Ethernet share one cable." | low (previous end is meta) |

## Implied meaning in first or last sentences

| Slide | Quote | Missing |
|---|---|---|
| ch4:which-layers-ethernet-lives-in | "Chapter 3 split the data-link layer's work in two" | prior chapter assumed |
| ch4:the-seven-fields | "the arrow at the far left of the figure below" | figure only |
| ch4:can-a-hear-the-collision | "draws that worst case to scale" | "that" = A at one end, B at d, B starts just before A's bit arrives |
| ch4:same-frame-10-faster | "Now the promise from Fast Ethernet." | which promise (by how much the network shrinks) |
| ch4:why-a-maximum-taking-turns | "The other half of the professor's phrase" | phrase is two slides back |
| ch4:why-a-maximum-taking-turns (last) | "as his own bullet says" | "his", bullet not shown |
| ch4:same-frame-10-faster (body) | "Chapter 3's class activity D5" | activity content |

## Delete test (pass 2)
- ch4:can-a-hear-the-collision: the worst case and 5120 m are fully on ch4:why-a-frame-cant-be-too-short; only the 3000 m / 6000 m cases are new. Mergeable.
- ch4:who-gets-how-much-bandwidth: the 0.83 / 1.67 / 10 / 20 Mbps table repeats ch4:a-bridge-splits-the-collisions and ch4:a-switch-is-a-bridge...; only the demand example is new (and it is out of place on a slide titled bandwidth per station).
- ch4:check-frame-length-5487: same method and nearly same numbers as the 20-byte worked example on ch4:change-the-data-size... (keep as check, but it tests recall).
- ch4:review-efficiency-0fa6: same method as the 500/5000 m table on ch4:stretch-the-cable...
- ch4:review-source-address-8328 and ch4:review-ethernet-service-0cf1: answers printed in the Remember lines of ch4:unicast-multicast-broadcast and ch4:what-standard-ethernet-promises.
No teaching slide outside the two above is fully redundant.

## Unclear places (pass 2)

| Slide | Quote | Problem |
|---|---|---|
| ch4:which-layers-ethernet-lives-in | "Ethernet's MAC is CSMA/CD" | term used 4 slides before it is explained |
| ch4:same-packet-new-frame-on-every-link | "from its L4 to R2's L5" | L3, L6 unexplained |
| ch4:how-an-address-goes-on-the-wire | "Reading back reverses the steps" | only written-bits direction; wire-to-hex not shown |
| ch4:finding-a-mac-address-from-an-ip | "Alice needed L2 ... System B, which owns N2" | Alice/R1 story and System A/B figure not tied |
| ch4:the-clock-is-hidden-inside-the-signal | "Encoding here means a line code ..." | definition narrowed to Manchester |
| ch4:100-mbps-same-mac-new-physical-layer | "four streams of 25 Mbps" | unexplained, distracting |
| ch4:100-mbps-same-mac-new-physical-layer | "STP in the table (two Cat 5 UTP in the encoding figure)"; "this last point is not from the course slides" | teaches values flagged as wrong; meta voice |
| ch4:100-mbps / 1-gbps | Wires 2 / 4 vs "4 ... pairs" vs "UTP, 4 pairs" | wire vs pair inconsistent |
| ch4:1-gbps-this-time-the-mac-changed | "8B/10B + NRZ", "4D-PAM5", "Its physical layer also became complicated" | names without meaning |
| ch4:why-a-maximum-taking-turns | "The slide's figure writes F_max = 1500 Bytes" | figure not present |
| ch4:a-bridge-splits-the-collisions | "a bridge of four ports" | multi-port bridge not introduced |
| ch4:who-gets-how-much-bandwidth | demand example | topic switch inside a bandwidth-per-station slide; no rule for "at the same time" |

## Chain comparison
- Recovered: 2, 3 (except "so the seven fields carry only what the receiver needs", not stated in the deck), 4, 5, 6, 8, 9.
- Partly: 1. The deck's slide 2 does not tie LANs to "Chapter 3 built the data-link jobs one by one" (that is on slide 3), and never says the chapter "follows one Ethernet frame". 7. The deck gives the efficiency drop as the reason Fast Ethernet shrank the network (recovered), but attributes Gigabit's MAC change to the dmax argument (ch4:1-gbps..., ch4:same-frame-10-faster), not to efficiency.
- Not recovered: none fully.

Totals: 7 seams (2 medium, 5 low), 7 implied first/last sentences, 2 teaching slides mergeable, 12 unclear places.
