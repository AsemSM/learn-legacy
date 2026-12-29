/* web-live: what chapters get from K.use('web-live'). Nothing touches the page until a function is called
   (the build also runs this file in Node with a stub DOM). */
API={
  panel:function(host,o){if(typeof host==='string')host=document.getElementById(host);if(!host)return null;return wlPanel(host,o)},
  booklet:function(host,o){if(typeof host==='string')host=document.getElementById(host);if(!host)return null;return wlBooklet(host,o)},
  code:function(host,o){if(typeof host==='string')host=document.getElementById(host);if(!host)return null;wlCss();return wlCodeView(host,o||{})},
  sequence:function(host,o){if(typeof host==='string')host=document.getElementById(host);if(!host)return null;wlCss();return wlSeq(host,o||{})},
  guess:function(host,o){if(typeof host==='string')host=document.getElementById(host);if(!host)return null;return wlGuess(host,o||{})},
  cdn:WL_CDN
};
