QB.push(
{
 "prompt": "<p>The root and the number of hops from it.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Root (name of the switch)"
    },
    {
     "a": [
      "S4",
      "9",
      "ID 9"
     ],
     "w": 5,
     "slips": {
      "S1": {
       "why": "The name is not the ID. S1 has ID 64, the largest.",
       "tag": "root-by-name"
      },
      "S2": {
       "why": "11 is small, but 9 is smaller.",
       "tag": "root-largest"
      }
     }
    }
   ],
   [
    {
     "head": "Hops to S1"
    },
    {
     "a": "2",
     "norm": "num",
     "w": 4
    }
   ],
   [
    {
     "head": "Hops to S2"
    },
    {
     "a": "1",
     "norm": "num",
     "w": 4
    }
   ],
   [
    {
     "head": "Hops to S3"
    },
    {
     "a": "1",
     "norm": "num",
     "w": 4
    }
   ],
   [
    {
     "head": "Hops to S5"
    },
    {
     "a": "2",
     "norm": "num",
     "w": 4
    }
   ],
   [
    {
     "head": "Hops to S6"
    },
    {
     "a": "1",
     "norm": "num",
     "w": 4
    }
   ]
  ]
 },
 "steps": [
  "Smallest ID: S4 with 9.",
  "S4 has cables to S2, S3 and S6: one hop each.",
  "S1 is behind S2 or S3, and S5 is behind S3 or S6: two hops each."
 ],
 "why": "Draw the network with S4 at the top.",
 "id": "B-ch6-tree-1-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Through which neighbor do the two far switches reach the root?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "S1 goes through switch"
    },
    {
     "a": "S2",
     "w": 5,
     "slips": {
      "S3": {
       "why": "S3 is as short, but its ID is 35. S2 has 11.",
       "tag": "tie-rule"
      },
      "S5": {
       "why": "S5 is itself two hops away.",
       "tag": "not-shortest"
      }
     }
    }
   ],
   [
    {
     "head": "S5 goes through switch"
    },
    {
     "a": "S6",
     "w": 5,
     "slips": {
      "S3": {
       "why": "S3 is as short, but its ID is 35. S6 has 22.",
       "tag": "tie-rule"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "S1: through S2 (ID 11) or S3 (ID 35). Take S2.",
  "S5: through S3 (ID 35) or S6 (ID 22). Take S6."
 ],
 "why": "Equal hops: the smaller ID wins.",
 "id": "B-ch6-tree-1-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Which cables are blocked? Give them with commas, for example S8-S9, the smaller number first.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Cables in the tree"
    },
    {
     "a": "5",
     "norm": "num",
     "w": 4,
     "slips": {
      "6": {
       "why": "Six switches need five cables. A sixth closes a loop.",
       "tag": "tree-count"
      },
      "8": {
       "why": "That is every cable. The tree leaves some out.",
       "tag": "tree-count"
      }
     }
    }
   ],
   [
    {
     "head": "Blocked cables"
    },
    {
     "a": "S1-S3,S1-S5,S3-S5",
     "norm": "set",
     "w": 22,
     "slips": {
      "S1-S3,S1-S5": {
       "why": "One loop is still open. The tree keeps 5 of the 8 cables, so 3 are blocked.",
       "tag": "which-port-blocks"
      },
      "S1-S3,S3-S5": {
       "why": "One loop is still open. The tree keeps 5 of the 8 cables, so 3 are blocked.",
       "tag": "which-port-blocks"
      },
      "S1-S5,S3-S5": {
       "why": "One loop is still open. The tree keeps 5 of the 8 cables, so 3 are blocked.",
       "tag": "which-port-blocks"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "The tree: S4-S2, S4-S3, S4-S6, S2-S1, S6-S5. Six switches, five cables.",
  "8 − 5 = 3 cables are left.",
  "They are S1-S3, S1-S5 and S3-S5."
 ],
 "why": "Cables minus switches plus one: 8 − 6 + 1 = 3.",
 "id": "B-ch6-tree-1-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>The cable S4-S2 breaks. What changes?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "S1 now reaches the root through switch"
    },
    {
     "a": "S3",
     "w": 5,
     "slips": {
      "S5": {
       "why": "S5 is two hops from the root. S3 is only one.",
       "tag": "longer-way"
      },
      "S2": {
       "why": "S2 has just lost its own cable to the root.",
       "tag": "old-path"
      }
     }
    }
   ],
   [
    {
     "head": "S2 now reaches the root through switch"
    },
    {
     "a": "S1",
     "w": 5
    }
   ],
   [
    {
     "head": "Hops from the root to S2"
    },
    {
     "a": "3",
     "norm": "num",
     "w": 4,
     "slips": {
      "1": {
       "why": "That cable is broken. Count along the new way.",
       "tag": "old-path"
      },
      "2": {
       "why": "S2 hangs behind S1 now, and S1 is itself two hops away.",
       "tag": "hop-count"
      }
     }
    }
   ],
   [
    {
     "head": "Blocked cables now"
    },
    {
     "a": "S1-S5,S3-S5",
     "norm": "set",
     "w": 16,
     "slips": {
      "S1-S3,S1-S5,S3-S5": {
       "why": "S1-S3 carries S1 now. It had to be opened.",
       "tag": "old-path"
      },
      "S1-S5": {
       "why": "S3-S5 would still close the loop S3, S4, S6, S5.",
       "tag": "which-port-blocks"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "S2 has only the cable to S1 left. S1 must find another way: S3 or S5. S3 is one hop from the root, so S1 is at two hops through S3.",
  "S2 is then at three hops, through S1.",
  "The tree: S4-S3, S4-S6, S3-S1, S1-S2, S6-S5. Left over: S1-S5 and S3-S5."
 ],
 "why": "A blocked cable, S1-S3, has taken over.",
 "id": "B-ch6-tree-1-4",
 "part": "d",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
