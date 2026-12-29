QB.push(
{
 "prompt": "<p>Cut the Ethernet header into its three fields.</p>",
 "a": {
  "head": [
   "Field",
   "Bytes in hexadecimal"
  ],
  "rows": [
   [
    {
     "head": "Destination address"
    },
    {
     "a": "FF FF FF FF FF FF",
     "norm": "hex",
     "w": 20
    }
   ],
   [
    {
     "head": "Source address"
    },
    {
     "a": "3C 22 FB 10 4A 08",
     "norm": "hex",
     "w": 20,
     "slips": {
      "22FB104A0808": {
       "why": "You started one byte too late. The destination is exactly 6 bytes.",
       "tag": "field-offset"
      }
     }
    }
   ],
   [
    {
     "head": "Type"
    },
    {
     "a": "08 06",
     "norm": "hex",
     "w": 8
    }
   ]
  ]
 },
 "steps": [
  "The destination is bytes 1 to 6: FF FF FF FF FF FF.",
  "The source is bytes 7 to 12: 3C 22 FB 10 4A 08.",
  "The type is bytes 13 and 14: 08 06, which is ARP."
 ],
 "why": "6 + 6 + 2 bytes.",
 "id": "B-ch4-read-arp-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>What kind of destination address is it, and who reads the frame?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Kind"
    },
    {
     "a": "broadcast",
     "sel": [
      "unicast",
      "multicast",
      "broadcast"
     ]
    }
   ],
   [
    {
     "head": "Read by"
    },
    {
     "a": "every station on the LAN",
     "sel": [
      "the router only",
      "every station on the LAN",
      "every station on the Internet"
     ]
    }
   ]
  ]
 },
 "steps": [
  "All 48 bits are 1, so the address is the broadcast address.",
  "A broadcast is read by every station on the LAN and goes no further."
 ],
 "why": "All F is broadcast.",
 "id": "B-ch4-read-arp-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Now read the ARP message. Write IP addresses in dotted decimal.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Request or reply"
    },
    {
     "a": "request",
     "sel": [
      "request",
      "reply"
     ]
    }
   ],
   [
    {
     "head": "IP address of the sender"
    },
    {
     "a": "192.168.4.17",
     "norm": "ip",
     "w": 15,
     "ask": "Which four bytes are bytes 15 to 18 of the message? C0 is 192."
    }
   ],
   [
    {
     "head": "IP address asked for"
    },
    {
     "a": "192.168.4.1",
     "norm": "ip",
     "w": 15,
     "slips": {
      "192.168.4.17": {
       "why": "That is the sender. The target is at bytes 25 to 28 of the message.",
       "tag": "arp-target"
      }
     }
    }
   ],
   [
    {
     "head": "Link-layer address of the target"
    },
    {
     "a": "not known yet",
     "sel": [
      "not known yet",
      "FF:FF:FF:FF:FF:FF",
      "3C:22:FB:10:4A:08"
     ]
    }
   ]
  ]
 },
 "steps": [
  "Bytes 7 and 8 of the message are 00 01: a request.",
  "Sender IP, bytes 15 to 18: C0 A8 04 11 = 192.168.4.17.",
  "Target IP, bytes 25 to 28: C0 A8 04 01 = 192.168.4.1.",
  "The target link-layer address is six zero bytes: this is exactly what the sender wants to find out."
 ],
 "why": "“Who has 192.168.4.1? I am 192.168.4.17.”",
 "id": "B-ch4-read-arp-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>The card adds padding and a CRC before it sends this frame. How many bytes of each, and how long is the frame?</p>",
 "a": {
  "head": [
   "Padding",
   "CRC",
   "Frame without preamble and SFD"
  ],
  "rows": [
   [
    {
     "a": "18",
     "norm": "num",
     "w": 5,
     "slips": {
      "22": {
       "why": "That fills the frame up to 64 without counting the 4 bytes of CRC.",
       "tag": "data-vs-frame-min"
      }
     }
    },
    {
     "a": "4",
     "norm": "num",
     "w": 5
    },
    {
     "a": "64",
     "norm": "num",
     "w": 5
    }
   ]
  ]
 },
 "steps": [
  "The ARP message is 28 bytes of data. The data field needs at least 46.",
  "Padding = 46 − 28 = 18 bytes.",
  "Frame = 46 + 18 = 64 bytes, of which the CRC is 4."
 ],
 "why": "28 + 18 = 46, and 46 + 18 = 64.",
 "id": "B-ch4-read-arp-4",
 "part": "d",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
