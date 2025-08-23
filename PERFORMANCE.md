# ⚡ دليل الأداء - Blue Badge PWA

## 🎯 **نظرة عامة**

**Blue Badge PWA** مصمم ليكون سريعاً وفعالاً، مع التركيز على تجربة مستخدم ممتازة عبر جميع الأجهزة والاتصالات.

## 📊 **مؤشرات الأداء الرئيسية (KPIs)**

### **🚀 Core Web Vitals**
- **LCP (Largest Contentful Paint)**: < 2.5 ثانية
- **FID (First Input Delay)**: < 100 مللي ثانية
- **CLS (Cumulative Layout Shift)**: < 0.1

### **⚡ مؤشرات الأداء**
- **Time to First Byte (TTFB)**: < 600 مللي ثانية
- **First Contentful Paint (FCP)**: < 1.8 ثانية
- **Speed Index**: < 3.4 ثانية
- **Total Blocking Time (TBT)**: < 300 مللي ثانية

### **📱 مؤشرات PWA**
- **Install Time**: < 5 ثانية
- **Launch Time**: < 2 ثانية
- **Offline Performance**: 100% متاح
- **Cache Hit Rate**: > 90%

## 🔧 **تحسينات الأداء**

### **📦 Bundle Optimization**

#### **Code Splitting**
```typescript
// Lazy Loading for Routes
import { lazy, Suspense } from 'react';

const VerificationForm = lazy(() => import('./VerificationForm'));
const MerchantCenter = lazy(() => import('./MerchantCenter'));
const Documents = lazy(() => import('./Documents'));
const Monitoring = lazy(() => import('./Monitoring'));

// Route-based Code Splitting
const App = () => {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/verification" element={<VerificationForm />} />
        <Route path="/merchant-center" element={<MerchantCenter />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/monitoring" element={<Monitoring />} />
      </Routes>
    </Suspense>
  );
};
```

#### **Tree Shaking**
```typescript
// Import only what you need
import { useState, useEffect } from 'react';
import { debounce } from 'lodash-es';

// Instead of
// import _ from 'lodash';
// const debounced = _.debounce(fn, 300);
```

#### **Dynamic Imports**
```typescript
// Dynamic imports for heavy components
const HeavyComponent = lazy(() => {
  return new Promise((resolve) => {
    // Load only when needed
    import('./HeavyComponent').then((module) => {
      resolve(module);
    });
  });
});
```

### **🖼️ Image Optimization**

#### **Responsive Images**
```html
<!-- Responsive images with srcset -->
<img 
  src="image-300w.jpg"
  srcset="
    image-300w.jpg 300w,
    image-600w.jpg 600w,
    image-900w.jpg 900w
  "
  sizes="(max-width: 600px) 300px, (max-width: 900px) 600px, 900px"
  alt="Responsive image"
  loading="lazy"
/>
```

#### **WebP Format**
```typescript
// Check WebP support and serve appropriate format
const supportsWebP = () => {
  const canvas = document.createElement('canvas');
  canvas.width = 1;
  canvas.height = 1;
  return canvas.toDataURL('image/webp').indexOf('data:image/webp') === 0;
};

const getImageUrl = (filename: string) => {
  const baseName = filename.replace(/\.[^/.]+$/, '');
  const extension = supportsWebP() ? 'webp' : 'jpg';
  return `${baseName}.${extension}`;
};
```

#### **Lazy Loading**
```typescript
// Intersection Observer for lazy loading
const useLazyImage = (src: string) => {
  const [imageSrc, setImageSrc] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setImageSrc(src);
          observer.unobserve(entry.target);
        }
      });
    });

    return () => observer.disconnect();
  }, [src]);

  return { imageSrc, isLoaded };
};
```

### **💾 Caching Strategies**

#### **Service Worker Caching**
```typescript
// Service Worker with multiple cache strategies
const CACHE_NAME = 'blue-badge-v1';
const STATIC_CACHE = 'static-v1';
const DYNAMIC_CACHE = 'dynamic-v1';

// Cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/static/js/bundle.js',
        '/static/css/main.css',
        '/manifest.json',
        '/offline.html'
      ]);
    })
  );
});

// Cache strategy: Cache First for static assets
self.addEventListener('fetch', (event) => {
  if (event.request.destination === 'style' || 
      event.request.destination === 'script' ||
      event.request.destination === 'image') {
    event.respondWith(
      caches.match(event.request).then((response) => {
        return response || fetch(event.request).then((fetchResponse) => {
          return caches.open(DYNAMIC_CACHE).then((cache) => {
            cache.put(event.request, fetchResponse.clone());
            return fetchResponse;
          });
        });
      })
    );
  }
});
```

