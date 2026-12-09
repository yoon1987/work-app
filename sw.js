// DYNA team Service Worker - Push Notifications
const CACHE_VERSION = 'v2';

self.addEventListener('install', function(event) {
  self.skipWaiting(); // 즉시 활성화
});

self.addEventListener('activate', function(event) {
  event.waitUntil(clients.claim()); // 모든 탭 즉시 제어
});

self.addEventListener('push', function(event) {
  const data = event.data ? event.data.json() : {};
  const title = data.title || 'DYNA team';
  const options = {
    body: data.body || '',
    icon: data.icon || '/icon.png',
    badge: '/icon.png',
    tag: data.tag || 'dyna-notification',
    data: data.url || '/',
    requireInteraction: false,
  };
  event.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data || '/'));
});
