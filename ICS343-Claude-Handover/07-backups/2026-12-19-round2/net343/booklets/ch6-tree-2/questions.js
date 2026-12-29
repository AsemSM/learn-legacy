QB.push(
{
 "prompt": "<p>The cost from the root to everything.</p>",
 "a": {
  "chain": false,
  "rows": [
   [
    {
     "head": "LAN 1"
    },
    {
     "a": "1",
     "norm": "num",
     "w": 3
    }
   ],
   [
    {
     "head": "LAN 2"
    },
    {
     "a": "1",
     "norm": "num",
     "w": 3
    }
   ],
   [
    {
     "head": "S2"
    },
    {
     "a": "1",
     "norm": "num",
     "w": 3,
     "slips": {
      "2": {
       "why": "Coming out of LAN 1 into S2 costs 0.",
       "tag": "lan-cost"
      }
     }
    }
   ],
   [
    {
     "head": "S3"
    },
    {
     "a": "1",
     "norm": "num",
     "w": 3,
     "slips": {
      "2": {
       "why": "Coming out of LAN 2 into S3 costs 0.",
       "tag": "lan-cost"
      }
     }
    }
   ],
   [
    {
     "head": "LAN 3"
    },
    {
     "a": "2",
     "norm": "num",
     "w": 3,
     "slips": {
      "1": {
       "why": "S2 is at cost 1. Going into the next LAN costs 1 more.",
       "tag": "lan-cost"
      }
     }
    }
   ],
   [
    {
     "head": "LAN 4"
    },
    {
     "a": "2",
     "norm": "num",
     "w": 3,
     "slips": {
      "1": {
       "why": "S2 is at cost 1. Going into the next LAN costs 1 more.",
       "tag": "lan-cost"
      }
     }
    }
   ],
   [
    {
     "head": "S4"
    },
    {
     "a": "2",
     "norm": "num",
     "w": 3,
     "slips": {
      "3": {
       "why": "Coming out of a LAN into S4 costs 0.",
       "tag": "lan-cost"
      }
     }
    }
   ],
   [
    {
     "head": "LAN 5"
    },
    {
     "a": "3",
     "norm": "num",
     "w": 3,
     "slips": {
      "2": {
       "why": "S4 is at cost 2. Going into LAN 5 costs 1 more.",
       "tag": "lan-cost"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "S1 reaches LAN 1 and LAN 2 at cost 1.",
  "S2 is on LAN 1 and S3 on LAN 2: cost 1.",
  "LAN 3 and LAN 4 are one LAN further: cost 2.",
  "S4 is on both: cost 2. LAN 5 is behind S4: cost 3."
 ],
 "why": "Only the way into a LAN is counted.",
 "id": "B-ch6-tree-2-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Which switch serves each LAN, and by which LAN does S4 reach the root? S4 takes the LAN with the smaller number if both ways lead through the same switch.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "LAN 3"
    },
    {
     "a": "S2",
     "w": 5
    }
   ],
   [
    {
     "head": "LAN 4"
    },
    {
     "a": "S2",
     "w": 5,
     "slips": {
      "S3": {
       "why": "S3 is as short, but S2 has the smaller ID.",
       "tag": "tie-rule"
      }
     }
    }
   ],
   [
    {
     "head": "LAN 5"
    },
    {
     "a": "S4",
     "w": 5
    }
   ],
   [
    {
     "head": "S4 reaches the root by"
    },
    {
     "a": "LAN 3",
     "sel": [
      "LAN 3",
      "LAN 4",
      "LAN 5"
     ]
    }
   ]
  ]
 },
 "steps": [
  "LAN 3: only S2 is at cost 1 there.",
  "LAN 4: S2 and S3 are both at cost 1. S2 has the smaller ID.",
  "LAN 5: only S4 is there.",
  "S4: LAN 3 and LAN 4 both lead to S2. Take LAN 3."
 ],
 "why": "One serving switch per LAN, one way up per switch.",
 "id": "B-ch6-tree-2-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Which ports block? Write them as switch and port, for example S9-1, with commas.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Blocking ports"
    },
    {
     "a": "S3-2,S4-2",
     "norm": "set",
     "w": 14,
     "slips": {
      "S3-2": {
       "why": "One loop is still open: S4 is on LAN 3 and on LAN 4.",
       "tag": "which-port-blocks"
      },
      "S4-2": {
       "why": "S3 is on LAN 4 too, and it reaches the root by LAN 2. That loop is still open.",
       "tag": "which-port-blocks"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "S3 port 2 leads to LAN 4, which S2 already serves. It blocks.",
  "S4 port 2 leads to LAN 4 as well, and S4 goes up by LAN 3. It blocks.",
  "9 things to join need 8 cables. There are 10 ports, so 2 block."
 ],
 "why": "10 ports, 4 switches and 5 LANs: 10 − 8 = 2 blocked.",
 "id": "B-ch6-tree-2-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
