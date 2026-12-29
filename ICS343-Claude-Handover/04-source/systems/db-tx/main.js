/* db-tx: chapter 9 rules (TXE) and figures (TXF). Uses the kit of db-kit, which must be listed before it in course.json. */
API={};
Object.keys(TXE).forEach(function(k){API[k]=TXE[k]});
/* four names are both a rule and a figure: called with an element (or its id) they draw, with data they compute */
Object.keys(TXF).forEach(function(k){var e=TXE[k],f=TXF[k];API[k]=typeof e==='function'?function(a){return a&&(a.nodeType||typeof a==='string')?f.apply(null,arguments):e.apply(null,arguments)}:f});
