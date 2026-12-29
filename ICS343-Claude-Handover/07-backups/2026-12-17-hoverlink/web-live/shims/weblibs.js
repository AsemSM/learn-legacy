/* web-live shim: browser libraries the book imports, inside the frame (serialised like the other shims).
   - react-router-dom 6 / react-router: the real UMD builds (loaded by the frame first); BrowserRouter and
     createBrowserRouter become their memory versions, because pushState is refused in a sandboxed srcdoc frame. The
     current path goes to the deck's address bar (post 'page' with router:true), and the deck can send back/forward.
   - react-bootstrap: the real UMD build; 'react-bootstrap/Button' style imports resolve to the same components.
   - react-router-bootstrap: LinkContainer, written here on top of react-router (same props: to, replace, activeClassName).
   - javascript-time-ago + react-time-ago: the 'round' style in English, the same texts as javascript-time-ago 2.6
     ("just now", "1 minute ago", "in 2 hours", "3 weeks ago"; _verify notes), and <ReactTimeAgo date locale/>.
   W.post sends to the deck; W.start is the router's first path. */
function WL_SHIM_weblibs(W){
  'use strict';
  var R=function(){return window.React},cache={};
  function esm(def,named){var o={__esModule:true,default:def};for(var k in named||{})o[k]=named[k];return o}
  /* --- router --- */
  var nav=null;
  function router(){if(cache.router)return cache.router;var RRD=window.ReactRouterDOM;if(!RRD)return null;var out={};for(var k in RRD)out[k]=RRD[k];
    function Reporter(){var loc=RRD.useLocation(),n=RRD.useNavigate();nav=n;
      R().useEffect(function(){W.post({wl:'page',url:loc.pathname+loc.search+loc.hash,router:true})},[loc.pathname,loc.search,loc.hash]);return null}
    out.BrowserRouter=function(p){return R().createElement(RRD.MemoryRouter,{initialEntries:[W.start||'/'],basename:p.basename},R().createElement(Reporter),p.children)};
    out.HashRouter=out.BrowserRouter;
    out.createBrowserRouter=function(routes,opts){var r=RRD.createMemoryRouter(routes,Object.assign({initialEntries:[W.start||'/']},opts||{}));
      r.subscribe(function(st){W.post({wl:'page',url:st.location.pathname+st.location.search,router:true})});
      setTimeout(function(){W.post({wl:'page',url:r.state.location.pathname,router:true})},0);nav=function(d){r.navigate(d)};return r};
    out.createHashRouter=out.createBrowserRouter;
    return cache.router=out}
  function LinkContainer(p){var RRD=window.ReactRouterDOM,n=RRD.useNavigate(),to=p.to,path=typeof to==='string'?to:(to&&to.pathname)||'/';
    var loc=RRD.useLocation(),active=p.end||p.exact?loc.pathname===path:(loc.pathname===path||loc.pathname.indexOf(path.replace(/\/$/,'')+'/')===0);
    var child=R().Children.only(p.children),cls=[child.props.className,active?(p.activeClassName||'active'):''].filter(Boolean).join(' ');
    return R().cloneElement(child,{href:RRD.createPath?RRD.createPath(typeof to==='string'?{pathname:to}:to):path,className:cls||undefined,active:active,
      onClick:function(e){if(child.props.onClick)child.props.onClick(e);if(p.onClick)p.onClick(e);if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();n(to,{replace:!!p.replace,state:p.state})}})}
  /* --- time ago (javascript-time-ago 'round' style, English) --- */
  var UNIT={second:1,minute:60,hour:3600,day:86400,week:604800,month:2630016,year:31556952};
  function roundAgo(date,now){var t=date instanceof Date?date.getTime():+date,d=((now==null?Date.now():now)-t)/1000,a=Math.abs(d),u,n;
    if(a<30)return d>=0?'just now':'in a moment';
    if(Math.round(a/60)<60){u='minute';n=Math.round(a/60)}else if(Math.round(a/3600)<24){u='hour';n=Math.round(a/3600)}
    else if(a/86400<6.5){u='day';n=Math.round(a/86400)}else if(a<UNIT.month-UNIT.week/2){u='week';n=Math.round(a/604800)}
    /* a unit starts half a smaller unit before its own length (javascript-time-ago 'round') */
    else if(a<UNIT.year-UNIT.month/2){u='month';n=Math.max(1,Math.round(a/UNIT.month))}else{u='year';n=Math.max(1,Math.round(a/UNIT.year))}
    var w=n+' '+u+(n===1?'':'s');return d>=0?w+' ago':'in '+w}
  function TimeAgo(locale){this.locale=locale||'en'}
  TimeAgo.prototype.format=function(date,style){return roundAgo(date)};
  TimeAgo.addDefaultLocale=function(){};TimeAgo.addLocale=function(){};TimeAgo.setDefaultLocale=function(){};
  function ReactTimeAgo(p){var s=R().useState(0);R().useEffect(function(){var id=setInterval(function(){s[1](function(x){return x+1})},60000);return function(){clearInterval(id)}},[]);
    var d=p.date instanceof Date?p.date:new Date(p.date);
    return R().createElement(p.component||'time',{dateTime:isNaN(d)?undefined:d.toISOString(),title:isNaN(d)?undefined:d.toLocaleString(p.locale||'en-US')},roundAgo(d))}
  var EN={locale:'en'};
  function get(name){
    if(name==='react-router-dom'||name==='react-router')return router();
    if(name==='react-bootstrap'){var RB=window.ReactBootstrap;return RB?esm(RB,RB):null}
    var m=/^react-bootstrap\/(\w+)$/.exec(name);if(m){var RB2=window.ReactBootstrap;return RB2?esm(RB2[m[1]]):null}
    if(name==='react-router-bootstrap')return {LinkContainer:LinkContainer,__esModule:true};
    if(name==='javascript-time-ago')return esm(TimeAgo);
    if(/^javascript-time-ago\/locale\//.test(name))return esm(EN,EN);
    if(name==='react-time-ago')return esm(ReactTimeAgo,{useTimeAgo:function(p){return {formattedDate:roundAgo(p.date)}}});
    return undefined}
  return {get:get,back:function(){if(nav)nav(-1)},forward:function(){if(nav)nav(1)},roundAgo:roundAgo};
}
