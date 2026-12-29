QB.push(
{
 "id": "B-rev-exam-form-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "src": "Book, Ch. 10, P10-9",
 "prompt": "<p>Encode these three bytes in Base64:</p><p><code>01010111 00001111 11110000</code></p>",
 "a": {
  "head": [
   "Stage",
   "1",
   "2",
   "3",
   "4"
  ],
  "rows": [
   [
    {
     "head": "6 bits"
    },
    {
     "a": "010101",
     "norm": "bin",
     "w": 8
    },
    {
     "a": "110000",
     "norm": "bin",
     "w": 8
    },
    {
     "a": "111111",
     "norm": "bin",
     "w": 8
    },
    {
     "a": "110000",
     "norm": "bin",
     "w": 8
    }
   ],
   [
    {
     "head": "Value"
    },
    {
     "a": "21",
     "norm": "num",
     "w": 5
    },
    {
     "a": "48",
     "norm": "num",
     "w": 5
    },
    {
     "a": "63",
     "norm": "num",
     "w": 5
    },
    {
     "a": "48",
     "norm": "num",
     "w": 5
    }
   ],
   [
    {
     "head": "Character"
    },
    {
     "a": "V",
     "w": 5
    },
    {
     "a": "w",
     "w": 5
    },
    {
     "a": "/",
     "w": 5
    },
    {
     "a": "w",
     "w": 5
    }
   ]
  ]
 },
 "steps": [
  "Groups of six: 010101 110000 111111 110000.",
  "Values: 21, 48, 63, 48.",
  "21 is V. 48 − 26 = 22 is w. 63 is /."
 ],
 "why": "Vw/w."
},
{
 "id": "B-rev-exam-form-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p>A UDP header reads <code>E2 9A 00 45 00 20 00 00</code>. Fill in its meaning.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Source port"
    },
    {
     "a": "58010",
     "norm": "num",
     "w": 8,
     "ask": "14 × 4096 + 2 × 256 + 9 × 16 + 10"
    }
   ],
   [
    {
     "head": "Destination port"
    },
    {
     "a": "69",
     "norm": "num",
     "w": 8,
     "slips": {
      "45": {
       "why": "45 is hexadecimal: 4 × 16 + 5.",
       "tag": "hex-as-decimal"
      }
     }
    }
   ],
   [
    {
     "head": "Total length in bytes"
    },
    {
     "a": "32",
     "norm": "num",
     "w": 8,
     "slips": {
      "20": {
       "why": "20 is hexadecimal: 2 × 16.",
       "tag": "hex-as-decimal"
      }
     }
    }
   ],
   [
    {
     "head": "Data in bytes"
    },
    {
     "a": "24",
     "norm": "num",
     "w": 8
    }
   ],
   [
    {
     "head": "Was a checksum computed?"
    },
    {
     "a": "no",
     "sel": [
      "yes",
      "no"
     ],
     "ask": "What does a checksum field of all zeros say?"
    }
   ]
  ]
 },
 "steps": [
  "E29A = 57,344 + 512 + 144 + 10 = 58,010.",
  "0045 = 4 × 16 + 5 = 69.",
  "0020 = 32 bytes, so 32 − 8 = 24 bytes of data.",
  "All zeros: the checksum was not computed."
 ],
 "why": "Convert two bytes at a time."
},
{
 "id": "B-rev-exam-form-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p>A laptop looks up a name, and every server works <b>recursively</b>. Number the messages from 1 to 8.</p>",
 "a": {
  "head": [
   "Message",
   "Number"
  ],
  "rows": [
   [
    "root server to local server: the address",
    {
     "a": "7",
     "norm": "num",
     "w": 4,
     "ask": "Who has just received a message, and what does it do with it?"
    }
   ],
   [
    "root server to com server: question",
    {
     "a": "3",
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
    "authoritative server to com server: the address",
    {
     "a": "5",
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
    "com server to root server: the address",
    {
     "a": "6",
     "norm": "num",
     "w": 4,
     "ask": "Who has just received a message, and what does it do with it?"
    }
   ],
   [
    "com server to authoritative server: question",
    {
     "a": "4",
     "norm": "num",
     "w": 4,
     "ask": "Who has just received a message, and what does it do with it?"
    }
   ]
  ],
  "chain": false
 },
 "steps": [
  "Down the chain: laptop, local, root, com, authoritative. These are 1 to 4.",
  "Back through the same servers: 5 to 8."
 ],
 "why": "Four questions down, four answers back."
},
{
 "id": "B-rev-exam-form-4",
 "part": "d",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p>Fill in the transport protocol and the well-known port.</p>",
 "a": {
  "head": [
   "Service",
   "Transport",
   "Port"
  ],
  "rows": [
   [
    "HTTP",
    {
     "a": "TCP",
     "sel": [
      "TCP",
      "UDP"
     ]
    },
    {
     "a": "80",
     "norm": "num",
     "w": 5
    }
   ],
   [
    "DNS, a short question",
    {
     "a": "UDP",
     "sel": [
      "TCP",
      "UDP"
     ]
    },
    {
     "a": "53",
     "norm": "num",
     "w": 5
    }
   ],
   [
    "SMTP",
    {
     "a": "TCP",
     "sel": [
      "TCP",
      "UDP"
     ]
    },
    {
     "a": "25",
     "norm": "num",
     "w": 5
    }
   ],
   [
    "FTP, control connection",
    {
     "a": "TCP",
     "sel": [
      "TCP",
      "UDP"
     ]
    },
    {
     "a": "21",
     "norm": "num",
     "w": 5,
     "slips": {
      "20": {
       "why": "20 is used for the data in active mode.",
       "tag": "control-vs-data"
      }
     }
    }
   ]
  ],
  "chain": false
 },
 "steps": [
  "Web pages, mail and files must arrive complete: TCP.",
  "A DNS question is one short message: UDP."
 ],
 "why": "80, 53, 25, 21."
},
{
 "id": "B-rev-exam-form-5",
 "part": "e",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course",
 "prompt": "<p>TCP starts with cwnd = 1 MSS and ssthresh = 8 MSS. After round 5 a time-out occurs. Fill in cwnd as it stands after each round.</p>",
 "a": {
  "head": [
   "After round",
   "cwnd in MSS"
  ],
  "rows": [
   [
    1,
    {
     "a": "2",
     "norm": "num",
     "w": 5,
     "ask": "Double it, but not beyond ssthresh."
    }
   ],
   [
    2,
    {
     "a": "4",
     "norm": "num",
     "w": 5,
     "ask": "Double it, but not beyond ssthresh."
    }
   ],
   [
    3,
    {
     "a": "8",
     "norm": "num",
     "w": 5,
     "ask": "Double it, but not beyond ssthresh."
    }
   ],
   [
    4,
    {
     "a": "9",
     "norm": "num",
     "w": 5,
     "slips": {
      "16": {
       "why": "From ssthresh on, cwnd grows by 1 per round.",
       "tag": "ss-vs-ca"
      }
     },
     "ask": "Is cwnd below ssthresh or not?"
    }
   ],
   [
    5,
    {
     "a": "10",
     "norm": "num",
     "w": 5,
     "ask": "Is cwnd below ssthresh or not?"
    }
   ],
   [
    "5, time-out: new ssthresh",
    {
     "a": "5",
     "norm": "num",
     "w": 5,
     "slips": {
      "10": {
       "why": "That is cwnd. The threshold becomes half of it.",
       "tag": "ssthresh-vs-cwnd"
      }
     }
    }
   ],
   [
    "5, time-out: new cwnd",
    {
     "a": "1",
     "norm": "num",
     "w": 5,
     "slips": {
      "5": {
       "why": "That is the new threshold. cwnd starts again from 1.",
       "tag": "ssthresh-vs-cwnd"
      }
     }
    }
   ],
   [
    6,
    {
     "a": "2",
     "norm": "num",
     "w": 5
    }
   ],
   [
    7,
    {
     "a": "4",
     "norm": "num",
     "w": 5
    }
   ]
  ]
 },
 "steps": [
  "Slow start: 2, 4, 8.",
  "At 8 the threshold is reached: 9, 10.",
  "Time-out: ssthresh = 10 / 2 = 5, cwnd = 1.",
  "Slow start again: 2, 4."
 ],
 "why": "Double, add one, halve the threshold, start again."
}
);
