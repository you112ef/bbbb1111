// ===== إدارة PWA والتثبيت =====

class PWAManager {
    constructor() {
        this.deferredPrompt = null;
        this.isInstalled = false;
        this.isStandalone = false;
        
        this.init();
    }
    
    init() {
        this.checkInstallationStatus();
        this.setupInstallPrompt();
        this.setupAppInstalled();
        this.setupBeforeInstallPrompt();
        this.setupServiceWorker();
        this.setupOfflineSupport();
        this.setupPushNotifications();
        this.setupBackgroundSync();
        this.setupAppUpdate();
    }
    
    checkInstallationStatus() {
        // التحقق من حالة التثبيت
        this.isInstalled = window.matchMedia('(display-mode: standalone)').matches ||
                          window.navigator.standalone === true;
        
        this.isStandalone = this.isInstalled;
        
        // إضافة فئة للجسم
        if (this.isStandalone) {
            document.body.classList.add('pwa-installed');
        }
        
        console.log('🔵 PWA Status:', {
            isInstalled: this.isInstalled,
            isStandalone: this.isStandalone
        });
    }
    
    setupInstallPrompt() {
        const installBtn = document.getElementById('installBtn');
        if (installBtn) {
            installBtn.addEventListener('click', () => {
                this.promptInstall();
            });
        }
    }
    
