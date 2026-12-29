QB.push(
{
 "prompt": "<p>For every frame: flood or forward, and the ports it leaves by (with commas). Frame 1 is done: D is not in the table, so the frame goes out of every port but 2.</p>",
 "a": {
  "head": [
   "Frame",
   "Flood or forward",
   "Leaves by ports"
  ],
  "rows": [
   [
    "1. B to D",
    "flood",
    "1, 3, 4, 5"
   ],
   [
    "2. D to B",
    {
     "a": "forward",
     "sel": [
      "flood",
      "forward"
     ]
    },
    {
     "a": "2",
     "norm": "set",
     "w": 10
    }
   ],
   [
    "3. A to E",
    {
     "a": "flood",
     "sel": [
      "flood",
      "forward"
     ]
    },
    {
     "a": "2,3,4,5",
     "norm": "set",
     "w": 10,
     "slips": {
      "5": {
       "why": "E has not sent anything yet, so it is not in the table.",
       "tag": "learn-from-destination"
      },
      "1,2,3,4,5": {
       "why": "A frame never goes back out of the port it came in on.",
       "tag": "flood-includes-ingress"
      }
     }
    }
   ],
   [
    "4. D to A",
    {
     "a": "forward",
     "sel": [
      "flood",
      "forward"
     ]
    },
    {
     "a": "1",
     "norm": "set",
     "w": 10,
     "slips": {
      "1,2,3,5": {
       "why": "A sent frame 3, so the table knows A at port 1.",
       "tag": "learn-from-source"
      }
     }
    }
   ],
   [
    "5. C to all",
    {
     "a": "flood",
     "sel": [
      "flood",
      "forward"
     ]
    },
    {
     "a": "1,2,4,5",
     "norm": "set",
     "w": 10,
     "slips": {
      "1,2,3,4,5": {
       "why": "Not back out of port 3, where it came in.",
       "tag": "flood-includes-ingress"
      }
     }
    }
   ],
   [
    "6. E to C",
    {
     "a": "forward",
     "sel": [
      "flood",
      "forward"
     ]
    },
    {
     "a": "3",
     "norm": "set",
     "w": 10,
     "ask": "Did C ever send anything?",
     "slips": {
      "1,2,3,4": {
       "why": "C sent the broadcast, so the table knows C at port 3.",
       "tag": "learn-from-source"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "1. D is unknown: flood 1, 3, 4, 5. Learn B at 2.",
  "2. B is known: port 2. Learn D at 4.",
  "3. E is unknown: flood 2, 3, 4, 5. Learn A at 1.",
  "4. A is known: port 1.",
  "5. A broadcast always goes to every other port: 1, 2, 4, 5. But C is learned at 3.",
  "6. C is known from its broadcast: port 3. Learn E at 5."
 ],
 "why": "A broadcast teaches its source like any other frame.",
 "id": "B-ch6-be-the-switch-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>The table after frame 4. Write “none” for a station that is not in it.</p>",
 "a": {
  "chain": false,
  "head": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "rows": [
   [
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
     "w": 5,
     "slips": {
      "3": {
       "why": "C has not sent anything before frame 5.",
       "tag": "learn-from-source"
      }
     }
    },
    {
     "a": "4",
     "w": 5
    },
    {
     "a": "none",
     "w": 5,
     "slips": {
      "5": {
       "why": "E was only a destination so far.",
       "tag": "learn-from-destination"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "Senders so far: B, D, A, D.",
  "So the table has A 1, B 2 and D 4.",
  "C and E have not sent anything yet."
 ],
 "why": "Only senders are in the table.",
 "id": "B-ch6-be-the-switch-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>How many of the six frames did station E receive that were not meant for it?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Frames"
    },
    {
     "a": "1",
     "norm": "num",
     "w": 4,
     "slips": {
      "2": {
       "why": "Frame 3 was for E. Only frame 1 was not.",
       "tag": "flood-count"
      },
      "3": {
       "why": "A broadcast is meant for everyone, E too.",
       "tag": "flood-count"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "Frame 1 (B to D) was flooded and reached E.",
  "Frame 3 was for E, and frame 5 was a broadcast, so it was for E as well.",
  "One frame was not."
 ],
 "why": "Flooding is the price of an empty table.",
 "id": "B-ch6-be-the-switch-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
