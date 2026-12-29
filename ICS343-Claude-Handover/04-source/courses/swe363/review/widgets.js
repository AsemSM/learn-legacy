/* SWE 363 Exam-eve review. Styles for the dense review screens and three live web-live panels, each where one run
   settles a trap: conversions (rows), array methods (rows), and route matching with request data (server). */
var rv_WL=K.use('web-live');

if(!document.getElementById('rv-css')){var rv_st=document.createElement('style');rv_st.id='rv-css';rv_st.textContent=[
'.rv-traps{margin:10px 0 0}',
'.rv-tab{font-size:14px;line-height:1.4}',
'.rv-tab td,.rv-tab th{padding:5px 8px;vertical-align:top}',
'.rv-tab code{font-size:12.5px}',
'.rv-errata code{overflow-wrap:anywhere}',
'.rv-tab2{margin-top:12px}',
'.rv-read td:first-child,.rv-read code{white-space:nowrap}',
'.rv-mods td:first-child code{white-space:nowrap}',
'.rv-errata{font-size:13.5px}',
'.rv-errata td{padding:4px 7px}',
'.rv-pre{margin:0;font-size:13px}',
'.rv-cap{margin:8px 0 0;font-size:14px}'
].join('');document.head.appendChild(rv_st)}

function rv_L(){return [].slice.call(arguments).join('\n')}
var rv_ROUTES=rv_L(
'const express = require("express");',
'const app = express();',
'const items = [{ id: 7, name: "Lamp" }];',
'',
'app.get("/hello", function(req, res) {',
'   res.send("Hello, " + req.query.name + "!");',
'});',
'',
'app.get("/items/:id", function(req, res) {',
'   const item = items.find(i => i.id === req.params.id);',
'   if (!item) return res.sendStatus(404);',
'   res.json(item);',
'});',
'',
'app.listen(3000);');

Object.assign(AFTER,{
 rv_convert:function(){rv_WL.panel('rv-convert',{mode:'js',files:{'script.js':''},
   rows:['"3" + 5 * 2','1 + 2 + "3"','"5" - 2','3 == "3"','3 === "3"','"2" < "12"','null == 0','0 || "none"','0 && "none"','"false" ? "yes" : "no"']})},
 rv_arrays:function(){rv_WL.panel('rv-arrays',{mode:'js',files:{'script.js':''},
   rows:['[90, 4, 21, 34].sort()','[90, 4, 21, 34].sort((a, b) => a - b)','[2, 4, 6].push(8)','[2, 4, 6].pop()','[2, 4, 6, 8, 10].splice(0, 2)','[1, 2].map(x => { x * 2 })','[5, 12, 8].find(x => x > 20)','[5, 12, 8].filter(x => x > 6)']})},
 rv_routes:function(){var p=rv_WL.panel('rv-routes',{mode:'server',files:{'server.js':rv_ROUTES},
   requests:['GET /hello?name=Bob','GET /Hello?Name=Bob','POST /hello','GET /hello/?name=Li','GET /items/7','GET /item/7']});if(p&&p.mark)p.mark([10])}
});
