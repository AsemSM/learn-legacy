QB.push(
{
 "prompt": "<p>Follow the frame round by round. In each round both switches forward what they received.</p>",
 "a": {
  "head": [
   "Round",
   "Copies now on",
   "How many",
   "Both tables say F is at port"
  ],
  "rows": [
   [
    "1",
    {
     "a": "LAN 1",
     "sel": [
      "LAN 1",
      "LAN 2"
     ]
    },
    {
     "a": "2",
     "norm": "num",
     "w": 4,
     "slips": {
      "1": {
       "why": "Both switches flood, because neither knows B.",
       "tag": "loop-copies"
      }
     }
    },
    {
     "a": "2",
     "norm": "num",
     "w": 4
    }
   ],
   [
    "2",
    {
     "a": "LAN 2",
     "sel": [
      "LAN 1",
      "LAN 2"
     ]
    },
    {
     "a": "2",
     "norm": "num",
     "w": 4,
     "slips": {
      "4": {
       "why": "Each switch receives only the copy of the other one, and sends it once.",
       "tag": "loop-copies"
      }
     }
    },
    {
     "a": "1",
     "norm": "num",
     "w": 4,
     "slips": {
      "2": {
       "why": "This copy came in from LAN 1, on port 1, still with the source F.",
       "tag": "stale-entry"
      }
     }
    }
   ],
   [
    "3",
    {
     "a": "LAN 1",
     "sel": [
      "LAN 1",
      "LAN 2"
     ]
    },
    {
     "a": "2",
     "norm": "num",
     "w": 4
    },
    {
     "a": "2",
     "norm": "num",
     "w": 4
    }
   ]
  ]
 },
 "steps": [
  "Round 1: both switches hear F on port 2, note F at 2, and flood to LAN 1: two copies.",
  "Round 2: each hears the copy of the other on port 1. F now seems to be at port 1. Both send to LAN 2: two copies.",
  "Round 3: back to LAN 1, and F is at port 2 again."
 ],
 "why": "Two copies for ever, and a table that keeps changing its mind.",
 "id": "B-ch6-loop-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>What would end it?</p>",
 "a": {
  "chain": false,
  "rows": [
   [
    {
     "head": "B answers, so that both tables know B. New frames to B are then"
    },
    {
     "a": "forwarded, no longer flooded",
     "sel": [
      "flooded as before",
      "forwarded, no longer flooded"
     ]
    }
   ],
   [
    {
     "head": "Does that stop a later broadcast from circling?"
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
     "head": "Does blocking one port of one switch stop it?"
    },
    {
     "a": "yes",
     "sel": [
      "yes",
      "no"
     ]
    }
   ]
  ]
 },
 "steps": [
  "A known destination is not flooded, so ordinary frames behave.",
  "A broadcast is always flooded, so it would still circle.",
  "Only removing one of the two paths ends the loop. Blocking a port does that and keeps the cable."
 ],
 "why": "Learning hides the loop. The spanning tree removes it.",
 "id": "B-ch6-loop-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
