QB.push(
{
 "id": "B-rev-one-click-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p>Number the DNS messages from 1 to 8 in the order in which they are sent.</p>",
 "a": {
  "head": [
   "Message",
   "Number"
  ],
  "rows": [
   [
    "local server to com server: question",
    {
     "a": "4",
     "norm": "num",
     "w": 4,
     "ask": "Who has just received a message, and what does it do with it?"
    }
   ],
   [
    "laptop to local server: question",
    {
     "a": "1",
     "norm": "num",
     "w": 4,
     "ask": "Who starts?"
    }
   ],
   [
    "server of besttoys.com to local server: the address",
    {
     "a": "7",
     "norm": "num",
     "w": 4,
     "ask": "Who has just received a message, and what does it do with it?"
    }
   ],
   [
    "root server to local server: \"ask the com server\"",
    {
     "a": "3",
     "norm": "num",
     "w": 4,
     "ask": "Who has just received a message, and what does it do with it?"
    }
   ],
   [
    "local server to laptop: the address",
    {
     "a": "8",
     "norm": "num",
     "w": 4,
     "ask": "Who has just received a message, and what does it do with it?"
    }
   ],
   [
    "local server to root server: question",
    {
     "a": "2",
     "norm": "num",
     "w": 4,
     "ask": "Who has just received a message, and what does it do with it?"
    }
   ],
   [
    "local server to the server of besttoys.com: question",
    {
     "a": "6",
     "norm": "num",
     "w": 4,
     "ask": "Who has just received a message, and what does it do with it?"
    }
   ],
   [
    "com server to local server: \"ask the server of besttoys.com\"",
    {
     "a": "5",
     "norm": "num",
     "w": 4,
     "ask": "Who has just received a message, and what does it do with it?"
    }
   ]
  ],
  "chain": false
 },
 "steps": [
  "1: the laptop asks its local server. 8: the local server tells the laptop.",
  "Iterative: the local server makes a trip to each server itself, question and reply.",
  "Root: 2 and 3. com: 4 and 5. The server of besttoys.com: 6 and 7."
 ],
 "why": "Out and back three times, always from the local server."
},
{
 "id": "B-rev-one-click-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p>Read the UDP header of the answer.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Source port"
    },
    {
     "a": "53",
     "norm": "num",
     "w": 8,
     "ask": "0035: 3 × 16 + 5"
    }
   ],
   [
    {
     "head": "Destination port"
    },
    {
     "a": "50080",
     "norm": "num",
     "w": 8,
     "ask": "C3A0: 12 × 4096 + 3 × 256 + 10 × 16"
    }
   ],
   [
    {
     "head": "Length of the data in bytes"
    },
    {
     "a": "76",
     "norm": "num",
     "w": 8,
     "slips": {
      "84": {
       "why": "That is the total length, header included. Take 8 off.",
       "tag": "udp-length"
      },
      "92": {
       "why": "The 8 bytes of header are already inside the 84.",
       "tag": "udp-length"
      }
     },
     "ask": "0054 is the total length."
    }
   ],
   [
    {
     "head": "Direction"
    },
    {
     "a": "server to client",
     "sel": [
      "client to server",
      "server to client"
     ],
     "ask": "On which side is the well-known port?"
    }
   ]
  ]
 },
 "steps": [
  "0035 = 3 × 16 + 5 = 53, the port of DNS.",
  "C3A0 = 12 × 4096 + 3 × 256 + 10 × 16 + 0 = 50,080.",
  "0054 = 5 × 16 + 4 = 84 bytes, so 84 − 8 = 76 bytes of data.",
  "The well-known port is the source: a server answers a client."
 ],
 "why": "In an answer the two ports have changed places."
},
{
 "id": "B-rev-one-click-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p>Fill in the numbers of the TCP segments. The request travels in a segment of its own after the handshake, and the first ACK of the server comes with its first 500 bytes.</p>",
 "a": {
  "head": [
   "Segment",
   "Sequence number",
   "Acknowledgment number"
  ],
  "rows": [
   [
    "SYN, from the laptop",
    {
     "a": "1200",
     "norm": "num",
     "w": 8
    },
    "none"
   ],
   [
    "SYN + ACK, from the server",
    {
     "a": "41000",
     "norm": "num",
     "w": 8
    },
    {
     "a": "1201",
     "norm": "num",
     "w": 8,
     "slips": {
      "1200": {
       "why": "The SYN used up 1200, so 1201 is expected.",
       "tag": "ack-next"
      }
     }
    }
   ],
   [
    "ACK, from the laptop",
    {
     "a": "1201",
     "norm": "num",
     "w": 8
    },
    {
     "a": "41001",
     "norm": "num",
     "w": 8,
     "slips": {
      "41000": {
       "why": "The SYN of the server used up 41,000.",
       "tag": "ack-next"
      }
     }
    }
   ],
   [
    "Request, 300 bytes",
    {
     "a": "1201",
     "norm": "num",
     "w": 8,
     "slips": {
      "1202": {
       "why": "The bare ACK used up no number.",
       "tag": "ack-uses-none"
      }
     },
     "ask": "Did the ACK carry data?"
    },
    {
     "a": "41001",
     "norm": "num",
     "w": 8
    }
   ],
   [
    "First 500 bytes of the page",
    {
     "a": "41001",
     "norm": "num",
     "w": 8
    },
    {
     "a": "1501",
     "norm": "num",
     "w": 8,
     "slips": {
      "1500": {
       "why": "An ACK names the next byte expected, not the last one received.",
       "tag": "ack-next"
      }
     },
     "ask": "Which byte comes after the 300 bytes of the request?"
    }
   ],
   [
    "Third 500 bytes of the page",
    {
     "a": "42001",
     "norm": "num",
     "w": 8,
     "slips": {
      "42000": {
       "why": "The second segment ends with byte 42,000. The third starts one later.",
       "tag": "off-by-one"
      }
     }
    },
    {
     "a": "1501",
     "norm": "num",
     "w": 8
    }
   ],
   [
    "ACK for the whole page",
    {
     "a": "1501",
     "norm": "num",
     "w": 8
    },
    {
     "a": "42501",
     "norm": "num",
     "w": 8,
     "slips": {
      "42500": {
       "why": "An ACK names the next byte expected, not the last one received.",
       "tag": "ack-next"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "The SYNs use up 1200 and 41,000, so data starts at 1201 and 41,001.",
  "Request: bytes 1201 to 1500. The server expects 1501.",
  "Page: 41,001 to 41,500, 41,501 to 42,000, 42,001 to 42,500.",
  "The laptop expects 42,501."
 ],
 "why": "First byte of the segment, next byte expected from the other side."
},
{
 "id": "B-rev-one-click-4",
 "part": "d",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p>How many TCP connections are needed for the page and its pictures?</p>",
 "a": {
  "head": [
   "Version",
   "Default kind of connection",
   "Connections"
  ],
  "rows": [
   [
    "HTTP/1.0",
    {
     "a": "nonpersistent",
     "sel": [
      "nonpersistent",
      "persistent"
     ]
    },
    {
     "a": "4",
     "norm": "num",
     "w": 4,
     "slips": {
      "3": {
       "why": "The page itself is an object too.",
       "tag": "forgot-the-page"
      }
     }
    }
   ],
   [
    "HTTP/1.1",
    {
     "a": "persistent",
     "sel": [
      "nonpersistent",
      "persistent"
     ]
    },
    {
     "a": "1",
     "norm": "num",
     "w": 4
    }
   ]
  ],
  "chain": false
 },
 "steps": [
  "Objects: 1 page + 3 pictures = 4.",
  "HTTP/1.0 closes after each response: 4 connections.",
  "HTTP/1.1 keeps the connection open: 1."
 ],
 "why": "The version decides, not the size of the page."
}
);