#### **HTTP Caching Headers**
```nginx
# Nginx caching configuration
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
    add_header Vary Accept-Encoding;
}

location ~* \.(html|json|xml)$ {
    expires 1h;
    add_header Cache-Control "public, must-revalidate";
}
```

### **🔍 Database Optimization**

#### **Indexing Strategy**
```sql
-- Optimize queries with proper indexing
CREATE INDEX idx_verifications_user_id ON verifications(user_id);
CREATE INDEX idx_verifications_status ON verifications(status);
CREATE INDEX idx_verifications_created_at ON verifications(created_at);

-- Composite index for common queries
CREATE INDEX idx_verifications_user_status ON verifications(user_id, status);

-- Partial index for active verifications
CREATE INDEX idx_verifications_active ON verifications(user_id) 
WHERE status IN ('pending', 'in_progress');
```

#### **Query Optimization**
```typescript
// Optimize database queries
const getVerifications = async (userId: string, status?: string) => {
  const query = {
    userId,
    ...(status && { status })
  };

  // Use projection to select only needed fields
  const verifications = await Verification.find(query)
    .select('id status businessName createdAt')
    .sort({ createdAt: -1 })
    .limit(20)
    .lean(); // Convert to plain JavaScript objects

  return verifications;
};
```

## 📊 **مراقبة الأداء**

### **🔍 Performance Monitoring**

#### **Core Web Vitals Tracking**
```typescript
// Track Core Web Vitals
const trackCoreWebVitals = () => {
  // LCP
  new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (entry.entryType === 'largest-contentful-paint') {
        const lcp = entry.startTime;
        console.log('LCP:', lcp);
        
        // Send to analytics
        if (lcp > 2500) {
          sendToAnalytics('performance', { metric: 'LCP', value: lcp, poor: true });
        }
      }
    }
  }).observe({ entryTypes: ['largest-contentful-paint'] });

  // FID
  new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (entry.entryType === 'first-input') {
        const fid = entry.processingStart - entry.startTime;
        console.log('FID:', fid);
        
        if (fid > 100) {
          sendToAnalytics('performance', { metric: 'FID', value: fid, poor: true });
        }
      }
    }
  }).observe({ entryTypes: ['first-input'] });

  // CLS
  let clsValue = 0;
  new PerformanceObserver((entryList) => {
    for (const entry of entryList.getEntries()) {
      if (entry.entryType === 'layout-shift') {
        clsValue += (entry as any).value;
        console.log('CLS:', clsValue);
        
        if (clsValue > 0.1) {
          sendToAnalytics('performance', { metric: 'CLS', value: clsValue, poor: true });
        }
      }
    }
  }).observe({ entryList: ['layout-shift'] });
};
```

#### **Custom Performance Metrics**
```typescript
// Track custom performance metrics
const trackCustomMetrics = () => {
  // Time to Interactive
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.name === 'TTI') {
        console.log('TTI:', entry.startTime);
        sendToAnalytics('performance', { metric: 'TTI', value: entry.startTime });
      }
    }
  });

  observer.observe({ entryTypes: ['measure'] });

  // Measure TTI
  performance.mark('tti-start');
  
  // When app becomes interactive
  window.addEventListener('load', () => {
    performance.mark('tti-end');
    performance.measure('TTI', 'tti-start', 'tti-end');
  });
};
```

### **📈 Performance Analytics**

