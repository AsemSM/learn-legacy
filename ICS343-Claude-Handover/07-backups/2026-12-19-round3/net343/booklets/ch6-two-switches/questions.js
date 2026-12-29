QB.push(
{
 "prompt": "<p>By which ports does each frame leave each switch? Use commas. Write “none” if the switch never sees the frame or sends nothing.</p>",
 "a": {
  "head": [
   "Frame",
   "Switch X",
   "Switch Y"
  ],
  "rows": [
   [
    "1. A to D",
    {
     "a": "2,3",
     "norm": "set",
     "w": 8
    },
    {
     "a": "1,2",
     "norm": "set",
     "w": 8,
     "ask": "On which port did the frame come in from X?"
    }
   ],
   [
    "2. D to A",
    {
     "a": "1",
     "norm": "set",
     "w": 8
    },
    {
     "a": "3",
     "norm": "set",
     "w": 8,
     "slips": {
      "1,3": {
       "why": "A is already known to Y: it learned A from frame 1, at port 3.",
       "tag": "flood-learns-nothing"
      }
     }
    }
   ],
   [
    "3. B to A",
    {
     "a": "1",
     "norm": "set",
     "w": 8,
     "slips": {
      "1,3": {
       "why": "A is in the table of X at port 1.",
       "tag": "flood-when-known"
      }
     }
    },
    {
     "a": "none",
     "w": 8,
     "slips": {
      "1,2": {
       "why": "X sends the frame to port 1 only, so Y never sees it.",
       "tag": "filtering"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "1. X does not know D: out of 2 and 3. Y receives it on port 3 and does not know D either: out of 1 and 2.",
  "2. Y knows A at port 3 (learned from frame 1): out of 3. X knows A at port 1: out of 1.",
  "3. X knows A at port 1: out of 1. The frame never goes to Y."
 ],
 "why": "Each switch decides with its own table.",
 "id": "B-ch6-two-switches-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Both tables after the three frames. Write a port, or “none”.</p>",
 "a": {
  "chain": false,
  "head": [
   "",
   "A",
   "B",
   "C",
   "D"
  ],
  "rows": [
   [
    {
     "head": "Table of X"
    },
    {
     "a": "1",
     "w": 5
    },
    {
     "a": "2",
     "w": 5
    },
    {
     "a": "none",
     "w": 5
    },
    {
     "a": "3",
     "w": 5,
     "slips": {
      "2": {
       "why": "Port 2 of Y. For X, D is behind its own port 3.",
       "tag": "remote-port"
      }
     }
    }
   ],
   [
    {
     "head": "Table of Y"
    },
    {
     "a": "3",
     "w": 5,
     "slips": {
      "1": {
       "why": "Port 1 of X. For Y, A is behind its own port 3.",
       "tag": "remote-port"
      }
     }
    },
    {
     "a": "none",
     "w": 5,
     "slips": {
      "3": {
       "why": "Y never saw the frame of B.",
       "tag": "filtering"
      }
     }
    },
    {
     "a": "none",
     "w": 5
    },
    {
     "a": "2",
     "w": 5
    }
   ]
  ]
 },
 "steps": [
  "X saw senders A (port 1), D (port 3) and B (port 2).",
  "Y saw A (port 3) and D (port 2). It never saw B.",
  "C has not sent anything."
 ],
 "why": "A station behind another switch is entered at the port that leads there.",
 "id": "B-ch6-two-switches-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