    setupBeforeInstallPrompt() {
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            this.deferredPrompt = e;
            
            // إظهار زر التثبيت
            this.showInstallButton();
            
            console.log('🔵 PWA: Install prompt ready');
        });
    }
    
    setupAppInstalled() {
        window.addEventListener('appinstalled', (e) => {
            this.isInstalled = true;
            this.isStandalone = true;
            
            // إخفاء زر التثبيت
            this.hideInstallButton();
            
            // إظهار رسالة نجاح
            if (window.blueBadgeApp) {
                window.blueBadgeApp.showToast('تم تثبيت التطبيق بنجاح! 📱', 'success');
            }
            
            console.log('🔵 PWA: App installed successfully');
        });
    }
    
    setupServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then((registration) => {
                    console.log('🔵 PWA: Service Worker registered:', registration.scope);
                    
                    // مراقبة تحديثات Service Worker
                    registration.addEventListener('updatefound', () => {
                        const newWorker = registration.installing;
                        newWorker.addEventListener('statechange', () => {
                            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                                this.showUpdateNotification();
                            }
                        });
                    });
                })
                .catch((error) => {
                    console.error('🔵 PWA: Service Worker registration failed:', error);
                });
            
            // مراقبة تغييرات Service Worker
            navigator.serviceWorker.addEventListener('controllerchange', () => {
                console.log('🔵 PWA: Service Worker controller changed');
                window.location.reload();
            });
        }
    }
    
    setupOfflineSupport() {
        // مراقبة حالة الاتصال
        window.addEventListener('online', () => {
            this.handleOnlineStatus(true);
        });
        
        window.addEventListener('offline', () => {
            this.handleOnlineStatus(false);
        });
        
        // إضافة مؤشر حالة الاتصال
        this.addOnlineStatusIndicator();
    }
    
    setupPushNotifications() {
        if ('Notification' in window && 'serviceWorker' in navigator) {
            // طلب إذن الإشعارات
            if (Notification.permission === 'default') {
                this.requestNotificationPermission();
            }
            
            // إعداد الإشعارات
            this.setupNotificationActions();
        }
    }
    
    setupBackgroundSync() {
        if ('serviceWorker' in navigator && 'sync' in window.ServiceWorkerRegistration.prototype) {
            navigator.serviceWorker.ready.then((registration) => {
                // تسجيل مزامنة في الخلفية
                registration.sync.register('background-sync')
                    .then(() => {
                        console.log('🔵 PWA: Background sync registered');
                    })
                    .catch((error) => {
                        console.error('🔵 PWA: Background sync failed:', error);
                    });
            });
        }
    }
    
    setupAppUpdate() {
        // مراقبة تحديثات التطبيق
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.addEventListener('message', (event) => {
                if (event.data && event.data.type === 'UPDATE_AVAILABLE') {
                    this.showUpdateNotification();
                }
            });
        }
    }
    
    promptInstall() {
        if (this.deferredPrompt) {
            this.deferredPrompt.prompt();
            
            this.deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    console.log('🔵 PWA: User accepted install prompt');
                    if (window.blueBadgeApp) {
                        window.blueBadgeApp.showToast('جاري تثبيت التطبيق...', 'info');
                    }
                } else {
                    console.log('🔵 PWA: User dismissed install prompt');
                }
                
                this.deferredPrompt = null;
                this.hideInstallButton();
            });
        } else {
            console.log('🔵 PWA: Install prompt not available');
            if (window.blueBadgeApp) {
                window.blueBadgeApp.showToast('التطبيق مثبت بالفعل أو غير متاح للتثبيت', 'info');
            }
        }
    }
    
    showInstallButton() {
        const installBtn = document.getElementById('installBtn');
        if (installBtn) {
            installBtn.style.display = 'inline-flex';
            installBtn.classList.add('pulse');
        }
    }
    
    hideInstallButton() {
        const installBtn = document.getElementById('installBtn');
        if (installBtn) {
            installBtn.style.display = 'none';
            installBtn.classList.remove('pulse');
        }
    }
    
    showUpdateNotification() {
        if (window.blueBadgeApp) {
            const updateModal = this.createUpdateModal();
            document.body.appendChild(updateModal);
            
            // إظهار الإشعار
            window.blueBadgeApp.showToast('يتوفر تحديث جديد للتطبيق!', 'info');
        }
    }
    
    createUpdateModal() {
        const modal = document.createElement('div');
        modal.className = 'modal show';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">🔄 تحديث متاح</h3>
                    <button class="modal-close" onclick="this.closest('.modal').remove()">×</button>
                </div>
                <div class="modal-body">
                    <p>يتوفر تحديث جديد للتطبيق. هل تريد تحديثه الآن؟</p>
                    <div class="update-actions">
                        <button class="btn btn-primary" onclick="window.pwaManager.updateApp()">
                            🔄 تحديث الآن
                        </button>
                        <button class="btn btn-secondary" onclick="this.closest('.modal').remove()">
                            لاحقاً
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        return modal;
    }
    
    updateApp() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.getRegistrations().then((registrations) => {
                registrations.forEach((registration) => {
                    registration.update();
                });
            });
        }
        
        // إعادة تحميل الصفحة
        window.location.reload();
    }
    
    handleOnlineStatus(isOnline) {
        if (isOnline) {
            this.hideOfflineIndicator();
            if (window.blueBadgeApp) {
                window.blueBadgeApp.showToast('تم استعادة الاتصال بالإنترنت', 'success');
            }
        } else {
            this.showOfflineIndicator();
            if (window.blueBadgeApp) {
                window.blueBadgeApp.showToast('أنت غير متصل بالإنترنت', 'warning');
            }
        }
    }
    
    addOnlineStatusIndicator() {
        const indicator = document.createElement('div');
        indicator.id = 'online-status-indicator';
        indicator.className = 'online-status-indicator';
        indicator.innerHTML = `
            <div class="status-dot"></div>
            <span class="status-text">متصل</span>
        `;
        
        document.body.appendChild(indicator);
        
        // تحديث الحالة
        this.updateOnlineStatusIndicator();
    }
    
    updateOnlineStatusIndicator() {
        const indicator = document.getElementById('online-status-indicator');
        if (indicator) {
            const isOnline = navigator.onLine;
            indicator.className = `online-status-indicator ${isOnline ? 'online' : 'offline'}`;
            
            const statusText = indicator.querySelector('.status-text');
            if (statusText) {
                statusText.textContent = isOnline ? 'متصل' : 'غير متصل';
            }
        }
    }
    
    showOfflineIndicator() {
        const indicator = document.getElementById('online-status-indicator');
        if (indicator) {
            indicator.classList.add('offline');
        }
    }
    
    hideOfflineIndicator() {
        const indicator = document.getElementById('online-status-indicator');
        if (indicator) {
            indicator.classList.remove('offline');
        }
    }
    
    requestNotificationPermission() {
        Notification.requestPermission().then((permission) => {
            if (permission === 'granted') {
                console.log('🔵 PWA: Notification permission granted');
                this.setupNotificationActions();
            } else {
                console.log('🔵 PWA: Notification permission denied');
            }
        });
    }
    
    setupNotificationActions() {
        // إعداد إجراءات الإشعارات
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.ready.then((registration) => {
                // تسجيل الإشعارات
                registration.showNotification('🔵 التطبيق الخارق للعلامة الزرقاء', {
                    body: 'تم تفعيل الإشعارات بنجاح!',
                    icon: '/icons/icon-192x192.png',
                    badge: '/icons/icon-72x72.png',
                    tag: 'welcome-notification'
                });
            });
        }
    }
    
    sendNotification(title, body, options = {}) {
        if ('Notification' in window && Notification.permission === 'granted') {
            const notification = new Notification(title, {
                icon: '/icons/icon-192x192.png',
                badge: '/icons/icon-72x72.png',
                ...options
            });
            
            // إغلاق تلقائي بعد 5 ثوانٍ
            setTimeout(() => {
                notification.close();
            }, 5000);
            
            return notification;
        }
    }
    
    // دوال مساعدة
    isPWAInstalled() {
        return this.isInstalled;
    }
    
    isStandaloneMode() {
        return this.isStandalone;
    }
    
    getInstallPrompt() {
        return this.deferredPrompt;
    }
    
    // دعم التخزين المحلي
    saveToLocalStorage(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('🔵 PWA: Failed to save to localStorage:', error);
            return false;
        }
    }
    
    loadFromLocalStorage(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (error) {
            console.error('🔵 PWA: Failed to load from localStorage:', error);
            return null;
        }
    }
    
    // دعم IndexedDB
    async saveToIndexedDB(key, value) {
        if ('indexedDB' in window) {
            try {
                const db = await this.openIndexedDB();
                const transaction = db.transaction(['appData'], 'readwrite');
                const store = transaction.objectStore('appData');
                
                await store.put({ key, value, timestamp: Date.now() });
                return true;
            } catch (error) {
                console.error('🔵 PWA: Failed to save to IndexedDB:', error);
                return false;
            }
        }
        return false;
    }
    
    async loadFromIndexedDB(key) {
        if ('indexedDB' in window) {
            try {
                const db = await this.openIndexedDB();
                const transaction = db.transaction(['appData'], 'readonly');
                const store = transaction.objectStore('appData');
                
                const result = await store.get(key);
                return result ? result.value : null;
            } catch (error) {
                console.error('🔵 PWA: Failed to load from IndexedDB:', error);
                return null;
            }
        }
        return null;
    }
    
    async openIndexedDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open('BlueBadgeApp', 1);
            
            request.onerror = () => reject(request.error);
            request.onsuccess = () => resolve(request.result);
            
            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                if (!db.objectStoreNames.contains('appData')) {
                    db.createObjectStore('appData', { keyPath: 'key' });
                }
            };
        });
    }
}

// تهيئة مدير PWA
document.addEventListener('DOMContentLoaded', () => {
    window.pwaManager = new PWAManager();
    
    // إضافة أنماط CSS للإشعارات
    const style = document.createElement('style');
    style.textContent = `
        .online-status-indicator {
            position: fixed;
            top: 20px;
            left: 20px;
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 8px 12px;
            background: var(--card-bg);
            border: 1px solid var(--border-color);
            border-radius: 20px;
            font-size: 12px;
            color: var(--text-primary);
            box-shadow: var(--shadow-md);
        }
        
        .online-status-indicator.online .status-dot {
            background-color: var(--success-color);
        }
        
        .online-status-indicator.offline .status-dot {
            background-color: var(--danger-color);
        }
        
        .status-dot {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background-color: var(--success-color);
        }
        
        .pulse {
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.05);
            }
            100% {
                transform: scale(1);
            }
        }
        
        .update-actions {
            display: flex;
            gap: 12px;
            margin-top: 16px;
        }
        
        .pwa-installed .install-btn {
            display: none !important;
        }
    `;
    document.head.appendChild(style);
});

// تصدير الكلاس للاستخدام العام
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PWAManager;
}