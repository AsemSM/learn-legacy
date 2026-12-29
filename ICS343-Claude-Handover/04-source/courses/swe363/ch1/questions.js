/* SWE 363 Chapter 1: the web in 10 minutes. Practice items, all generated (from:'new'), seeded from the textbook's
   activities (src, private). Facts only, no code to run: every key was checked against the book text in
   _src/book/1.1.md to 1.3.md (logged in _verify/KEYS.md). */
var QB_INFO={title:'Practice questions',chapter:'Chapter 1',skipped:''};

QB.push(
/* ---------- The web ---------- */
{id:'W1-N1',from:'new',sec:1,kind:'mcq',form:'Generated: definitions',src:'book activity 1.1.2 and the web vs internet text',ansFrom:'book',
 prompt:'<p>Which statement about the internet and the web is correct?</p>',
 o:['The web came first; the internet was built later to carry webpages','The internet is the network; the web is one service that runs on it','They are two names for the same worldwide computer network','The web carries email and video; the internet carries only webpages'],a:1,
 miss:{0:{why:'That reverses the dates. The internet began in 1969; the web arrived in the early 1990s.',tag:'web-before-internet'},2:{why:'That treats the two words as synonyms because most traffic today is web traffic. The web is only one use of the network.',tag:'web-is-internet'},3:{why:'That swaps the roles. Email, music and video travel over the internet without being webpages.',tag:'web-is-internet'}},
 why:'The internet (1969) is the network of computers. The web (early 1990s) is one use of it: HTML files, browsers and HTTP. Email and video also travel over the internet.',
 whyNot:{0:'The internet is about two decades older than the web.',2:'The web is one use of the internet, not the whole network.',3:'The internet carries email, music and video as well as webpages.'}},

{id:'W1-N2',from:'new',sec:1,kind:'tf',form:'Generated: true or false',src:'book activities 1.1.6 and 1.1.8',ansFrom:'book',
 prompt:'<p>A coffee shop\'s order page has a heading "Coffee \'N More", a drink menu, size buttons and an Order button. The tax and total update as the customer picks. True or false?</p>',
 st:[{miss:{why:'That gives CSS the content. CSS styles the heading; the words themselves are in the HTML.',tag:'css-gives-content'},t:'CSS provides the heading text "Coffee \'N More".',a:false,why:'The text is content, so it comes from HTML; CSS only sets its font and colour.'},
     {miss:{why:'That limits JavaScript to arithmetic. It handles any dynamic behaviour, including checking input when a button is clicked.',tag:'js-only-calc'},t:'JavaScript could show an error message when Order is clicked with no size chosen.',a:true,why:'Reacting to a click and checking the form is dynamic behaviour, JavaScript\'s job.'},
     {miss:{why:'That expects a page without CSS to show nothing. HTML alone still shows all the content, just plain black on white.',tag:'html-needs-css'},t:'With only the HTML loaded, the page still shows its content, in plain black and white.',a:true,why:'HTML holds the content and structure; CSS adds the colours and layout.'},
     {miss:{why:'That credits HTML5 to WHATWG. HTML5 was the W3C\'s last standard; WHATWG publishes the HTML Living Standard.',tag:'html5-whatwg'},t:'HTML5 is the current HTML standard, published by WHATWG.',a:false,why:'HTML5 was the final W3C standard. Since 2019 WHATWG publishes the HTML Living Standard, which has no version number.'}]},

/* ---------- Addresses and URLs ---------- */
{id:'W1-N3',from:'new',sec:2,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book challenge activity 1.2.1 and activity 1.2.1',ansFrom:'book',
 prompt:'<p>Which of these are valid IPv4 addresses? Select all that apply.</p>',
 o:['<code>10.0.0.255</code>','<code>192.168.1.256</code>','<code>198.51.100.0</code>','<code>172.16.5</code>','<code>8.8.8.8.8</code>'],a:[0,2],
 miss:{0:{why:'Leaving this out expects 255 to be too big. Each 8-bit number runs from 0 up to and including 255.',tag:'ip-range-off-by-one'},1:{why:'That allows 256 in one number. Eight bits stop at 255.',tag:'ip-range-off-by-one'},2:{why:'Leaving this out expects a number to start at 1. Zero is the smallest allowed value.',tag:'ip-range-off-by-one'},3:{why:'That accepts three numbers. An IPv4 address is 32 bits: exactly four 8-bit numbers.',tag:'ip-number-count'},4:{why:'That accepts five numbers. Exactly four 8-bit numbers make the 32 bits.',tag:'ip-number-count'}},
 why:'An IPv4 address is exactly four numbers, each 8 bits, so each from 0 to 255. 10.0.0.255 and 198.51.100.0 fit; 256 is too big, and three or five numbers is the wrong count.'},

{id:'W1-N4',from:'new',sec:2,kind:'fill',form:'Generated: name the part',src:'book activity 1.2.8',ansFrom:'book',imp:1,keyWhy:'URL parts are the chapter\'s most testable vocabulary.',
 prompt:'<p>Name each part of this URL.</p><pre class="code" data-lang="plain">https://www.weather.com/summer/temperatures.html?unit=c#today</pre>',
 parts:[{miss:{0:{why:'That drops the www. The hostname is the complete domain name, every level included.',tag:'hostname-drops-www'},2:{why:'That includes the scheme. The hostname starts after ://.',tag:'hostname-has-scheme'}},label:'The hostname',sel:['weather.com','www.weather.com','https://www.weather.com'],a:1},
  {miss:{1:{why:'That takes a folder for the file. The path ends at the file, temperatures.html, inside the summer folder.',tag:'folder-vs-file'},2:{why:'That takes the fragment for the file. After # comes a place inside the page.',tag:'fragment-vs-path'}},label:'The file it fetches',sel:['temperatures.html','summer','today'],a:0},
  {miss:{0:{why:'That reads the fragment as data for the server. The query string is what follows ?, before #.',tag:'query-vs-fragment'},1:{why:'That takes the path for the query string. The query string starts after ?.',tag:'query-in-path'}},label:'The query string',sel:['today','/summer/temperatures.html','unit=c'],a:2},
  {miss:{1:{why:'That takes the query string for the fragment. The fragment starts with #.',tag:'query-vs-fragment'},2:{why:'That takes the scheme for the fragment. The scheme comes first, before ://.',tag:'url-part-names'}},label:'The fragment',sel:['#today','?unit=c','https'],a:0}],
 why:'Scheme https; hostname www.weather.com (the full domain name); path /summer/temperatures.html, so the file is temperatures.html; query string after ?; fragment #today, a place in the page.'},

{id:'W1-N5',from:'new',sec:2,kind:'tf',form:'Generated: true or false',src:'book activities 1.2.4, 1.2.9 and 1.3.6',ansFrom:'book',
 prompt:'<p>True or false?</p>',
 st:[{miss:{why:'That blames DNS for a 404. A 404 comes from a server that was reached but has no such page.',tag:'404-is-dns'},t:'A 404 page means DNS did not recognise the domain name.',a:false,why:'An unknown domain gives a "cannot be found" message from the browser. A 404 needs a server that answered.'},
     {miss:{why:'That expects a switched-off server to explain itself. Nothing answers, so the browser reports that the site is not responding.',tag:'down-server-replies'},t:'A web server that is powered off cannot send a "try again later" page.',a:true,why:'A server that is off sends nothing; the browser shows its own "not responding" message.'},
     {miss:{why:'That expects a website to have only one of the two. A domain name is a name for the site\'s IP address, so it has both.',tag:'name-or-ip'},t:'A website has either an IP address or a domain name, but not both.',a:false,why:'The domain name maps to the IP address through DNS; the site has both.'},
     {miss:{why:'That expects 304 to resend the page. It tells the browser to use its cached copy, so the body is empty.',tag:'304-has-body'},t:'A 304 Not Modified response normally has no message body.',a:true,why:'304 means "your copy is still good", so nothing needs to be sent.'}]},

/* ---------- HTTP ---------- */
{id:'W1-N6',from:'new',sec:3,kind:'mcq',form:'Generated: counting requests',src:'book activity 1.3.2 and challenge activity 1.3.1',ansFrom:'book',imp:1,keyWhy:'One request per resource, plus the page itself.',
 prompt:'<p><code>test.html</code> uses one image, two CSS stylesheets and one JavaScript file. Nothing is cached and no request is ignored. How many HTTP requests does the browser send, and how many responses come back?</p>',
 o:['4 requests and 4 responses','1 request and 5 responses','5 requests and 5 responses','2 requests and 2 responses'],a:2,
 miss:{0:{why:'That counts only the four resources. The HTML page itself needs a request first.',tag:'page-not-counted'},1:{why:'That expects one request to bring back everything. Each response answers exactly one request.',tag:'one-request-per-page'},3:{why:'That expects the resources to come bundled after the page. Each resource is requested on its own.',tag:'one-request-per-page'}},
 why:'One request for test.html, then one for each of the four resources it uses: 5 requests, and the server answers each with one response.',
 whyNot:{0:'The page itself is a fifth request.',1:'Requests and responses come in pairs.',3:'Each of the four resources has its own request.'}},

{id:'W1-N7',from:'new',sec:3,kind:'multi',form:'Generated: select all (zero, one or more)',src:'book activities 1.3.3 and 1.3.6',ansFrom:'book',
 prompt:'<p>Which header fields does the <b>browser</b> put in an HTTP request? Select all that apply.</p>',
 o:['<code>Host</code>','<code>Server</code>','<code>If-None-Match</code>','<code>User-Agent</code>','<code>Last-Modified</code>','<code>Location</code>'],a:[0,2,3],
 miss:{0:{why:'Leaving this out expects the path alone to be enough. Host names the domain the path belongs to.',tag:'request-vs-response-header'},1:{why:'That reads Server as "the server I want". It names the software that made a response.',tag:'request-vs-response-header'},2:{why:'Leaving this out expects the server to send the ETag check. The browser sends its cached ETag in If-None-Match.',tag:'etag-check-sender'},3:{why:'Leaving this out expects the server to describe the browser. The browser names itself in User-Agent.',tag:'request-vs-response-header'},4:{why:'That expects the browser to report a change date. Last-Modified comes from the server, about its resource.',tag:'request-vs-response-header'},5:{why:'That expects the browser to say where to go. Location comes in a redirect response.',tag:'request-vs-response-header'}},
 why:'The browser sends Host (the domain), User-Agent (itself) and, for a cached copy, If-None-Match (the ETag). Server, Last-Modified and Location come back in responses.'},

{id:'W1-N8',from:'new',sec:3,kind:'fill',form:'Generated: match the meaning',src:'book tables 1.3.1 and 1.3.2, activity 1.3.4',ansFrom:'book',imp:1,keyWhy:'The method and status tables are exact facts to memorise.',
 prompt:'<p>Pick the request method or status code for each meaning.</p>',
 parts:[{miss:{0:{why:'That expects GET to leave out the body. HEAD is the one that sends the headers alone.',tag:'head-vs-get'},2:{why:'That reads PATCH as a lighter GET. PATCH changes a resource on the server.',tag:'patch-vs-put'}},label:'Get the headers a GET would give, without the body',sel:['GET','HEAD','PATCH'],a:1},
  {miss:{1:{why:'That treats modifying and replacing as the same. PATCH modifies part; PUT replaces the resource.',tag:'patch-vs-put'},2:{why:'That treats replacing as creating. POST creates a new resource.',tag:'put-creates'}},label:'Replace an existing resource with the body',sel:['PUT','PATCH','POST'],a:0},
  {miss:{0:{why:'That treats "not allowed" as "not there". 404 means the resource could not be found.',tag:'403-vs-404'},1:{why:'That blames the server software. 500 means something unexpected went wrong on the server.',tag:'403-vs-404'}},label:'The browser has no permission for the resource',sel:['404','500','403'],a:2},
  {miss:{0:{why:'That reads every redirect as permanent. 301 means always use the new URL; this one is only for now.',tag:'301-vs-302'},2:{why:'That mixes redirecting with caching. 304 means the cached copy is still good.',tag:'redirect-vs-cache'}},label:'Request the resource at a different URL for now',sel:['301','302','304'],a:1}],
 why:'HEAD is GET without the body; PUT replaces (PATCH modifies, POST creates); 403 Forbidden is no permission; 302 Found is a temporary redirect (301 is permanent).'},

{id:'W1-N9',from:'new',sec:3,kind:'mcq',form:'Generated: what comes back',src:'book activities 1.3.5 and 1.3.6',ansFrom:'book',imp:1,keyWhy:'The ETag exchange decides 304 or 200.',
 prompt:'<p>The browser cached <code>test.html</code> with ETag <code>123abc</code>. Since then the file changed on the server and now has ETag <code>678efg</code>. The browser sends <code>GET test.html</code> with <code>If-None-Match: 123abc</code>. What comes back?</p>',
 o:['200 OK with the new file and ETag 678efg','304 Not Modified, so the cached page is shown','304 Not Modified with the new ETag 678efg','200 OK with the new file and ETag 123abc'],a:0,
 miss:{1:{why:'That expects the server to accept the tag the browser sent. It compares it with its own, and they differ.',tag:'etag-match-ignored'},2:{why:'That mixes the two answers. 304 is only for an unchanged file and carries nothing new.',tag:'304-has-body'},3:{why:'That expects the old ETag to stay. A changed resource gets a new ETag, sent with the new content.',tag:'etag-stays'}},
 why:'The tags differ, so the file changed: the server sends 200 OK with the new content and the new ETag, and the browser updates its cache.',
 whyNot:{1:'304 would mean the tags matched; they do not.',2:'304 is sent only when nothing changed.',3:'The new version has the new ETag 678efg.'}},

{id:'W1-N10',from:'new',sec:3,kind:'order',form:'Generated: ordering',src:'book activity 1.3.7',ansFrom:'book',
 prompt:'<p>Put the steps of an HTTPS connection in order.</p>',
 items:['The browser asks for an HTTPS connection to a page','The web server sends its digital certificate','Browser and server generate session keys','Browser and server exchange encrypted data'],
 miss:{1:{why:'Moving the certificate assumes keys or data come before it. The certificate holds the public key everything else depends on.',tag:'https-cert-late'},2:{why:'Moving key generation assumes data can be encrypted first. The session keys are what encrypt it.',tag:'https-keys-late'},3:{why:'Moving the encrypted data earlier assumes encryption needs no setup. It needs the certificate and the session keys first.',tag:'https-keys-late'}},
 why:'The browser asks, the server proves who it is with its certificate, both sides make session keys, and only then does encrypted data flow.'}
);
