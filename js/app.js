// ===== التطبيق الرئيسي للعلامة الزرقاء =====

class BlueBadgeApp {
    constructor() {
        this.appData = {
            business: {
                name: '',
                domain: '',
                country: '',
                phone: '',
                address: '',
                email: ''
            },
            tempMails: [],
            dnsChecks: [],
            complaints: [],
            verifications: [],
            documents: [],
            progress: 0
        };
        
        this.currentTheme = 'dark';
        this.isOnline = navigator.onLine;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadAppData();
        this.setupTheme();
        this.setupOnlineStatus();
        this.showWelcomeMessage();
    }
    
    setupEventListeners() {
        // نموذج الإعداد
        const setupForm = document.getElementById('setupForm');
        if (setupForm) {
            setupForm.addEventListener('submit', (e) => this.handleSetupSubmit(e));
        }
        
        // تبديل المظهر
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
        
        // زر التثبيت
        const installBtn = document.getElementById('installBtn');
        if (installBtn) {
            installBtn.addEventListener('click', () => this.installApp());
        }
        
        // مراقبة حالة الاتصال
        window.addEventListener('online', () => this.handleOnlineStatus(true));
        window.addEventListener('offline', () => this.handleOnlineStatus(false));
        
        // حفظ البيانات عند إغلاق الصفحة
        window.addEventListener('beforeunload', () => this.saveAppData());
        
        // مراقبة التغييرات في النموذج
        this.setupFormAutoSave();
    }
    
    setupFormAutoSave() {
        const formInputs = document.querySelectorAll('#setupForm input, #setupForm select, #setupForm textarea');
        formInputs.forEach(input => {
            input.addEventListener('change', () => {
                this.saveFormData();
            });
        });
    }
    
    handleSetupSubmit(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const businessData = {
            name: formData.get('businessName'),
            domain: formData.get('domain'),
            country: formData.get('country'),
            phone: formData.get('phone'),
            address: formData.get('address'),
            email: formData.get('email')
        };
        
        // التحقق من صحة البيانات
        if (this.validateBusinessData(businessData)) {
            this.appData.business = businessData;
            this.saveAppData();
            this.showToast('تم حفظ البيانات بنجاح!', 'success');
            this.updateProgress();
            
            // الانتقال إلى التبويب التالي
            this.switchToTab('temp-mail');
        } else {
            this.showToast('يرجى ملء جميع الحقول المطلوبة', 'danger');
        }
    }
    
    validateBusinessData(data) {
        return data.name && data.domain && data.country && data.phone && data.address && data.email;
    }
    
    saveFormData() {
        const form = document.getElementById('setupForm');
        if (form) {
            const formData = new FormData(form);
            const businessData = {
                name: formData.get('businessName'),
                domain: formData.get('domain'),
                country: formData.get('country'),
                phone: formData.get('phone'),
                address: formData.get('address'),
                email: formData.get('email')
            };
            
            // حفظ البيانات في التخزين المحلي
            localStorage.setItem('blueBadgeBusinessData', JSON.stringify(businessData));
        }
    }
    
    loadAppData() {
        try {
            // تحميل بيانات النشاط التجاري
            const savedBusinessData = localStorage.getItem('blueBadgeBusinessData');
            if (savedBusinessData) {
                this.appData.business = JSON.parse(savedBusinessData);
                this.populateForm();
            }
            
            // تحميل البيانات الأخرى
            const savedAppData = localStorage.getItem('blueBadgeAppData');
            if (savedAppData) {
                const parsed = JSON.parse(savedAppData);
                this.appData = { ...this.appData, ...parsed };
            }
            
            // تحديث التقدم
            this.updateProgress();
            
        } catch (error) {
            console.error('خطأ في تحميل البيانات:', error);
            this.showToast('خطأ في تحميل البيانات المحفوظة', 'danger');
        }
    }
    
