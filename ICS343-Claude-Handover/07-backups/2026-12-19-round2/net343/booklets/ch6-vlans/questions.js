QB.push(
{
 "prompt": "<p>A station on X port 1 sends a broadcast. Follow it.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Leaves X by ports"
    },
    {
     "a": [
      "2,6",
      "2,trunk"
     ],
     "norm": "set",
     "w": 8,
     "slips": {
      "2": {
       "why": "VLAN 1 has members on the other switch too. The trunk carries the frame there.",
       "tag": "trunk-forgotten"
      },
      "2,3,4,5,6": {
       "why": "Ports 3, 4 and 5 are in other VLANs.",
       "tag": "vlan-ignored"
      }
     }
    }
   ],
   [
    {
     "head": "Tag on the trunk"
    },
    {
     "a": "VLAN 1",
     "sel": [
      "VLAN 1",
      "VLAN 2",
      "VLAN 3",
      "no tag"
     ]
    }
   ],
   [
    {
     "head": "Leaves Y by ports"
    },
    {
     "a": "2,5",
     "norm": "set",
     "w": 8
    }
   ]
  ]
 },
 "steps": [
  "X: the other VLAN 1 port is 2, and port 6 is the trunk.",
  "On the trunk the frame is tagged VLAN 1.",
  "Y reads the tag and sends it out of its VLAN 1 ports: 2 and 5."
 ],
 "why": "The tag replaces what the port told before.",
 "id": "B-ch6-vlans-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>A station on Y port 3 sends a broadcast.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Leaves Y by ports"
    },
    {
     "a": [
      "4,6",
      "4,trunk"
     ],
     "norm": "set",
     "w": 8,
     "slips": {
      "4": {
       "why": "VLAN 3 has a member on switch X too. The trunk, port 6, carries the frame there.",
       "tag": "trunk-forgotten"
      }
     }
    }
   ],
   [
    {
     "head": "Leaves X by ports"
    },
    {
     "a": "4",
     "norm": "set",
     "w": 8
    }
   ],
   [
    {
     "head": "Stations that receive it"
    },
    {
     "a": "2",
     "norm": "num",
     "w": 4,
     "slips": {
      "3": {
       "why": "The sender does not count. Two other stations are in VLAN 3.",
       "tag": "count-sender"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "Y port 3 is VLAN 3. The other VLAN 3 port is 4, and 6 is the trunk.",
  "X sends it out of port 4, its only VLAN 3 port.",
  "Two stations receive it: Y port 4 and X port 4."
 ],
 "why": "Same method, other VLAN.",
 "id": "B-ch6-vlans-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>The whole network.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Broadcast domains"
    },
    {
     "a": "3",
     "norm": "num",
     "w": 4,
     "slips": {
      "1": {
       "why": "That is the network without VLANs.",
       "tag": "vlan-ignored"
      },
      "6": {
       "why": "A VLAN that covers both switches is one domain, not two.",
       "tag": "vlan-per-switch"
      }
     }
    }
   ],
   [
    {
     "head": "Stations in VLAN 2"
    },
    {
     "a": "3",
     "norm": "num",
     "w": 4
    }
   ],
   [
    {
     "head": "Can X port 1 send a frame to X port 3?"
    },
    {
     "a": "no, they are in different VLANs",
     "sel": [
      "yes, they are on the same switch",
      "no, they are in different VLANs"
     ]
    }
   ]
  ]
 },
 "steps": [
  "Three VLANs, three broadcast domains, each over both switches.",
  "VLAN 2: X ports 3 and 5, Y port 1.",
  "X port 1 is in VLAN 1 and X port 3 in VLAN 2. Without a router nothing passes."
 ],
 "why": "VLANs, not switches, make the domains.",
 "id": "B-ch6-vlans-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>The user on X port 5 moves to VLAN 1. What has to be done, and what changes?</p>",
 "a": {
  "chain": false,
  "rows": [
   [
    {
     "head": "Work to do"
    },
    {
     "a": "change one entry in the switch",
     "sel": [
      "move one cable",
      "change one entry in the switch",
      "replace the network card"
     ]
    }
   ],
   [
    {
     "head": "Broadcasts of VLAN 2 reach that user"
    },
    {
     "a": "no longer",
     "sel": [
      "still",
      "no longer"
     ]
    }
   ],
   [
    {
     "head": "A broadcast from X port 1 now leaves X by ports"
    },
    {
     "a": [
      "2,5,6",
      "2,5,trunk"
     ],
     "norm": "set",
     "w": 10,
     "slips": {
      "2,5": {
       "why": "VLAN 1 is on switch Y as well. The trunk, port 6, is missing.",
       "tag": "trunk-forgotten"
      },
      "2,6": {
       "why": "Port 5 belongs to VLAN 1 now.",
       "tag": "vlan-ignored"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "Membership is in software: one entry.",
  "The user now hears VLAN 1 and no longer VLAN 2.",
  "VLAN 1 on X: ports 1, 2, 5, and the trunk 6."
 ],
 "why": "The cable stays in port 5.",
 "id": "B-ch6-vlans-4",
 "part": "d",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
