self.addEventListener('install', (e) => {
    console.log('[Service Worker] Install');
});

self.addEventListener('fetch', (e) => {
    // هذا الكود البسيط يكفي لتفعيل ميزة "تثبيت التطبيق" في متصفح كروم
    e.respondWith(fetch(e.request));
});