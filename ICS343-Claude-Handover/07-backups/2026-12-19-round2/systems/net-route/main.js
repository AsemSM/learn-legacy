/* net-route: routing engine (NRE) and figures (NRF) for ICS 343. Packed by tools/build.py inside U1.system('net-route', ...).
   README.md documents the API. It registers no answer kind: tables to fill are net-practice's np-grid. */
API={};
Object.keys(NRE).forEach(function(k){API[k]=NRE[k]});
Object.keys(NRF).forEach(function(k){API[k]=NRF[k]});
