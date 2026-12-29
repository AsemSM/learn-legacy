/* net-addr: IPv4 address blocks. engine.js defines NAE (pure engine), figures.js defines NAF (figures). API and one
   example per figure: README.md. CSS classes start with net-addr-. No globals, no question kinds. */
API={};
Object.keys(NAE).forEach(function(k){API[k]=NAE[k]});
Object.keys(NAF).forEach(function(k){API[k]=NAF[k]});
