QB.push(
{
 "prompt": "<p>Count the domains at each step.</p>",
 "a": {
  "chain": false,
  "head": [
   "Step",
   "Collision domains",
   "Broadcast domains"
  ],
  "rows": [
   [
    "1. One hub",
    {
     "a": "1",
     "norm": "num",
     "w": 4,
     "slips": {
      "8": {
       "why": "A hub repeats every signal, so its cables are one domain.",
       "tag": "hub-separates"
      }
     }
    },
    {
     "a": "1",
     "norm": "num",
     "w": 4
    }
   ],
   [
    "2. One switch",
    {
     "a": "8",
     "norm": "num",
     "w": 4
    },
    {
     "a": "1",
     "norm": "num",
     "w": 4,
     "slips": {
      "8": {
       "why": "A switch passes broadcasts on.",
       "tag": "switch-stops-broadcast"
      }
     }
    }
   ],
   [
    "3. Two switches",
    {
     "a": "9",
     "norm": "num",
     "w": 4,
     "slips": {
      "8": {
       "why": "The cable between the switches is a collision domain too.",
       "tag": "counts-links"
      }
     }
    },
    {
     "a": "1",
     "norm": "num",
     "w": 4,
     "slips": {
      "2": {
       "why": "A second switch passes the broadcast on.",
       "tag": "switch-stops-broadcast"
      }
     }
    }
   ],
   [
    "4. With a router",
    {
     "a": "10",
     "norm": "num",
     "w": 4,
     "slips": {
      "9": {
       "why": "The router has two cables now, one to each switch.",
       "tag": "counts-links"
      }
     }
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
  "1. A hub: everything is one collision domain, and one broadcast domain.",
  "2. A switch: 8 cables, 8 collision domains. Broadcasts still reach all.",
  "3. Eight station cables and one between the switches: 9.",
  "4. The router has a cable to each switch: 8 + 2 = 10. It ends the broadcasts: 2."
 ],
 "why": "Switch ports end collisions, routers end broadcasts.",
 "id": "B-ch6-domains-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Now the links of step 2 become full duplex, at 100 Mbps each way. What does a station have for itself?</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Capacity of one station's connection, both ways together (Mbps)"
    },
    {
     "a": "200",
     "norm": "num",
     "w": 6,
     "slips": {
      "100": {
       "why": "100 out and 100 in, at the same time.",
       "tag": "full-duplex-capacity"
      },
      "12.5": {
       "why": "That is the share on a hub. A switch does not share its ports.",
       "tag": "bandwidth-per-segment"
      }
     }
    }
   ],
   [
    {
     "head": "Is CSMA/CD still needed?"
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
     "head": "Share of one station in step 1, on a 100 Mbps hub (Mbps)"
    },
    {
     "a": "12.5",
     "norm": "num",
     "w": 6
    }
   ]
  ]
 },
 "steps": [
  "Full duplex: 100 + 100 = 200 Mbps.",
  "Nothing can collide, so CSMA/CD is not used.",
  "On the hub, 8 stations share 100 Mbps: 12.5 Mbps each."
 ],
 "why": "From 12.5 to 200 Mbps, with the same cables.",
 "id": "B-ch6-domains-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
