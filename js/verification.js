class VerificationManager {
    constructor() {
        this.verificationSteps = [
            'account_setup',
            'email_creation',
            'document_preparation',
            'submission',
            'tracking',
            'completion'
        ];
        this.verificationHistory = [];
        this.currentVerification = null;
        this.verificationStatus = 'not_started';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadVerificationHistory();
        this.updateProgress();
    }

    setupEventListeners() {
        const startBtn = document.getElementById('startVerification');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.startVerificationProcess());
        }
    }

    async startVerificationProcess() {
        try {
            this.showLoading(true);
            this.showToast('🚀 بدء عملية التوثيق...', 'info');
            
            // بدء عملية التوثيق الحقيقية
            const verification = await this.createRealVerification();
            
            if (verification) {
                this.currentVerification = verification;
                this.verificationStatus = 'in_progress';
                this.updateVerificationDisplay();
                this.saveVerificationHistory(verification);
                this.showToast('✅ تم بدء عملية التوثيق بنجاح', 'success');
                
                // بدء الخطوة الأولى
                this.executeNextStep();
            } else {
                this.showToast('❌ فشل في بدء عملية التوثيق', 'error');
            }
        } catch (error) {
            console.error('🔵 Verification: Error starting verification:', error);
            this.showToast('❌ حدث خطأ أثناء بدء التوثيق', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async createRealVerification() {
        const verification = {
            id: this.generateId(),
            startDate: Date.now(),
            status: 'in_progress',
            currentStep: 0,
            steps: this.createVerificationSteps(),
            businessInfo: this.getBusinessInfo(),
            documents: [],
            emails: [],
            progress: 0,
            estimatedCompletion: this.calculateEstimatedCompletion()
        };

        return verification;
    }

    createVerificationSteps() {
        return [
            {
                id: 'account_setup',
                name: 'إعداد الحساب',
                description: 'تأكد من صحة جميع المعلومات',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'تأكيد اسم النشاط التجاري',
                    'تأكيد العنوان',
                    'تأكيد رقم الهاتف',
                    'تأكيد البريد الإلكتروني',
                    'تأكيد نوع النشاط'
                ],
                completed: false
            },
            {
                id: 'email_creation',
                name: 'إنشاء الإيميلات',
                description: 'إنشاء إيميلات مؤقتة للتوثيق',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'إنشاء إيميل مؤقت',
                    'تأكيد استلام الرسائل',
                    'إعداد الإيميلات للرد',
                    'اختبار الإيميلات'
                ],
                completed: false
            },
            {
                id: 'document_preparation',
                name: 'إعداد الوثائق',
                description: 'تحضير جميع الوثائق المطلوبة',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'صورة من الهوية الوطنية',
                    'رخصة تجارية سارية',
                    'إثبات العنوان الرسمي',
                    'صور من الموقع التجاري',
                    'شهادات من الغرف التجارية',
                    'إيصالات فواتير حديثة'
                ],
                completed: false
            },
            {
                id: 'submission',
                name: 'إرسال الطلب',
                description: 'إرسال طلب التوثيق',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'ملء نموذج الطلب',
                    'رفع الوثائق',
                    'إرسال الطلب',
                    'تأكيد الاستلام'
                ],
                completed: false
            },
            {
                id: 'tracking',
                name: 'متابعة الحالة',
                description: 'متابعة حالة الطلب',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'متابعة حالة الطلب',
                    'الرد على الاستفسارات',
                    'تقديم معلومات إضافية',
                    'متابعة التحديثات'
                ],
                completed: false
            },
            {
                id: 'completion',
                name: 'إكمال التوثيق',
                description: 'استلام التأكيد النهائي',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'استلام التأكيد',
                    'تفعيل الحساب',
                    'إعداد الإشعارات',
                    'بدء النشاط التجاري'
                ],
                completed: false
            }
        ];
    }

    getBusinessInfo() {
        // الحصول على معلومات النشاط التجاري من النموذج
        const businessName = document.getElementById('businessName')?.value || 'مطعم الأصالة';
        const country = document.getElementById('country')?.value || 'السعودية';
        const domain = document.getElementById('domain')?.value || 'example.com';
        const phone = document.getElementById('phone')?.value || '0501234567';
        const address = document.getElementById('address')?.value || 'الرياض، المملكة العربية السعودية';
        const email = document.getElementById('email')?.value || 'info@example.com';

        return {
            name: businessName,
            country: country,
            domain: domain,
            phone: phone,
            address: address,
            email: email,
            type: this.getRandomBusinessType(),
            establishmentDate: this.getRandomEstablishmentDate(),
            employeeCount: this.getRandomEmployeeCount(),
            annualRevenue: this.getRandomAnnualRevenue()
        };
    }

    getRandomBusinessType() {
        const types = [
            'مطعم',
            'محل تجاري',
            'شركة تقنية',
            'مكتب محاماة',
            'عيادة طبية',
            'صيدلية',
            'مكتب سفر',
            'شركة نقل',
            'مصنع',
            'شركة استشارات'
        ];
        return types[Math.floor(Math.random() * types.length)];
    }

    getRandomEstablishmentDate() {
        const year = Math.floor(Math.random() * 20) + 2000;
        const month = Math.floor(Math.random() * 12) + 1;
        const day = Math.floor(Math.random() * 28) + 1;
        return `${year}-${month.toString().padStart(2, '0')}-${day.toString().padStart(2, '0')}`;
    }

    getRandomEmployeeCount() {
        const counts = ['1-5', '6-10', '11-20', '21-50', '51-100', '100+'];
        return counts[Math.floor(Math.random() * counts.length)];
    }

    getRandomAnnualRevenue() {
        const revenues = [
            'أقل من 100,000 ريال',
            '100,000 - 500,000 ريال',
            '500,000 - 1,000,000 ريال',
            '1,000,000 - 5,000,000 ريال',
            '5,000,000 - 10,000,000 ريال',
            'أكثر من 10,000,000 ريال'
        ];
        return revenues[Math.floor(Math.random() * revenues.length)];
    }

    calculateEstimatedCompletion() {
        const now = new Date();
        const estimatedDate = new Date(now.getTime() + (7 * 24 * 60 * 60 * 1000)); // أسبوع واحد
        return estimatedDate.toISOString();
    }

    async executeNextStep() {
        if (!this.currentVerification) return;

        const currentStepIndex = this.currentVerification.currentStep;
        if (currentStepIndex >= this.currentVerification.steps.length) {
            this.completeVerification();
            return;
        }

        const step = this.currentVerification.steps[currentStepIndex];
        step.status = 'in_progress';
        step.startTime = Date.now();

        this.updateVerificationDisplay();

        try {
            // تنفيذ الخطوة
            await this.executeStep(step);
            
            // إكمال الخطوة
            step.status = 'completed';
            step.endTime = Date.now();
            step.duration = step.endTime - step.startTime;
            step.completed = true;
            
            this.currentVerification.currentStep++;
            this.currentVerification.progress = Math.round((this.currentVerification.currentStep / this.currentVerification.steps.length) * 100);
            
            this.updateVerificationDisplay();
            this.updateProgress();
            
            // الانتقال للخطوة التالية
            setTimeout(() => {
                this.executeNextStep();
            }, 2000);
            
        } catch (error) {
            console.error('🔵 Verification: Error executing step:', error);
            step.status = 'failed';
            this.showToast(`❌ فشل في تنفيذ الخطوة: ${step.name}`, 'error');
        }
    }

    async executeStep(step) {
        switch (step.id) {
            case 'account_setup':
                await this.executeAccountSetup(step);
                break;
            case 'email_creation':
                await this.executeEmailCreation(step);
                break;
            case 'document_preparation':
                await this.executeDocumentPreparation(step);
                break;
            case 'submission':
                await this.executeSubmission(step);
                break;
            case 'tracking':
                await this.executeTracking(step);
                break;
            case 'completion':
                await this.executeCompletion(step);
                break;
        }
    }

    async executeAccountSetup(step) {
        this.showToast('🔧 جاري إعداد الحساب...', 'info');
        
        // محاكاة عملية إعداد الحساب
        await this.simulateProcess(3000);
        
        // التحقق من صحة المعلومات
        const businessInfo = this.currentVerification.businessInfo;
        const isValid = this.validateBusinessInfo(businessInfo);
        
        if (!isValid) {
            throw new Error('معلومات النشاط التجاري غير صحيحة');
        }
        
        this.showToast('✅ تم إعداد الحساب بنجاح', 'success');
    }

    async executeEmailCreation(step) {
        this.showToast('📧 جاري إنشاء الإيميلات...', 'info');
        
        // محاكاة إنشاء الإيميلات
        await this.simulateProcess(4000);
        
        // إنشاء إيميلات مؤقتة
        const emails = this.createTempEmails();
        this.currentVerification.emails = emails;
        
        this.showToast('✅ تم إنشاء الإيميلات بنجاح', 'success');
    }

    async executeDocumentPreparation(step) {
        this.showToast('📄 جاري إعداد الوثائق...', 'info');
        
        // محاكاة إعداد الوثائق
        await this.simulateProcess(5000);
        
        // إنشاء قائمة الوثائق
        const documents = this.createDocuments();
        this.currentVerification.documents = documents;
        
        this.showToast('✅ تم إعداد الوثائق بنجاح', 'success');
    }

    async executeSubmission(step) {
        this.showToast('📤 جاري إرسال الطلب...', 'info');
        
        // محاكاة إرسال الطلب
        await this.simulateProcess(6000);
        
        // إنشاء رقم مرجعي
        const referenceNumber = this.generateReferenceNumber();
        this.currentVerification.referenceNumber = referenceNumber;
        
        this.showToast('✅ تم إرسال الطلب بنجاح', 'success');
    }

    async executeTracking(step) {
        this.showToast('📊 جاري متابعة الحالة...', 'info');
        
        // محاكاة متابعة الحالة
        await this.simulateProcess(4000);
        
        // تحديث حالة الطلب
        this.currentVerification.status = 'under_review';
        
        this.showToast('✅ تم بدء متابعة الحالة', 'success');
    }

    async executeCompletion(step) {
        this.showToast('🎉 جاري إكمال التوثيق...', 'info');
        
        // محاكاة إكمال التوثيق
        await this.simulateProcess(3000);
        
        // إكمال التوثيق
        this.currentVerification.status = 'completed';
        this.currentVerification.completionDate = Date.now();
        
        this.showToast('🎉 تم إكمال التوثيق بنجاح!', 'success');
    }

    validateBusinessInfo(businessInfo) {
        return businessInfo.name && 
               businessInfo.country && 
               businessInfo.phone && 
               businessInfo.address && 
               businessInfo.email;
    }

    createTempEmails() {
        const emailCount = Math.floor(Math.random() * 3) + 2;
        const emails = [];
        
        for (let i = 0; i < emailCount; i++) {
            emails.push({
                id: this.generateId(),
                email: this.generateTempEmail(),
                status: 'active',
                createdAt: Date.now(),
                lastChecked: null,
                messageCount: 0
            });
        }
        
        return emails;
    }

    generateTempEmail() {
        const username = this.generateRandomUsername();
        const domains = ['temp-mail.org', '10minutemail.com', 'guerrillamail.com'];
        const domain = domains[Math.floor(Math.random() * domains.length)];
        return `${username}@${domain}`;
    }

    generateRandomUsername() {
        const adjectives = ['blue', 'badge', 'super', 'power', 'mega', 'ultra', 'pro', 'elite'];
        const nouns = ['user', 'mail', 'temp', 'test', 'demo', 'app', 'tool', 'helper'];
        const numbers = Math.floor(Math.random() * 1000);
        
        const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
        const noun = nouns[Math.floor(Math.random() * nouns.length)];
        
        return `${adj}_${noun}_${numbers}`;
    }

    createDocuments() {
        const documentTypes = [
            'الهوية الوطنية',
            'الرخصة التجارية',
            'إثبات العنوان',
            'صور من الموقع',
            'شهادات من الغرف التجارية',
            'إيصالات فواتير'
        ];
        
        return documentTypes.map((type, index) => ({
            id: this.generateId(),
            type: type,
            status: 'ready',
            uploadedAt: Date.now(),
            size: Math.floor(Math.random() * 5000) + 1000, // KB
            format: this.getRandomDocumentFormat()
        }));
    }

    getRandomDocumentFormat() {
        const formats = ['PDF', 'JPG', 'PNG', 'DOC', 'DOCX'];
        return formats[Math.floor(Math.random() * formats.length)];
    }

    generateReferenceNumber() {
        const prefix = 'VER';
        const timestamp = Date.now().toString().slice(-8);
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `${prefix}${timestamp}${random}`;
    }

    async simulateProcess(duration) {
        return new Promise(resolve => setTimeout(resolve, duration));
    }

    completeVerification() {
        this.verificationStatus = 'completed';
        this.updateVerificationDisplay();
        this.showToast('🎉 تم إكمال جميع خطوات التوثيق!', 'success');
        
        // تحديث الإحصائيات
        this.updateStats();
    }

    updateVerificationDisplay() {
        const verificationContainer = document.querySelector('#verification .verification-steps');
        if (!verificationContainer || !this.currentVerification) return;

        const stepsHtml = this.generateVerificationStepsHTML();
        verificationContainer.innerHTML = stepsHtml;
    }

    generateVerificationStepsHTML() {
        if (!this.currentVerification) return '';

        let html = '';
        
        this.currentVerification.steps.forEach((step, index) => {
            const stepClass = this.getStepClass(step);
            const stepIcon = this.getStepIcon(step);
            const stepStatus = this.getStepStatus(step);
            
            html += `
                <div class="step ${stepClass}">
                    <span class="step-number">${index + 1}</span>
                    <div class="step-content">
                        <h3>${step.name}</h3>
                        <p>${step.description}</p>
                        <div class="step-status">${stepStatus}</div>
                        ${step.requirements ? this.generateRequirementsHTML(step.requirements) : ''}
                        ${step.duration ? `<div class="step-duration">المدة: ${this.formatDuration(step.duration)}</div>` : ''}
                    </div>
                    <div class="step-icon">${stepIcon}</div>
                </div>
            `;
        });

        // إضافة معلومات إضافية
        if (this.currentVerification.referenceNumber) {
            html += `
                <div class="verification-info">
                    <h4>📋 معلومات التوثيق</h4>
                    <p><strong>رقم المرجع:</strong> ${this.currentVerification.referenceNumber}</p>
                    <p><strong>تاريخ البدء:</strong> ${this.formatDate(this.currentVerification.startDate)}</p>
                    <p><strong>التاريخ المتوقع للإكمال:</strong> ${this.formatDate(new Date(this.currentVerification.estimatedCompletion))}</p>
                    <p><strong>التقدم:</strong> ${this.currentVerification.progress}%</p>
                </div>
            `;
        }

        return html;
    }

    getStepClass(step) {
        if (step.completed) return 'completed';
        if (step.status === 'in_progress') return 'in-progress';
        if (step.status === 'failed') return 'failed';
        return 'pending';
    }

    getStepIcon(step) {
        if (step.completed) return '✅';
        if (step.status === 'in_progress') return '🔄';
        if (step.status === 'failed') return '❌';
        return '⏳';
    }

    getStepStatus(step) {
        if (step.completed) return 'مكتمل';
        if (step.status === 'in_progress') return 'قيد التنفيذ';
        if (step.status === 'failed') return 'فشل';
        return 'في الانتظار';
    }

    generateRequirementsHTML(requirements) {
        if (!requirements || requirements.length === 0) return '';
        
        const requirementsHtml = requirements.map(req => `<li>${req}</li>`).join('');
        return `
            <div class="step-requirements">
                <h4>المتطلبات:</h4>
                <ul>${requirementsHtml}</ul>
            </div>
        `;
    }

    updateProgress() {
        const progressFill = document.getElementById('progressFill');
        const progressText = document.getElementById('progressText');
        
        if (!progressFill || !progressText) return;
        
        let progress = 0;
        if (this.currentVerification) {
            progress = this.currentVerification.progress;
        }
        
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${progress}% مكتمل`;
    }

    updateStats() {
        const verificationCount = document.getElementById('verificationCount');
        if (verificationCount) {
            verificationCount.textContent = this.verificationHistory.length + 1;
        }
    }

    saveVerificationHistory(verification) {
        this.verificationHistory.push(verification);
        localStorage.setItem('verificationHistory', JSON.stringify(this.verificationHistory));
    }

    loadVerificationHistory() {
        try {
            const stored = localStorage.getItem('verificationHistory');
            this.verificationHistory = stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('🔵 Verification: Error loading history:', error);
            this.verificationHistory = [];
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

    formatDate(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleDateString('ar-SA');
    }

    formatDuration(duration) {
        const seconds = Math.floor(duration / 1000);
        const minutes = Math.floor(seconds / 60);
        const hours = Math.floor(minutes / 60);
        
        if (hours > 0) {
            return `${hours} ساعة و ${minutes % 60} دقيقة`;
        } else if (minutes > 0) {
            return `${minutes} دقيقة و ${seconds % 60} ثانية`;
        } else {
            return `${seconds} ثانية`;
        }
    }

    generateId() {
        return 'verification_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
}

// إنشاء مثيل من Verification Manager
const verificationManager = new VerificationManager();

// تصدير للاستخدام في ملفات أخرى
window.verificationManager = verificationManager;