#### **Real-time Monitoring Dashboard**
```typescript
// Performance dashboard data
interface PerformanceMetrics {
  lcp: number;
  fid: number;
  cls: number;
  ttfb: number;
  fcp: number;
  timestamp: number;
}

class PerformanceMonitor {
  private metrics: PerformanceMetrics[] = [];
  private maxMetrics = 100;

  addMetric(metric: PerformanceMetrics) {
    this.metrics.push(metric);
    
    // Keep only recent metrics
    if (this.metrics.length > this.maxMetrics) {
      this.metrics.shift();
    }
  }

  getAverageMetrics(): PerformanceMetrics {
    const sum = this.metrics.reduce((acc, metric) => ({
      lcp: acc.lcp + metric.lcp,
      fid: acc.fid + metric.fid,
      cls: acc.cls + metric.cls,
      ttfb: acc.ttfb + metric.ttfb,
      fcp: acc.fcp + metric.fcp,
      timestamp: Date.now()
    }), {
      lcp: 0, fid: 0, cls: 0, ttfb: 0, fcp: 0, timestamp: 0
    });

    const count = this.metrics.length;
    
    return {
      lcp: sum.lcp / count,
      fid: sum.fid / count,
      cls: sum.cls / count,
      ttfb: sum.ttfb / count,
      fcp: sum.fcp / count,
      timestamp: sum.timestamp
    };
  }

  getPerformanceScore(): number {
    const avg = this.getAverageMetrics();
    
    // Calculate performance score (0-100)
    let score = 100;
    
    if (avg.lcp > 2500) score -= 20;
    if (avg.fid > 100) score -= 20;
    if (avg.cls > 0.1) score -= 20;
    if (avg.ttfb > 600) score -= 20;
    if (avg.fcp > 1800) score -= 20;
    
    return Math.max(0, score);
  }
}
```

## 🚀 **تحسينات PWA**

### **📱 Offline Performance**

#### **Offline-First Strategy**
```typescript
// Offline-first data management
class OfflineDataManager {
  private db: IDBDatabase | null = null;

  async init() {
    this.db = await this.openDatabase();
  }

  private openDatabase(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open('BlueBadgeDB', 1);
      
      request.onerror = () => reject(request.error);
      request.onsuccess = () => resolve(request.result);
      
      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        // Create object stores
        if (!db.objectStoreNames.contains('verifications')) {
          db.createObjectStore('verifications', { keyPath: 'id' });
        }
        
        if (!db.objectStoreNames.contains('documents')) {
          db.createObjectStore('documents', { keyPath: 'id' });
        }
      };
    });
  }

  async saveVerification(verification: any) {
    if (!this.db) return;
    
    const transaction = this.db.transaction(['verifications'], 'readwrite');
    const store = transaction.objectStore('verifications');
    
    await store.put(verification);
  }

  async getVerifications(): Promise<any[]> {
    if (!this.db) return [];
    
    const transaction = this.db.transaction(['verifications'], 'readonly');
    const store = transaction.objectStore('verifications');
    
    return new Promise((resolve, reject) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
}
```

#### **Background Sync**
```typescript
// Background sync for offline actions
class BackgroundSyncManager {
  async registerBackgroundSync() {
    if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
      const registration = await navigator.serviceWorker.ready;
      
      // Register background sync
      await registration.sync.register('background-sync');
    }
  }

  async queueAction(action: string, data: any) {
    // Store action in IndexedDB for later sync
    const syncQueue = await this.getSyncQueue();
    syncQueue.push({ action, data, timestamp: Date.now() });
    
    await this.saveSyncQueue(syncQueue);
    
    // Request background sync
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready;
      await registration.sync.register('background-sync');
    }
  }

  private async getSyncQueue(): Promise<any[]> {
    // Implementation to get sync queue from IndexedDB
    return [];
  }

  private async saveSyncQueue(queue: any[]): Promise<void> {
    // Implementation to save sync queue to IndexedDB
  }
}
```

### **⚡ App Shell Architecture**

#### **App Shell Implementation**
```typescript
// App Shell for fast loading
const AppShell = () => {
  return (
    <div className="app-shell">
      <Header />
      <Navigation />
      <main className="main-content">
        <Suspense fallback={<LoadingSpinner />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
};

// Preload critical resources
const preloadCriticalResources = () => {
  const criticalResources = [
    '/static/css/critical.css',
    '/static/js/critical.js',
    '/static/fonts/main-font.woff2'
  ];

  criticalResources.forEach(resource => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = resource;
    link.as = resource.endsWith('.css') ? 'style' : 'script';
    document.head.appendChild(link);
  });
};
```

## 🧪 **اختبارات الأداء**

