const CACHE_NAME = "version-1";
const urlsToCache = ['index.html', 'offline.html'];

const self = this;
// install SW
self.addEventListener('install',(Event) => {
    Event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => {
                console.log('Opened cache');

                return cache.addAll(urlsToCache);
            })
    )
});


// Listen for requests
self.addEventListener('fetch',(Event) => {
    Event.respondWith(
        caches.match(Event.request)
            .then(() => {
                return fetch(Event.request) 
                    .catch(() => caches.match('offline.html'))
            })
    )
});

// Activate the SW
self.addEventListener('activate',(Event) => {
    const cacheWhitelist = [];
    cacheWhitelist.push(CACHE_NAME);

    Event.waitUntil(
        caches.keys().then((cacheNames) => Promise.all(
            cacheNames.map((cacheName) => {
                if(!cacheWhitelist.includes(cacheName)) {
                    return caches.delete(cacheName);
                }
            })
        ))
            
    )
});