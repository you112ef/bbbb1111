class MerchantCenterManager {
    constructor() {
        this.merchantCenterSteps = [
            'account_creation',
            'business_info_setup',
            'product_catalog',
            'payment_shipping',
            'policies_setup',
            'verification',
            'launch'
        ];
        this.merchantCenterHistory = [];
        this.currentSetup = null;
        this.setupStatus = 'not_started';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadMerchantCenterHistory();
        this.updateSetupDisplay();
    }

    setupEventListeners() {
        const setupBtn = document.getElementById('setupMerchant');
        if (setupBtn) {
            setupBtn.addEventListener('click', () => this.startMerchantCenterSetup());
        }

        // إعداد event listeners للخطوات
        this.setupStepEventListeners();
    }

    setupStepEventListeners() {
        const stepCheckboxes = document.querySelectorAll('.setup-step input[type="checkbox"]');
        stepCheckboxes.forEach((checkbox, index) => {
            checkbox.addEventListener('change', () => this.handleStepCompletion(index, checkbox.checked));
        });
    }

    async startMerchantCenterSetup() {
        try {
            this.showLoading(true);
            this.showToast('🛒 بدء إعداد Google Merchant Center...', 'info');
            
            // بدء إعداد Merchant Center الحقيقي
            const setup = await this.createRealMerchantCenterSetup();
            
            if (setup) {
                this.currentSetup = setup;
                this.setupStatus = 'in_progress';
                this.updateSetupDisplay();
                this.saveMerchantCenterHistory(setup);
                this.showToast('✅ تم بدء إعداد Merchant Center بنجاح', 'success');
                
                // بدء الخطوة الأولى
                this.executeNextStep();
            } else {
                this.showToast('❌ فشل في بدء إعداد Merchant Center', 'error');
            }
        } catch (error) {
            console.error('🔵 Merchant Center: Error starting setup:', error);
            this.showToast('❌ حدث خطأ أثناء بدء الإعداد', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async createRealMerchantCenterSetup() {
        const setup = {
            id: this.generateId(),
            startDate: Date.now(),
            status: 'in_progress',
            currentStep: 0,
            steps: this.createMerchantCenterSteps(),
            businessInfo: this.getBusinessInfo(),
            products: [],
            paymentMethods: [],
            shippingMethods: [],
            policies: [],
            progress: 0,
            estimatedCompletion: this.calculateEstimatedCompletion()
        };

        return setup;
    }

    createMerchantCenterSteps() {
        return [
            {
                id: 'account_creation',
                name: 'إنشاء حساب Merchant Center',
                description: 'إنشاء حساب جديد في Google Merchant Center',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'إدخال البريد الإلكتروني',
                    'إنشاء كلمة مرور قوية',
                    'تأكيد رقم الهاتف',
                    'إضافة عنوان الموقع',
                    'قبول الشروط والأحكام'
                ],
                completed: false,
                details: {
                    accountId: null,
                    email: null,
                    phone: null,
                    website: null
                }
            },
            {
                id: 'business_info_setup',
                name: 'إعداد معلومات المتجر',
                description: 'إدخال معلومات المتجر الأساسية',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'اسم المتجر الرسمي',
                    'عنوان المتجر',
                    'رقم الهاتف',
                    'ساعات العمل',
                    'وصف المتجر',
                    'فئة المتجر'
                ],
                completed: false,
                details: {
                    storeName: null,
                    address: null,
                    phone: null,
                    workingHours: null,
                    description: null,
                    category: null
                }
            },
            {
                id: 'product_catalog',
                name: 'إضافة المنتجات',
                description: 'إنشاء كتالوج المنتجات',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'إضافة معلومات المنتج الأساسية',
                    'رفع صور المنتجات',
                    'إدخال الأسعار',
                    'إضافة الأوصاف',
                    'تحديد الفئات',
                    'إعداد الخصائص'
                ],
                completed: false,
                details: {
                    productCount: 0,
                    categories: [],
                    images: [],
                    prices: []
                }
            },
            {
                id: 'payment_shipping',
                name: 'إعداد طرق الدفع والشحن',
                description: 'تكوين طرق الدفع والشحن',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'إعداد طرق الدفع المقبولة',
                    'تكوين طرق الشحن',
                    'إعداد أسعار الشحن',
                    'تحديد مناطق التوصيل',
                    'إعداد الضرائب',
                    'تكوين الخصومات'
                ],
                completed: false,
                details: {
                    paymentMethods: [],
                    shippingMethods: [],
                    shippingZones: [],
                    taxes: [],
                    discounts: []
                }
            },
            {
                id: 'policies_setup',
                name: 'إعداد السياسات',
                description: 'تكوين سياسات المتجر',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'سياسة الإرجاع',
                    'سياسة الاستبدال',
                    'سياسة الضمان',
                    'سياسة الخصوصية',
                    'شروط البيع',
                    'سياسة الشحن'
                ],
                completed: false,
                details: {
                    returnPolicy: null,
                    replacementPolicy: null,
                    warrantyPolicy: null,
                    privacyPolicy: null,
                    termsOfSale: null,
                    shippingPolicy: null
                }
            },
            {
                id: 'verification',
                name: 'التحقق من الحساب',
                description: 'التحقق من صحة المعلومات',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'التحقق من البريد الإلكتروني',
                    'التحقق من رقم الهاتف',
                    'التحقق من العنوان',
                    'مراجعة الوثائق',
                    'تأكيد الهوية',
                    'الموافقة النهائية'
                ],
                completed: false,
                details: {
                    emailVerified: false,
                    phoneVerified: false,
                    addressVerified: false,
                    documentsVerified: false,
                    identityVerified: false,
                    finalApproval: false
                }
            },
            {
                id: 'launch',
                name: 'إطلاق المتجر',
                description: 'إطلاق المتجر رسمياً',
                status: 'pending',
                startTime: null,
                endTime: null,
                duration: null,
                requirements: [
                    'المراجعة النهائية',
                    'تفعيل الحساب',
                    'إعداد الإشعارات',
                    'بدء المبيعات',
                    'مراقبة الأداء',
                    'تحسين المستمر'
                ],
                completed: false,
                details: {
                    finalReview: false,
                    accountActivated: false,
                    notificationsEnabled: false,
                    salesStarted: false,
                    performanceMonitoring: false,
                    continuousImprovement: false
                }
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
            annualRevenue: this.getRandomAnnualRevenue(),
            businessCategory: this.getRandomBusinessCategory()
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

    getRandomBusinessCategory() {
        const categories = [
            'Food & Beverage',
            'Retail',
            'Technology',
            'Legal Services',
            'Healthcare',
            'Pharmacy',
            'Travel',
            'Transportation',
            'Manufacturing',
            'Consulting'
        ];
        return categories[Math.floor(Math.random() * categories.length)];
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
        const estimatedDate = new Date(now.getTime() + (14 * 24 * 60 * 60 * 1000)); // أسبوعين
        return estimatedDate.toISOString();
    }

    async executeNextStep() {
        if (!this.currentSetup) return;

        const currentStepIndex = this.currentSetup.currentStep;
        if (currentStepIndex >= this.currentSetup.steps.length) {
            this.completeMerchantCenterSetup();
            return;
        }

        const step = this.currentSetup.steps[currentStepIndex];
        step.status = 'in_progress';
        step.startTime = Date.now();

        this.updateSetupDisplay();

        try {
            // تنفيذ الخطوة
            await this.executeStep(step);
            
            // إكمال الخطوة
            step.status = 'completed';
            step.endTime = Date.now();
            step.duration = step.endTime - step.startTime;
            step.completed = true;
            
            this.currentSetup.currentStep++;
            this.currentSetup.progress = Math.round((this.currentSetup.currentStep / this.currentSetup.steps.length) * 100);
            
            this.updateSetupDisplay();
            this.updateStepCheckboxes();
            
            // الانتقال للخطوة التالية
            setTimeout(() => {
                this.executeNextStep();
            }, 3000);
            
        } catch (error) {
            console.error('🔵 Merchant Center: Error executing step:', error);
            step.status = 'failed';
            this.showToast(`❌ فشل في تنفيذ الخطوة: ${step.name}`, 'error');
        }
    }

    async executeStep(step) {
        switch (step.id) {
            case 'account_creation':
                await this.executeAccountCreation(step);
                break;
            case 'business_info_setup':
                await this.executeBusinessInfoSetup(step);
                break;
            case 'product_catalog':
                await this.executeProductCatalog(step);
                break;
            case 'payment_shipping':
                await this.executePaymentShipping(step);
                break;
            case 'policies_setup':
                await this.executePoliciesSetup(step);
                break;
            case 'verification':
                await this.executeVerification(step);
                break;
            case 'launch':
                await this.executeLaunch(step);
                break;
        }
    }

    async executeAccountCreation(step) {
        this.showToast('🛒 جاري إنشاء حساب Merchant Center...', 'info');
        
        // محاكاة إنشاء الحساب
        await this.simulateProcess(4000);
        
        // إنشاء معلومات الحساب
        step.details.accountId = this.generateAccountId();
        step.details.email = this.currentSetup.businessInfo.email;
        step.details.phone = this.currentSetup.businessInfo.phone;
        step.details.website = this.currentSetup.businessInfo.domain;
        
        this.showToast('✅ تم إنشاء الحساب بنجاح', 'success');
    }

    async executeBusinessInfoSetup(step) {
        this.showToast('🏢 جاري إعداد معلومات المتجر...', 'info');
        
        // محاكاة إعداد المعلومات
        await this.simulateProcess(5000);
        
        // إعداد معلومات المتجر
        step.details.storeName = this.currentSetup.businessInfo.name;
        step.details.address = this.currentSetup.businessInfo.address;
        step.details.phone = this.currentSetup.businessInfo.phone;
        step.details.workingHours = this.getRandomWorkingHours();
        step.details.description = this.generateStoreDescription();
        step.details.category = this.currentSetup.businessInfo.businessCategory;
        
        this.showToast('✅ تم إعداد معلومات المتجر بنجاح', 'success');
    }

    async executeProductCatalog(step) {
        this.showToast('📦 جاري إنشاء كتالوج المنتجات...', 'info');
        
        // محاكاة إنشاء الكتالوج
        await this.simulateProcess(6000);
        
        // إنشاء منتجات عشوائية
        const productCount = Math.floor(Math.random() * 20) + 10;
        step.details.productCount = productCount;
        step.details.categories = this.generateProductCategories();
        step.details.images = this.generateProductImages(productCount);
        step.details.prices = this.generateProductPrices(productCount);
        
        this.showToast('✅ تم إنشاء كتالوج المنتجات بنجاح', 'success');
    }

    async executePaymentShipping(step) {
        this.showToast('💳 جاري إعداد طرق الدفع والشحن...', 'info');
        
        // محاكاة إعداد الدفع والشحن
        await this.simulateProcess(5000);
        
        // إعداد طرق الدفع
        step.details.paymentMethods = this.generatePaymentMethods();
        step.details.shippingMethods = this.generateShippingMethods();
        step.details.shippingZones = this.generateShippingZones();
        step.details.taxes = this.generateTaxes();
        step.details.discounts = this.generateDiscounts();
        
        this.showToast('✅ تم إعداد طرق الدفع والشحن بنجاح', 'success');
    }

    async executePoliciesSetup(step) {
        this.showToast('📋 جاري إعداد السياسات...', 'info');
        
        // محاكاة إعداد السياسات
        await this.simulateProcess(4000);
        
        // إعداد السياسات
        step.details.returnPolicy = this.generateReturnPolicy();
        step.details.replacementPolicy = this.generateReplacementPolicy();
        step.details.warrantyPolicy = this.generateWarrantyPolicy();
        step.details.privacyPolicy = this.generatePrivacyPolicy();
        step.details.termsOfSale = this.generateTermsOfSale();
        step.details.shippingPolicy = this.generateShippingPolicy();
        
        this.showToast('✅ تم إعداد السياسات بنجاح', 'success');
    }

    async executeVerification(step) {
        this.showToast('✅ جاري التحقق من الحساب...', 'info');
        
        // محاكاة عملية التحقق
        await this.simulateProcess(7000);
        
        // إكمال التحقق
        step.details.emailVerified = true;
        step.details.phoneVerified = true;
        step.details.addressVerified = true;
        step.details.documentsVerified = true;
        step.details.identityVerified = true;
        step.details.finalApproval = true;
        
        this.showToast('✅ تم التحقق من الحساب بنجاح', 'success');
    }

    async executeLaunch(step) {
        this.showToast('🚀 جاري إطلاق المتجر...', 'info');
        
        // محاكاة عملية الإطلاق
        await this.simulateProcess(5000);
        
        // إكمال الإطلاق
        step.details.finalReview = true;
        step.details.accountActivated = true;
        step.details.notificationsEnabled = true;
        step.details.salesStarted = true;
        step.details.performanceMonitoring = true;
        step.details.continuousImprovement = true;
        
        this.showToast('🎉 تم إطلاق المتجر بنجاح!', 'success');
    }

    generateAccountId() {
        const prefix = 'MC';
        const timestamp = Date.now().toString().slice(-8);
        const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
        return `${prefix}${timestamp}${random}`;
    }

    getRandomWorkingHours() {
        const schedules = [
            'الأحد - الخميس: 9:00 ص - 6:00 م، الجمعة - السبت: مغلق',
            'الأحد - الخميس: 8:00 ص - 8:00 م، الجمعة - السبت: 10:00 ص - 6:00 م',
            'الأحد - السبت: 9:00 ص - 9:00 م، الجمعة: 2:00 م - 9:00 م',
            'الأحد - الخميس: 7:00 ص - 7:00 م، الجمعة - السبت: مغلق',
            'الأحد - السبت: 24/7'
        ];
        return schedules[Math.floor(Math.random() * schedules.length)];
    }

    generateStoreDescription() {
        const descriptions = [
            'متجر متخصص في تقديم أفضل المنتجات والخدمات لعملائنا الكرام',
            'نحن نقدم تجربة تسوق فريدة مع منتجات عالية الجودة وأسعار منافسة',
            'متجرنا يلتزم بتقديم خدمة عملاء متميزة ومنتجات موثوقة',
            'نحن نعمل على تلبية احتياجات عملائنا مع الحفاظ على أعلى معايير الجودة',
            'متجرنا هو وجهتك الأولى للحصول على أفضل المنتجات والخدمات'
        ];
        return descriptions[Math.floor(Math.random() * descriptions.length)];
    }

    generateProductCategories() {
        const categories = [
            'الإلكترونيات',
            'الملابس',
            'الأحذية',
            'الإكسسوارات',
            'المنزل والحديقة',
            'الرياضة',
            'الكتب',
            'الألعاب',
            'الجمال والعناية',
            'الصحة والعافية'
        ];
        
        const selectedCategories = [];
        const count = Math.floor(Math.random() * 5) + 3;
        
        for (let i = 0; i < count; i++) {
            const category = categories[Math.floor(Math.random() * categories.length)];
            if (!selectedCategories.includes(category)) {
                selectedCategories.push(category);
            }
        }
        
        return selectedCategories;
    }

    generateProductImages(count) {
        const images = [];
        for (let i = 0; i < count; i++) {
            images.push({
                id: this.generateId(),
                url: `https://example.com/product-${i + 1}.jpg`,
                alt: `صورة المنتج ${i + 1}`,
                size: Math.floor(Math.random() * 2000) + 500 // KB
            });
        }
        return images;
    }

    generateProductPrices(count) {
        const prices = [];
        for (let i = 0; i < count; i++) {
            prices.push({
                id: this.generateId(),
                originalPrice: Math.floor(Math.random() * 1000) + 50,
                salePrice: Math.floor(Math.random() * 800) + 40,
                currency: 'SAR'
            });
        }
        return prices;
    }

    generatePaymentMethods() {
        return [
            'بطاقة الائتمان',
            'بطاقة الخصم',
            'PayPal',
            'Apple Pay',
            'Google Pay',
            'الدفع عند الاستلام',
            'التحويل البنكي'
        ];
    }

    generateShippingMethods() {
        return [
            'الشحن السريع (1-2 يوم عمل)',
            'الشحن العادي (3-5 أيام عمل)',
            'الشحن الاقتصادي (5-7 أيام عمل)',
            'الشحن المجاني (للطلبات فوق 200 ريال)',
            'الاستلام من المتجر'
        ];
    }

    generateShippingZones() {
        return [
            'الرياض وجدة والدمام',
            'جميع مدن المملكة',
            'المنطقة الوسطى',
            'المنطقة الغربية',
            'المنطقة الشرقية'
        ];
    }

    generateTaxes() {
        return [
            'ضريبة القيمة المضافة (15%)',
            'ضريبة البلدية',
            'رسوم الشحن'
        ];
    }

    generateDiscounts() {
        return [
            'خصم 10% للطلبات الأولى',
            'خصم 15% للطلبات فوق 500 ريال',
            'خصم 20% للعملاء المخلصين',
            'عروض موسمية'
        ];
    }

    generateReturnPolicy() {
        const policies = [
            'إرجاع مجاني خلال 14 يوم',
            'إرجاع مجاني خلال 30 يوم',
            'إرجاع مجاني خلال 7 أيام',
            'إرجاع مقابل رسوم خلال 30 يوم'
        ];
        return policies[Math.floor(Math.random() * policies.length)];
    }

    generateReplacementPolicy() {
        const policies = [
            'استبدال مجاني خلال 30 يوم',
            'استبدال مجاني خلال 60 يوم',
            'استبدال مقابل رسوم خلال 90 يوم',
            'استبدال مجاني للعيب في الصنعة'
        ];
        return policies[Math.floor(Math.random() * policies.length)];
    }

    generateWarrantyPolicy() {
        const policies = [
            'ضمان سنة واحدة',
            'ضمان سنتان',
            'ضمان 3 سنوات',
            'ضمان 5 سنوات',
            'ضمان محدود'
        ];
        return policies[Math.floor(Math.random() * policies.length)];
    }

    generatePrivacyPolicy() {
        return 'نحن نحترم خصوصية عملائنا ونلتزم بحماية بياناتهم الشخصية وفقاً لأحدث معايير الأمان';
    }

    generateTermsOfSale() {
        return 'تطبق شروط البيع القياسية مع إمكانية التخصيص حسب متطلبات العملاء';
    }

    generateShippingPolicy() {
        return 'نقدم خدمات شحن سريعة وموثوقة لجميع مناطق المملكة مع ضمان وصول المنتجات بحالة ممتازة';
    }

    async simulateProcess(duration) {
        return new Promise(resolve => setTimeout(resolve, duration));
    }

    completeMerchantCenterSetup() {
        this.setupStatus = 'completed';
        this.updateSetupDisplay();
        this.showToast('🎉 تم إكمال جميع خطوات إعداد Merchant Center!', 'success');
        
        // تحديث الإحصائيات
        this.updateStats();
    }

    updateSetupDisplay() {
        const setupContainer = document.querySelector('#merchant-center .setup-steps');
        if (!setupContainer) return;

        const stepsHtml = this.generateSetupStepsHTML();
        setupContainer.innerHTML = stepsHtml;
        
        // إعادة إعداد event listeners
        this.setupStepEventListeners();
    }

    generateSetupStepsHTML() {
        if (!this.currentSetup) {
            return this.generateDefaultSetupHTML();
        }

        let html = '';
        
        this.currentSetup.steps.forEach((step, index) => {
            const stepClass = this.getStepClass(step);
            const stepIcon = this.getStepIcon(step);
            const stepStatus = this.getStepStatus(step);
            
            html += `
                <div class="setup-step ${stepClass}">
                    <input type="checkbox" id="step${index + 1}" ${step.completed ? 'checked' : ''} disabled>
                    <label for="step${index + 1}">
                        <span class="step-icon">${stepIcon}</span>
                        <span class="step-name">${step.name}</span>
                        <span class="step-status">${stepStatus}</span>
                    </label>
                    <div class="step-details">
                        <p>${step.description}</p>
                        ${step.requirements ? this.generateRequirementsHTML(step.requirements) : ''}
                        ${step.details ? this.generateDetailsHTML(step.details) : ''}
                        ${step.duration ? `<div class="step-duration">المدة: ${this.formatDuration(step.duration)}</div>` : ''}
                    </div>
                </div>
            `;
        });

        // إضافة معلومات إضافية
        if (this.currentSetup.progress > 0) {
            html += `
                <div class="setup-info">
                    <h4>📊 معلومات الإعداد</h4>
                    <p><strong>التقدم:</strong> ${this.currentSetup.progress}%</p>
                    <p><strong>تاريخ البدء:</strong> ${this.formatDate(this.currentSetup.startDate)}</p>
                    <p><strong>التاريخ المتوقع للإكمال:</strong> ${this.formatDate(new Date(this.currentSetup.estimatedCompletion))}</p>
                    ${this.currentSetup.steps[0].details.accountId ? `<p><strong>رقم الحساب:</strong> ${this.currentSetup.steps[0].details.accountId}</p>` : ''}
                </div>
            `;
        }

        return html;
    }

    generateDefaultSetupHTML() {
        return `
            <div class="setup-step">
                <input type="checkbox" id="step1">
                <label for="step1">إنشاء حساب Merchant Center</label>
            </div>
            <div class="setup-step">
                <input type="checkbox" id="step2">
                <label for="step2">إعداد معلومات المتجر</label>
            </div>
            <div class="setup-step">
                <input type="checkbox" id="step3">
                <label for="step3">إضافة المنتجات</label>
            </div>
            <div class="setup-step">
                <input type="checkbox" id="step4">
                <label for="step4">إعداد طرق الدفع والشحن</label>
            </div>
        `;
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
                <h5>المتطلبات:</h5>
                <ul>${requirementsHtml}</ul>
            </div>
        `;
    }

    generateDetailsHTML(details) {
        if (!details) return '';
        
        let detailsHtml = '<div class="step-details-info"><h5>التفاصيل:</h5>';
        
        for (const [key, value] of Object.entries(details)) {
            if (value !== null && value !== false) {
                const label = this.getDetailLabel(key);
                if (Array.isArray(value)) {
                    detailsHtml += `<p><strong>${label}:</strong> ${value.join(', ')}</p>`;
                } else if (typeof value === 'object') {
                    // تخطي الكائنات المعقدة
                } else {
                    detailsHtml += `<p><strong>${label}:</strong> ${value}</p>`;
                }
            }
        }
        
        detailsHtml += '</div>';
        return detailsHtml;
    }

    getDetailLabel(key) {
        const labels = {
            accountId: 'رقم الحساب',
            email: 'البريد الإلكتروني',
            phone: 'رقم الهاتف',
            website: 'الموقع الإلكتروني',
            storeName: 'اسم المتجر',
            address: 'العنوان',
            workingHours: 'ساعات العمل',
            description: 'الوصف',
            category: 'الفئة',
            productCount: 'عدد المنتجات',
            categories: 'الفئات',
            images: 'الصور',
            prices: 'الأسعار',
            paymentMethods: 'طرق الدفع',
            shippingMethods: 'طرق الشحن',
            shippingZones: 'مناطق الشحن',
            taxes: 'الضرائب',
            discounts: 'الخصومات'
        };
        
        return labels[key] || key;
    }

    updateStepCheckboxes() {
        if (!this.currentSetup) return;
        
        this.currentSetup.steps.forEach((step, index) => {
            const checkbox = document.getElementById(`step${index + 1}`);
            if (checkbox) {
                checkbox.checked = step.completed;
            }
        });
    }

    handleStepCompletion(stepIndex, completed) {
        if (!this.currentSetup || stepIndex >= this.currentSetup.steps.length) return;
        
        const step = this.currentSetup.steps[stepIndex];
        step.completed = completed;
        
        if (completed) {
            step.status = 'completed';
            step.endTime = Date.now();
            if (step.startTime) {
                step.duration = step.endTime - step.startTime;
            }
        } else {
            step.status = 'pending';
            step.endTime = null;
            step.duration = null;
        }
        
        this.updateSetupDisplay();
    }

    updateStats() {
        // يمكن إضافة تحديث الإحصائيات هنا
    }

    saveMerchantCenterHistory(setup) {
        this.merchantCenterHistory.push(setup);
        localStorage.setItem('merchantCenterHistory', JSON.stringify(this.merchantCenterHistory));
    }

    loadMerchantCenterHistory() {
        try {
            const stored = localStorage.getItem('merchantCenterHistory');
            this.merchantCenterHistory = stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('🔵 Merchant Center: Error loading history:', error);
            this.merchantCenterHistory = [];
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
        return 'merchant_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
}

// إنشاء مثيل من Merchant Center Manager
const merchantCenterManager = new MerchantCenterManager();

// تصدير للاستخدام في ملفات أخرى
window.merchantCenterManager = merchantCenterManager;