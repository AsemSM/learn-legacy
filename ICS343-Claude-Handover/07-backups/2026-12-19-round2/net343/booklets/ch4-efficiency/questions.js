QB.push(
{
 "prompt": "<p>Frames of 1500 bits. Give a with three decimals and the efficiency in percent.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Propagation delay (μs)"
    },
    {
     "a": "7.5",
     "norm": "num",
     "w": 7
    }
   ],
   [
    {
     "head": "Transmission delay (μs)"
    },
    {
     "a": "150",
     "norm": "num",
     "w": 7,
     "slips": {
      "1200": {
       "why": "The frames are 1500 bits, not bytes.",
       "tag": "bits-bytes"
      }
     }
    }
   ],
   [
    {
     "head": "a"
    },
    {
     "a": "0.05",
     "norm": "num",
     "w": 7,
     "tol": 0.0005,
     "slips": {
      "20": {
       "why": "That is upside down. a = propagation / transmission.",
       "tag": "efficiency-a"
      }
     }
    }
   ],
   [
    {
     "head": "Efficiency (%)"
    },
    {
     "a": [
      "75.8",
      "76"
     ],
     "norm": "num",
     "w": 7,
     "tol": 0.3
    }
   ]
  ]
 },
 "steps": [
  "1500 / (2 × 10<sup>8</sup>) = 7.5 μs.",
  "1500 bits / 10 Mbps = 150 μs.",
  "a = 7.5 / 150 = 0.05.",
  "1 / (1 + 6.4 × 0.05) = 1 / 1.32 = 0.758, about 76%."
 ],
 "why": "a = 0.05, efficiency 76%.",
 "id": "B-ch4-efficiency-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>The same cable with the shortest Ethernet frame, 512 bits. Again a with three decimals.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "a"
    },
    {
     "a": [
      "0.146",
      "0.1465"
     ],
     "norm": "num",
     "w": 7,
     "tol": 0.002
    }
   ],
   [
    {
     "head": "Efficiency (%)"
    },
    {
     "a": [
      "51.6",
      "52"
     ],
     "norm": "num",
     "w": 7,
     "tol": 0.5
    }
   ]
  ]
 },
 "steps": [
  "Transmission delay: 512 / 10 = 51.2 μs.",
  "a = 7.5 / 51.2 = 0.146.",
  "1 / (1 + 6.4 × 0.146) = 1 / 1.94 = 0.516, about 52%."
 ],
 "why": "Shorter frames, larger a, lower efficiency.",
 "id": "B-ch4-efficiency-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>How short may a frame be on this cable, so that a collision is always noticed?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Time out and back (μs)"
    },
    {
     "a": "15",
     "norm": "num",
     "w": 7,
     "slips": {
      "7.5": {
       "why": "The news must also come back.",
       "tag": "round-trip-or-one-way"
      }
     }
    }
   ],
   [
    {
     "head": "Shortest frame (bits)"
    },
    {
     "a": "150",
     "norm": "num",
     "w": 7,
     "slips": {
      "75": {
       "why": "That covers one way only. The news must also come back.",
       "tag": "round-trip-or-one-way"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "Out and back: 2 × 7.5 = 15 μs.",
  "At 10 Mbps, 15 μs are 150 bits.",
  "Ethernet asks for 512 anyway, because it plans for the largest network with its equipment."
 ],
 "why": "Shortest frame = rate × round trip.",
 "id": "B-ch4-efficiency-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
