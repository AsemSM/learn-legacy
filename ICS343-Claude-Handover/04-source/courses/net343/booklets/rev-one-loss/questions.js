QB.push(
{
 "id": "B-rev-one-loss-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p><b>Go-Back-N.</b> What does the receiver do with each packet, and which ACK does it send?</p>",
 "a": {
  "head": [
   "Packet",
   "Receiver",
   "ACK"
  ],
  "rows": [
   [
    2,
    {
     "a": "accepted and delivered",
     "sel": [
      "accepted and delivered",
      "dropped",
      "stored"
     ]
    },
    {
     "a": "3",
     "norm": "num",
     "w": 4,
     "slips": {
      "2": {
       "why": "ACK 2 would mean that 2 is still expected. It has just arrived.",
       "tag": "cumulative-ack"
      }
     },
     "ask": "Which packet does the receiver expect next?"
    }
   ],
   [
    3,
    "lost",
    "none"
   ],
   [
    4,
    {
     "a": "dropped",
     "sel": [
      "accepted and delivered",
      "dropped",
      "stored"
     ]
    },
    {
     "a": "3",
     "norm": "num",
     "w": 4,
     "slips": {
      "4": {
       "why": "An ACK here names the packet expected next. That is still 3.",
       "tag": "cumulative-ack"
      },
      "5": {
       "why": "That would confirm packet 3 as well, and it never came.",
       "tag": "cumulative-ack"
      }
     },
     "ask": "Which packet does the receiver expect next?"
    }
   ],
   [
    5,
    {
     "a": "dropped",
     "sel": [
      "accepted and delivered",
      "dropped",
      "stored"
     ]
    },
    {
     "a": "3",
     "norm": "num",
     "w": 4,
     "slips": {
      "5": {
       "why": "An ACK here names the packet expected next. That is still 3.",
       "tag": "cumulative-ack"
      },
      "6": {
       "why": "That would confirm packet 3 as well, and it never came.",
       "tag": "cumulative-ack"
      }
     },
     "ask": "Which packet does the receiver expect next?"
    }
   ],
   [
    6,
    {
     "a": "dropped",
     "sel": [
      "accepted and delivered",
      "dropped",
      "stored"
     ]
    },
    {
     "a": "3",
     "norm": "num",
     "w": 4,
     "slips": {
      "6": {
       "why": "An ACK here names the packet expected next. That is still 3.",
       "tag": "cumulative-ack"
      },
      "7": {
       "why": "That would confirm packet 3 as well, and it never came.",
       "tag": "cumulative-ack"
      }
     },
     "ask": "Which packet does the receiver expect next?"
    }
   ]
  ]
 },
 "steps": [
  "Packet 2 is the expected one: accepted, ACK 3.",
  "Packets 4, 5 and 6 are not packet 3: dropped, and ACK 3 each time."
 ],
 "why": "ACK n: everything before n is here, n comes next."
},
{
 "id": "B-rev-one-loss-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p><b>Selective Repeat.</b> The same packets.</p>",
 "a": {
  "head": [
   "Packet",
   "Receiver",
   "ACK"
  ],
  "rows": [
   [
    2,
    {
     "a": "accepted and delivered",
     "sel": [
      "accepted and delivered",
      "dropped",
      "stored"
     ]
    },
    {
     "a": "2",
     "norm": "num",
     "w": 4,
     "slips": {
      "3": {
       "why": "In Selective Repeat an ACK names the packet that has arrived.",
       "tag": "cumulative-ack"
      }
     },
     "ask": "Which packet has just arrived?"
    }
   ],
   [
    3,
    "lost",
    "none"
   ],
   [
    4,
    {
     "a": "stored",
     "sel": [
      "accepted and delivered",
      "dropped",
      "stored"
     ]
    },
    {
     "a": "4",
     "norm": "num",
     "w": 4,
     "slips": {
      "3": {
       "why": "In Selective Repeat an ACK names the packet that has arrived.",
       "tag": "cumulative-ack"
      }
     },
     "ask": "Which packet has just arrived?"
    }
   ],
   [
    5,
    {
     "a": "stored",
     "sel": [
      "accepted and delivered",
      "dropped",
      "stored"
     ]
    },
    {
     "a": "5",
     "norm": "num",
     "w": 4,
     "slips": {
      "3": {
       "why": "In Selective Repeat an ACK names the packet that has arrived.",
       "tag": "cumulative-ack"
      }
     },
     "ask": "Which packet has just arrived?"
    }
   ],
   [
    6,
    {
     "a": "stored",
     "sel": [
      "accepted and delivered",
      "dropped",
      "stored"
     ]
    },
    {
     "a": "6",
     "norm": "num",
     "w": 4,
     "slips": {
      "3": {
       "why": "In Selective Repeat an ACK names the packet that has arrived.",
       "tag": "cumulative-ack"
      }
     },
     "ask": "Which packet has just arrived?"
    }
   ]
  ]
 },
 "steps": [
  "Packet 2 is delivered at once: ACK 2.",
  "Packets 4, 5 and 6 are stored until 3 comes, and each gets its own ACK: 4, 5, 6."
 ],
 "why": "ACK n: packet n is here."
},
{
 "id": "B-rev-one-loss-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p>Compare the two after the time-out.</p>",
 "a": {
  "head": [
   "",
   "Go-Back-N",
   "Selective Repeat"
  ],
  "rows": [
   [
    {
     "head": "Packets sent again (their numbers)"
    },
    {
     "a": "3, 4, 5, 6",
     "norm": "set",
     "w": 12,
     "slips": {
      "3": {
       "why": "The receiver dropped 4, 5 and 6, so they must go again too.",
       "tag": "gbn-vs-sr"
      },
      "2, 3, 4, 5, 6": {
       "why": "Packet 2 was confirmed. Start at the lost one.",
       "tag": "gbn-from-lost"
      }
     }
    },
    {
     "a": "3",
     "norm": "set",
     "w": 12
    }
   ],
   [
    {
     "head": "Packets sent in all, first time and again"
    },
    {
     "a": "9",
     "norm": "num",
     "w": 4
    },
    {
     "a": "6",
     "norm": "num",
     "w": 4
    }
   ],
   [
    {
     "head": "Most packets waiting in the receiver's buffer"
    },
    {
     "a": "0",
     "norm": "num",
     "w": 4
    },
    {
     "a": "3",
     "norm": "num",
     "w": 4,
     "ask": "Which packets came before packet 3 did?"
    }
   ]
  ]
 },
 "steps": [
  "Go-Back-N repeats 3, 4, 5, 6: 5 + 4 = 9 packets.",
  "Selective Repeat repeats 3: 5 + 1 = 6 packets.",
  "The price: 4, 5 and 6 wait in a buffer of 3 packets."
 ],
 "why": "Less traffic, more memory."
},
{
 "id": "B-rev-one-loss-4",
 "part": "d",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p><b>TCP.</b> Which ACK number follows each segment?</p>",
 "a": {
  "head": [
   "Segment",
   "ACK"
  ],
  "rows": [
   [
    "bytes 2001 to 2200",
    {
     "a": "2201",
     "norm": "num",
     "w": 6,
     "slips": {
      "2200": {
       "why": "An ACK names the next byte expected, not the last one received.",
       "tag": "ack-next"
      }
     }
    }
   ],
   [
    "bytes 2201 to 2400",
    "lost"
   ],
   [
    "bytes 2401 to 2600",
    {
     "a": "2201",
     "norm": "num",
     "w": 6,
     "slips": {
      "2601": {
       "why": "Bytes 2201 to 2400 are missing, so 2601 cannot be promised.",
       "tag": "cumulative-ack"
      }
     },
     "ask": "Which is the first byte that is missing?"
    }
   ],
   [
    "bytes 2601 to 2800",
    {
     "a": "2201",
     "norm": "num",
     "w": 6
    }
   ],
   [
    "bytes 2801 to 3000",
    {
     "a": "2201",
     "norm": "num",
     "w": 6
    }
   ],
   [
    "2201 to 2400, sent again",
    {
     "a": "3001",
     "norm": "num",
     "w": 6,
     "slips": {
      "2401": {
       "why": "The later segments were stored. The stream is complete up to 3000.",
       "tag": "tcp-buffer"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "2001 to 2200 arrives: 2201 is expected.",
  "After the gap every ACK repeats 2201. The segments are stored.",
  "Three repeated ACKs: the sender repeats 2201 to 2400 at once.",
  "Now everything up to 3000 is there: ACK 3001."
 ],
 "why": "The ACK of Go-Back-N with the buffer of Selective Repeat."
}
);
