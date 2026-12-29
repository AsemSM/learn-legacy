/* web-live shim: require('axios') / import axios from 'axios' in browser code. A thin layer over the simulated
   fetch (W.fetch): get/post/put/patch/delete, axios(config), axios.create({baseURL}), response.data, and the
   real rule that a status outside 2xx rejects with error.response. No interceptors, no cancel tokens. */
function WL_SHIM_axios(W){
  'use strict';
  function make(defs){defs=defs||{};
    function request(cfg){cfg=Object.assign({},defs,cfg||{});var m=String(cfg.method||'get').toUpperCase(),url=(cfg.baseURL||'')+(cfg.url||'');
      if(cfg.params){var q=Object.keys(cfg.params).map(function(k){return encodeURIComponent(k)+'='+encodeURIComponent(cfg.params[k])}).join('&');if(q)url+=(url.indexOf('?')<0?'?':'&')+q}
      var h=Object.assign({Accept:'application/json, text/plain, */*'},defs.headers||{},cfg.headers||{}),body;
      if(cfg.data!==undefined){if(typeof cfg.data==='string')body=cfg.data;else{body=JSON.stringify(cfg.data);if(!Object.keys(h).some(function(k){return k.toLowerCase()==='content-type'}))h['Content-Type']='application/json'}}
      return W.fetch(url,{method:m,headers:h,body:body,_via:'axios'}).then(function(r){return r.text().then(function(t){var d=t;
        try{d=t===''?'':JSON.parse(t)}catch(e){}
        var hd={};r.headers.forEach(function(v,k){hd[k]=v});
        var res={data:d,status:r.status,statusText:r.statusText,headers:hd,config:cfg,request:{}};
        if(r.status>=200&&r.status<300)return res;
        var e=new Error('Request failed with status code '+r.status);e.name='AxiosError';e.code=r.status>=500?'ERR_BAD_RESPONSE':'ERR_BAD_REQUEST';e.response=res;e.config=cfg;e.isAxiosError=true;throw e})},
        function(err){var e=new Error('Network Error');e.name='AxiosError';e.code='ERR_NETWORK';e.isAxiosError=true;throw e})}
    var ax=function(a,b){return typeof a==='string'?request(Object.assign({},b||{},{url:a})):request(a)};
    ax.request=request;
    ['get','delete','head','options'].forEach(function(m){ax[m]=function(u,c){return request(Object.assign({},c||{},{url:u,method:m}))}});
    ['post','put','patch'].forEach(function(m){ax[m]=function(u,d,c){return request(Object.assign({},c||{},{url:u,method:m,data:d}))}});
    ax.create=function(d){return make(Object.assign({},defs,d||{}))};
    ax.defaults=defs;ax.isAxiosError=function(e){return !!(e&&e.isAxiosError)};
    ax.interceptors={request:{use:function(){}},response:{use:function(){}}};
    return ax}
  var axios=make();axios.default=axios;return axios;
}
