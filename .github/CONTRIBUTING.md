# دليل المساهمة - التطبيق الخارق للعلامة الزرقاء

## 🌟 مرحباً بك!

نحن سعداء لرغبتك في المساهمة في التطبيق الخارق للعلامة الزرقاء! هذا الدليل سيساعدك في البدء.

## 🚀 كيف تبدأ

### 1. استنساخ المستودع
```bash
git clone https://github.com/yourusername/blue-badge-pwa.git
cd blue-badge-pwa
```

### 2. تثبيت التبعيات
```bash
npm install
```

### 3. تشغيل التطبيق محلياً
```bash
npm start
```

### 4. إنشاء فرع جديد
```bash
git checkout -b feature/your-feature-name
```

## 📱 تطوير PWA

### اختبار PWA
```bash
# اختبار Service Worker
npm run test:pwa

# اختبار Lighthouse
npm run lighthouse

# اختبار التثبيت
# افتح التطبيق في Chrome واختبر زر التثبيت
```

### اختبار الوظائف
- [ ] Service Worker يعمل
- [ ] التطبيق يعمل بدون إنترنت
- [ ] زر التثبيت يظهر
- [ ] الإشعارات تعمل
- [ ] التخزين المحلي يعمل

## 🔧 هيكل المشروع

```
blue-badge-pwa/
├── index.html              # الصفحة الرئيسية
├── manifest.json           # ملف PWA
├── sw.js                  # Service Worker
├── styles/                # ملفات CSS
│   ├── main.css           # الأنماط الرئيسية
│   └── components.css     # أنماط المكونات
├── js/                    # ملفات JavaScript
│   ├── app.js             # التطبيق الرئيسي
│   ├── tabs.js            # إدارة التبويبات
│   ├── pwa.js             # إدارة PWA
│   └── ...                # ملفات أخرى
├── icons/                 # أيقونات التطبيق
└── docs/                  # التوثيق
```

## 📝 معايير الكود

### JavaScript
- استخدم ES6+ features
- اتبع ESLint rules
- أضف تعليقات باللغة العربية
- استخدم async/await بدلاً من Promises

### CSS
- استخدم CSS Variables
- اتبع BEM methodology
- أضف تعليقات للقواعد المعقدة
- تأكد من التوافق مع RTL

### HTML
- استخدم semantic HTML
- أضف ARIA labels
- تأكد من accessibility
- استخدم dir="rtl" للعربية

## 🧪 الاختبارات

### تشغيل الاختبارات
```bash
# جميع الاختبارات
npm test

# اختبارات محددة
npm test -- --grep "PWA"

# اختبارات مع تغطية
npm run test:coverage
```

### كتابة اختبارات جديدة
```javascript
// tests/pwa.test.js
describe('PWA Features', () => {
  test('should register service worker', async () => {
    // اختبار تسجيل Service Worker
  });
  
  test('should show install prompt', () => {
    // اختبار ظهور زر التثبيت
  });
});
```

## 📚 التوثيق

### تحديث README
- أضف وصفاً للميزات الجديدة
- حدث قائمة التبعيات
- أضف أمثلة للاستخدام
- حدث لقطات الشاشة

### تعليقات الكود
```javascript
/**
 * إنشاء إيميل مؤقت جديد
 * @param {string} domain - نطاق الإيميل
 * @returns {Object} كائن الإيميل المؤقت
 */
function createTempMail(domain) {
  // الكود هنا
}
```

## 🔄 عملية المساهمة

### 1. تحديث الكود
- أضف الميزات الجديدة
- أصلح الأخطاء
- حسّن الأداء
- أضف الاختبارات

### 2. اختبار التغييرات
```bash
# بناء التطبيق
npm run build

# اختبار PWA
npm run test:pwa

# فحص الكود
npm run lint
npm run format:check
```

### 3. إرسال Pull Request
```bash
git add .
git commit -m "feat: إضافة ميزة جديدة"
git push origin feature/your-feature-name
```

### 4. إنشاء Pull Request
- املأ قالب PR
- أضف وصفاً للتغييرات
- أضف لقطات شاشة إذا لزم الأمر
- اربط Issues ذات الصلة

## 🐛 الإبلاغ عن الأخطاء

### إنشاء Issue
- استخدم قالب Issue
- وصف المشكلة بوضوح
- أضف خطوات إعادة الإنتاج
- أضف معلومات الجهاز والمتصفح

### مثال على Issue جيد
```
## المشكلة
زر التثبيت لا يظهر في Safari

## خطوات إعادة الإنتاج
1. افتح التطبيق في Safari
2. انتظر تحميل الصفحة
3. زر التثبيت لا يظهر

## معلومات الجهاز
- الجهاز: iPhone 12
- iOS: 15.0
- Safari: 15.0
```

## ✨ اقتراح ميزات جديدة

### إنشاء Feature Request
- وصف الميزة المطلوبة
- شرح الفائدة منها
- اقتراح طريقة التنفيذ
- أضف أمثلة للاستخدام

### مثال على Feature Request
```
## الميزة المطلوبة
دعم الإشعارات الفورية

## الفائدة
إعلام المستخدمين بالتحديثات المهمة

## طريقة التنفيذ
استخدام Push API مع Service Worker

## أمثلة للاستخدام
- إشعار عند وصول رسالة جديدة
- إشعار عند اكتمال عملية التوثيق
```

## 🚀 النشر

### إعدادات النشر
```bash
# نشر على Cloudflare Pages
npm run deploy:cloudflare

# نشر على staging
npm run deploy:staging
```

### متطلبات النشر
- [ ] جميع الاختبارات تمر
- [ ] لا توجد أخطاء في Console
- [ ] PWA يعمل بشكل صحيح
- [ ] Service Worker مسجل
- [ ] التطبيق قابل للتثبيت

## 🤝 المساعدة والدعم

### التواصل
- **Issues**: [GitHub Issues](https://github.com/yourusername/blue-badge-pwa/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/blue-badge-pwa/discussions)
- **البريد الإلكتروني**: support@bluebadge.com

### الموارد
- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [Service Worker API](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
- [Web App Manifest](https://developer.mozilla.org/en-US/docs/Web/Manifest)
- [Cloudflare Pages](https://pages.cloudflare.com/)

## 📋 قائمة التحقق

قبل إرسال PR، تأكد من:

- [ ] الكود يتبع معايير المشروع
- [ ] تم إضافة اختبارات جديدة
- [ ] تم تحديث التوثيق
- [ ] PWA يعمل بشكل صحيح
- [ ] لا توجد أخطاء في Console
- [ ] التطبيق قابل للتثبيت
- [ ] Service Worker يعمل
- [ ] التطبيق يعمل بدون إنترنت

## 🙏 شكر وتقدير

نشكرك على مساهمتك في تطوير التطبيق الخارق للعلامة الزرقاء!

---

**💙 للصديق المخلص - معاً نحو النجاح! 🚀**