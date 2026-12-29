QB.push(
{
 "prompt": "<p>Give the addresses of the frame on each of the four cables. Write only the ending of a link-layer address.</p>",
 "a": {
  "head": [
   "Cable",
   "Link-layer to",
   "Link-layer from"
  ],
  "rows": [
   [
    "H to X",
    {
     "a": "71",
     "w": 5,
     "slips": {
      "50": {
       "why": "S is on another network. The frame goes to the router first.",
       "tag": "mac-end-to-end"
      }
     }
    },
    {
     "a": "20",
     "w": 5
    }
   ],
   [
    "X to R",
    {
     "a": "71",
     "w": 5
    },
    {
     "a": "20",
     "w": 5,
     "ask": "Does a switch change anything in the frame?"
    }
   ],
   [
    "R to Y",
    {
     "a": "50",
     "w": 5
    },
    {
     "a": "91",
     "w": 5,
     "slips": {
      "71": {
       "why": "The packet leaves by the other interface of the router.",
       "tag": "router-interface"
      },
      "20": {
       "why": "The router writes its own address as the source.",
       "tag": "mac-end-to-end"
      }
     }
    }
   ],
   [
    "Y to S",
    {
     "a": "50",
     "w": 5
    },
    {
     "a": "91",
     "w": 5
    }
   ]
  ]
 },
 "steps": [
  "H and S are in different networks, so H sends the frame to the router: to 71, from 20.",
  "Switch X changes nothing.",
  "R writes a new frame: to 50, from 91.",
  "Switch Y changes nothing."
 ],
 "why": "Two frames on four cables: only the router makes a new one.",
 "id": "B-ch6-router-trip-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Which boxes do these things?</p>",
 "a": {
  "chain": false,
  "head": [
   "",
   "Switch",
   "Router"
  ],
  "rows": [
   [
    {
     "head": "Looks up a link-layer address in a switching table"
    },
    {
     "a": "yes",
     "sel": [
      "yes",
      "no"
     ]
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
     "head": "Chooses by the IP address"
    },
    {
     "a": "no",
     "sel": [
      "yes",
      "no"
     ]
    },
    {
     "a": "yes",
     "sel": [
      "yes",
      "no"
     ]
    }
   ],
   [
    {
     "head": "Changes the source IP address"
    },
    {
     "a": "no",
     "sel": [
      "yes",
      "no"
     ]
    },
    {
     "a": "no",
     "sel": [
      "yes",
      "no"
     ],
     "slips": {
      "yes": {
       "why": "The router changes link-layer addresses. The IP addresses stay.",
       "tag": "ip-changes-per-hop"
      }
     }
    }
   ],
   [
    {
     "head": "Passes a link-layer broadcast on"
    },
    {
     "a": "yes",
     "sel": [
      "yes",
      "no"
     ]
    },
    {
     "a": "no",
     "sel": [
      "yes",
      "no"
     ]
    }
   ]
  ]
 },
 "steps": [
  "The switch works with link-layer addresses and its table.",
  "The router chooses by the IP address.",
  "Neither changes the IP addresses of the packet.",
  "A broadcast passes a switch and ends at a router."
 ],
 "why": "Layer 2 against layer 3.",
 "id": "B-ch6-router-trip-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
