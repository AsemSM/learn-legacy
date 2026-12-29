QB.push(
{
 "prompt": "<p>Give the first three bytes in binary and as they travel.</p>",
 "a": {
  "head": [
   "Byte",
   "In binary",
   "On the cable, first bit left"
  ],
  "rows": [
   [
    "D3",
    {
     "a": "11010011",
     "norm": "bin",
     "w": 10
    },
    {
     "a": "11001011",
     "norm": "bin",
     "w": 10,
     "slips": {
      "00111101": {
       "why": "That swaps the two hex digits. Read all eight bits backwards.",
       "tag": "bit-order"
      }
     }
    }
   ],
   [
    "0A",
    {
     "a": "00001010",
     "norm": "bin",
     "w": 10
    },
    {
     "a": "01010000",
     "norm": "bin",
     "w": 10,
     "slips": {
      "10100000": {
       "why": "That swaps the two hex digits. Read all eight bits backwards.",
       "tag": "bit-order"
      }
     }
    }
   ],
   [
    "61",
    {
     "a": "01100001",
     "norm": "bin",
     "w": 10
    },
    {
     "a": "10000110",
     "norm": "bin",
     "w": 10,
     "slips": {
      "00010110": {
       "why": "That swaps the two hex digits. Read all eight bits backwards.",
       "tag": "bit-order"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "D = 1101, 3 = 0011, so D3 = 11010011. Backwards: 11001011.",
  "0A = 00001010. Backwards: 01010000.",
  "61 = 01100001. Backwards: 10000110."
 ],
 "why": "Reverse the bits of each byte, never the bytes.",
 "id": "B-ch4-address-bits-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>What does the first bit on the cable tell the receiver?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "First bit sent"
    },
    {
     "a": "1",
     "norm": "bin",
     "w": 4
    }
   ],
   [
    {
     "head": "Kind of address"
    },
    {
     "a": "multicast",
     "sel": [
      "unicast",
      "multicast",
      "broadcast"
     ]
    }
   ],
   [
    {
     "head": "Can it be a source address?"
    },
    {
     "a": "no",
     "sel": [
      "yes",
      "no"
     ]
    }
   ]
  ]
 },
 "steps": [
  "The first bit on the cable is the last bit of D3, which is 1.",
  "A 1 there means a group of stations: multicast.",
  "A frame comes from one station, so a source address is always unicast."
 ],
 "why": "3 is odd: multicast.",
 "id": "B-ch4-address-bits-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Another address arrives from the cable as these bits: <code>01000000 11110000 ...</code> Which two bytes are they, in hexadecimal?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "First byte"
    },
    {
     "a": "02",
     "norm": "hex",
     "w": 5,
     "slips": {
      "40": {
       "why": "Turn the byte around first. The first bit received is the last bit of the byte.",
       "tag": "bit-order"
      }
     }
    }
   ],
   [
    {
     "head": "Second byte"
    },
    {
     "a": "0F",
     "norm": "hex",
     "w": 5,
     "slips": {
      "F0": {
       "why": "Turn the byte around first. The first bit received is the last bit of the byte.",
       "tag": "bit-order"
      }
     }
    }
   ],
   [
    {
     "head": "Kind of address"
    },
    {
     "a": "unicast",
     "sel": [
      "unicast",
      "multicast",
      "broadcast"
     ]
    }
   ]
  ]
 },
 "steps": [
  "01000000 backwards is 00000010 = 02.",
  "11110000 backwards is 00001111 = 0F.",
  "The first bit received was 0, so the address is unicast."
 ],
 "why": "The same rule undoes itself.",
 "id": "B-ch4-address-bits-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
