importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyAK2qhm4GJQozcU74_FNQwhzk4T7P-gPU"
authDomain: "my-messenger-95eda.firebaseapp.com"
projectId: "my-messenger-95eda"
storageBucket: "my-messenger-95eda.firebasestorage.app"
messagingSenderId: "327505492353"
appId: "1:327505492353:web:3306144f22b8ac16eb9080"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const { title, body, room_id } = payload.data || {};
  self.registration.showNotification(title || 'Новое сообщение', {
    body: body || '',
    data: { room_id }
  });
});
