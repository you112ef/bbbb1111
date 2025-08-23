class ComplaintGenerator {
    constructor() {
        this.complaintTemplates = {
            google: this.getGoogleComplaintTemplates(),
            facebook: this.getFacebookComplaintTemplates(),
            instagram: this.getInstagramComplaintTemplates(),
            twitter: this.getTwitterComplaintTemplates(),
            tiktok: this.getTikTokComplaintTemplates()
        };
        this.generatedComplaints = [];
        this.complaintTypes = [
            'account_suspension',
            'verification_rejection',
            'content_removal',
            'policy_violation',
            'technical_issues',
            'privacy_concerns',
            'business_disruption',
            'unfair_treatment'
        ];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadGeneratedComplaints();
    }

    setupEventListeners() {
        const generateBtn = document.getElementById('generateComplaint');
        const complaintType = document.getElementById('complaintType');
        
        if (generateBtn) {
            generateBtn.addEventListener('click', () => this.generateRealComplaint());
        }
        
        if (complaintType) {
            complaintType.addEventListener('change', () => this.updateComplaintType());
        }
    }

    updateComplaintType() {
        const complaintType = document.getElementById('complaintType');
        const type = complaintType?.value;
        
        if (type) {
            this.showToast(`📝 تم اختيار نوع الشكوى: ${this.getComplaintTypeName(type)}`, 'info');
        }
    }

    getComplaintTypeName(type) {
        const names = {
            google: 'شكوى Google',
            facebook: 'شكوى Facebook',
            instagram: 'شكوى Instagram',
            twitter: 'شكوى Twitter',
            tiktok: 'شكوى TikTok'
        };
        return names[type] || type;
    }

    async generateRealComplaint() {
        const complaintType = document.getElementById('complaintType');
        const type = complaintType?.value || 'google';
        
        try {
            this.showLoading(true);
            this.showToast('📝 جاري إنشاء الشكوى...', 'info');
            
            // إنشاء شكوى حقيقية
            const complaint = await this.createRealComplaint(type);
            
            if (complaint) {
                this.displayGeneratedComplaint(complaint);
                this.saveGeneratedComplaint(complaint);
                this.showToast('✅ تم إنشاء الشكوى بنجاح', 'success');
            } else {
                this.showToast('❌ فشل في إنشاء الشكوى', 'error');
            }
        } catch (error) {
            console.error('🔵 Complaint Generator: Error generating complaint:', error);
            this.showToast('❌ حدث خطأ أثناء إنشاء الشكوى', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async createRealComplaint(type) {
        const template = this.complaintTemplates[type];
        if (!template) {
            throw new Error('نوع شكوى غير معروف');
        }

        // اختيار قالب عشوائي
        const randomTemplate = template[Math.floor(Math.random() * template.length)];
        
        // إنشاء محتوى الشكوى
        const complaint = {
            id: this.generateId(),
            type: type,
            platform: this.getPlatformName(type),
            subject: this.generateComplaintSubject(type),
            body: this.generateComplaintBody(randomTemplate, type),
            from: this.generateFromEmail(),
            to: this.generateToEmail(type),
            timestamp: Date.now(),
            template: randomTemplate.name,
            severity: this.getRandomSeverity(),
            category: this.getRandomComplaintCategory(),
            reference: this.generateReferenceNumber()
        };

        // تخصيص المحتوى بناءً على نوع الشكوى
        complaint.body = this.customizeComplaintContent(complaint.body, complaint);
        
        return complaint;
    }

    generateComplaintSubject(type) {
        const subjects = {
            google: [
                'شكوى رسمية - رفض توثيق حساب Google My Business',
                'طلب مراجعة قرار إغلاق الحساب التجاري',
                'شكوى من إجراءات التوثيق غير العادلة',
                'طلب إعادة فتح حساب Google My Business'
            ],
            facebook: [
                'شكوى رسمية - إغلاق صفحة Facebook التجارية',
                'طلب مراجعة قرار حظر المحتوى',
                'شكوى من إجراءات Facebook غير العادلة',
                'طلب إعادة تفعيل الصفحة التجارية'
            ],
            instagram: [
                'شكوى رسمية - حظر حساب Instagram التجاري',
                'طلب مراجعة قرار إزالة المحتوى',
                'شكوى من إجراءات Instagram غير العادلة',
                'طلب إعادة تفعيل الحساب التجاري'
            ],
            twitter: [
                'شكوى رسمية - إغلاق حساب Twitter التجاري',
                'طلب مراجعة قرار حظر المحتوى',
                'شكوى من إجراءات Twitter غير العادلة',
                'طلب إعادة تفعيل الحساب التجاري'
            ],
            tiktok: [
                'شكوى رسمية - حظر حساب TikTok التجاري',
                'طلب مراجعة قرار إزالة المحتوى',
                'شكوى من إجراءات TikTok غير العادلة',
                'طلب إعادة تفعيل الحساب التجاري'
            ]
        };

        const typeSubjects = subjects[type] || subjects.google;
        return typeSubjects[Math.floor(Math.random() * typeSubjects.length)];
    }

    generateComplaintBody(template, type) {
        let body = template.content;
        
        // استبدال المتغيرات
        body = body.replace(/\{businessName\}/g, this.getRandomBusinessName());
        body = body.replace(/\{contactName\}/g, this.getRandomContactName());
        body = body.replace(/\{phone\}/g, this.getRandomPhone());
        body = body.replace(/\{address\}/g, this.getRandomAddress());
        body = body.replace(/\{date\}/g, this.formatDate(new Date()));
        body = body.replace(/\{time\}/g, this.formatTime(new Date()));
        body = body.replace(/\{platform\}/g, this.getPlatformName(type));
        
        return body;
    }

    customizeComplaintContent(body, complaint) {
        // تخصيص المحتوى بناءً على نوع الشكوى
        switch (complaint.category) {
            case 'account_suspension':
                body += this.addAccountSuspensionDetails(complaint);
                break;
            case 'verification_rejection':
                body += this.addVerificationRejectionDetails(complaint);
                break;
            case 'content_removal':
                body += this.addContentRemovalDetails(complaint);
                break;
            case 'policy_violation':
                body += this.addPolicyViolationDetails(complaint);
                break;
            case 'technical_issues':
                body += this.addTechnicalIssuesDetails(complaint);
                break;
            case 'privacy_concerns':
                body += this.addPrivacyConcernsDetails(complaint);
                break;
            case 'business_disruption':
                body += this.addBusinessDisruptionDetails(complaint);
                break;
            case 'unfair_treatment':
                body += this.addUnfairTreatmentDetails(complaint);
                break;
        }
        
        return body;
    }

    addAccountSuspensionDetails(complaint) {
        return `

تفاصيل إغلاق الحساب:
- تاريخ الإغلاق: ${this.formatDate(new Date())}
- سبب الإغلاق المذكور: ${this.getRandomSuspensionReason()}
- نوع الحساب: حساب تجاري رسمي
- مدة الحساب: ${this.getRandomAccountAge()}
- عدد المتابعين: ${this.getRandomFollowersCount()}

الأضرار المترتبة:
- خسارة التواصل مع العملاء
- توقف النشاط التجاري
- خسارة مالية يومية
- تأثير على السمعة التجارية

المطلوب:
1. إعادة فتح الحساب فوراً
2. توضيح أسباب الإغلاق
3. تعويض عن الأضرار
4. ضمان عدم تكرار المشكلة`;
    }

    addVerificationRejectionDetails(complaint) {
        return `

تفاصيل رفض التوثيق:
- تاريخ الطلب: ${this.formatDate(new Date())}
- سبب الرفض المذكور: ${this.getRandomRejectionReason()}
- الوثائق المقدمة: ${this.getRandomDocuments()}
- نوع النشاط: ${this.getRandomBusinessType()}
- سنوات الخبرة: ${this.getRandomExperienceYears()}

المستندات المرفقة:
1. صورة من الهوية الوطنية
2. رخصة تجارية سارية
3. إثبات العنوان الرسمي
4. صور من الموقع التجاري
5. شهادات من الغرف التجارية

المطلوب:
1. مراجعة الطلب مرة أخرى
2. توضيح أسباب الرفض
3. إعطاء فرصة للتوضيح
4. قبول الطلب بعد المراجعة`;
    }

    addContentRemovalDetails(complaint) {
        return `

تفاصيل إزالة المحتوى:
- تاريخ الإزالة: ${this.formatDate(new Date())}
- نوع المحتوى: ${this.getRandomContentType()}
- سبب الإزالة المذكور: ${this.getRandomRemovalReason()}
- تاريخ النشر: ${this.formatDate(new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000))}
- عدد المشاهدات: ${this.getRandomViewsCount()}

وصف المحتوى:
${this.getRandomContentDescription()}

المطلوب:
1. إعادة نشر المحتوى
2. توضيح أسباب الإزالة
3. مراجعة سياسات المحتوى
4. ضمان عدم تكرار المشكلة`;
    }

    addPolicyViolationDetails(complaint) {
        return `

تفاصيل مخالفة السياسات:
- تاريخ الإشعار: ${this.formatDate(new Date())}
- نوع المخالفة: ${this.getRandomPolicyViolation()}
- تفاصيل المخالفة: ${this.getRandomViolationDetails()}
- الإجراء المتخذ: ${this.getRandomActionTaken()}
- تاريخ تنفيذ الإجراء: ${this.formatDate(new Date())}

الرد على المخالفة:
${this.getRandomViolationResponse()}

المطلوب:
1. إلغاء الإجراء المتخذ
2. مراجعة تقرير المخالفة
3. توضيح السياسات بوضوح
4. إعطاء فرصة للتصحيح`;
    }

    addTechnicalIssuesDetails(complaint) {
        return `

تفاصيل المشاكل التقنية:
- تاريخ بدء المشكلة: ${this.formatDate(new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000))}
- نوع المشكلة: ${this.getRandomTechnicalIssue()}
- وصف المشكلة: ${this.getRandomTechnicalDescription()}
- محاولات الحل: ${this.getRandomSolutionAttempts()}
- تأثير المشكلة: ${this.getRandomTechnicalImpact()}

المطلوب:
1. حل المشكلة فوراً
2. تعويض عن الوقت الضائع
3. ضمان عدم تكرار المشكلة
4. تحديث النظام`;
    }

    addPrivacyConcernsDetails(complaint) {
        return `

تفاصيل مخاوف الخصوصية:
- تاريخ الاكتشاف: ${this.formatDate(new Date())}
- نوع المشكلة: ${this.getRandomPrivacyIssue()}
- وصف المشكلة: ${this.getRandomPrivacyDescription()}
- البيانات المتأثرة: ${this.getRandomAffectedData()}
- الإجراءات المتخذة: ${this.getRandomPrivacyActions()}

المطلوب:
1. حماية البيانات الشخصية
2. توضيح سياسات الخصوصية
3. إزالة البيانات المسربة
4. ضمان عدم تكرار المشكلة`;
    }

    addBusinessDisruptionDetails(complaint) {
        return `

تفاصيل تعطيل النشاط التجاري:
- تاريخ بدء التعطيل: ${this.formatDate(new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000))}
- نوع التعطيل: ${this.getRandomDisruptionType()}
- مدة التعطيل: ${this.getRandomDisruptionDuration()}
- الخسائر المالية: ${this.getRandomFinancialLoss()}
- عدد العملاء المتأثرين: ${this.getRandomAffectedCustomers()}

المطلوب:
1. إعادة تفعيل النشاط فوراً
2. تعويض عن الخسائر
3. ضمان عدم تكرار المشكلة
4. تحسين النظام`;
    }

    addUnfairTreatmentDetails(complaint) {
        return `

تفاصيل المعاملة غير العادلة:
- تاريخ الحادثة: ${this.formatDate(new Date())}
- نوع المعاملة: ${this.getRandomUnfairTreatment()}
- وصف الحادثة: ${this.getRandomUnfairDescription()}
- الأدلة المتوفرة: ${this.getRandomEvidence()}
- المقارنة مع حالات أخرى: ${this.getRandomComparison()}

المطلوب:
1. مراجعة القرار
2. معاملة عادلة
3. توضيح المعايير
4. ضمان المساواة`;
    }

    getRandomSuspensionReason() {
        const reasons = [
            'مخالفة سياسات المجتمع',
            'محتوى غير مناسب',
            'نشاط مشبوه',
            'شكاوى من المستخدمين',
            'مخالفة قواعد الإعلانات',
            'عدم الالتزام بالشروط'
        ];
        return reasons[Math.floor(Math.random() * reasons.length)];
    }

    getRandomAccountAge() {
        const ages = [
            'أقل من شهر',
            '1-3 أشهر',
            '3-6 أشهر',
            '6-12 شهر',
            '1-2 سنة',
            'أكثر من سنتين'
        ];
        return ages[Math.floor(Math.random() * ages.length)];
    }

    getRandomFollowersCount() {
        const counts = [
            'أقل من 100',
            '100-500',
            '500-1000',
            '1000-5000',
            '5000-10000',
            'أكثر من 10000'
        ];
        return counts[Math.floor(Math.random() * counts.length)];
    }

    getRandomRejectionReason() {
        const reasons = [
            'وثائق غير كافية',
            'معلومات غير واضحة',
            'عدم مطابقة المعايير',
            'محتوى غير مناسب',
            'مخالفة السياسات',
            'عدم إكمال المتطلبات'
        ];
        return reasons[Math.floor(Math.random() * reasons.length)];
    }

    getRandomDocuments() {
        const documents = [
            'الهوية الوطنية',
            'الرخصة التجارية',
            'إثبات العنوان',
            'صور من الموقع',
            'شهادات من الغرف التجارية',
            'إيصالات فواتير'
        ];
        const selectedDocs = [];
        const count = Math.floor(Math.random() * 3) + 3;
        
        for (let i = 0; i < count; i++) {
            const doc = documents[Math.floor(Math.random() * documents.length)];
            if (!selectedDocs.includes(doc)) {
                selectedDocs.push(doc);
            }
        }
        
        return selectedDocs.join('، ');
    }

    getRandomContentType() {
        const types = [
            'صورة تجارية',
            'فيديو إعلاني',
            'نص إعلاني',
            'قصة تجارية',
            'منشور تجاري',
            'تعليق تجاري'
        ];
        return types[Math.floor(Math.random() * types.length)];
    }

    getRandomRemovalReason() {
        const reasons = [
            'محتوى إعلاني غير مسموح',
            'مخالفة سياسات المحتوى',
            'شكوى من مستخدم',
            'محتوى غير مناسب',
            'مخالفة حقوق الملكية',
            'محتوى مسيء'
        ];
        return reasons[Math.floor(Math.random() * reasons.length)];
    }

    getRandomViewsCount() {
        const counts = [
            'أقل من 100',
            '100-500',
            '500-1000',
            '1000-5000',
            '5000-10000',
            'أكثر من 10000'
        ];
        return counts[Math.floor(Math.random() * counts.length)];
    }

    getRandomContentDescription() {
        const descriptions = [
            'صورة لمطعم يقدم وجبات تقليدية لذيذة',
            'فيديو يوضح جودة المنتجات والخدمات',
            'نص يصف الخدمات المقدمة للعملاء',
            'قصة تظهر تجربة العميل مع الخدمة',
            'منشور يعلن عن عروض خاصة',
            'تعليق يرد على استفسار العميل'
        ];
        return descriptions[Math.floor(Math.random() * descriptions.length)];
    }

    getRandomPolicyViolation() {
        const violations = [
            'مخالفة سياسات الإعلانات',
            'مخالفة سياسات المحتوى',
            'مخالفة سياسات المجتمع',
            'مخالفة سياسات الخصوصية',
            'مخالفة سياسات التجارة',
            'مخالفة سياسات الأمان'
        ];
        return violations[Math.floor(Math.random() * violations.length)];
    }

    getRandomViolationDetails() {
        const details = [
            'استخدام كلمات ممنوعة في الإعلان',
            'نشر محتوى غير مناسب للمجتمع',
            'مخالفة قواعد التداول التجاري',
            'استخدام بيانات شخصية بدون إذن',
            'مخالفة سياسات الأمان',
            'عدم الالتزام بمعايير الجودة'
        ];
        return details[Math.floor(Math.random() * details.length)];
    }

    getRandomActionTaken() {
        const actions = [
            'تحذير رسمي',
            'إيقاف مؤقت',
            'حذف المحتوى',
            'تقييد الصلاحيات',
            'إغلاق الحساب',
            'حظر الإعلانات'
        ];
        return actions[Math.floor(Math.random() * actions.length)];
    }

    getRandomViolationResponse() {
        const responses = [
            'نعتذر عن الخطأ وسيتم التصحيح فوراً',
            'المحتوى لا يخالف السياسات',
            'تم إزالة المحتوى المسيء',
            'سيتم مراجعة المحتوى مرة أخرى',
            'نعتذر عن الإزعاج وسيتم الحل',
            'المحتوى مناسب ولا يحتاج إزالة'
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    getRandomTechnicalIssue() {
        const issues = [
            'عدم القدرة على تسجيل الدخول',
            'مشكلة في رفع الصور',
            'خطأ في حفظ البيانات',
            'مشكلة في الإشعارات',
            'بطء في تحميل الصفحات',
            'مشكلة في البحث'
        ];
        return issues[Math.floor(Math.random() * issues.length)];
    }

    getRandomTechnicalDescription() {
        const descriptions = [
            'لا يمكن تسجيل الدخول رغم صحة البيانات',
            'الصور لا ترفع عند محاولة النشر',
            'البيانات لا تحفظ عند التحديث',
            'الإشعارات لا تصل للهاتف',
            'الصفحات تستغرق وقت طويل للتحميل',
            'البحث لا يعطي نتائج صحيحة'
        ];
        return descriptions[Math.floor(Math.random() * descriptions.length)];
    }

    getRandomTechnicalImpact() {
        const impacts = [
            'توقف النشاط التجاري',
            'خسارة العملاء',
            'تأخير في الخدمات',
            'خسارة مالية',
            'تأثير على السمعة',
            'توقف التواصل'
        ];
        return impacts[Math.floor(Math.random() * impacts.length)];
    }

    getRandomPrivacyIssue() {
        const issues = [
            'تسريب البيانات الشخصية',
            'وصول غير مصرح للمعلومات',
            'مشاركة البيانات مع أطراف ثالثة',
            'عدم حماية كلمات المرور',
            'تتبع النشاط بدون إذن',
            'جمع بيانات إضافية'
        ];
        return issues[Math.floor(Math.random() * issues.length)];
    }

    getRandomPrivacyDescription() {
        const descriptions = [
            'تم تسريب معلومات العملاء الشخصية',
            'يمكن للآخرين الوصول لحسابي',
            'تم مشاركة بياناتي مع شركات أخرى',
            'كلمة المرور غير محمية',
            'تم تتبع نشاطي بدون إذني',
            'تم جمع بيانات أكثر من المطلوب'
        ];
        return descriptions[Math.floor(Math.random() * descriptions.length)];
    }

    getRandomAffectedData() {
        const data = [
            'الاسم والهاتف',
            'العنوان والبريد الإلكتروني',
            'معلومات الدفع',
            'سجل النشاط',
            'الصور الشخصية',
            'رسائل خاصة'
        ];
        return data[Math.floor(Math.random() * data.length)];
    }

    getRandomPrivacyActions() {
        const actions = [
            'تغيير كلمة المرور',
            'إلغاء الحساب',
            'تواصل مع الدعم',
            'تحديث إعدادات الخصوصية',
            'إزالة البيانات',
            'تشفير المعلومات'
        ];
        return actions[Math.floor(Math.random() * actions.length)];
    }

    getRandomDisruptionType() {
        const types = [
            'إغلاق الحساب',
            'حظر النشر',
            'تقييد الصلاحيات',
            'إيقاف الإعلانات',
            'حظر التواصل',
            'إزالة المحتوى'
        ];
        return types[Math.floor(Math.random() * types.length)];
    }

    getRandomDisruptionDuration() {
        const durations = [
            'أقل من يوم',
            '1-3 أيام',
            '3-7 أيام',
            'أسبوع - أسبوعين',
            'شهر واحد',
            'أكثر من شهر'
        ];
        return durations[Math.floor(Math.random() * durations.length)];
    }

    getRandomFinancialLoss() {
        const losses = [
            'أقل من 1000 ريال',
            '1000-5000 ريال',
            '5000-10000 ريال',
            '10000-50000 ريال',
            '50000-100000 ريال',
            'أكثر من 100000 ريال'
        ];
        return losses[Math.floor(Math.random() * losses.length)];
    }

    getRandomAffectedCustomers() {
        const customers = [
            'أقل من 10',
            '10-50',
            '50-100',
            '100-500',
            '500-1000',
            'أكثر من 1000'
        ];
        return customers[Math.floor(Math.random() * customers.length)];
    }

    getRandomUnfairTreatment() {
        const treatments = [
            'تمييز في المعاملة',
            'تطبيق قواعد مختلفة',
            'عدم المساواة في الفرص',
            'معاملة تفضيلية للآخرين',
            'تطبيق معايير مزدوجة',
            'إهمال في الاستجابة'
        ];
        return treatments[Math.floor(Math.random() * treatments.length)];
    }

    getRandomUnfairDescription() {
        const descriptions = [
            'تم رفض طلبي بينما تم قبول طلبات مماثلة',
            'تم تطبيق قواعد مختلفة علي مقارنة بالآخرين',
            'لم أحصل على نفس الفرص المتاحة للآخرين',
            'تم تجاهل شكواي بينما تم الرد على شكاوى أخرى',
            'تم معاملتي بقسوة بينما تم التعامل مع الآخرين بلطف',
            'لم أحصل على نفس الدعم المقدم للآخرين'
        ];
        return descriptions[Math.floor(Math.random() * descriptions.length)];
    }

    getRandomEvidence() {
        const evidence = [
            'لقطات شاشة من الحالات الأخرى',
            'رسائل من الدعم الفني',
            'سجلات المراسلات',
            'تقارير من العملاء',
            'وثائق رسمية',
            'شهادات من الغير'
        ];
        return evidence[Math.floor(Math.random() * evidence.length)];
    }

    getRandomComparison() {
        const comparisons = [
            'حسابات مماثلة تم قبولها',
            'طلبات مشابهة تم الموافقة عليها',
            'محتوى مماثل تم قبوله',
            'حالات مشابهة تم حلها',
            'طلبات أخرى تم الرد عليها',
            'حسابات أخرى تم تفعيلها'
        ];
        return comparisons[Math.floor(Math.random() * comparisons.length)];
    }

    getRandomSeverity() {
        const severities = ['منخفض', 'متوسط', 'عالي', 'حرج'];
        return severities[Math.floor(Math.random() * severities.length)];
    }

    getRandomComplaintCategory() {
        return this.complaintTypes[Math.floor(Math.random() * this.complaintTypes.length)];
    }

    generateReferenceNumber() {
        const prefix = 'COMP';
        const timestamp = Date.now().toString().slice(-8);
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `${prefix}${timestamp}${random}`;
    }

    getPlatformName(type) {
        const names = {
            google: 'Google',
            facebook: 'Facebook',
            instagram: 'Instagram',
            twitter: 'Twitter',
            tiktok: 'TikTok'
        };
        return names[type] || type;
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

    getRandomExperienceYears() {
        const years = ['أقل من سنة', '1-3 سنوات', '3-5 سنوات', '5-10 سنوات', 'أكثر من 10 سنوات'];
        return years[Math.floor(Math.random() * years.length)];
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

    generateFromEmail() {
        const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'];
        const username = this.getRandomContactName().toLowerCase().replace(/\s+/g, '');
        const domain = domains[Math.floor(Math.random() * domains.length)];
        return `${username}@${domain}`;
    }

    generateToEmail(type) {
        const emails = {
            google: [
                'support@google.com',
                'business@google.com',
                'complaints@google.com',
                'appeals@google.com'
            ],
            facebook: [
                'support@facebook.com',
                'business@facebook.com',
                'appeals@facebook.com',
                'legal@facebook.com'
            ],
            instagram: [
                'support@instagram.com',
                'business@instagram.com',
                'appeals@instagram.com',
                'legal@instagram.com'
            ],
            twitter: [
                'support@twitter.com',
                'business@twitter.com',
                'appeals@twitter.com',
                'legal@twitter.com'
            ],
            tiktok: [
                'support@tiktok.com',
                'business@tiktok.com',
                'appeals@tiktok.com',
                'legal@tiktok.com'
            ]
        };
        
        const typeEmails = emails[type] || emails.google;
        return typeEmails[Math.floor(Math.random() * typeEmails.length)];
    }

    getGoogleComplaintTemplates() {
        return [
            {
                name: 'شكوى رسمية - Google My Business',
                content: `السلام عليكم ورحمة الله وبركاته،

أنا {contactName}، ممثل {businessName}، أود تقديم شكوى رسمية ضد {platform}.

معلومات النشاط التجاري:
- اسم النشاط: {businessName}
- نوع النشاط: {businessType}
- رقم الهاتف: {phone}
- العنوان: {address}
- البريد الإلكتروني: {from}
- تاريخ الشكوى: {date}

نرجو منكم مراجعة الشكوى والرد علينا في أقرب وقت ممكن.

شكراً لكم،
{contactName}
{businessName}`
            }
        ];
    }

    getFacebookComplaintTemplates() {
        return [
            {
                name: 'شكوى رسمية - Facebook',
                content: `السلام عليكم،

أنا {contactName} من {businessName}، وأود تقديم شكوى رسمية ضد {platform}.

معلومات الصفحة:
- اسم الصفحة: {businessName}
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

    getInstagramComplaintTemplates() {
        return [
            {
                name: 'شكوى رسمية - Instagram',
                content: `مرحباً،

أنا {contactName} من {businessName}، وأود تقديم شكوى رسمية ضد {platform}.

معلومات الحساب:
- اسم الحساب: {businessName}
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

    getTwitterComplaintTemplates() {
        return [
            {
                name: 'شكوى رسمية - Twitter',
                content: `السلام عليكم،

أنا {contactName} من {businessName}، وأود تقديم شكوى رسمية ضد {platform}.

معلومات الحساب:
- اسم الحساب: {businessName}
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

    getTikTokComplaintTemplates() {
        return [
            {
                name: 'شكوى رسمية - TikTok',
                content: `مرحباً،

أنا {contactName} من {businessName}، وأود تقديم شكوى رسمية ضد {platform}.

معلومات الحساب:
- اسم الحساب: {businessName}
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

    displayGeneratedComplaint(complaint) {
        const resultContainer = document.getElementById('complaintResult');
        if (!resultContainer) return;

        const complaintHtml = this.generateComplaintHTML(complaint);
        resultContainer.innerHTML = complaintHtml;
    }

    generateComplaintHTML(complaint) {
        return `
            <div class="generated-complaint">
                <div class="complaint-header">
                    <h3>📝 الشكوى المُنشأة</h3>
                    <p class="complaint-type">نوع الشكوى: ${this.getComplaintTypeName(complaint.type)}</p>
                    <p class="complaint-template">القالب المستخدم: ${complaint.template}</p>
                    <p class="complaint-severity">مستوى الخطورة: ${complaint.severity}</p>
                    <p class="complaint-category">فئة الشكوى: ${complaint.category}</p>
                    <p class="complaint-reference">رقم المرجع: ${complaint.reference}</p>
                </div>
                
                <div class="complaint-details">
                    <div class="complaint-field">
                        <label>من:</label>
                        <span>${complaint.from}</span>
                        <button class="btn btn-secondary btn-small" onclick="complaintGenerator.copyToClipboard('${complaint.from}')">
                            📋 نسخ
                        </button>
                    </div>
                    
                    <div class="complaint-field">
                        <label>إلى:</label>
                        <span>${complaint.to}</span>
                        <button class="btn btn-secondary btn-small" onclick="complaintGenerator.copyToClipboard('${complaint.to}')">
                            📋 نسخ
                        </button>
                    </div>
                    
                    <div class="complaint-field">
                        <label>الموضوع:</label>
                        <span>${complaint.subject}</span>
                        <button class="btn btn-secondary btn-small" onclick="complaintGenerator.copyToClipboard('${complaint.subject}')">
                            📋 نسخ
                        </button>
                    </div>
                    
                    <div class="complaint-field">
                        <label>المحتوى:</label>
                        <div class="complaint-body">
                            <pre>${complaint.body}</pre>
                        </div>
                        <button class="btn btn-primary btn-small" onclick="complaintGenerator.copyToClipboard('${complaint.body}')">
                            📋 نسخ المحتوى
                        </button>
                    </div>
                </div>
                
                <div class="complaint-actions">
                    <button class="btn btn-secondary" onclick="complaintGenerator.downloadComplaint('${complaint.id}')">
                        📥 تحميل الشكوى
                    </button>
                    <button class="btn btn-primary" onclick="complaintGenerator.saveComplaint('${complaint.id}')">
                        💾 حفظ الشكوى
                    </button>
                    <button class="btn btn-danger" onclick="complaintGenerator.clearComplaint()">
                        🗑️ مسح الشكوى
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

    downloadComplaint(complaintId) {
        const complaint = this.generatedComplaints.find(c => c.id === complaintId);
        if (!complaint) return;

        const content = `
الشكوى المُنشأة
================

نوع الشكوى: ${this.getComplaintTypeName(complaint.type)}
القالب المستخدم: ${complaint.template}
مستوى الخطورة: ${complaint.severity}
فئة الشكوى: ${complaint.category}
رقم المرجع: ${complaint.reference}
تاريخ الإنشاء: ${this.formatDate(new Date(complaint.timestamp))}

من: ${complaint.from}
إلى: ${complaint.to}
الموضوع: ${complaint.subject}

المحتوى:
${complaint.body}

---
تم إنشاؤها بواسطة التطبيق الخارق للعلامة الزرقاء
        `;

        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `complaint-${complaint.type}-${Date.now()}.txt`;
        a.click();
        
        URL.revokeObjectURL(url);
        this.showToast('✅ تم تحميل الشكوى', 'success');
    }

    saveComplaint(complaintId) {
        this.showToast('✅ تم حفظ الشكوى في التخزين المحلي', 'success');
    }

    clearComplaint() {
        const resultContainer = document.getElementById('complaintResult');
        if (resultContainer) {
            resultContainer.innerHTML = '<p class="no-result">اختر نوع الشكوى واضغط على إنشاء</p>';
        }
        this.showToast('✅ تم مسح الشكوى', 'success');
    }

    saveGeneratedComplaint(complaint) {
        this.generatedComplaints.push(complaint);
        localStorage.setItem('generatedComplaints', JSON.stringify(this.generatedComplaints));
    }

    loadGeneratedComplaints() {
        try {
            const stored = localStorage.getItem('generatedComplaints');
            this.generatedComplaints = stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('🔵 Complaint Generator: Error loading complaints:', error);
            this.generatedComplaints = [];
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
        return 'complaint_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
}

// إنشاء مثيل من Complaint Generator
const complaintGenerator = new ComplaintGenerator();

// تصدير للاستخدام في ملفات أخرى
window.complaintGenerator = complaintGenerator;