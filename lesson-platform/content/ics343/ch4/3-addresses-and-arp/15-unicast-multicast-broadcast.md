---
id: "ch4:unicast-multicast-broadcast"
type: "teach"
title: "Unicast, multicast, broadcast"
label: "Address types"
remember: "Second hex digit of the destination even: unicast; odd: multicast; all 48 bits 1 (FF:FF:FF:FF:FF:FF): broadcast. The deciding bit, the LSB of byte 1, is the first bit on the wire. The source address is always unicast."
order: 15
section: "Addresses and ARP"
---

Because each byte is sent reversed, the very first bit on the wire is the **rightmost bit of byte 1**, its least significant bit (LSB). Ethernet gives that bit a job: it says how many stations the frame is for.

- A **unicast** address names one station. The LSB of byte 1 is **0**.
- A **multicast** address names a group of stations. The LSB of byte 1 is **1**.
- The **broadcast** address names every station on the LAN. It is <mark>forty-eight 1s</mark>, written **FF:FF:FF:FF:FF:FF**. (Its LSB of byte 1 is 1 too: broadcast is the special group that contains everyone.)

The **source** address is <mark>always unicast</mark>, because a frame always comes from exactly one station. Only the **destination** can be unicast, multicast or broadcast.

### Reading the type at a glance

Byte 1 is two hex digits, and the **second** digit holds its right 4 bits, so the rightmost bit of that digit is the LSB of byte 1. A number is odd exactly when its rightmost bit is 1. So: <mark>second hex digit even means unicast, odd means multicast</mark>.

## Worked example

`4A:30:10:21:10:1A`: the second digit is A = 1010, rightmost bit 0, even, so the address is **unicast**.

`47:20:1B:2E:08:EE`: the second digit is 7 = 0111, rightmost bit 1, odd, so the address is **multicast**. On the wire, byte 1 went out as 11100010: its first bit is that 1.

`FF:FF:FF:FF:FF:FF`: all 48 bits are 1, so it is **broadcast**.
