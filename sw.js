const CACHE_NAME = 'blue-badge-app-v1.0.0';
const STATIC_CACHE = 'static-v1';
const DYNAMIC_CACHE = 'dynamic-v1';

// الملفات التي سيتم تخزينها مؤقتاً
const STATIC_FILES = [
  '/',
  '/index.html',
  '/manifest.json',
  '/styles/main.css',
  '/styles/components.css',
  '/js/app.js',
  '/js/tabs.js',
  '/js/temp-mail.js',
  '/js/dns-checker.js',
  '/js/website-optimizer.js',
  '/js/email-generator.js',
  '/js/complaint-generator.js',
  '/js/verification.js',
  '/js/merchant-center.js',
  '/js/documents.js',
  '/js/monitoring.js',
  '/js/pwa.js',
  '/icons/icon-192x192.png',
  '/icons/icon-512x512.png'
];

// تثبيت Service Worker
self.addEventListener('install', (event) => {
  console.log('🔵 Service Worker: Installing...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => {
        console.log('🔵 Service Worker: Caching static files');
        return cache.addAll(STATIC_FILES);
      })
      .then(() => {
        console.log('🔵 Service Worker: Static files cached successfully');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('🔵 Service Worker: Error caching static files:', error);
      })
  );
});

// تفعيل Service Worker
self.addEventListener('activate', (event) => {
  console.log('🔵 Service Worker: Activating...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
              console.log('🔵 Service Worker: Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('🔵 Service Worker: Activated successfully');
        return self.clients.claim();
      })
  );
});

// اعتراض الطلبات
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // تجاهل طلبات POST والطلبات غير GET
  if (request.method !== 'GET') {
    return;
  }
  
  // تجاهل طلبات API الخارجية
  if (url.origin !== self.location.origin) {
    return;
  }
  
  event.respondWith(
    caches.match(request)
      .then((response) => {
        // إذا وجد في التخزين المؤقت
        if (response) {
          console.log('🔵 Service Worker: Serving from cache:', request.url);
          return response;
        }
        
        // إذا لم يوجد، احصل عليه من الشبكة
        return fetch(request)
          .then((networkResponse) => {
            // تحقق من أن الاستجابة صالحة
            if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
              return networkResponse;
            }
            
            // انسخ الاستجابة للتخزين المؤقت
            const responseToCache = networkResponse.clone();
            
            caches.open(DYNAMIC_CACHE)
              .then((cache) => {
                cache.put(request, responseToCache);
                console.log('🔵 Service Worker: Cached dynamic response:', request.url);
              });
            
            return networkResponse;
          })
          .catch((error) => {
            console.error('🔵 Service Worker: Fetch failed:', error);
            
            // إرجاع صفحة offline إذا فشل الطلب
            if (request.destination === 'document') {
              return caches.match('/offline.html');
            }
          });
      })
  );
});

// معالجة الرسائل من التطبيق الرئيسي
self.addEventListener('message', (event) => {
  const { type, data } = event.data;
  
  switch (type) {
    case 'SKIP_WAITING':
      self.skipWaiting();
      break;
      
    case 'GET_VERSION':
      event.ports[0].postMessage({ version: CACHE_NAME });
      break;
      
    case 'CLEAR_CACHE':
      event.waitUntil(
        caches.keys()
          .then((cacheNames) => {
            return Promise.all(
              cacheNames.map((cacheName) => caches.delete(cacheName))
            );
          })
          .then(() => {
            event.ports[0].postMessage({ success: true });
          })
      );
      break;
      
    case 'UPDATE_CACHE':
      event.waitUntil(
        caches.open(STATIC_CACHE)
          .then((cache) => {
            return cache.addAll(STATIC_FILES);
          })
          .then(() => {
            event.ports[0].postMessage({ success: true });
          })
      );
      break;
  }
});

// معالجة الإشعارات
self.addEventListener('push', (event) => {
  console.log('🔵 Service Worker: Push notification received');
  
  const options = {
    body: event.data ? event.data.text() : 'إشعار جديد من التطبيق الخارق للعلامة الزرقاء',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    },
    actions: [
      {
        action: 'explore',
        title: 'فتح التطبيق',
        icon: '/icons/icon-72x72.png'
      },
      {
        action: 'close',
        title: 'إغلاق',
        icon: '/icons/icon-72x72.png'
      }
    ]
  };
  
  event.waitUntil(
    self.registration.showNotification('🔵 التطبيق الخارق للعلامة الزرقاء', options)
  );
});

// معالجة النقر على الإشعارات
self.addEventListener('notificationclick', (event) => {
  console.log('🔵 Service Worker: Notification clicked');
  
  event.notification.close();
  
  if (event.action === 'explore') {
    event.waitUntil(
      clients.openWindow('/')
    );
  }
});

// معالجة التزامن في الخلفية
self.addEventListener('sync', (event) => {
  console.log('🔵 Service Worker: Background sync triggered:', event.tag);
  
  if (event.tag === 'background-sync') {
    event.waitUntil(
      // تنفيذ المهام في الخلفية
      performBackgroundSync()
    );
  }
});

// دالة تنفيذ المهام في الخلفية
async function performBackgroundSync() {
  try {
    console.log('🔵 Service Worker: Performing background sync...');
    
    // تحديث البيانات
    await updateAppData();
    
    // إرسال إشعار بالنجاح
    self.registration.showNotification('🔵 التطبيق الخارق للعلامة الزرقاء', {
      body: 'تم تحديث البيانات بنجاح',
      icon: '/icons/icon-192x192.png'
    });
    
  } catch (error) {
    console.error('🔵 Service Worker: Background sync failed:', error);
    
    // إرسال إشعار بالفشل
    self.registration.showNotification('🔵 التطبيق الخارق للعلامة الزرقاء', {
      body: 'فشل في تحديث البيانات',
      icon: '/icons/icon-192x192.png'
    });
  }
}

// دالة تحديث بيانات التطبيق
async function updateAppData() {
  // هنا يمكن إضافة منطق تحديث البيانات
  // مثل فحص الإيميلات الجديدة أو تحديث حالة التوثيق
  
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('🔵 Service Worker: App data updated');
      resolve();
    }, 2000);
  });
}

// معالجة الأخطاء
self.addEventListener('error', (event) => {
  console.error('🔵 Service Worker: Error occurred:', event.error);
});

self.addEventListener('unhandledrejection', (event) => {
  console.error('🔵 Service Worker: Unhandled promise rejection:', event.reason);
});

console.log('🔵 Service Worker: Loaded successfully');