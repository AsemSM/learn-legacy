/* SWE 363 Chapter 1: the web in 10 minutes. A fast-read chapter: dense reading slides with fact tables, two quick
   checks, no live panels. Covers only the examined parts of the web basics (history, addresses and URLs, HTTP).
   Slide ids are stable; never rename them. */
var LESSON={name:'The web in 10 minutes',
  sections:['Start','The web','Addresses and URLs','HTTP'],
  keyPoints:[
   'The internet (1969) is the network; the web (early 1990s, Tim Berners-Lee) is one use of it: HTML files, a browser, and the HTTP protocol.',
   'HTML gives structure and content, CSS layout and appearance, JavaScript behaviour. WHATWG (since 2019) publishes the HTML Living Standard; HTML5 was the W3C\'s last.',
   'IPv4: 32 bits, four numbers from 0 to 255. IPv6: 128 bits. DNS turns a domain name into an IP address before anything is sent.',
   'Domain levels read right to left: in <code>cs.stanford.edu</code> the TLD is edu, the second level stanford, the third level cs.',
   'URL parts: scheme, hostname, path, query string after <code>?</code>, fragment after <code>#</code>.',
   'One HTTP request per resource, one response per request. A message is a start line, headers, a blank line and an optional body.',
   'GET reads, HEAD is GET without the body, POST creates, PATCH modifies, PUT replaces, DELETE deletes. 200 OK, 301/302 redirect, 304 not modified, 403 forbidden, 404 not found, 500 server error.',
   'A cached copy is checked with <code>If-None-Match: &lt;ETag&gt;</code>: 304 with no body if unchanged, 200 with a new ETag if changed. HTTPS encrypts with TLS and a certificate.'],
  reading:'Web Engineering and Development textbook, Chapter 1, the web history, addresses and HTTP sections'};

