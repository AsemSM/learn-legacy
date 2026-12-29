const {JSDOM}=require('jsdom');const dom=new JSDOM('<!doctype html><div id="root"></div>');
global.window=dom.window;global.document=dom.window.document;global.navigator=dom.window.navigator;global.HTMLElement=dom.window.HTMLElement;
global.IS_REACT_ACT_ENVIRONMENT=true;
const oe=console.error;console.error=(...a)=>console.log('[console.error]',String(a[0]).slice(0,160));
