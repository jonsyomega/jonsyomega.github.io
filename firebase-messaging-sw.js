// === Firebase Messaging ===
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAK2qhm4GJQozcU74_FNQwhzk4T7P-gPU",
  authDomain: "my-messenger-95eda.firebaseapp.com",
  projectId: "my-messenger-95eda",
  storageBucket: "my-messenger-95eda.firebasestorage.app",
  messagingSenderId: "327505492353",
  appId: "1:327505492353:web:3306144f22b8ac16eb9080"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log('[service-worker.js] Фоновое сообщение:', payload);
  const title = payload.data?.title || 'Новое сообщение';
  const body = payload.data?.body || 'У вас новое сообщение';
  const roomId = payload.data?.room_id || '';
  const senderId = payload.data?.sender_id || '';

  self.registration.showNotification(title, {
    body: body,
    icon: '/icon-192.png',
    data: {
      url: `/messenger.html?room=${roomId}&sender=${senderId}`
    }
  });
});

// Клик по уведомлению — открыть нужный чат
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = event.notification.data?.url || '/messenger.html';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes('/messenger.html') && 'focus' in client) {
          client.focus();
          client.navigate(url);
          return;
        }
      }
      if (clients.openWindow) return clients.openWindow(url);
    })
  );
});

// === PWA кэширование (ваш существующий код, если был) ===
const CACHE_NAME = 'messenger-v1';
const urlsToCache = [
  '/',
  '/messenger.html',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png',
  '/style.css',
  '/script.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request).catch(() => cached))
  );
});