### **🔍 Performance Testing Tools**

#### **Lighthouse CI**
```yaml
# .lighthouserc.yml
ci:
  collect:
    url: ['http://localhost:3000']
    startServerCommand: 'npm start'
    startServerReadyPattern: 'ready'
  assert:
    assertions:
      'categories:performance': ['warn', {'minScore': 0.9}]
      'categories:accessibility': ['error', {'minScore': 0.9}]
      'categories:best-practices': ['warn', {'minScore': 0.9}]
      'categories:seo': ['warn', {'minScore': 0.9}]
  upload:
    target: 'temporary-public-storage'
```

#### **WebPageTest**
```typescript
// WebPageTest integration
class WebPageTestRunner {
  async runTest(url: string, options: any = {}) {
    const response = await fetch('https://www.webpagetest.org/runtest.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        url,
        k: process.env.WEBPAGETEST_API_KEY,
        f: 'json',
        ...options
      })
    });

    const result = await response.json();
    return result;
  }

  async getTestResults(testId: string) {
    const response = await fetch(
      `https://www.webpagetest.org/jsonResult.php?test=${testId}`
    );
    
    return await response.json();
  }
}
```

### **📊 Performance Budgets**

#### **Bundle Size Budgets**
```json
// .bundle-budgets.json
{
  "bundles": [
    {
      "name": "main",
      "maxSize": "200KB",
      "maxInitialSize": "100KB"
    },
    {
      "name": "vendor",
      "maxSize": "500KB",
      "maxInitialSize": "200KB"
    }
  ],
  "assets": [
    {
      "name": "images",
      "maxSize": "1MB"
    },
    {
      "name": "fonts",
      "maxSize": "500KB"
    }
  ]
}
```

#### **Performance Budgets**
```typescript
// Performance budget checker
class PerformanceBudgetChecker {
  private budgets = {
    lcp: 2500,
    fid: 100,
    cls: 0.1,
    ttfb: 600,
    fcp: 1800
  };

  checkBudget(metrics: PerformanceMetrics): boolean {
    let withinBudget = true;
    
    Object.entries(this.budgets).forEach(([metric, budget]) => {
      const value = metrics[metric as keyof PerformanceMetrics];
      if (value > budget) {
        console.warn(`${metric} exceeds budget: ${value} > ${budget}`);
        withinBudget = false;
      }
    });
    
    return withinBudget;
  }
}
```

## 📱 **تحسينات الأجهزة المحمولة**

### **📱 Mobile-First Optimization**

#### **Touch Optimization**
```typescript
// Touch-friendly interactions
const useTouchOptimization = () => {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch('ontouchstart' in window);
  }, []);

  const touchProps = isTouch ? {
    style: { minHeight: '44px', minWidth: '44px' },
    className: 'touch-friendly'
  } : {};

  return { isTouch, touchProps };
};
```

#### **Responsive Images**
```typescript
// Responsive image loading
const useResponsiveImage = (src: string, sizes: string) => {
  const [imageSrc, setImageSrc] = useState('');

  useEffect(() => {
    const img = new Image();
    img.src = src;
    img.sizes = sizes;
    
    img.onload = () => {
      setImageSrc(src);
    };
  }, [src, sizes]);

  return imageSrc;
};
```

---

## 🎉 **الخلاصة**

**Blue Badge PWA** مصمم ليكون سريعاً وفعالاً، مع التركيز على تجربة مستخدم ممتازة.

### **مميزات الأداء:**
- ⚡ **سرعة فائقة** - تحميل سريع
- 📱 **محسن للموبايل** - تجربة ممتازة
- 💾 **يعمل بدون إنترنت** - PWA متقدم
- 🔍 **مراقبة مستمرة** - تتبع الأداء
- 🧪 **اختبارات شاملة** - جودة عالية

### **أدوات التحسين:**
- 📊 **Core Web Vitals** - مؤشرات الأداء
- 🖼️ **تحسين الصور** - WebP و Lazy Loading
- 💾 **استراتيجيات التخزين** - Service Worker
- 🔍 **مراقبة الأداء** - Real-time monitoring
- 📱 **تحسين الموبايل** - Touch-friendly

**معاً نحو أداء أفضل! ⚡✨**