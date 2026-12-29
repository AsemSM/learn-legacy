---
id: "ch4:how-an-address-goes-on-the-wire"
type: "teach"
title: "How an address goes on the wire"
label: "Ethernet address"
remember: "An Ethernet address is 6 bytes (48 bits), written in hex with colons. On the wire the bytes keep their order, but the bits inside each byte are reversed: least significant bit first."
figure: {"name": "how-an-address-goes-on-the-wire", "desc": "Static figure (no controls) on the slide How an address goes on the wire, address 47:20:1B:2E:08:EE: the six bytes in written order with an arrow (bytes leave in the order written); byte 1 = 47 magnified as written bits 01000111, lines crossing to the transmitted bits 11100010 (reversed inside the byte); the first bit on the wire is highlighted and annotated as the multicast bit (1 here, so the address is multicast). Caption: byte order stays, bit order inside every byte flips. The other bytes are in the table on the same slide (20 -> 00000100, 1B -> 11011000, 2E -> 01110100, 08 -> 00010000, EE -> 01110111)."}
order: 14
section: "Addresses and ARP"
---

The link-layer address of an Ethernet station comes from its NIC: the NIC fits inside the station and gives it an address of <mark>6 bytes, 48 bits</mark>. It is written in hexadecimal with a colon between the bytes, for example `4A:30:10:21:10:1A`.

### From hex to bits

Each hexadecimal digit stands for exactly 4 bits, so each byte is two digits. For byte `4A`: 4 = 0100 and A (ten) = 1010, so 4A = **0100 1010**. Reading back reverses the steps: split the 8 bits into two groups of 4 and write one digit for each group.

### The order on the wire

The way an address is sent is different from the way it is written. **Bytes** go out left to right, in their written order. But **inside each byte** the bits go out right to left: the rightmost bit, the least significant one, is sent first. So <mark>every byte comes out reversed, and the byte order stays the same</mark>. (Throughout this chapter a byte is written in the usual way, most significant bit on the left.)

The professor's example is the address `47:20:1B:2E:08:EE`, worked byte by byte in the table below. The figure under it magnifies byte 1, 47: written 01000111, sent 11100010.

## Worked example

| Hex | 47 | 20 | 1B | 2E | 08 | EE |
|---|---|---|---|---|---|---|
| Digits as 4 bits | 0100 0111 | 0010 0000 | 0001 1011 | 0010 1110 | 0000 1000 | 1110 1110 |
| Binary | 01000111 | 00100000 | 00011011 | 00101110 | 00001000 | 11101110 |
| **Transmitted** | **11100010** | 00000100 | 11011000 | 01110100 | 00010000 | 01110111 |

Each transmitted byte is its binary row read backwards: 01000111 read from the right is 11100010, and 00100000 read from the right is 00000100.
