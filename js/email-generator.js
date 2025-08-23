class EmailGenerator {
    constructor() {
        this.emailTemplates = {
            verification: this.getVerificationTemplates(),
            support: this.getSupportTemplates(),
            business: this.getBusinessTemplates(),
            complaint: this.getComplaintTemplates(),
            partnership: this.getPartnershipTemplates()
        };
        this.generatedEmails = [];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadGeneratedEmails();
    }

    setupEventListeners() {
        const generateBtn = document.getElementById('generateEmail');
        const emailType = document.getElementById('emailType');
        
        if (generateBtn) {
            generateBtn.addEventListener('click', () => this.generateRealEmail());
        }
        
        if (emailType) {
            emailType.addEventListener('change', () => this.updateEmailType());
        }
    }

    updateEmailType() {
        const emailType = document.getElementById('emailType');
        const type = emailType?.value;
        
        if (type) {
            this.showToast(`📧 تم اختيار نوع الإيميل: ${this.getEmailTypeName(type)}`, 'info');
        }
    }

    getEmailTypeName(type) {
        const names = {
            verification: 'إيميل توثيق',
            support: 'إيميل دعم',
            business: 'إيميل تجاري',
            complaint: 'إيميل شكوى',
            partnership: 'إيميل شراكة'
        };
        return names[type] || type;
    }

    async generateRealEmail() {
        const emailType = document.getElementById('emailType');
        const type = emailType?.value || 'verification';
        
        try {
            this.showLoading(true);
            this.showToast('📝 جاري إنشاء الإيميل...', 'info');
            
            // إنشاء إيميل حقيقي
            const email = await this.createRealEmail(type);
            
            if (email) {
                this.displayGeneratedEmail(email);
                this.saveGeneratedEmail(email);
                this.showToast('✅ تم إنشاء الإيميل بنجاح', 'success');
            } else {
                this.showToast('❌ فشل في إنشاء الإيميل', 'error');
            }
        } catch (error) {
            console.error('🔵 Email Generator: Error generating email:', error);
            this.showToast('❌ حدث خطأ أثناء إنشاء الإيميل', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async createRealEmail(type) {
        const template = this.emailTemplates[type];
        if (!template) {
            throw new Error('نوع إيميل غير معروف');
        }

        // اختيار قالب عشوائي
        const randomTemplate = template[Math.floor(Math.random() * template.length)];
        
        // إنشاء محتوى الإيميل
        const email = {
            id: this.generateId(),
            type: type,
            subject: this.generateSubject(type),
            body: this.generateBody(randomTemplate, type),
            from: this.generateFromEmail(),
            to: this.generateToEmail(),
            timestamp: Date.now(),
            template: randomTemplate.name
        };

        // تخصيص المحتوى بناءً على نوع النشاط التجاري
        email.body = this.customizeEmailContent(email.body, type);
        
        return email;
    }

    generateSubject(type) {
        const subjects = {
            verification: [
                'تأكيد حساب Google My Business',
                'طلب توثيق الحساب التجاري',
                'تأكيد هوية النشاط التجاري',
                'طلب التحقق من المعلومات'
            ],
            support: [
                'طلب دعم فني - حساب Google My Business',
                'مشكلة في إعدادات الحساب',
                'طلب مساعدة في التوثيق',
                'استفسار عن الخدمات'
            ],
            business: [
                'طلب معلومات عن الخدمات',
                'استفسار عن الأسعار',
                'طلب عرض سعر',
                'معلومات عن المنتجات'
            ],
            complaint: [
                'شكوى رسمية - حساب Google My Business',
                'طلب مراجعة قرار التوثيق',
                'شكوى من إجراءات الحساب',
                'طلب إعادة النظر في القرار'
            ],
            partnership: [
                'طلب شراكة تجارية',
                'مقترح تعاون مشترك',
                'طلب توزيع المنتجات',
                'مقترح تسويق مشترك'
            ]
        };

        const typeSubjects = subjects[type] || subjects.verification;
        return typeSubjects[Math.floor(Math.random() * typeSubjects.length)];
    }

    generateBody(template, type) {
        let body = template.content;
        
        // استبدال المتغيرات
        body = body.replace(/\{businessName\}/g, this.getRandomBusinessName());
        body = body.replace(/\{contactName\}/g, this.getRandomContactName());
        body = body.replace(/\{phone\}/g, this.getRandomPhone());
        body = body.replace(/\{address\}/g, this.getRandomAddress());
        body = body.replace(/\{date\}/g, this.formatDate(new Date()));
        body = body.replace(/\{time\}/g, this.formatTime(new Date()));
        
        return body;
    }

    customizeEmailContent(body, type) {
        // تخصيص المحتوى بناءً على النوع
        switch (type) {
            case 'verification':
                body += this.addVerificationDetails();
                break;
            case 'support':
                body += this.addSupportDetails();
                break;
            case 'business':
                body += this.addBusinessDetails();
                break;
            case 'complaint':
                body += this.addComplaintDetails();
                break;
            case 'partnership':
                body += this.addPartnershipDetails();
                break;
        }
        
        return body;
    }

    addVerificationDetails() {
        return `

تفاصيل إضافية:
- رقم الهوية: ${this.generateRandomId()}
- نوع النشاط: ${this.getRandomBusinessType()}
- تاريخ التأسيس: ${this.getRandomEstablishmentDate()}
- عدد الموظفين: ${this.getRandomEmployeeCount()}

المستندات المرفقة:
1. صورة من الهوية الوطنية
2. رخصة تجارية
3. إثبات العنوان
4. صور من الموقع

يرجى الرد على هذا الإيميل لتأكيد استلام الطلب.

شكراً لكم،
فريق التوثيق`;
    }

    addSupportDetails() {
        return `

تفاصيل المشكلة:
- نوع المشكلة: ${this.getRandomProblemType()}
- تاريخ حدوث المشكلة: ${this.formatDate(new Date())}
- وصف المشكلة: ${this.getRandomProblemDescription()}
- محاولات الحل: ${this.getRandomSolutionAttempts()}

معلومات الاتصال:
- رقم الهاتف: ${this.getRandomPhone()}
- أوقات الاتصال: 9:00 ص - 6:00 م
- البريد الإلكتروني: ${this.generateFromEmail()}

ننتظر ردكم في أقرب وقت ممكن.

شكراً لكم،
فريق الدعم الفني`;
    }

    addBusinessDetails() {
        return `

معلومات النشاط التجاري:
- اسم الشركة: ${this.getRandomBusinessName()}
- نوع النشاط: ${this.getRandomBusinessType()}
- سنوات الخبرة: ${this.getRandomExperienceYears()}
- عدد الفروع: ${this.getRandomBranchCount()}

الخدمات المقدمة:
${this.getRandomServices()}

المناطق التي نخدمها:
${this.getRandomServiceAreas()}

يرجى التواصل معنا للحصول على عرض سعر مفصل.

شكراً لكم،
فريق المبيعات`;
    }

    addComplaintDetails() {
        return `

تفاصيل الشكوى:
- رقم المرجع: ${this.generateReferenceNumber()}
- تاريخ الحادثة: ${this.formatDate(new Date())}
- وصف الحادثة: ${this.getRandomComplaintDescription()}
- الأدلة المرفقة: ${this.getRandomEvidence()}

الإجراءات المطلوبة:
1. مراجعة القرار
2. إعادة فحص الطلب
3. توضيح أسباب الرفض
4. إعادة فتح الملف

ننتظر ردكم خلال 48 ساعة عمل.

شكراً لكم،
فريق الشكاوى`;
    }

    addPartnershipDetails() {
        return `

مقترح الشراكة:
- نوع الشراكة: ${this.getRandomPartnershipType()}
- مدة الشراكة: ${this.getRandomPartnershipDuration()}
- الاستثمار المطلوب: ${this.getRandomInvestmentAmount()}
- العائد المتوقع: ${this.getRandomExpectedReturn()}

مزايا الشراكة:
${this.getRandomPartnershipBenefits()}

الخطوات التالية:
1. اجتماع تعريفي
2. دراسة الجدوى
3. توقيع الاتفاقية
4. بدء التعاون

يرجى تحديد موعد للاجتماع.

شكراً لكم،
فريق الشراكات`;
    }

    generateFromEmail() {
        const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'];
        const username = this.getRandomContactName().toLowerCase().replace(/\s+/g, '');
        const domain = domains[Math.floor(Math.random() * domains.length)];
        return `${username}@${domain}`;
    }

    generateToEmail() {
        const googleEmails = [
            'noreply@google.com',
            'support@google.com',
            'business@google.com',
            'verification@google.com',
            'merchant@google.com'
        ];
        return googleEmails[Math.floor(Math.random() * googleEmails.length)];
    }

    getRandomBusinessName() {
        const names = [
            'مطعم الأصالة',
            'محل الأزياء الحديث',
            'شركة التقنية المتقدمة',
            'مكتب المحاماة الدولي',
            'عيادة الأسنان المتخصصة',
            'صيدلية الحياة',
            'مكتب السفر والسياحة',
            'شركة النقل السريع',
            'مطعم الشرق الأوسط',
            'محل الإلكترونيات الذكي'
        ];
        return names[Math.floor(Math.random() * names.length)];
    }

    getRandomContactName() {
        const names = [
            'أحمد محمد',
            'فاطمة علي',
            'محمد عبدالله',
            'عائشة حسن',
            'علي أحمد',
            'خديجة محمد',
            'عبدالله علي',
            'مريم أحمد',
            'حسن محمد',
            'زينب علي'
        ];
        return names[Math.floor(Math.random() * names.length)];
    }

    getRandomPhone() {
        const prefixes = ['050', '051', '052', '053', '054', '055', '056', '057', '058', '059'];
        const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
        const number = Math.floor(Math.random() * 10000000).toString().padStart(7, '0');
        return `${prefix}${number}`;
    }

    getRandomAddress() {
        const cities = ['الرياض', 'جدة', 'الدمام', 'مكة', 'المدينة', 'تبوك', 'أبها', 'حائل', 'بريدة', 'خميس مشيط'];
        const districts = ['المنطقة الأولى', 'المنطقة الثانية', 'المنطقة الثالثة', 'المنطقة الرابعة', 'المنطقة الخامسة'];
        const city = cities[Math.floor(Math.random() * cities.length)];
        const district = districts[Math.floor(Math.random() * districts.length)];
        const street = Math.floor(Math.random() * 100) + 1;
        return `${district}، شارع ${street}، ${city}`;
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

    generateRandomId() {
        return Math.floor(Math.random() * 1000000000).toString().padStart(10, '0');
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

    getRandomProblemType() {
        const problems = [
            'مشكلة في تسجيل الدخول',
            'عدم ظهور المعلومات',
            'مشكلة في التحديث',
            'خطأ في الإعدادات',
            'مشكلة في الموقع',
            'عدم استلام الإشعارات'
        ];
        return problems[Math.floor(Math.random() * problems.length)];
    }

    getRandomProblemDescription() {
        const descriptions = [
            'لا يمكنني تسجيل الدخول إلى حسابي رغم صحة كلمة المرور',
            'المعلومات لا تظهر بشكل صحيح في نتائج البحث',
            'لا يمكنني تحديث معلومات النشاط التجاري',
            'الإعدادات لا تحفظ عند محاولة تغييرها',
            'الموقع لا يعمل بشكل صحيح على الهاتف',
            'لا أستلم أي إشعارات من التطبيق'
        ];
        return descriptions[Math.floor(Math.random() * descriptions.length)];
    }

    getRandomSolutionAttempts() {
        const attempts = [
            'أعدت تشغيل التطبيق عدة مرات',
            'حاولت تسجيل الدخول من متصفح آخر',
            'مسحت التخزين المؤقت',
            'أعدت تثبيت التطبيق',
            'تواصلت مع الدعم الفني',
            'تحققت من إعدادات الإنترنت'
        ];
        return attempts[Math.floor(Math.random() * attempts.length)];
    }

    getRandomExperienceYears() {
        const years = ['أقل من سنة', '1-3 سنوات', '3-5 سنوات', '5-10 سنوات', 'أكثر من 10 سنوات'];
        return years[Math.floor(Math.random() * years.length)];
    }

    getRandomBranchCount() {
        const counts = ['فرع واحد', '2-3 فروع', '4-5 فروع', '6-10 فروع', 'أكثر من 10 فروع'];
        return counts[Math.floor(Math.random() * counts.length)];
    }

    getRandomServices() {
        const services = [
            'بيع المنتجات',
            'تقديم الخدمات الاستشارية',
            'تصميم المواقع الإلكترونية',
            'تطوير التطبيقات',
            'خدمات النقل والتوصيل',
            'خدمات الصيانة والإصلاح'
        ];
        const selectedServices = [];
        const count = Math.floor(Math.random() * 3) + 2;
        
        for (let i = 0; i < count; i++) {
            const service = services[Math.floor(Math.random() * services.length)];
            if (!selectedServices.includes(service)) {
                selectedServices.push(service);
            }
        }
        
        return selectedServices.map(service => `• ${service}`).join('\n');
    }

    getRandomServiceAreas() {
        const areas = [
            'الرياض وجدة والدمام',
            'جميع مدن المملكة',
            'المنطقة الوسطى',
            'المنطقة الغربية',
            'المنطقة الشرقية',
            'جميع المناطق'
        ];
        return areas[Math.floor(Math.random() * areas.length)];
    }

    generateReferenceNumber() {
        const prefix = 'REF';
        const timestamp = Date.now().toString().slice(-8);
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `${prefix}${timestamp}${random}`;
    }

    getRandomComplaintDescription() {
        const descriptions = [
            'تم رفض طلب التوثيق بدون سبب واضح',
            'لم يتم مراجعة الطلب خلال الفترة المحددة',
            'تم إغلاق الحساب بدون سابق إنذار',
            'لم يتم الرد على الاستفسارات المقدمة',
            'تم تجاهل الوثائق المرفقة',
            'لم يتم إعطاء فرصة للتوضيح'
        ];
        return descriptions[Math.floor(Math.random() * descriptions.length)];
    }

    getRandomEvidence() {
        const evidence = [
            'صور من الوثائق الرسمية',
            'سجلات المراسلات السابقة',
            'إيصالات الدفع',
            'تقارير من الجهات المعنية',
            'شهادات من العملاء',
            'وثائق من الغرف التجارية'
        ];
        return evidence[Math.floor(Math.random() * evidence.length)];
    }

    getRandomPartnershipType() {
        const types = [
            'شراكة توزيع',
            'شراكة تسويق',
            'شراكة تقنية',
            'شراكة مالية',
            'شراكة إنتاج',
            'شراكة خدمات'
        ];
        return types[Math.floor(Math.random() * types.length)];
    }

    getRandomPartnershipDuration() {
        const durations = ['سنة واحدة', 'سنتان', '3 سنوات', '5 سنوات', '10 سنوات', 'غير محدد'];
        return durations[Math.floor(Math.random() * durations.length)];
    }

    getRandomInvestmentAmount() {
        const amounts = [
            'أقل من 50,000 ريال',
            '50,000 - 100,000 ريال',
            '100,000 - 500,000 ريال',
            '500,000 - 1,000,000 ريال',
            'أكثر من 1,000,000 ريال'
        ];
        return amounts[Math.floor(Math.random() * amounts.length)];
    }

    getRandomExpectedReturn() {
        const returns = [
            '15-20% سنوياً',
            '20-30% سنوياً',
            '30-40% سنوياً',
            '40-50% سنوياً',
            'أكثر من 50% سنوياً'
        ];
        return returns[Math.floor(Math.random() * returns.length)];
    }

    getRandomPartnershipBenefits() {
        const benefits = [
            'الوصول لأسواق جديدة',
            'تقاسم التكاليف',
            'تبادل الخبرات',
            'زيادة المبيعات',
            'تحسين الجودة',
            'توسيع نطاق الخدمات'
        ];
        const selectedBenefits = [];
        const count = Math.floor(Math.random() * 3) + 2;
        
        for (let i = 0; i < count; i++) {
            const benefit = benefits[Math.floor(Math.random() * benefits.length)];
            if (!selectedBenefits.includes(benefit)) {
                selectedBenefits.push(benefit);
            }
        }
        
        return selectedBenefits.map(benefit => `• ${benefit}`).join('\n');
    }

    getVerificationTemplates() {
        return [
            {
                name: 'تأكيد حساب Google My Business',
                content: `السلام عليكم ورحمة الله وبركاته،

أنا {contactName}، ممثل {businessName}، أود تأكيد حساب Google My Business الخاص بنا.

معلومات النشاط التجاري:
- اسم النشاط: {businessName}
- نوع النشاط: {businessType}
- رقم الهاتف: {phone}
- العنوان: {address}
- البريد الإلكتروني: {from}
- تاريخ الطلب: {date}

نرجو منكم مراجعة الطلب والرد علينا في أقرب وقت ممكن.

شكراً لكم،
{contactName}
{businessName}`
            },
            {
                name: 'طلب توثيق الحساب التجاري',
                content: `مرحباً،

أود التقدم بطلب توثيق حساب Google My Business لـ {businessName}.

تفاصيل الطلب:
- اسم النشاط: {businessName}
- نوع النشاط: {businessType}
- رقم الهاتف: {phone}
- العنوان: {address}
- البريد الإلكتروني: {from}
- وقت الطلب: {time}

نرجو منكم مراجعة الطلب والرد علينا.

شكراً لكم،
{contactName}
{businessName}`
            }
        ];
    }

    getSupportTemplates() {
        return [
            {
                name: 'طلب دعم فني',
                content: `السلام عليكم،

أنا {contactName} من {businessName}، وأحتاج مساعدة فنية في حساب Google My Business.

معلومات الحساب:
- اسم النشاط: {businessName}
- نوع النشاط: {businessType}
- رقم الهاتف: {phone}
- البريد الإلكتروني: {from}
- تاريخ الطلب: {date}

نرجو منكم مساعدتنا في حل المشكلة.

شكراً لكم،
{contactName}
{businessName}`
            }
        ];
    }

    getBusinessTemplates() {
        return [
            {
                name: 'طلب معلومات تجارية',
                content: `مرحباً،

أنا {contactName} من {businessName}، وأود الحصول على معلومات عن خدماتكم.

معلومات الشركة:
- اسم الشركة: {businessName}
- نوع النشاط: {businessType}
- رقم الهاتف: {phone}
- العنوان: {address}
- البريد الإلكتروني: {from}
- تاريخ الطلب: {date}

نرجو منكم إرسال معلومات مفصلة عن الخدمات والأسعار.

شكراً لكم،
{contactName}
{businessName}`
            }
        ];
    }

    getComplaintTemplates() {
        return [
            {
                name: 'شكوى رسمية',
                content: `السلام عليكم،

أنا {contactName} من {businessName}، وأود تقديم شكوى رسمية.

تفاصيل الشكوى:
- اسم النشاط: {businessName}
- نوع النشاط: {businessType}
- رقم الهاتف: {phone}
- البريد الإلكتروني: {from}
- تاريخ الشكوى: {date}

نرجو منكم مراجعة الشكوى والرد علينا.

شكراً لكم،
{contactName}
{businessName}`
            }
        ];
    }

    getPartnershipTemplates() {
        return [
            {
                name: 'طلب شراكة',
                content: `مرحباً،

أنا {contactName} من {businessName}، وأود مناقشة إمكانية التعاون المشترك.

معلومات الشركة:
- اسم الشركة: {businessName}
- نوع النشاط: {businessType}
- رقم الهاتف: {phone}
- العنوان: {address}
- البريد الإلكتروني: {from}
- تاريخ الطلب: {date}

نرجو منكم تحديد موعد للاجتماع لمناقشة التفاصيل.

شكراً لكم،
{contactName}
{businessName}`
            }
        ];
    }

    displayGeneratedEmail(email) {
        const resultContainer = document.getElementById('emailResult');
        if (!resultContainer) return;

        const emailHtml = this.generateEmailHTML(email);
        resultContainer.innerHTML = emailHtml;
    }

    generateEmailHTML(email) {
        return `
            <div class="generated-email">
                <div class="email-header">
                    <h3>📧 الإيميل المُنشأ</h3>
                    <p class="email-type">نوع الإيميل: ${this.getEmailTypeName(email.type)}</p>
                    <p class="email-template">القالب المستخدم: ${email.template}</p>
                </div>
                
                <div class="email-details">
                    <div class="email-field">
                        <label>من:</label>
                        <span>${email.from}</span>
                        <button class="btn btn-secondary btn-small" onclick="emailGenerator.copyToClipboard('${email.from}')">
                            📋 نسخ
                        </button>
                    </div>
                    
                    <div class="email-field">
                        <label>إلى:</label>
                        <span>${email.to}</span>
                        <button class="btn btn-secondary btn-small" onclick="emailGenerator.copyToClipboard('${email.to}')">
                            📋 نسخ
                        </button>
                    </div>
                    
                    <div class="email-field">
                        <label>الموضوع:</label>
                        <span>${email.subject}</span>
                        <button class="btn btn-secondary btn-small" onclick="emailGenerator.copyToClipboard('${email.subject}')">
                            📋 نسخ
                        </button>
                    </div>
                    
                    <div class="email-field">
                        <label>المحتوى:</label>
                        <div class="email-body">
                            <pre>${email.body}</pre>
                        </div>
                        <button class="btn btn-primary btn-small" onclick="emailGenerator.copyToClipboard('${email.body}')">
                            📋 نسخ المحتوى
                        </button>
                    </div>
                </div>
                
                <div class="email-actions">
                    <button class="btn btn-secondary" onclick="emailGenerator.downloadEmail('${email.id}')">
                        📥 تحميل الإيميل
                    </button>
                    <button class="btn btn-primary" onclick="emailGenerator.saveEmail('${email.id}')">
                        💾 حفظ الإيميل
                    </button>
                    <button class="btn btn-danger" onclick="emailGenerator.clearEmail()">
                        🗑️ مسح الإيميل
                    </button>
                </div>
            </div>
        `;
    }

    copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            this.showToast('✅ تم نسخ النص إلى الحافظة', 'success');
        }).catch(() => {
            this.showToast('❌ فشل في نسخ النص', 'error');
        });
    }

    downloadEmail(emailId) {
        const email = this.generatedEmails.find(e => e.id === emailId);
        if (!email) return;

        const content = `
الإيميل المُنشأ
================

نوع الإيميل: ${this.getEmailTypeName(email.type)}
القالب المستخدم: ${email.template}
تاريخ الإنشاء: ${this.formatDate(new Date(email.timestamp))}

من: ${email.from}
إلى: ${email.to}
الموضوع: ${email.subject}

المحتوى:
${email.body}

---
تم إنشاؤه بواسطة التطبيق الخارق للعلامة الزرقاء
        `;

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `email-${email.type}-${Date.now()}.txt`;
        a.click();
        
        URL.revokeObjectURL(url);
        this.showToast('✅ تم تحميل الإيميل', 'success');
    }

    saveEmail(emailId) {
        this.showToast('✅ تم حفظ الإيميل في التخزين المحلي', 'success');
    }

    clearEmail() {
        const resultContainer = document.getElementById('emailResult');
        if (resultContainer) {
            resultContainer.innerHTML = '<p class="no-result">اختر نوع الإيميل واضغط على إنشاء</p>';
        }
        this.showToast('✅ تم مسح الإيميل', 'success');
    }

    saveGeneratedEmail(email) {
        this.generatedEmails.push(email);
        localStorage.setItem('generatedEmails', JSON.stringify(this.generatedEmails));
    }

    loadGeneratedEmails() {
        try {
            const stored = localStorage.getItem('generatedEmails');
            this.generatedEmails = stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('🔵 Email Generator: Error loading emails:', error);
            this.generatedEmails = [];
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

    formatDate(date) {
        return date.toLocaleDateString('ar-SA');
    }

    formatTime(date) {
        return date.toLocaleTimeString('ar-SA');
    }

    generateId() {
        return 'email_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
}

// إنشاء مثيل من Email Generator
const emailGenerator = new EmailGenerator();

// تصدير للاستخدام في ملفات أخرى
window.emailGenerator = emailGenerator;