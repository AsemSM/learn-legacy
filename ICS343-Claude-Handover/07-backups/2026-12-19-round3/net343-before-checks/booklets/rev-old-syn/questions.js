QB.push(
{
 "id": "B-rev-old-syn-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p>Fill in Bob's two SYN + ACK segments, and the ACK with which Alice finishes the new connection.</p>",
 "a": {
  "head": [
   "Segment",
   "Sequence number",
   "Acknowledgment number"
  ],
  "rows": [
   [
    "Bob answers the old SYN",
    {
     "a": "8800",
     "norm": "num",
     "w": 7,
     "ask": "Whose number goes into the sequence field?"
    },
    {
     "a": "2501",
     "norm": "num",
     "w": 7,
     "slips": {
      "2500": {
       "why": "The SYN used up 2500, so the next number is expected.",
       "tag": "ack-next"
      },
      "6301": {
       "why": "Bob has not seen the new SYN yet. He answers the old one.",
       "tag": "old-vs-new"
      }
     },
     "ask": "One more than the number in which SYN?"
    }
   ],
   [
    "Bob answers the new SYN",
    {
     "a": "9400",
     "norm": "num",
     "w": 7
    },
    {
     "a": "6301",
     "norm": "num",
     "w": 7,
     "slips": {
      "2501": {
       "why": "That answers the old SYN again.",
       "tag": "old-vs-new"
      },
      "6300": {
       "why": "The SYN used up 6300, so the next number is expected.",
       "tag": "ack-next"
      }
     }
    }
   ],
   [
    "Alice's last ACK",
    {
     "a": "6301",
     "norm": "num",
     "w": 7,
     "slips": {
      "6300": {
       "why": "Her SYN used up 6300.",
       "tag": "ack-next"
      }
     }
    },
    {
     "a": "9401",
     "norm": "num",
     "w": 7,
     "slips": {
      "8801": {
       "why": "That answer was refused. Alice confirms the number of the valid one.",
       "tag": "old-vs-new"
      },
      "9400": {
       "why": "Bob's SYN used up 9400.",
       "tag": "ack-next"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "Old SYN: 2500. Bob sends his own number 8800 and expects 2500 + 1 = 2501.",
  "New SYN: 6300. Bob sends 9400 and expects 6300 + 1 = 6301.",
  "Alice continues with 6301 and expects 9400 + 1 = 9401."
 ],
 "why": "The acknowledgment number always answers the SYN that arrived."
},
{
 "id": "B-rev-old-syn-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p>Alice receives Bob's answer to the old SYN first. What does she see, and what does she do?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Acknowledgment number she expects"
    },
    {
     "a": "6301",
     "norm": "num",
     "w": 7,
     "slips": {
      "2501": {
       "why": "That is what the old answer carries. She has just sent 6300.",
       "tag": "old-vs-new"
      },
      "6300": {
       "why": "The SYN used up 6300.",
       "tag": "ack-next"
      }
     }
    }
   ],
   [
    {
     "head": "Field that tells the two answers apart"
    },
    {
     "a": "acknowledgment number",
     "sel": [
      "source port",
      "acknowledgment number",
      "window size",
      "checksum"
     ],
     "ask": "Which field repeats the number of the SYN that was answered?"
    }
   ],
   [
    {
     "head": "Can she accept the old answer?"
    },
    {
     "a": "no",
     "sel": [
      "yes",
      "no"
     ]
    }
   ],
   [
    {
     "head": "She answers it with the flag"
    },
    {
     "a": "RST",
     "sel": [
      "ACK",
      "FIN",
      "RST",
      "SYN"
     ],
     "ask": "How is a segment refused?"
    }
   ]
  ],
  "chain": false
 },
 "steps": [
  "Her new SYN had 6300, so a valid answer carries 6301.",
  "The old answer carries 2501. The acknowledgment number gives it away.",
  "She refuses it with RST, and Bob drops the half-open connection.",
  "Then Bob answers the new SYN, and the handshake goes on."
 ],
 "why": "New first numbers for every connection make old segments easy to recognize."
}
);
