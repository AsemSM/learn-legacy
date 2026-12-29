/* net-switch: Ethernet frames and addresses, learning switches, VLANs, domains, spanning tree. engine.js = NSE (pure), figures.js = NSF.
   README.md documents the API. Question kinds: none (np-grid for tables, net-stp's 'ports' for building a tree). */
API={engine:NSE};
Object.keys(NSF).forEach(function(k){API[k]=NSF[k]});
