/* WIXOSS ALLSTAR カード検索 service worker
 * 同網域檔案採「網路優先、離線時用快取」；卡圖（takaratomy 外連）交給瀏覽器快取，不經過這裡。
 * 程式本體與樣式共用 ../search/app.js、../search/style.css。 */
var CACHE = 'wxsearch-allstar-v10';
var PRECACHE = [
  './', './index.html', './allstar_data.js', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png',
  '../search/app.js', '../search/style.css',
  '../js/card_info.js', '../js/card_info_allstar.js', '../js/allstar_restriction.js', '../js/release_dates.js',
  '../js/signi_origin.js', '../js/same_name.js', '../js/same_name_extra.js'
];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(PRECACHE); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k.indexOf('wxsearch-allstar-') == 0 && k != CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method != 'GET' || new URL(req.url).origin != self.location.origin) return;
  e.respondWith(
    fetch(req, {cache: 'no-cache'}).then(function(res){
      if(res && res.ok){ var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(req, copy); }); }
      return res;
    }).catch(function(){
      return caches.match(req, {ignoreSearch: true}).then(function(r){
        return r || (req.mode == 'navigate' ? caches.match('./index.html') : Response.error());
      });
    })
  );
});
