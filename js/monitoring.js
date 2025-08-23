class MonitoringManager {
    constructor() {
        this.monitoringData = {
            performance: {},
            security: {},
            traffic: {},
            errors: {},
            users: {},
            system: {}
        };
        this.monitoringHistory = [];
        this.alerts = [];
        this.isMonitoring = false;
        this.monitoringInterval = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadMonitoringData();
        this.initializeMonitoring();
        this.updateMonitoringDisplay();
    }

    setupEventListeners() {
        const startBtn = document.getElementById('startMonitoring');
        const stopBtn = document.getElementById('stopMonitoring');
        const exportBtn = document.getElementById('exportMonitoring');
        const alertBtn = document.getElementById('viewAlerts');

        if (startBtn) {
            startBtn.addEventListener('click', () => this.startMonitoring());
        }

        if (stopBtn) {
            stopBtn.addEventListener('click', () => this.stopMonitoring());
        }

        if (exportBtn) {
            exportBtn.addEventListener('click', () => this.exportMonitoringData());
        }

        if (alertBtn) {
            alertBtn.addEventListener('click', () => this.showAlerts());
        }

        // إعداد event listeners للمراقبة
        this.setupMonitoringEventListeners();
    }

    setupMonitoringEventListeners() {
        // سيتم إضافة event listeners ديناميكياً
    }

    initializeMonitoring() {
        // تهيئة بيانات المراقبة الأولية
        this.monitoringData = {
            performance: this.initializePerformanceData(),
            security: this.initializeSecurityData(),
            traffic: this.initializeTrafficData(),
            errors: this.initializeErrorsData(),
            users: this.initializeUsersData(),
            system: this.initializeSystemData()
        };
    }

    initializePerformanceData() {
        return {
            pageLoadTime: 0,
            responseTime: 0,
            cpuUsage: 0,
            memoryUsage: 0,
            networkLatency: 0,
            databaseQueries: 0,
            cacheHitRate: 0,
            uptime: 0,
            lastUpdate: Date.now()
        };
    }

    initializeSecurityData() {
        return {
            failedLogins: 0,
            suspiciousActivities: 0,
            blockedIPs: 0,
            sslStatus: 'valid',
            firewallStatus: 'active',
            malwareScans: 0,
            securityScore: 100,
            lastScan: Date.now()
        };
    }

    initializeTrafficData() {
        return {
            totalRequests: 0,
            uniqueVisitors: 0,
            pageViews: 0,
            bandwidth: 0,
            topPages: [],
            referrers: [],
            userAgents: [],
            geographicData: [],
            lastUpdate: Date.now()
        };
    }

    initializeErrorsData() {
        return {
            totalErrors: 0,
            errorTypes: {},
            errorFrequency: {},
            criticalErrors: 0,
            warningErrors: 0,
            infoErrors: 0,
            lastError: null,
            lastUpdate: Date.now()
        };
    }

    initializeUsersData() {
        return {
            totalUsers: 0,
            activeUsers: 0,
            newUsers: 0,
            userSessions: 0,
            userEngagement: 0,
            userRetention: 0,
            topUsers: [],
            userBehavior: {},
            lastUpdate: Date.now()
        };
    }

    initializeSystemData() {
        return {
            serverStatus: 'online',
            diskUsage: 0,
            networkStatus: 'stable',
            backupStatus: 'success',
            updateStatus: 'up-to-date',
            systemLoad: 0,
            temperature: 0,
            powerConsumption: 0,
            lastUpdate: Date.now()
        };
    }

    startMonitoring() {
        if (this.isMonitoring) return;

        try {
            this.isMonitoring = true;
            this.showToast('🔍 بدء المراقبة...', 'info');
            
            // بدء جمع البيانات
            this.collectInitialData();
            
            // إعداد الفاصل الزمني للمراقبة
            this.monitoringInterval = setInterval(() => {
                this.collectMonitoringData();
            }, 5000); // كل 5 ثواني
            
            this.updateMonitoringDisplay();
            this.showToast('✅ تم بدء المراقبة بنجاح', 'success');
            
        } catch (error) {
            console.error('🔵 Monitoring: Error starting monitoring:', error);
            this.showToast('❌ حدث خطأ أثناء بدء المراقبة', 'error');
            this.isMonitoring = false;
        }
    }

    stopMonitoring() {
        if (!this.isMonitoring) return;

        try {
            this.isMonitoring = false;
            
            if (this.monitoringInterval) {
                clearInterval(this.monitoringInterval);
                this.monitoringInterval = null;
            }
            
            this.showToast('⏹️ تم إيقاف المراقبة', 'info');
            this.updateMonitoringDisplay();
            
        } catch (error) {
            console.error('🔵 Monitoring: Error stopping monitoring:', error);
            this.showToast('❌ حدث خطأ أثناء إيقاف المراقبة', 'error');
        }
    }

    async collectInitialData() {
        try {
            // جمع البيانات الأولية
            await this.collectPerformanceData();
            await this.collectSecurityData();
            await this.collectTrafficData();
            await this.collectErrorsData();
            await this.collectUsersData();
            await this.collectSystemData();
            
            // حفظ البيانات الأولية
            this.saveMonitoringSnapshot();
            
        } catch (error) {
            console.error('🔵 Monitoring: Error collecting initial data:', error);
        }
    }

    async collectMonitoringData() {
        try {
            // جمع البيانات الجديدة
            await this.collectPerformanceData();
            await this.collectSecurityData();
            await this.collectTrafficData();
            await this.collectErrorsData();
            await this.collectUsersData();
            await this.collectSystemData();
            
            // تحديث العرض
            this.updateMonitoringDisplay();
            
            // حفظ البيانات
            this.saveMonitoringSnapshot();
            
            // فحص التنبيهات
            this.checkAlerts();
            
        } catch (error) {
            console.error('🔵 Monitoring: Error collecting monitoring data:', error);
        }
    }

    async collectPerformanceData() {
        // محاكاة جمع بيانات الأداء
        const performanceData = this.monitoringData.performance;
        
        performanceData.pageLoadTime = Math.random() * 3000 + 500; // 500ms - 3.5s
        performanceData.responseTime = Math.random() * 1000 + 100; // 100ms - 1.1s
        performanceData.cpuUsage = Math.random() * 100; // 0% - 100%
        performanceData.memoryUsage = Math.random() * 100; // 0% - 100%
        performanceData.networkLatency = Math.random() * 100 + 10; // 10ms - 110ms
        performanceData.databaseQueries = Math.floor(Math.random() * 1000) + 100; // 100 - 1100
        performanceData.cacheHitRate = Math.random() * 100; // 0% - 100%
        performanceData.uptime = performanceData.uptime + 5; // زيادة 5 ثواني
        performanceData.lastUpdate = Date.now();
        
        this.monitoringData.performance = performanceData;
    }

    async collectSecurityData() {
        // محاكاة جمع بيانات الأمان
        const securityData = this.monitoringData.security;
        
        // زيادة عشوائية في البيانات
        if (Math.random() < 0.1) { // 10% احتمال
            securityData.failedLogins += Math.floor(Math.random() * 5) + 1;
        }
        
        if (Math.random() < 0.05) { // 5% احتمال
            securityData.suspiciousActivities += Math.floor(Math.random() * 3) + 1;
        }
        
        if (Math.random() < 0.02) { // 2% احتمال
            securityData.blockedIPs += Math.floor(Math.random() * 2) + 1;
        }
        
        // تحديث حالة SSL
        if (Math.random() < 0.01) { // 1% احتمال
            securityData.sslStatus = 'expired';
        } else {
            securityData.sslStatus = 'valid';
        }
        
        // تحديث فحص البرمجيات الخبيثة
        if (Math.random() < 0.2) { // 20% احتمال
            securityData.malwareScans += 1;
        }
        
        // حساب درجة الأمان
        securityData.securityScore = Math.max(0, 100 - 
            (securityData.failedLogins * 2) - 
            (securityData.suspiciousActivities * 5) - 
            (securityData.blockedIPs * 3));
        
        securityData.lastUpdate = Date.now();
        
        this.monitoringData.security = securityData;
    }

    async collectTrafficData() {
        // محاكاة جمع بيانات الزيارات
        const trafficData = this.monitoringData.traffic;
        
        // زيادة الطلبات
        const newRequests = Math.floor(Math.random() * 100) + 10;
        trafficData.totalRequests += newRequests;
        
        // زيادة الزوار الفريدين
        if (Math.random() < 0.3) { // 30% احتمال
            trafficData.uniqueVisitors += Math.floor(Math.random() * 5) + 1;
        }
        
        // زيادة عرض الصفحات
        trafficData.pageViews += Math.floor(Math.random() * 200) + 50;
        
        // زيادة استهلاك النطاق الترددي
        const newBandwidth = Math.floor(Math.random() * 1024 * 1024) + 1024 * 100; // 100KB - 1MB
        trafficData.bandwidth += newBandwidth;
        
        // تحديث الصفحات الأكثر زيارة
        this.updateTopPages(trafficData);
        
        // تحديث المراجع
        this.updateReferrers(trafficData);
        
        // تحديث بيانات جغرافية
        this.updateGeographicData(trafficData);
        
        trafficData.lastUpdate = Date.now();
        
        this.monitoringData.traffic = trafficData;
    }

    updateTopPages(trafficData) {
        const pages = [
            '/',
            '/verification',
            '/merchant-center',
            '/documents',
            '/monitoring',
            '/temp-mail',
            '/dns-checker',
            '/website-optimizer',
            '/email-generator',
            '/complaint-generator'
        ];
        
        if (!trafficData.topPages || trafficData.topPages.length === 0) {
            trafficData.topPages = pages.map(page => ({
                page: page,
                views: Math.floor(Math.random() * 1000) + 100
            }));
        } else {
            // زيادة عشوائية في المشاهدات
            trafficData.topPages.forEach(page => {
                page.views += Math.floor(Math.random() * 50) + 10;
            });
        }
        
        // ترتيب الصفحات حسب المشاهدات
        trafficData.topPages.sort((a, b) => b.views - a.views);
    }

    updateReferrers(trafficData) {
        const referrers = [
            'google.com',
            'facebook.com',
            'twitter.com',
            'linkedin.com',
            'direct',
            'bing.com',
            'yahoo.com'
        ];
        
        if (!trafficData.referrers || trafficData.referrers.length === 0) {
            trafficData.referrers = referrers.map(ref => ({
                referrer: ref,
                count: Math.floor(Math.random() * 500) + 50
            }));
        } else {
            // زيادة عشوائية في العدد
            trafficData.referrers.forEach(ref => {
                ref.count += Math.floor(Math.random() * 20) + 5;
            });
        }
        
        // ترتيب المراجع حسب العدد
        trafficData.referrers.sort((a, b) => b.count - a.count);
    }

    updateGeographicData(trafficData) {
        const countries = [
            'السعودية',
            'الإمارات',
            'الكويت',
            'البحرين',
            'عمان',
            'قطر',
            'مصر',
            'الأردن',
            'لبنان',
            'المغرب'
        ];
        
        if (!trafficData.geographicData || trafficData.geographicData.length === 0) {
            trafficData.geographicData = countries.map(country => ({
                country: country,
                visitors: Math.floor(Math.random() * 1000) + 100
            }));
        } else {
            // زيادة عشوائية في الزوار
            trafficData.geographicData.forEach(geo => {
                geo.visitors += Math.floor(Math.random() * 50) + 10;
            });
        }
        
        // ترتيب البلدان حسب الزوار
        trafficData.geographicData.sort((a, b) => b.visitors - a.visitors);
    }

    async collectErrorsData() {
        // محاكاة جمع بيانات الأخطاء
        const errorsData = this.monitoringData.errors;
        
        // توليد أخطاء عشوائية
        if (Math.random() < 0.15) { // 15% احتمال
            const errorTypes = ['404', '500', '403', '502', 'timeout', 'validation'];
            const randomType = errorTypes[Math.floor(Math.random() * errorTypes.length)];
            
            if (!errorsData.errorTypes[randomType]) {
                errorsData.errorTypes[randomType] = 0;
            }
            errorsData.errorTypes[randomType] += 1;
            
            errorsData.totalErrors += 1;
            
            // تحديد نوع الخطأ
            if (['500', '502'].includes(randomType)) {
                errorsData.criticalErrors += 1;
            } else if (['403', 'timeout'].includes(randomType)) {
                errorsData.warningErrors += 1;
            } else {
                errorsData.infoErrors += 1;
            }
            
            // تحديث آخر خطأ
            errorsData.lastError = {
                type: randomType,
                timestamp: Date.now(),
                message: `خطأ ${randomType}: حدث خطأ في النظام`
            };
        }
        
        errorsData.lastUpdate = Date.now();
        
        this.monitoringData.errors = errorsData;
    }

    async collectUsersData() {
        // محاكاة جمع بيانات المستخدمين
        const usersData = this.monitoringData.users;
        
        // زيادة المستخدمين النشطين
        if (Math.random() < 0.4) { // 40% احتمال
            usersData.activeUsers += Math.floor(Math.random() * 10) + 1;
        }
        
        // إضافة مستخدمين جدد
        if (Math.random() < 0.2) { // 20% احتمال
            usersData.newUsers += Math.floor(Math.random() * 5) + 1;
            usersData.totalUsers += usersData.newUsers;
        }
        
        // تحديث الجلسات
        usersData.userSessions += Math.floor(Math.random() * 20) + 5;
        
        // حساب معدل المشاركة
        usersData.userEngagement = Math.min(100, 
            (usersData.activeUsers / Math.max(1, usersData.totalUsers)) * 100);
        
        // حساب معدل الاحتفاظ
        usersData.userRetention = Math.min(100, 
            Math.random() * 30 + 70); // 70% - 100%
        
        usersData.lastUpdate = Date.now();
        
        this.monitoringData.users = usersData;
    }

    async collectSystemData() {
        // محاكاة جمع بيانات النظام
        const systemData = this.monitoringData.system;
        
        // تحديث استخدام القرص
        systemData.diskUsage = Math.min(100, systemData.diskUsage + (Math.random() * 2 - 1));
        
        // تحديث حالة الشبكة
        if (Math.random() < 0.05) { // 5% احتمال
            systemData.networkStatus = 'unstable';
        } else {
            systemData.networkStatus = 'stable';
        }
        
        // تحديث حالة النسخ الاحتياطي
        if (Math.random() < 0.1) { // 10% احتمال
            systemData.backupStatus = 'failed';
        } else {
            systemData.backupStatus = 'success';
        }
        
        // تحديث حالة التحديثات
        if (Math.random() < 0.02) { // 2% احتمال
            systemData.updateStatus = 'available';
        } else {
            systemData.updateStatus = 'up-to-date';
        }
        
        // تحديث تحميل النظام
        systemData.systemLoad = Math.min(100, Math.max(0, 
            systemData.systemLoad + (Math.random() * 10 - 5)));
        
        // تحديث درجة الحرارة
        systemData.temperature = Math.min(80, Math.max(20, 
            systemData.temperature + (Math.random() * 4 - 2)));
        
        // تحديث استهلاك الطاقة
        systemData.powerConsumption = Math.min(1000, Math.max(100, 
            systemData.powerConsumption + (Math.random() * 20 - 10)));
        
        systemData.lastUpdate = Date.now();
        
        this.monitoringData.system = systemData;
    }

    checkAlerts() {
        const alerts = [];
        
        // فحص تنبيهات الأداء
        if (this.monitoringData.performance.pageLoadTime > 3000) {
            alerts.push({
                type: 'warning',
                category: 'performance',
                message: 'وقت تحميل الصفحة بطيء',
                timestamp: Date.now(),
                value: this.monitoringData.performance.pageLoadTime
            });
        }
        
        if (this.monitoringData.performance.cpuUsage > 80) {
            alerts.push({
                type: 'critical',
                category: 'performance',
                message: 'استخدام المعالج مرتفع',
                timestamp: Date.now(),
                value: this.monitoringData.performance.cpuUsage
            });
        }
        
        // فحص تنبيهات الأمان
        if (this.monitoringData.security.securityScore < 70) {
            alerts.push({
                type: 'critical',
                category: 'security',
                message: 'درجة الأمان منخفضة',
                timestamp: Date.now(),
                value: this.monitoringData.security.securityScore
            });
        }
        
        if (this.monitoringData.security.failedLogins > 10) {
            alerts.push({
                type: 'warning',
                category: 'security',
                message: 'عدد محاولات تسجيل الدخول الفاشلة مرتفع',
                timestamp: Date.now(),
                value: this.monitoringData.security.failedLogins
            });
        }
        
        // فحص تنبيهات النظام
        if (this.monitoringData.system.diskUsage > 90) {
            alerts.push({
                type: 'critical',
                category: 'system',
                message: 'استخدام القرص مرتفع',
                timestamp: Date.now(),
                value: this.monitoringData.system.diskUsage
            });
        }
        
        if (this.monitoringData.system.temperature > 70) {
            alerts.push({
                type: 'warning',
                category: 'system',
                message: 'درجة حرارة النظام مرتفعة',
                timestamp: Date.now(),
                value: this.monitoringData.system.temperature
            });
        }
        
        // إضافة التنبيهات الجديدة
        this.alerts = [...alerts, ...this.alerts].slice(0, 50); // الاحتفاظ بآخر 50 تنبيه
        
        // تحديث عرض التنبيهات
        this.updateAlertsDisplay();
    }

    updateMonitoringDisplay() {
        this.updatePerformanceDisplay();
        this.updateSecurityDisplay();
        this.updateTrafficDisplay();
        this.updateErrorsDisplay();
        this.updateUsersDisplay();
        this.updateSystemDisplay();
        this.updateCharts();
    }

    updatePerformanceDisplay() {
        const performanceContainer = document.querySelector('#monitoring .performance-metrics');
        if (!performanceContainer) return;

        const performanceData = this.monitoringData.performance;
        
        performanceContainer.innerHTML = `
            <div class="metric-card">
                <div class="metric-icon">⚡</div>
                <div class="metric-value">${performanceData.pageLoadTime.toFixed(0)}ms</div>
                <div class="metric-label">وقت التحميل</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🔄</div>
                <div class="metric-value">${performanceData.responseTime.toFixed(0)}ms</div>
                <div class="metric-label">وقت الاستجابة</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">💻</div>
                <div class="metric-value">${performanceData.cpuUsage.toFixed(1)}%</div>
                <div class="metric-label">استخدام المعالج</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🧠</div>
                <div class="metric-value">${performanceData.memoryUsage.toFixed(1)}%</div>
                <div class="metric-label">استخدام الذاكرة</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🌐</div>
                <div class="metric-value">${performanceData.networkLatency.toFixed(0)}ms</div>
                <div class="metric-label">تأخير الشبكة</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">📊</div>
                <div class="metric-value">${performanceData.databaseQueries}</div>
                <div class="metric-label">استعلامات قاعدة البيانات</div>
            </div>
        `;
    }

    updateSecurityDisplay() {
        const securityContainer = document.querySelector('#monitoring .security-metrics');
        if (!securityContainer) return;

        const securityData = this.monitoringData.security;
        
        securityContainer.innerHTML = `
            <div class="metric-card">
                <div class="metric-icon">🛡️</div>
                <div class="metric-value">${securityData.securityScore}</div>
                <div class="metric-label">درجة الأمان</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🔒</div>
                <div class="metric-value">${securityData.failedLogins}</div>
                <div class="metric-label">محاولات فاشلة</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">⚠️</div>
                <div class="metric-value">${securityData.suspiciousActivities}</div>
                <div class="metric-label">أنشطة مشبوهة</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🚫</div>
                <div class="metric-value">${securityData.blockedIPs}</div>
                <div class="metric-label">IP محظور</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🔐</div>
                <div class="metric-value">${securityData.sslStatus}</div>
                <div class="metric-label">حالة SSL</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🦠</div>
                <div class="metric-value">${securityData.malwareScans}</div>
                <div class="metric-label">فحوصات البرمجيات الخبيثة</div>
            </div>
        `;
    }

    updateTrafficDisplay() {
        const trafficContainer = document.querySelector('#monitoring .traffic-metrics');
        if (!trafficContainer) return;

        const trafficData = this.monitoringData.traffic;
        
        trafficContainer.innerHTML = `
            <div class="metric-card">
                <div class="metric-icon">📊</div>
                <div class="metric-value">${trafficData.totalRequests.toLocaleString()}</div>
                <div class="metric-label">إجمالي الطلبات</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">👥</div>
                <div class="metric-value">${trafficData.uniqueVisitors.toLocaleString()}</div>
                <div class="metric-label">زوار فريدون</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">📄</div>
                <div class="metric-value">${trafficData.pageViews.toLocaleString()}</div>
                <div class="metric-label">عرض الصفحات</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">💾</div>
                <div class="metric-value">${this.formatBytes(trafficData.bandwidth)}</div>
                <div class="metric-label">استهلاك النطاق الترددي</div>
            </div>
        `;
    }

    updateErrorsDisplay() {
        const errorsContainer = document.querySelector('#monitoring .errors-metrics');
        if (!errorsContainer) return;

        const errorsData = this.monitoringData.errors;
        
        errorsContainer.innerHTML = `
            <div class="metric-card">
                <div class="metric-icon">❌</div>
                <div class="metric-value">${errorsData.totalErrors}</div>
                <div class="metric-label">إجمالي الأخطاء</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🚨</div>
                <div class="metric-value">${errorsData.criticalErrors}</div>
                <div class="metric-label">أخطاء حرجة</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">⚠️</div>
                <div class="metric-value">${errorsData.warningErrors}</div>
                <div class="metric-label">أخطاء تحذيرية</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">ℹ️</div>
                <div class="metric-value">${errorsData.infoErrors}</div>
                <div class="metric-label">أخطاء معلوماتية</div>
            </div>
        `;
    }

    updateUsersDisplay() {
        const usersContainer = document.querySelector('#monitoring .users-metrics');
        if (!usersContainer) return;

        const usersData = this.monitoringData.users;
        
        usersContainer.innerHTML = `
            <div class="metric-card">
                <div class="metric-icon">👥</div>
                <div class="metric-value">${usersData.totalUsers.toLocaleString()}</div>
                <div class="metric-label">إجمالي المستخدمين</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🟢</div>
                <div class="metric-value">${usersData.activeUsers.toLocaleString()}</div>
                <div class="metric-label">مستخدمون نشطون</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🆕</div>
                <div class="metric-value">${usersData.newUsers.toLocaleString()}</div>
                <div class="metric-label">مستخدمون جدد</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">📱</div>
                <div class="metric-value">${usersData.userSessions.toLocaleString()}</div>
                <div class="metric-label">جلسات المستخدمين</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">📈</div>
                <div class="metric-value">${usersData.userEngagement.toFixed(1)}%</div>
                <div class="metric-label">معدل المشاركة</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🔄</div>
                <div class="metric-value">${usersData.userRetention.toFixed(1)}%</div>
                <div class="metric-label">معدل الاحتفاظ</div>
            </div>
        `;
    }

    updateSystemDisplay() {
        const systemContainer = document.querySelector('#monitoring .system-metrics');
        if (!systemContainer) return;

        const systemData = this.monitoringData.system;
        
        systemContainer.innerHTML = `
            <div class="metric-card">
                <div class="metric-icon">🖥️</div>
                <div class="metric-value">${systemData.serverStatus}</div>
                <div class="metric-label">حالة الخادم</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">💾</div>
                <div class="metric-value">${systemData.diskUsage.toFixed(1)}%</div>
                <div class="metric-label">استخدام القرص</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🌐</div>
                <div class="metric-value">${systemData.networkStatus}</div>
                <div class="metric-label">حالة الشبكة</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">💿</div>
                <div class="metric-value">${systemData.backupStatus}</div>
                <div class="metric-label">حالة النسخ الاحتياطي</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🔄</div>
                <div class="metric-value">${systemData.systemLoad.toFixed(1)}%</div>
                <div class="metric-label">تحميل النظام</div>
            </div>
            <div class="metric-card">
                <div class="metric-icon">🌡️</div>
                <div class="metric-value">${systemData.temperature.toFixed(1)}°C</div>
                <div class="metric-label">درجة الحرارة</div>
            </div>
        `;
    }

    updateCharts() {
        // تحديث الرسوم البيانية
        this.updatePerformanceChart();
        this.updateTrafficChart();
        this.updateErrorsChart();
    }

    updatePerformanceChart() {
        // محاكاة تحديث رسم بياني للأداء
        const chartContainer = document.querySelector('#monitoring .performance-chart');
        if (!chartContainer) return;

        // إنشاء رسم بياني بسيط
        const performanceData = this.monitoringData.performance;
        const chartData = [
            { label: 'وقت التحميل', value: performanceData.pageLoadTime, max: 5000 },
            { label: 'وقت الاستجابة', value: performanceData.responseTime, max: 2000 },
            { label: 'استخدام المعالج', value: performanceData.cpuUsage, max: 100 },
            { label: 'استخدام الذاكرة', value: performanceData.memoryUsage, max: 100 }
        ];

        let chartHtml = '<div class="chart-container">';
        chartData.forEach(item => {
            const percentage = (item.value / item.max) * 100;
            const color = percentage > 80 ? '#ff4444' : percentage > 60 ? '#ffaa00' : '#44ff44';
            
            chartHtml += `
                <div class="chart-item">
                    <div class="chart-label">${item.label}</div>
                    <div class="chart-bar">
                        <div class="chart-fill" style="width: ${percentage}%; background-color: ${color}"></div>
                    </div>
                    <div class="chart-value">${item.value.toFixed(1)}</div>
                </div>
            `;
        });
        chartHtml += '</div>';

        chartContainer.innerHTML = chartHtml;
    }

    updateTrafficChart() {
        // محاكاة تحديث رسم بياني للزيارات
        const chartContainer = document.querySelector('#monitoring .traffic-chart');
        if (!chartContainer) return;

        const trafficData = this.monitoringData.traffic;
        
        if (trafficData.topPages && trafficData.topPages.length > 0) {
            let chartHtml = '<div class="chart-container">';
            trafficData.topPages.slice(0, 5).forEach(page => {
                const percentage = (page.views / Math.max(...trafficData.topPages.map(p => p.views))) * 100;
                
                chartHtml += `
                    <div class="chart-item">
                        <div class="chart-label">${page.page}</div>
                        <div class="chart-bar">
                            <div class="chart-fill" style="width: ${percentage}%"></div>
                        </div>
                        <div class="chart-value">${page.views}</div>
                    </div>
                `;
            });
            chartHtml += '</div>';

            chartContainer.innerHTML = chartHtml;
        }
    }

    updateErrorsChart() {
        // محاكاة تحديث رسم بياني للأخطاء
        const chartContainer = document.querySelector('#monitoring .errors-chart');
        if (!chartContainer) return;

        const errorsData = this.monitoringData.errors;
        
        if (Object.keys(errorsData.errorTypes).length > 0) {
            let chartHtml = '<div class="chart-container">';
            Object.entries(errorsData.errorTypes).forEach(([type, count]) => {
                const percentage = (count / errorsData.totalErrors) * 100;
                
                chartHtml += `
                    <div class="chart-item">
                        <div class="chart-label">خطأ ${type}</div>
                        <div class="chart-bar">
                            <div class="chart-fill" style="width: ${percentage}%"></div>
                        </div>
                        <div class="chart-value">${count}</div>
                    </div>
                `;
            });
            chartHtml += '</div>';

            chartContainer.innerHTML = chartHtml;
        }
    }

    updateAlertsDisplay() {
        const alertsContainer = document.querySelector('#monitoring .alerts-container');
        if (!alertsContainer) return;

        if (this.alerts.length === 0) {
            alertsContainer.innerHTML = '<p class="no-alerts">لا توجد تنبيهات</p>';
            return;
        }

        let alertsHtml = '';
        this.alerts.slice(0, 10).forEach(alert => {
            const alertClass = `alert alert-${alert.type}`;
            const alertIcon = alert.type === 'critical' ? '🚨' : alert.type === 'warning' ? '⚠️' : 'ℹ️';
            
            alertsHtml += `
                <div class="${alertClass}">
                    <div class="alert-icon">${alertIcon}</div>
                    <div class="alert-content">
                        <div class="alert-message">${alert.message}</div>
                        <div class="alert-details">
                            <span class="alert-category">${alert.category}</span>
                            <span class="alert-value">${alert.value}</span>
                            <span class="alert-time">${this.formatDate(alert.timestamp)}</span>
                        </div>
                    </div>
                </div>
            `;
        });

        alertsContainer.innerHTML = alertsHtml;
    }

    showAlerts() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>التنبيهات والإشعارات</h3>
                    <button class="close-btn" onclick="this.closest('.modal').remove()">×</button>
                </div>
                <div class="modal-body">
                    <div class="alerts-list">
                        ${this.alerts.length === 0 ? 
                            '<p class="no-alerts">لا توجد تنبيهات</p>' :
                            this.alerts.map(alert => {
                                const alertClass = `alert alert-${alert.type}`;
                                const alertIcon = alert.type === 'critical' ? '🚨' : alert.type === 'warning' ? '⚠️' : 'ℹ️';
                                
                                return `
                                    <div class="${alertClass}">
                                        <div class="alert-icon">${alertIcon}</div>
                                        <div class="alert-content">
                                            <div class="alert-message">${alert.message}</div>
                                            <div class="alert-details">
                                                <span class="alert-category">${alert.category}</span>
                                                <span class="alert-value">${alert.value}</span>
                                                <span class="alert-time">${this.formatDate(alert.timestamp)}</span>
                                            </div>
                                        </div>
                                    </div>
                                `;
                            }).join('')
                        }
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="this.closest('.modal').remove()">إغلاق</button>
                    <button class="btn btn-primary" onclick="monitoringManager.clearAlerts()">مسح التنبيهات</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    clearAlerts() {
        this.alerts = [];
        this.updateAlertsDisplay();
        this.showToast('🗑️ تم مسح جميع التنبيهات', 'success');
        
        // إغلاق النموذج
        const modal = document.querySelector('.modal');
        if (modal) {
            modal.remove();
        }
    }

    exportMonitoringData() {
        try {
            const exportData = {
                timestamp: Date.now(),
                monitoringData: this.monitoringData,
                alerts: this.alerts,
                history: this.monitoringHistory
            };

            const dataStr = JSON.stringify(exportData, null, 2);
            const dataBlob = new Blob([dataStr], { type: 'application/json' });
            
            const link = document.createElement('a');
            link.href = URL.createObjectURL(dataBlob);
            link.download = `monitoring-data-${new Date().toISOString().split('T')[0]}.json`;
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            this.showToast('📊 تم تصدير بيانات المراقبة بنجاح', 'success');
            
        } catch (error) {
            console.error('🔵 Monitoring: Error exporting data:', error);
            this.showToast('❌ حدث خطأ أثناء تصدير البيانات', 'error');
        }
    }

    saveMonitoringSnapshot() {
        const snapshot = {
            timestamp: Date.now(),
            data: JSON.parse(JSON.stringify(this.monitoringData))
        };
        
        this.monitoringHistory.push(snapshot);
        
        // الاحتفاظ بآخر 1000 لقطة
        if (this.monitoringHistory.length > 1000) {
            this.monitoringHistory = this.monitoringHistory.slice(-1000);
        }
        
        // حفظ البيانات
        this.saveMonitoringData();
    }

    saveMonitoringData() {
        try {
            localStorage.setItem('monitoringData', JSON.stringify(this.monitoringData));
            localStorage.setItem('monitoringHistory', JSON.stringify(this.monitoringHistory));
            localStorage.setItem('monitoringAlerts', JSON.stringify(this.alerts));
        } catch (error) {
            console.error('🔵 Monitoring: Error saving monitoring data:', error);
        }
    }

    loadMonitoringData() {
        try {
            const storedData = localStorage.getItem('monitoringData');
            const storedHistory = localStorage.getItem('monitoringHistory');
            const storedAlerts = localStorage.getItem('monitoringAlerts');
            
            if (storedData) {
                this.monitoringData = JSON.parse(storedData);
            }
            
            if (storedHistory) {
                this.monitoringHistory = JSON.parse(storedHistory);
            }
            
            if (storedAlerts) {
                this.alerts = JSON.parse(storedAlerts);
            }
            
        } catch (error) {
            console.error('🔵 Monitoring: Error loading monitoring data:', error);
        }
    }

    showLoading(show) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = show ? 'flex' : 'none';
        }
    }

    showToast(message, type = 'info') {
        // إنشاء toast notification
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        
        // إظهار Toast
        setTimeout(() => toast.classList.add('show'), 100);
        
        // إخفاء Toast بعد 3 ثواني
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    formatDate(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleDateString('ar-SA') + ' ' + date.toLocaleTimeString('ar-SA');
    }

    generateId() {
        return 'monitoring_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
}

// إنشاء مثيل من Monitoring Manager
const monitoringManager = new MonitoringManager();

// تصدير للاستخدام في ملفات أخرى
window.monitoringManager = monitoringManager;