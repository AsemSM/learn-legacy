QB.push(
{
 "prompt": "<p>Fill in the table. Choose “none” where CSMA/CD is not used.</p>",
 "a": {
  "head": [
   "Generation",
   "512 bits last (μs)",
   "Longest with CSMA/CD"
  ],
  "rows": [
   [
    "Standard",
    {
     "a": "51.2",
     "norm": "num",
     "w": 7
    },
    "2500 m"
   ],
   [
    "Fast",
    {
     "a": "5.12",
     "norm": "num",
     "w": 7
    },
    {
     "a": "250 m",
     "sel": [
      "25 m",
      "250 m",
      "25,000 m",
      "none"
     ]
    }
   ],
   [
    "Gigabit",
    {
     "a": "0.512",
     "norm": "num",
     "w": 7
    },
    {
     "a": "25 m",
     "sel": [
      "25 m",
      "250 m",
      "2500 m",
      "none"
     ]
    }
   ],
   [
    "10 Gigabit",
    {
     "a": "0.0512",
     "norm": "num",
     "w": 8
    },
    {
     "a": "none",
     "sel": [
      "2.5 m",
      "25 m",
      "250 m",
      "none"
     ],
     "slips": {
      "2.5 m": {
       "why": "The rule would give 2.5 m, but 10 Gigabit Ethernet is full duplex only, so the rule no longer applies.",
       "tag": "full-duplex-only"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "512 / 10 = 51.2 μs, and every step in speed divides by ten.",
  "The length shrinks with the time: 250 m, then 25 m.",
  "10 Gigabit Ethernet works only in full duplex, so there is no CSMA/CD and no such limit."
 ],
 "why": "Time and length shrink together until sharing is given up.",
 "id": "B-ch4-generations-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Name the code that replaced Manchester, and the standard.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "100Base-TX"
    },
    {
     "a": "4B/5B + MLT-3",
     "sel": [
      "Manchester",
      "4B/5B + NRZ-I",
      "4B/5B + MLT-3",
      "8B/10B + NRZ"
     ]
    }
   ],
   [
    {
     "head": "100Base-FX"
    },
    {
     "a": "4B/5B + NRZ-I",
     "sel": [
      "Manchester",
      "4B/5B + NRZ-I",
      "4B/5B + MLT-3",
      "8B/10B + NRZ"
     ]
    }
   ],
   [
    {
     "head": "1000Base-SX"
    },
    {
     "a": "8B/10B + NRZ",
     "sel": [
      "Manchester",
      "4B/5B + NRZ-I",
      "4B/5B + MLT-3",
      "8B/10B + NRZ"
     ]
    }
   ],
   [
    {
     "head": "Gigabit Ethernet is standard"
    },
    {
     "a": "802.3z",
     "sel": [
      "802.3z",
      "802.3ae",
      "802.5"
     ]
    }
   ],
   [
    {
     "head": "10 Gigabit Ethernet is standard"
    },
    {
     "a": "802.3ae",
     "sel": [
      "802.3z",
      "802.3ae",
      "802.5"
     ]
    }
   ]
  ],
  "chain": false
 },
 "steps": [
  "Fast Ethernet sends 5 bits for 4, then MLT-3 on copper or NRZ-I on fiber.",
  "Gigabit fiber sends 10 bits for 8, then NRZ.",
  "802.3z is gigabit and 802.3ae is 10 gigabit. 802.5 was Token Ring."
 ],
 "why": "Manchester costs twice the signal rate, which no faster cable could afford.",
 "id": "B-ch4-generations-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Signal rates: how many signal elements or bits per second go on the line?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "100 Mbps in Manchester, two signal elements per bit (Mbaud)"
    },
    {
     "a": "200",
     "norm": "num",
     "w": 7,
     "slips": {
      "100": {
       "why": "That is one signal element per bit. Manchester has one before and one after the middle of every bit.",
       "tag": "signal-elements"
      }
     }
    }
   ],
   [
    {
     "head": "100 Mbps after 4B/5B (Mbps)"
    },
    {
     "a": "125",
     "norm": "num",
     "w": 7,
     "slips": {
      "80": {
       "why": "The code adds bits: 5 for every 4.",
       "tag": "4b5b-direction"
      }
     }
    }
   ],
   [
    {
     "head": "1000 Mbps after 8B/10B (Mbps)"
    },
    {
     "a": "1250",
     "norm": "num",
     "w": 7,
     "slips": {
      "800": {
       "why": "The code adds bits: 10 for every 8.",
       "tag": "4b5b-direction"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "Manchester needs two signal elements per bit: 2 × 100 = 200 Mbaud.",
  "4B/5B: 100 × 5/4 = 125 Mbps.",
  "8B/10B: 1000 × 10/8 = 1250 Mbps."
 ],
 "why": "Block codes cost 25%, Manchester costs 100%.",
 "id": "B-ch4-generations-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
