var C='shkola-v1';
self.addEventListener('install',function(e){
  e.waitUntil(caches.open(C).then(function(c){
    return c.addAll(['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png']);
  }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate',function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET') return;
  e.respondWith(
    caches.match(e.request).then(function(r){
      if(r) return r;
      return fetch(e.request).then(function(resp){
        var cp=resp.clone();
        caches.open(C).then(function(c){ c.put(e.request,cp); }).catch(function(){});
        return resp;
      }).catch(function(){ return caches.match('./index.html'); });
    })
  );
});
