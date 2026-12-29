/* db-kit: chapter 6 rules (DBE) and figures (DBF) for db321. Packed by tools/build.py inside U1.system('db-kit', ...).
   README.md documents the API. It registers no answer kind. */
API={};
Object.keys(DBE).forEach(function(k){API[k]=DBE[k]});
Object.keys(DBF).forEach(function(k){API[k]=DBF[k]});
API.sql=function(a,b){return a&&(a.nodeType||typeof a==='string')?DBF.sql(a,b):DBE.sql(a,b)};
