/* WIXOSS BATTLE service worker（scope: ./battle）
 * battle.html 與 card_info.js 採「網路優先、離線時用快取」，每次有網路開啟都拿最新版；
 * 卡圖（takaratomy 外連）交給瀏覽器快取，不經過這裡。 */
var CACHE = 'wxbattle-v10';
var PRECACHE = ['./battle.html', './battle.webmanifest', './battle_icons/icon-192.png', './battle_icons/icon-512.png', './js/card_info.js', './js/battle_ai.js', './js/same_name.js', './js/same_name_extra.js', './img/card_back.jpg', './img/card_back_lrig.jpg', './img/card_back_piece.jpg'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(PRECACHE); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k.indexOf('wxbattle-') == 0 && k != CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  var req = e.request;
  if (req.method != 'GET' || new URL(req.url).origin != self.location.origin) return;
  e.respondWith(
    fetch(req, {cache: 'no-cache'}).then(function(res){
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(req, copy); }); }
      return res;
    }).catch(function(){
      return caches.match(req, {ignoreSearch: true}).then(function(r){ return r || (req.mode == 'navigate' ? caches.match('./battle.html') : Response.error()); });
    })
  );
});