function ch1_esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
/* table: head = ['A','B'], rows = [[html, html], ...] */
function ch1_tab(head,rows,cls){return '<table class="plain ch1-tab'+(cls?' '+cls:'')+'"><tr>'+head.map(function(h){return '<th>'+h+'</th>'}).join('')+'</tr>'+
  rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>'}).join('')+'</tr>'}).join('')+'</table>'}
function ch1_pre(lines){return '<pre class="code ch1-pre" data-lang="plain">'+ch1_esc(lines.join('\n'))+'</pre>'}
function ch1_cap(t){return '<p class="muted ch1-cap">'+t+'</p>'}

S.push(
/* ===================== 0 Start ===================== */
{id:'start',s:0,t:'SWE 363 · Chapter 1',h:'The web in 10 minutes: internet, addresses and HTTP',hero:true,
 idea:'<p>This chapter is a fast read: six short screens of facts that multiple-choice questions like to test, two quick checks, and a short practice set. Read each screen once, then say its <b>Remember</b> line without looking.</p>'+
  '<p>Start with the two words people mix up. A <b>computer network</b> lets computers communicate. The <b>internet</b> began in 1969 as four networked computers and is now the largest network on Earth. Early on it carried email, discussion boards and file transfers; <b>FTP</b> (File Transfer Protocol) let a user log in to another computer, list its files and download them.</p>'+
  '<p>In the early 1990s <b>Tim Berners-Lee</b> built an easier way to share documents over the internet: the <b>World Wide Web</b>. It had three parts: text files called <b>HTML</b> files that link to other files, a <b>browser</b> program to view them, and the <b>HTTP</b> protocol to move them between computers. So the web is one use of the internet, not the internet itself: email, music and video travel over the internet too.</p>',
 key:'Internet: the network (1969). Web: HTML files + browser + HTTP, built on it (early 1990s).'},

/* ===================== 1 The web ===================== */
{id:'pages-standards',s:1,t:'The web',h:'Pages, browsers, and who sets the HTML standard',
 idea:'<p>A <b>webpage</b> is a document viewed in a <b>browser</b>, the program that downloads HTML, shows it formatted and follows its links. Related pages form a <b>website</b>, stored on a <b>web server</b>: a computer running a program that serves pages. <b>HTML</b> (HyperText Markup Language) is the standard page language: <b>hypertext</b> is text with links, <b>markup</b> is marks that describe links, formatting and images.</p>'+
  '<p>Browser-only extensions once broke pages in other browsers, so standards won. The <b>W3C</b> (World Wide Web Consortium) ran HTML up to <b>HTML5</b>, its last. Since 2019 <b>WHATWG</b>, whose members include the major browser makers, publishes the <b>HTML Living Standard</b>: no version numbers, always evolving.</p>'+
  '<p>Modern pages keep three jobs apart, so each language has one role (table on the right).</p>',
 b:ch1_tab(['Language','Its job','On a coffee shop order page'],[
   ['HTML','Structure and content','The heading text, the menu, the Order button'],
   ['CSS','Layout and appearance','The heading\'s font and colour, the alignment'],
   ['JavaScript','Dynamic behaviour','Tax and total that update as you pick']])+
  ch1_tab(['When','What happened'],[
   ['1990','The first web browser'],
   ['1994','The W3C is created'],
   ['1995 to 2002','First browser war: new features, incompatible pages; Internet Explorer wins'],
   ['2004 to 2013','Second browser war: speed and standards; Chrome wins'],
   ['2014','HTML5 published (the W3C\'s last HTML standard)'],
   ['2019','WHATWG takes over HTML: the HTML Living Standard']])+
  ch1_cap('Growth: internet users passed 1 billion in 2005 and kept rising (about 5.3 billion by 2023). Websites passed 1 billion and peaked in 2016, then fell.'),
 key:'W3C: up to HTML5. WHATWG since 2019: the HTML Living Standard. HTML structure, CSS look, JavaScript behaviour.'},

/* ===================== 2 Addresses and URLs ===================== */
{id:'ip-dns',s:2,t:'Addresses and URLs',h:'IP addresses and DNS',
 idea:'<p>Computers send <b>packets</b>: each holds a To and a From <b>IP address</b>, the data, and setup information. An IP address (Internet Protocol address) is a computer\'s unique internet address: four numbers with dots, each 8 bits, so <b>0 to 255</b>, and <b>32 bits</b> in all.</p>'+
  '<p>A <b>domain name</b> such as <code>wikipedia.org</code> is a name for an IP address: easier to remember, and the number may change. Capitals do not matter. Before sending, the computer asks a <b>DNS</b> server (Domain Name System) to turn the name into an IP address. Thirteen <b>root servers</b> head DNS; the operating system or the ISP keeps their addresses.</p>'+
  '<p>A name is registered with a <b>registrar</b>, usually for a yearly fee, and listed publicly in ICANN\'s Whois. The hosting company points the name at the site\'s IP address in DNS.</p>',
 b:ch1_tab(['','IPv4','IPv6'],[
   ['Address size','32 bits','128 bits'],
   ['How many','2<sup>32</sup>, about 4 billion: no longer enough','2<sup>128</sup>, about 3.4 × 10<sup>38</sup>'],
   ['Today','Still in use','Used alongside IPv4, for a long time to come']])+
  ch1_pre(['     198 .       51 .      100 .        7','11000110 00110011 01100100 00000111'])+
  ch1_cap('A valid IPv4 address has exactly four numbers, each from 0 to 255: <code>254.364.180.44</code> fails (364), and <code>25.9.202.163.105</code> fails (five numbers).'),
 key:'IPv4 is 32 bits in four numbers of 0 to 255; IPv6 is 128 bits, and both are in use. DNS turns a domain name into an IP address first.'},

{id:'domains-urls',s:2,t:'Addresses and URLs',h:'Domain levels, and the five parts of a URL',
 idea:'<p>Domain names are read <b>from right to left</b>. The <b>top-level domain</b> (TLD) is the last part; IANA (Internet Assigned Numbers Authority) manages TLDs. Next comes the <b>second-level domain</b>, usually the owner: <code>wikipedia</code> in <code>wikipedia.org</code>. Further left, a third level names a part of it: <code>cs</code> in <code>cs.stanford.edu</code>. <code>www</code> is a common third level for the web server, often optional. Scams abuse the order: <code>bankofamerica.xxyz.com</code> belongs to xxyz.com.</p>'+
  '<p>A <b>URL</b> (Uniform Resource Locator) is the location of a <b>web resource</b>: anything you can fetch, like an HTML file, an image, a video or a stylesheet. Chrome hides the scheme and the <code>www</code>, but they are still part of the URL.</p>',
 b:ch1_tab(['TLD category','Examples'],[
   ['gTLD, generic','<code>.com</code> (most common), <code>.net</code>, <code>.org</code>, <code>.biz</code>, <code>.info</code>; over 1,200, new ones like <code>.pizza</code>'],
   ['sTLD, sponsored','<code>.edu</code>, <code>.gov</code>, <code>.mil</code>, each run by a community sponsor'],
   ['ccTLD, country code','Two letters per country: <code>.uk</code>, <code>.ru</code>, <code>.de</code>']])+
  ch1_tab(['URL part','Example and value'],[
   ['Scheme','<code>https</code> in <code>https://www.cdc.gov/alcohol</code>; others: http, mailto, file'],
   ['Hostname','<code>www.cdc.gov</code>: the full domain name after the scheme'],
   ['Path','<code>/alcohol</code>: right of the hostname'],
   ['Query string','After <code>?</code>, data for the server: <code>watch?v=uu7XCEMdSHg</code>'],
   ['Fragment','After <code>#</code>, a place in the page: <code>/wiki/URL#History</code>']]),
 key:'Read domains right to left: TLD, then second level (the owner), then third level. URL: scheme, hostname, path, ?query, #fragment.'},

{id:'check-domain',s:2,t:'Check · Domain levels',h:'Who owns this link?',
 q:'A message links to <code>bankofamerica.xxyz.com</code>. Which part is the second-level domain, the part that names the organization behind the site?',
 o:['<code>bankofamerica</code>','<code>com</code>','<code>bankofamerica.xxyz</code>','<code>xxyz</code>'],a:3,
 why:'Levels count from the right: com is the top level, xxyz the second level, and bankofamerica only a third-level name that xxyz.com chose.',
 miss:{0:{why:'That reads the levels left to right, the way we read words. Domain levels count from the right.',tag:'domain-left-to-right'},1:{why:'That takes the top-level domain for the owner. The TLD is only the category the name sits in.',tag:'tld-is-owner'},2:{why:'That treats everything before the TLD as one name. Each dot starts a new level.',tag:'domain-left-to-right'}},
 whyNot:{0:'bankofamerica is a third-level name inside xxyz.com.',1:'com is the top-level domain.',2:'Each dot separates a level; only xxyz is the second level.'},
 hint:'Start counting at the right end.',src:'book section text on the right-to-left order, activity 1.2.6'},

/* ===================== 3 HTTP ===================== */
{id:'http-exchange',s:3,t:'HTTP',h:'One page, several requests',
 idea:'<p><b>TCP/IP</b> (Transmission Control Protocol/Internet Protocol) moves packets; <b>HTTP</b> (HyperText Transfer Protocol) runs on it, between browsers and servers. HTTP/1.1 served most of the web\'s life; HTTP/2 is faster; HTTP/3 faster again, using UDP instead of TCP.</p>'+
  '<p>Opening <code>https://www.w3.org/test.html</code>: <b>DNS lookup</b> (104.18.22.19), <b>TCP connection</b>, <b>HTTP request</b> for test.html, <b>HTTP response</b> with it. The HTML holds <code>&lt;img src="field.jpg"&gt;</code>, so a second request fetches the image; then the connection closes.</p>'+
  '<p><b>One request per resource, one response per request</b>: a page using four resources costs 5 requests. Each message has a <b>start line</b> (request: method, path, version; response: version, status code, phrase), zero or more <b>headers</b> (<code>Name: value</code>), a <b>blank line</b>, and an optional <b>body</b>.</p>',
 b:ch1_pre(['GET /wiki/World_Wide_Web HTTP/1.1','Host: en.wikipedia.org','User-Agent: Mozilla/5.0 Chrome/48.0.2564'])+
  ch1_pre(['HTTP/1.1 200 OK','Content-Length: 56579','Content-Type: text/html','Date: Fri, 12 Feb 2016 21:09:32 GMT','Last-Modified: Thu, 11 Feb 2016 18:49:40 GMT','Server: nginx/1.9.4','','<!DOCTYPE html> ...'])+
  ch1_tab(['Header','Means'],[
   ['Host, User-Agent','Request: the domain of the path; the browser asking'],
   ['Content-Length, Content-Type','Response: bytes in the body; its media type'],
   ['Date, Last-Modified','Response: when it was made; when the resource last changed'],
   ['Server','Response: the web server software']]),
 key:'One request and one response per resource. Message: start line, headers, blank line, optional body.'},

{id:'methods-status',s:3,t:'HTTP',h:'Request methods and status codes',
 idea:'<p>The usual exchange is a <b>GET</b> answered with <b>200</b> and the resource. The <b>request method</b> says what to do; the <b>status code</b>, three digits, says how it went. POST often carries form data; POST, PATCH, PUT and DELETE let web services create, change and delete resources.</p>'+
  '<p><b>URL shortening</b>: <code>http://tinyurl.com/urlwiki</code> answers <b>301</b> with a <code>Location</code> header holding the full Wikipedia URL.</p>'+
  '<p>Three different failures. Unknown domain: the browser says the site cannot be found. Domain found but the server is off or unreachable: not responding. Server reached but no such page: <b>404</b>. A once-valid link that now gives 404 is <b>linkrot</b>; the Wayback Machine keeps old copies.</p>',
 b:ch1_tab(['Method','Meaning'],[
   ['GET','Get a representation of the resource'],
   ['HEAD','Same response as GET, without the body'],
   ['POST','Create a new resource from the body'],
   ['PATCH','Modify an existing resource with the body'],
   ['PUT','Replace an existing resource with the body'],
   ['DELETE','Delete an existing resource']])+
  ch1_tab(['Status','Meaning'],[
   ['200 OK','Success'],
   ['301 Moved Permanently','Always use a different URL from now on'],
   ['302 Found','Use a different URL for now'],
   ['304 Not Modified','Unchanged since you last asked'],
   ['403 Forbidden','No permission for this resource'],
   ['404 Not Found','The resource could not be found'],
   ['500 Internal Server Error','Something unexpected went wrong on the server']]),
 key:'HEAD is GET without the body; PATCH modifies, PUT replaces. 301 permanent and 302 temporary redirect; 404 only once the server was reached.'},

{id:'check-redirect',s:3,t:'Check · Status codes',h:'What does a short link send back?',
 q:'You click <code>http://tinyurl.com/urlwiki</code>, a short link to a Wikipedia article. What does the shortening service send back?',
 o:['404 Not Found: no file is named urlwiki','200 OK with the full article in the body','301 with a Location header','304 Not Modified with an empty body'],a:2,
 why:'A short link is a permanent redirect: status 301 Moved Permanently, with the full URL in the Location header. The browser then requests that URL.',
 miss:{0:{why:'That expects the server to look for a file with that name. The service keeps a table of short names and redirects.',tag:'short-url-file'},1:{why:'That expects the service to fetch the page and pass it on. It only tells the browser where to go.',tag:'redirect-carries-page'},3:{why:'That mixes up redirecting with caching. Not Modified is the answer to a cached copy being checked.',tag:'redirect-vs-cache'}},
 whyNot:{0:'urlwiki is a known short name, so there is nothing missing.',1:'The service redirects; the article comes from Wikipedia in a second request.',3:'304 answers a cache check, not a first visit to a short link.'},
 hint:'The service does not hold the article.',src:'book URL shortening box and activity 1.3.4'},

{id:'caching-https',s:3,t:'HTTP',h:'Caching with ETags, and HTTPS',
 idea:'<p>A <b>browser cache</b> keeps web content on your computer, so a page you open again need not download again unless it changed. An <b>ETag</b> (entity tag) names one version of a resource and changes with it. The browser sends its cached ETag in <code>If-None-Match</code>: unchanged gives <b>304</b> with no body; changed gives <b>200</b> with the content and a new ETag. Servers do not always make ETags.</p>'+
  '<p>More caching headers: <code>If-Modified-Since</code> (send only if changed after this time), <code>Expires</code> (when the copy goes stale), <code>Cache-Control: no-store</code> (never cache) or <code>max-age=180</code> (keep 180 seconds).</p>'+
  '<p>A <b>network sniffer</b> can read plain HTTP. <b>HTTPS</b> encrypts it with <b>TLS</b> (Transport Layer Security, asymmetric public keys), using a <b>digital certificate</b> from a trusted <b>certificate authority</b>.</p>',
 b:ch1_tab(['Browser sends','Server answers','Browser shows'],[
   ['GET test.html','200 OK, ETag: 123abc','"Hello, Pam!" and caches it'],
   ['GET test.html<br>If-None-Match: 123abc','304 Not Modified, no body','The cached page'],
   ['(the file changes on the server)','It now has ETag 678efg','(nothing sent yet)'],
   ['GET test.html<br>If-None-Match: 123abc','200 OK, ETag: 678efg','"Goodbye, Pam!" and updates the cache']])+
  ch1_tab(['HTTPS step','What happens'],[
   ['1','The browser asks for an HTTPS connection'],
   ['2','The server sends its digital certificate'],
   ['3','Browser and server generate session keys'],
   ['4','They exchange encrypted data']]),
 key:'If-None-Match carries the cached ETag: 304 and no body if unchanged, 200 and a new ETag if changed. HTTPS = HTTP encrypted by TLS, with a certificate.'},

{id:'finish',s:3,t:'Finish',finish:true}
);
