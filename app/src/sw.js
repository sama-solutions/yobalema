// Service Worker pour PWA avec support des notifications push
const CACHE_NAME = 'yobalema-v1.1';
const urlsToCache = [
  '/',
  '/app/index.html',
  '/app/manifest.webmanifest',
  '/app/src/main.js',
  '/app/src/pages/search.js',
  '/app/src/pages/search-results.js',
  '/app/src/pages/trip-details.js',
  '/app/src/pages/confirm.js',
  '/app/src/pages/auth.js',
  '/app/src/pages/profile.js',
  '/app/src/pages/messages.js',
  '/app/src/pages/tracking.js',
  '/app/src/components/trip-card.js',
  '/app/src/services/api.js',
  '/app/src/services/geolocation.js',
  '/app/src/services/notifications.js',
  '/app/src/services/storage.js',
  '/app/src/services/realtime-location.js',
  '/app/src/services/push-notifications.js',
  '/app/src/state.js',
  '/app/public/icons/icon-192.png',
  '/app/public/icons/icon-512.svg',
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => k !== CACHE_NAME && caches.delete(k))))
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});

// Gestion des notifications push
self.addEventListener('push', (event) => {
  console.log('Push notification reçue:', event);
  
  let notificationData = {
    title: 'Yobaléma',
    body: 'Nouvelle notification',
    icon: '/app/public/icons/icon-192.png',
    badge: '/app/public/icons/icon-192.png',
    vibrate: [200, 100, 200],
    data: {}
  };

  if (event.data) {
    try {
      const data = event.data.json();
      notificationData = { ...notificationData, ...data };
    } catch (error) {
      console.error('Erreur parsing notification data:', error);
    }
  }

  event.waitUntil(
    self.registration.showNotification(notificationData.title, {
      body: notificationData.body,
      icon: notificationData.icon,
      badge: notificationData.badge,
      vibrate: notificationData.vibrate,
      data: notificationData.data,
      actions: notificationData.actions || [],
      requireInteraction: notificationData.requireInteraction || false,
      tag: notificationData.tag || 'yobalema-notification'
    })
  );
});

// Gestion des clics sur les notifications
self.addEventListener('notificationclick', (event) => {
  console.log('Notification cliquée:', event);
  
  event.notification.close();
  
  const urlToOpen = event.notification.data.url || '/app/index.html';
  
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true })
      .then((clientList) => {
        // Vérifier si l'app est déjà ouverte
        for (const client of clientList) {
          if (client.url.includes('/app/') && 'focus' in client) {
            client.focus();
            client.postMessage({
              type: 'notification-click',
              action: event.action,
              data: event.notification.data
            });
            return;
          }
        }
        
        // Ouvrir une nouvelle fenêtre
        if (clients.openWindow) {
          return clients.openWindow(urlToOpen);
        }
      })
  );
});

// Gestion de la fermeture des notifications
self.addEventListener('notificationclose', (event) => {
  console.log('Notification fermée:', event);
  
  // Analytics ou nettoyage si nécessaire
});

// Synchronisation en arrière-plan
self.addEventListener('sync', (event) => {
  console.log('Background sync:', event);
  
  if (event.tag === 'background-sync') {
    event.waitUntil(
      // Synchroniser les données en arrière-plan
      syncData()
    );
  }
});

// Fonction de synchronisation des données
async function syncData() {
  try {
    // Synchroniser les messages non envoyés
    // Synchroniser les positions
    // Mettre à jour les trajets
    console.log('Synchronisation des données en arrière-plan');
  } catch (error) {
    console.error('Erreur lors de la synchronisation:', error);
  }
}