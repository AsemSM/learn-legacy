QB.push(
{
 "prompt": "<p>H prepares the first frame.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Network of H"
    },
    {
     "a": "10.2.3.0",
     "norm": "ip",
     "w": 12
    }
   ],
   [
    {
     "head": "Network of S"
    },
    {
     "a": "10.2.8.0",
     "norm": "ip",
     "w": 12
    }
   ],
   [
    {
     "head": "H asks ARP for the IP address"
    },
    {
     "a": "10.2.3.1",
     "norm": "ip",
     "w": 12,
     "slips": {
      "10.2.8.15": {
       "why": "S is in another network and would never hear the request.",
       "tag": "arp-for-far-host"
      }
     }
    }
   ],
   [
    {
     "head": "The answer (last byte)"
    },
    {
     "a": [
      "01",
      "02:00:00:00:00:01"
     ],
     "norm": "hex",
     "w": 5,
     "slips": {
      "81": {
       "why": "That is the router on the other LAN.",
       "tag": "router-interface"
      }
     }
    }
   ]
  ]
 },
 "steps": [
  "With /24 the first three bytes are the network: 10.2.3.0 and 10.2.8.0.",
  "They differ, so the packet must go through the router.",
  "H asks: who has 10.2.3.1? R answers with 02:00:00:00:00:01."
 ],
 "why": "Another network: ask for the router.",
 "id": "B-ch4-arp-trip-1",
 "part": "a",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Fill in the addresses of both frames that carry the packet.</p>",
 "a": {
  "head": [
   "Frame",
   "Link-layer to",
   "Link-layer from",
   "IP from",
   "IP to"
  ],
  "rows": [
   [
    {
     "head": "on the LAN of H"
    },
    {
     "a": [
      "01",
      "02:00:00:00:00:01"
     ],
     "norm": "hex",
     "w": 5,
     "slips": {
      "15": {
       "why": "The card of S is on another link. This frame ends at the router.",
       "tag": "mac-end-to-end"
      }
     }
    },
    {
     "a": [
      "40",
      "02:00:00:00:00:40"
     ],
     "norm": "hex",
     "w": 5
    },
    {
     "a": "10.2.3.40",
     "norm": "ip",
     "w": 12
    },
    {
     "a": "10.2.8.15",
     "norm": "ip",
     "w": 12,
     "slips": {
      "10.2.3.1": {
       "why": "The packet is for S, not for the router.",
       "tag": "ip-changes-per-hop"
      }
     }
    }
   ],
   [
    {
     "head": "on the LAN of S"
    },
    {
     "a": [
      "15",
      "02:00:00:00:00:15"
     ],
     "norm": "hex",
     "w": 5
    },
    {
     "a": [
      "81",
      "02:00:00:00:00:81"
     ],
     "norm": "hex",
     "w": 5,
     "slips": {
      "40": {
       "why": "The router writes a new frame with its own address as the source.",
       "tag": "mac-end-to-end"
      },
      "01": {
       "why": "On this LAN the router uses its other interface.",
       "tag": "router-interface"
      }
     }
    },
    {
     "a": "10.2.3.40",
     "norm": "ip",
     "w": 12
    },
    {
     "a": "10.2.8.15",
     "norm": "ip",
     "w": 12
    }
   ]
  ]
 },
 "steps": [
  "First frame: to R (01), from H (40). The packet inside is from 10.2.3.40 to 10.2.8.15.",
  "R takes the packet out, asks ARP for 10.2.8.15 and gets 15.",
  "Second frame: to S (15), from R on that LAN (81). The packet is unchanged."
 ],
 "why": "New frame on every link, same packet all the way.",
 "id": "B-ch4-arp-trip-2",
 "part": "b",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
},
{
 "prompt": "<p>Count the ARP messages for this one packet.</p>",
 "a": {
  "rows": [
   [
    {
     "head": "Requests (broadcast)"
    },
    {
     "a": "2",
     "norm": "num",
     "w": 4,
     "slips": {
      "1": {
       "why": "The router must also find the address of S on its own LAN.",
       "tag": "arp-per-link"
      }
     }
    }
   ],
   [
    {
     "head": "Replies (unicast)"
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
  "On the first LAN: H asks for R, R answers.",
  "On the second LAN: R asks for S, S answers.",
  "Two requests and two replies."
 ],
 "why": "One ARP exchange per link.",
 "id": "B-ch4-arp-trip-3",
 "part": "c",
 "kind": "np-grid",
 "ansFrom": "ours",
 "from": "new",
 "src": "Written for this course"
}
);