    populateForm() {
        const { business } = this.appData;
        
        if (business.name) document.getElementById('businessName').value = business.name;
        if (business.domain) document.getElementById('domain').value = business.domain;
        if (business.country) document.getElementById('country').value = business.country;
        if (business.phone) document.getElementById('phone').value = business.phone;
        if (business.address) document.getElementById('address').value = business.address;
        if (business.email) document.getElementById('email').value = business.email;
    }
    
    saveAppData() {
        try {
            localStorage.setItem('blueBadgeAppData', JSON.stringify(this.appData));
        } catch (error) {
            console.error('خطأ في حفظ البيانات:', error);
        }
    }
    
    setupTheme() {
        const savedTheme = localStorage.getItem('blueBadgeTheme') || 'dark';
        this.setTheme(savedTheme);
    }
    
    setTheme(theme) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('blueBadgeTheme', theme);
        
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.innerHTML = theme === 'dark' ? '☀️ تبديل المظهر' : '🌙 تبديل المظهر';
        }
    }
    
    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
        this.showToast(`تم تبديل المظهر إلى ${newTheme === 'dark' ? 'الداكن' : 'الفاتح'}`, 'info');
    }
    
    setupOnlineStatus() {
        this.updateOnlineStatus();
        
        // تحديث حالة الاتصال كل 30 ثانية
        setInterval(() => {
            this.updateOnlineStatus();
        }, 30000);
    }
    
    updateOnlineStatus() {
        this.isOnline = navigator.onLine;
        
        // إظهار مؤشر الحالة
        if (!this.isOnline) {
            this.showToast('أنت غير متصل بالإنترنت', 'warning');
        }
    }
    
    handleOnlineStatus(isOnline) {
        this.isOnline = isOnline;
        
        if (isOnline) {
            this.showToast('تم استعادة الاتصال بالإنترنت', 'success');
            // مزامنة البيانات
            this.syncData();
        } else {
            this.showToast('فقد الاتصال بالإنترنت', 'warning');
        }
    }
    
    syncData() {
        // هنا يمكن إضافة منطق مزامنة البيانات مع الخادم
        console.log('مزامنة البيانات...');
    }
    
    switchToTab(tabName) {
        // إخفاء جميع التبويبات
        const tabContents = document.querySelectorAll('.tab-content');
        tabContents.forEach(content => content.classList.remove('active'));
        
        // إزالة التفعيل من جميع أزرار التبويب
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => tab.classList.remove('active'));
        
        // إظهار التبويب المطلوب
        const targetTab = document.getElementById(tabName);
        if (targetTab) {
            targetTab.classList.add('active');
        }
        
        // تفعيل زر التبويب
        const targetNavTab = document.querySelector(`[data-tab="${tabName}"]`);
        if (targetNavTab) {
            targetNavTab.classList.add('active');
        }
        
        // حفظ التبويب النشط
        localStorage.setItem('blueBadgeActiveTab', tabName);
    }
    
    updateProgress() {
        let completed = 0;
        let total = 0;
        
        // حساب التقدم بناءً على البيانات المكتملة
        if (this.appData.business.name) completed++;
        if (this.appData.business.domain) completed++;
        if (this.appData.business.country) completed++;
        if (this.appData.business.phone) completed++;
        if (this.appData.business.address) completed++;
        if (this.appData.business.email) completed++;
        total += 6;
        
        if (this.appData.tempMails.length > 0) completed++;
        total++;
        
        if (this.appData.dnsChecks.length > 0) completed++;
        total++;
        
        if (this.appData.complaints.length > 0) completed++;
        total++;
        
        if (this.appData.verifications.length > 0) completed++;
        total++;
        
        if (this.appData.documents.length > 0) completed++;
        total++;
        
        this.appData.progress = Math.round((completed / total) * 100);
        
        // تحديث شريط التقدم
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        if (progressFill) {
            progressFill.style.width = `${this.appData.progress}%`;
        }
        
        if (progressText) {
            progressText.textContent = `${this.appData.progress}% مكتمل`;
        }
        
        // حفظ التقدم
        this.saveAppData();
    }
    
    showToast(message, type = 'info') {
        // إنشاء عنصر Toast
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <span>${message}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">×</button>
        `;
        
        // إضافة إلى الحاوية
        let toastContainer = document.querySelector('.toast-container');
        if (!toastContainer) {
            toastContainer = document.createElement('div');
            toastContainer.className = 'toast-container';
            document.body.appendChild(toastContainer);
        }
        
        toastContainer.appendChild(toast);
        
        // إزالة تلقائية بعد 5 ثوانٍ
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 5000);
    }
    
    showWelcomeMessage() {
        const isFirstVisit = !localStorage.getItem('blueBadgeFirstVisit');
        
        if (isFirstVisit) {
            setTimeout(() => {
                this.showToast('مرحباً بك في التطبيق الخارق للعلامة الزرقاء! 🎉', 'success');
                localStorage.setItem('blueBadgeFirstVisit', 'true');
            }, 1000);
        }
    }
    
    installApp() {
        // منطق تثبيت التطبيق
        if (window.deferredPrompt) {
            window.deferredPrompt.prompt();
            window.deferredPrompt.userChoice.then((choiceResult) => {
                if (choiceResult.outcome === 'accepted') {
                    this.showToast('تم تثبيت التطبيق بنجاح! 📱', 'success');
                }
                window.deferredPrompt = null;
            });
        }
    }
    
    // دوال مساعدة
    formatDate(date) {
        return new Intl.DateTimeFormat('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        }).format(date);
    }
    
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
    
    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showToast('تم نسخ النص إلى الحافظة', 'success');
        }).catch(() => {
            this.showToast('فشل في نسخ النص', 'danger');
        });
    }
    
    downloadFile(content, filename, type = 'text/plain') {
        const blob = new Blob([content], { type });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    
    // دوال إدارة البيانات
    addTempMail(email) {
        const tempMail = {
            id: this.generateId(),
            email,
            createdAt: new Date(),
            messages: []
        };
        
        this.appData.tempMails.push(tempMail);
        this.saveAppData();
        this.updateProgress();
        
        return tempMail;
    }
    
    addDNSCheck(domain, results) {
        const dnsCheck = {
            id: this.generateId(),
            domain,
            results,
            createdAt: new Date()
        };
        
        this.appData.dnsChecks.push(dnsCheck);
        this.saveAppData();
        this.updateProgress();
        
        return dnsCheck;
    }
    
    addComplaint(type, content) {
        const complaint = {
            id: this.generateId(),
            type,
            content,
            createdAt: new Date(),
            status: 'pending'
        };
        
        this.appData.complaints.push(complaint);
        this.saveAppData();
        this.updateProgress();
        
        return complaint;
    }
    
    addVerification(data) {
        const verification = {
            id: this.generateId(),
            ...data,
            createdAt: new Date(),
            status: 'pending'
        };
        
        this.appData.verifications.push(verification);
        this.saveAppData();
        this.updateProgress();
        
        return verification;
    }
    
    addDocument(type, content) {
        const document = {
            id: this.generateId(),
            type,
            content,
            createdAt: new Date()
        };
        
        this.appData.documents.push(document);
        this.saveAppData();
        this.updateProgress();
        
        return document;
    }
}

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => {
    window.blueBadgeApp = new BlueBadgeApp();
    
    // إظهار رسالة التحميل
    console.log('🔵 التطبيق الخارق للعلامة الزرقاء تم تحميله بنجاح!');
});

// دعم Service Worker
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then((registration) => {
                console.log('🔵 Service Worker تم تسجيله بنجاح:', registration.scope);
            })
            .catch((error) => {
                console.error('🔵 فشل في تسجيل Service Worker:', error);
            });
    });
}

// دعم تثبيت التطبيق
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    
    const installBtn = document.getElementById('installBtn');
    if (installBtn) {
        installBtn.style.display = 'inline-flex';
    }
});

// دعم التثبيت التلقائي
window.addEventListener('appinstalled', () => {
    console.log('🔵 تم تثبيت التطبيق بنجاح!');
    window.deferredPrompt = null;
});