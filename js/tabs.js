// ===== إدارة التبويبات والتنقل =====

class TabManager {
    constructor() {
        this.currentTab = 'setup';
        this.init();
    }
    
    init() {
        this.setupTabNavigation();
        this.loadActiveTab();
        this.setupTabAnimations();
    }
    
    setupTabNavigation() {
        const navTabs = document.querySelectorAll('.nav-tab');
        
        navTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                const tabName = tab.getAttribute('data-tab');
                this.switchTab(tabName);
            });
        });
        
        // دعم التنقل عبر لوحة المفاتيح
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case '1':
                        e.preventDefault();
                        this.switchTab('setup');
                        break;
                    case '2':
                        e.preventDefault();
                        this.switchTab('temp-mail');
                        break;
                    case '3':
                        e.preventDefault();
                        this.switchTab('dns-check');
                        break;
                    case '4':
                        e.preventDefault();
                        this.switchTab('website-optimize');
                        break;
                    case '5':
                        e.preventDefault();
                        this.switchTab('email-generator');
                        break;
                    case '6':
                        e.preventDefault();
                        this.switchTab('complaints');
                        break;
                    case '7':
                        e.preventDefault();
                        this.switchTab('verification');
                        break;
                    case '8':
                        e.preventDefault();
                        this.switchTab('merchant-center');
                        break;
                    case '9':
                        e.preventDefault();
                        this.switchTab('documents');
                        break;
                    case '0':
                        e.preventDefault();
                        this.switchTab('monitoring');
                        break;
                }
            }
        });
    }
    
    switchTab(tabName) {
        // التحقق من صحة اسم التبويب
        if (!this.isValidTab(tabName)) {
            console.error('تبويب غير صحيح:', tabName);
            return;
        }
        
        // إخفاء التبويب الحالي
        this.hideCurrentTab();
        
        // إظهار التبويب الجديد
        this.showTab(tabName);
        
        // تحديث حالة التنقل
        this.updateNavigationState(tabName);
        
        // حفظ التبويب النشط
        this.saveActiveTab(tabName);
        
        // تحديث العنوان
        this.updateURL(tabName);
        
        // إطلاق حدث تغيير التبويب
        this.dispatchTabChangeEvent(tabName);
        
        // تحديث التبويب الحالي
        this.currentTab = tabName;
        
        // تحميل محتوى التبويب إذا لزم الأمر
        this.loadTabContent(tabName);
    }
    
    isValidTab(tabName) {
        const validTabs = [
            'setup', 'temp-mail', 'dns-check', 'website-optimize',
            'email-generator', 'complaints', 'verification',
            'merchant-center', 'documents', 'monitoring'
        ];
        return validTabs.includes(tabName);
    }
    
    hideCurrentTab() {
        const currentTabContent = document.querySelector('.tab-content.active');
        if (currentTabContent) {
            currentTabContent.classList.remove('active');
            currentTabContent.classList.add('tab-fade-out');
            
            setTimeout(() => {
                currentTabContent.classList.remove('tab-fade-out');
            }, 300);
        }
    }
    
    showTab(tabName) {
        const targetTab = document.getElementById(tabName);
        if (targetTab) {
            targetTab.classList.add('active');
            targetTab.classList.add('tab-fade-in');
            
            setTimeout(() => {
                targetTab.classList.remove('tab-fade-in');
            }, 300);
        }
    }
    
    updateNavigationState(tabName) {
        // إزالة التفعيل من جميع أزرار التبويب
        const navTabs = document.querySelectorAll('.nav-tab');
        navTabs.forEach(tab => {
            tab.classList.remove('active');
            tab.setAttribute('aria-selected', 'false');
        });
        
        // تفعيل زر التبويب المطلوب
        const targetNavTab = document.querySelector(`[data-tab="${tabName}"]`);
        if (targetNavTab) {
            targetNavTab.classList.add('active');
            targetNavTab.setAttribute('aria-selected', 'true');
        }
        
        // تحديث مؤشر التبويب النشط
        this.updateActiveTabIndicator(tabName);
    }
    
    updateActiveTabIndicator(tabName) {
        // إزالة المؤشرات السابقة
        const existingIndicators = document.querySelectorAll('.tab-indicator');
        existingIndicators.forEach(indicator => indicator.remove());
        
        // إنشاء مؤشر جديد
        const targetNavTab = document.querySelector(`[data-tab="${tabName}"]`);
        if (targetNavTab) {
            const indicator = document.createElement('div');
            indicator.className = 'tab-indicator';
            indicator.style.cssText = `
                position: absolute;
                bottom: 0;
                left: 0;
                height: 3px;
                background: linear-gradient(90deg, var(--accent-color), var(--success-color));
                transition: all 0.3s ease;
                border-radius: 2px 2px 0 0;
            `;
            
            const navContainer = targetNavTab.closest('.nav-tabs');
            if (navContainer) {
                navContainer.style.position = 'relative';
                navContainer.appendChild(indicator);
                
                // تحديث موقع المؤشر
                setTimeout(() => {
                    const tabRect = targetNavTab.getBoundingClientRect();
                    const navRect = navContainer.getBoundingClientRect();
                    
                    indicator.style.left = `${tabRect.left - navRect.left}px`;
                    indicator.style.width = `${tabRect.width}px`;
                }, 50);
            }
        }
    }
    
    saveActiveTab(tabName) {
        localStorage.setItem('blueBadgeActiveTab', tabName);
    }
    
    loadActiveTab() {
        const savedTab = localStorage.getItem('blueBadgeActiveTab');
        if (savedTab && this.isValidTab(savedTab)) {
            this.switchTab(savedTab);
        } else {
            // التبويب الافتراضي
            this.switchTab('setup');
        }
    }
    
    updateURL(tabName) {
        const url = new URL(window.location);
        url.hash = tabName;
        window.history.replaceState(null, null, url);
    }
    
    dispatchTabChangeEvent(tabName) {
        const event = new CustomEvent('tabChanged', {
            detail: {
                previousTab: this.currentTab,
                currentTab: tabName
            }
        });
        document.dispatchEvent(event);
    }
    
    loadTabContent(tabName) {
        // تحميل محتوى التبويب حسب الحاجة
        switch(tabName) {
            case 'temp-mail':
                this.loadTempMailContent();
                break;
            case 'dns-check':
                this.loadDNSCheckContent();
                break;
            case 'website-optimize':
                this.loadWebsiteOptimizeContent();
                break;
            case 'email-generator':
                this.loadEmailGeneratorContent();
                break;
            case 'complaints':
                this.loadComplaintsContent();
                break;
            case 'verification':
                this.loadVerificationContent();
                break;
            case 'merchant-center':
                this.loadMerchantCenterContent();
                break;
            case 'documents':
                this.loadDocumentsContent();
                break;
            case 'monitoring':
                this.loadMonitoringContent();
                break;
        }
    }
    
    // دوال تحميل محتوى التبويبات
    loadTempMailContent() {
        // تحديث قائمة الإيميلات المؤقتة
        if (window.blueBadgeApp && window.blueBadgeApp.appData.tempMails) {
            this.updateTempMailList();
        }
    }
    
    loadDNSCheckContent() {
        // تحديث قائمة فحوصات DNS
        if (window.blueBadgeApp && window.blueBadgeApp.appData.dnsChecks) {
            this.updateDNSCheckList();
        }
    }
    
    loadWebsiteOptimizeContent() {
        // تحميل أدوات تحسين الموقع
        console.log('تحميل أدوات تحسين الموقع...');
    }
    
    loadEmailGeneratorContent() {
        // تحميل مولد الإيميلات
        console.log('تحميل مولد الإيميلات...');
    }
    
    loadComplaintsContent() {
        // تحميل محتوى الشكاوى
        if (window.blueBadgeApp && window.blueBadgeApp.appData.complaints) {
            this.updateComplaintsList();
        }
    }
    
    loadVerificationContent() {
        // تحميل محتوى التوثيق
        if (window.blueBadgeApp && window.blueBadgeApp.appData.verifications) {
            this.updateVerificationList();
        }
    }
    
    loadMerchantCenterContent() {
        // تحميل محتوى Merchant Center
        console.log('تحميل محتوى Merchant Center...');
    }
    
    loadDocumentsContent() {
        // تحميل محتوى الوثائق
        if (window.blueBadgeApp && window.blueBadgeApp.appData.documents) {
            this.updateDocumentsList();
        }
    }
    
    loadMonitoringContent() {
        // تحديث إحصائيات المراقبة
        if (window.blueBadgeApp) {
            this.updateMonitoringStats();
        }
    }
    
    // دوال تحديث المحتوى
    updateTempMailList() {
        const mailList = document.getElementById('mailList');
        if (!mailList) return;
        
        const tempMails = window.blueBadgeApp.appData.tempMails;
        
        if (tempMails.length === 0) {
            mailList.innerHTML = '<p class="no-mails">لا توجد رسائل بعد</p>';
            return;
        }
        
        let html = '';
        tempMails.forEach(mail => {
            html += `
                <div class="mail-item">
                    <div class="mail-header">
                        <span class="mail-email">${mail.email}</span>
                        <span class="mail-date">${window.blueBadgeApp.formatDate(mail.createdAt)}</span>
                    </div>
                    <div class="mail-messages">
                        ${mail.messages.length > 0 ? 
                            `<span class="mail-count">${mail.messages.length} رسالة</span>` : 
                            '<span class="no-messages">لا توجد رسائل</span>'
                        }
                    </div>
                </div>
            `;
        });
        
        mailList.innerHTML = html;
    }
    
    updateDNSCheckList() {
        const dnsResults = document.getElementById('dnsResults');
        if (!dnsResults) return;
        
        const dnsChecks = window.blueBadgeApp.appData.dnsChecks;
        
        if (dnsChecks.length === 0) {
            dnsResults.innerHTML = '<p class="no-results">أدخل نطاقاً واضغط على فحص DNS</p>';
            return;
        }
        
        let html = '';
        dnsChecks.forEach(check => {
            html += `
                <div class="dns-item">
                    <div class="dns-header">
                        <span class="dns-domain">${check.domain}</span>
                        <span class="dns-date">${window.blueBadgeApp.formatDate(check.createdAt)}</span>
                    </div>
                    <div class="dns-results-data">
                        <pre>${JSON.stringify(check.results, null, 2)}</pre>
                    </div>
                </div>
            `;
        });
        
        dnsResults.innerHTML = html;
    }
    
    updateComplaintsList() {
        const complaintResult = document.getElementById('complaintResult');
        if (!complaintResult) return;
        
        const complaints = window.blueBadgeApp.appData.complaints;
        
        if (complaints.length === 0) {
            complaintResult.innerHTML = '<p class="no-result">اختر نوع الشكوى واضغط على إنشاء</p>';
            return;
        }
        
        let html = '';
        complaints.forEach(complaint => {
            html += `
                <div class="complaint-item">
                    <div class="complaint-header">
                        <span class="complaint-type">${complaint.type}</span>
                        <span class="complaint-status ${complaint.status}">${complaint.status}</span>
                        <span class="complaint-date">${window.blueBadgeApp.formatDate(complaint.createdAt)}</span>
                    </div>
                    <div class="complaint-content">
                        ${complaint.content}
                    </div>
                </div>
            `;
        });
        
        complaintResult.innerHTML = html;
    }
    
    updateVerificationList() {
        // تحديث قائمة عمليات التوثيق
        console.log('تحديث قائمة عمليات التوثيق...');
    }
    
    updateDocumentsList() {
        // تحديث قائمة الوثائق
        console.log('تحديث قائمة الوثائق...');
    }
    
    updateMonitoringStats() {
        const { appData } = window.blueBadgeApp;
        
        // تحديث إحصائيات الإيميلات
        const emailCount = document.getElementById('emailCount');
        if (emailCount) {
            emailCount.textContent = appData.tempMails.length;
        }
        
        // تحديث إحصائيات DNS
        const dnsCount = document.getElementById('dnsCount');
        if (dnsCount) {
            dnsCount.textContent = appData.dnsChecks.length;
        }
        
        // تحديث إحصائيات الشكاوى
        const complaintCount = document.getElementById('complaintCount');
        if (complaintCount) {
            complaintCount.textContent = appData.complaints.length;
        }
        
        // تحديث إحصائيات التوثيق
        const verificationCount = document.getElementById('verificationCount');
        if (verificationCount) {
            verificationCount.textContent = appData.verifications.length;
        }
    }
    
    setupTabAnimations() {
        // إضافة أنماط CSS للرسوم المتحركة
        const style = document.createElement('style');
        style.textContent = `
            .tab-fade-in {
                animation: tabFadeIn 0.3s ease;
            }
            
            .tab-fade-out {
                animation: tabFadeOut 0.3s ease;
            }
            
            @keyframes tabFadeIn {
                from {
                    opacity: 0;
                    transform: translateY(10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @keyframes tabFadeOut {
                from {
                    opacity: 1;
                    transform: translateY(0);
                }
                to {
                    opacity: 0;
                    transform: translateY(-10px);
                }
            }
            
            .tab-indicator {
                position: absolute;
                bottom: 0;
                left: 0;
                height: 3px;
                background: linear-gradient(90deg, var(--accent-color), var(--success-color));
                transition: all 0.3s ease;
                border-radius: 2px 2px 0 0;
            }
        `;
        document.head.appendChild(style);
    }
    
    // دوال مساعدة
    getCurrentTab() {
        return this.currentTab;
    }
    
    getTabTitle(tabName) {
        const tabTitles = {
            'setup': 'الإعداد الأساسي',
            'temp-mail': 'Temp Mail',
            'dns-check': 'فحص DNS',
            'website-optimize': 'تحسين الموقع',
            'email-generator': 'إنشاء الإيميلات',
            'complaints': 'الشكاوى',
            'verification': 'التوثيق',
            'merchant-center': 'Merchant Center',
            'documents': 'توليد الوثائق',
            'monitoring': 'المراقبة'
        };
        
        return tabTitles[tabName] || tabName;
    }
    
    // دعم التنقل عبر الروابط
    handleHashChange() {
        const hash = window.location.hash.slice(1);
        if (hash && this.isValidTab(hash)) {
            this.switchTab(hash);
        }
    }
}

// تهيئة مدير التبويبات
document.addEventListener('DOMContentLoaded', () => {
    window.tabManager = new TabManager();
    
    // مراقبة تغييرات الرابط
    window.addEventListener('hashchange', () => {
        window.tabManager.handleHashChange();
    });
    
    // مراقبة تغييرات التبويب
    document.addEventListener('tabChanged', (e) => {
        console.log('تم تغيير التبويب من', e.detail.previousTab, 'إلى', e.detail.currentTab);
        
        // تحديث العنوان
        document.title = `🔵 ${window.tabManager.getTabTitle(e.detail.currentTab)} - التطبيق الخارق للعلامة الزرقاء`;
    });
});

// تصدير الكلاس للاستخدام العام
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TabManager;
}