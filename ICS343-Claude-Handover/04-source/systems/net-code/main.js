/* net-code: error codes (README.md). engine.js defines NCE (pure), figures.js defines NCF (drawings). No question kinds. */
if(typeof document!=='undefined'&&document.head)NCF.css(); /* static worksheets in prompts and steps need the styles too */
API={html:NCF.html,figure:NCF.figure,css:NCF.css};
Object.keys(NCE).forEach(function(k){if(k!=='_')API[k]=NCE[k]});
