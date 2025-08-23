# 🔌 توثيق API - Blue Badge PWA

## 🎯 **نظرة عامة**

هذا الدليل يوثق جميع واجهات برمجة التطبيقات (APIs) في **Blue Badge PWA**، بما في ذلك نقاط النهاية، المعاملات، والاستجابات.

## 🌐 **معلومات أساسية**

### **Base URL**
```
Production: https://api.bluebadge.com
Development: http://localhost:3000
Staging: https://staging-api.bluebadge.com
```

### **Authentication**
جميع الطلبات تتطلب مصادقة باستخدام JWT Token في header:

```http
Authorization: Bearer <your-jwt-token>
```

### **Response Format**
جميع الاستجابات تتبع نفس التنسيق:

```json
{
  "success": true,
  "data": {},
  "message": "تمت العملية بنجاح",
  "timestamp": "2024-01-15T10:30:00Z",
  "version": "4.0.0"
}
```

### **Error Format**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "بيانات غير صحيحة",
    "details": [
      {
        "field": "email",
        "message": "البريد الإلكتروني مطلوب"
      }
    ]
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## 🔐 **المصادقة (Authentication)**

### **POST /api/auth/register**
تسجيل مستخدم جديد.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!",
  "firstName": "أحمد",
  "lastName": "محمد",
  "phone": "+966501234567",
  "businessName": "شركة تجارية",
  "businessType": "retail"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user-123",
      "email": "user@example.com",
      "firstName": "أحمد",
      "lastName": "محمد",
      "businessName": "شركة تجارية",
      "createdAt": "2024-01-15T10:30:00Z"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "تم التسجيل بنجاح"
}
```

### **POST /api/auth/login**
تسجيل الدخول.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "SecurePassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user-123",
      "email": "user@example.com",
      "firstName": "أحمد",
      "lastName": "محمد"
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "refresh-token-123"
  }
}
```

### **POST /api/auth/refresh**
تحديث JWT Token.

**Request Body:**
```json
{
  "refreshToken": "refresh-token-123"
}
```

### **POST /api/auth/logout**
تسجيل الخروج.

**Headers:**
```http
Authorization: Bearer <jwt-token>
```

### **POST /api/auth/forgot-password**
نسيت كلمة المرور.

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

### **POST /api/auth/reset-password**
إعادة تعيين كلمة المرور.

**Request Body:**
```json
{
  "token": "reset-token-123",
  "newPassword": "NewSecurePassword123!"
}
```

## 📋 **التحقق من الأعمال (Business Verification)**

### **GET /api/verifications**
الحصول على قائمة التحققات.

**Query Parameters:**
- `page`: رقم الصفحة (افتراضي: 1)
- `limit`: عدد العناصر في الصفحة (افتراضي: 10)
- `status`: حالة التحقق (pending, approved, rejected)
- `businessType`: نوع العمل
- `dateFrom`: تاريخ البداية
- `dateTo`: تاريخ النهاية

**Response:**
```json
{
  "success": true,
  "data": {
    "verifications": [
      {
        "id": "verification-123",
        "businessName": "شركة تجارية",
        "businessType": "retail",
        "status": "pending",
        "submittedAt": "2024-01-15T10:30:00Z",
        "estimatedCompletion": "2024-01-22T10:30:00Z"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "pages": 3
    }
  }
}
```

### **POST /api/verifications**
إنشاء تحقق جديد.

**Request Body:**
```json
{
  "businessName": "شركة تجارية جديدة",
  "businessType": "retail",
  "businessAddress": "شارع الملك فهد، الرياض",
  "businessPhone": "+966501234567",
  "businessEmail": "info@company.com",
  "ownerName": "أحمد محمد",
  "ownerId": "1234567890",
  "documents": [
    {
      "type": "commercial_register",
      "url": "https://example.com/doc1.pdf"
    }
  ]
}
```

### **GET /api/verifications/{id}**
الحصول على تفاصيل تحقق محدد.

**Response:**
```json
{
  "success": true,
  "data": {
    "verification": {
      "id": "verification-123",
      "businessName": "شركة تجارية",
      "businessType": "retail",
      "status": "pending",
      "currentStep": "document_review",
      "progress": 60,
      "steps": [
        {
          "name": "initial_submission",
          "status": "completed",
          "completedAt": "2024-01-15T10:30:00Z"
        },
        {
          "name": "document_review",
          "status": "in_progress",
          "estimatedCompletion": "2024-01-18T10:30:00Z"
        }
      ],
      "documents": [
        {
          "id": "doc-123",
          "type": "commercial_register",
          "name": "السجل التجاري",
          "status": "approved",
          "uploadedAt": "2024-01-15T10:30:00Z"
        }
      ]
    }
  }
}
```

### **PUT /api/verifications/{id}**
تحديث تحقق موجود.

**Request Body:**
```json
{
  "businessPhone": "+966501234568",
  "businessEmail": "newemail@company.com"
}
```

### **DELETE /api/verifications/{id}**
حذف تحقق.

## 🏪 **مركز التجار (Merchant Center)**

### **GET /api/merchant-center/accounts**
الحصول على حسابات Merchant Center.

**Response:**
```json
{
  "success": true,
  "data": {
    "accounts": [
      {
        "id": "account-123",
        "name": "حساب الشركة الرئيسي",
        "status": "active",
        "currency": "SAR",
        "country": "SA",
        "createdAt": "2024-01-15T10:30:00Z"
      }
    ]
  }
}
```

### **POST /api/merchant-center/accounts**
إنشاء حساب Merchant Center جديد.

**Request Body:**
```json
{
  "name": "حساب جديد",
  "country": "SA",
  "currency": "SAR",
  "timezone": "Asia/Riyadh"
}
```

### **GET /api/merchant-center/products**
الحصول على المنتجات.

**Query Parameters:**
- `page`: رقم الصفحة
- `limit`: عدد العناصر
- `status`: حالة المنتج
- `category`: فئة المنتج

**Response:**
```json
{
  "success": true,
  "data": {
    "products": [
      {
        "id": "product-123",
        "title": "منتج تجاري",
        "description": "وصف المنتج",
        "price": "99.99",
        "currency": "SAR",
        "status": "active",
        "category": "electronics"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50
    }
  }
}
```

### **POST /api/merchant-center/products**
إضافة منتج جديد.

**Request Body:**
```json
{
  "title": "منتج جديد",
  "description": "وصف المنتج الجديد",
  "price": "149.99",
  "currency": "SAR",
  "category": "electronics",
  "images": [
    "https://example.com/image1.jpg"
  ]
}
```

## 📄 **إدارة المستندات (Documents)**

### **GET /api/documents**
الحصول على المستندات.

**Query Parameters:**
- `type`: نوع المستند
- `status`: حالة المستند
- `dateFrom`: تاريخ البداية
- `dateTo`: تاريخ النهاية

**Response:**
```json
{
  "success": true,
  "data": {
    "documents": [
      {
        "id": "doc-123",
        "name": "السجل التجاري",
        "type": "commercial_register",
        "size": "2.5MB",
        "status": "approved",
        "uploadedAt": "2024-01-15T10:30:00Z",
        "reviewedAt": "2024-01-16T10:30:00Z"
      }
    ]
  }
}
```

### **POST /api/documents/upload**
رفع مستند جديد.

**Request Body (multipart/form-data):**
```
file: [binary file]
type: commercial_register
description: وصف المستند
```

### **GET /api/documents/{id}**
الحصول على مستند محدد.

### **DELETE /api/documents/{id}**
حذف مستند.

## 📊 **المراقبة (Monitoring)**

### **GET /api/monitoring/overview**
نظرة عامة على المراقبة.

**Response:**
```json
{
  "success": true,
  "data": {
    "overview": {
      "totalVerifications": 150,
      "pendingVerifications": 25,
      "approvedVerifications": 120,
      "rejectedVerifications": 5,
      "averageProcessingTime": "3.2 days",
      "successRate": 96.7
    },
    "recentActivity": [
      {
        "id": "activity-123",
        "type": "verification_approved",
        "description": "تمت الموافقة على التحقق",
        "timestamp": "2024-01-15T10:30:00Z"
      }
    ]
  }
}
```

### **GET /api/monitoring/analytics**
التحليلات والإحصائيات.

**Query Parameters:**
- `period`: الفترة (daily, weekly, monthly, yearly)
- `dateFrom`: تاريخ البداية
- `dateTo`: تاريخ النهاية

**Response:**
```json
{
  "success": true,
  "data": {
    "analytics": {
      "verificationsByStatus": {
        "pending": 25,
        "approved": 120,
        "rejected": 5
      },
      "verificationsByType": {
        "retail": 80,
        "wholesale": 45,
        "manufacturing": 25
      },
      "processingTimeTrend": [
        {
          "date": "2024-01-01",
          "averageTime": 2.8
        }
      ]
    }
  }
}
```

## 👥 **إدارة المستخدمين (User Management)**

### **GET /api/users/profile**
الحصول على ملف المستخدم الشخصي.

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user-123",
      "email": "user@example.com",
      "firstName": "أحمد",
      "lastName": "محمد",
      "phone": "+966501234567",
      "businessName": "شركة تجارية",
      "businessType": "retail",
      "createdAt": "2024-01-15T10:30:00Z",
      "lastLoginAt": "2024-01-15T10:30:00Z"
    }
  }
}
```

### **PUT /api/users/profile**
تحديث ملف المستخدم.

**Request Body:**
```json
{
  "firstName": "أحمد",
  "lastName": "محمد",
  "phone": "+966501234568"
}
```

### **PUT /api/users/password**
تغيير كلمة المرور.

**Request Body:**
```json
{
  "currentPassword": "CurrentPassword123!",
  "newPassword": "NewSecurePassword123!"
}
```

## 🔔 **الإشعارات (Notifications)**

### **GET /api/notifications**
الحصول على الإشعارات.

**Query Parameters:**
- `page`: رقم الصفحة
- `limit`: عدد العناصر
- `read`: حالة القراءة (true/false)

**Response:**
```json
{
  "success": true,
  "data": {
    "notifications": [
      {
        "id": "notification-123",
        "title": "تمت الموافقة على التحقق",
        "message": "تمت الموافقة على طلب التحقق الخاص بك",
        "type": "verification_approved",
        "read": false,
        "createdAt": "2024-01-15T10:30:00Z"
      }
    ]
  }
}
```

### **PUT /api/notifications/{id}/read**
تحديد الإشعار كمقروء.

### **DELETE /api/notifications/{id}**
حذف إشعار.

## 🛡️ **الأمان (Security)**

### **GET /api/security/sessions**
الحصول على الجلسات النشطة.

**Response:**
```json
{
  "success": true,
  "data": {
    "sessions": [
      {
        "id": "session-123",
        "device": "Chrome on Windows",
        "ip": "192.168.1.1",
        "location": "الرياض، السعودية",
        "lastActivity": "2024-01-15T10:30:00Z",
        "current": true
      }
    ]
  }
}
```

### **DELETE /api/security/sessions/{id}**
إنهاء جلسة محددة.

### **POST /api/security/enable-2fa**
تفعيل المصادقة متعددة العوامل.

### **POST /api/security/disable-2fa**
إلغاء تفعيل المصادقة متعددة العوامل.

## 📈 **التقارير (Reports)**

### **GET /api/reports/verifications**
تقرير التحققات.

**Query Parameters:**
- `format`: تنسيق التقرير (json, csv, pdf)
- `dateFrom`: تاريخ البداية
- `dateTo`: تاريخ النهاية
- `groupBy`: تجميع حسب (status, type, date)

### **GET /api/reports/performance**
تقرير الأداء.

### **GET /api/reports/analytics**
تقرير التحليلات.

## 🔧 **إدارة النظام (System Management)**

### **GET /api/system/health**
فحص صحة النظام.

**Response:**
```json
{
  "success": true,
  "data": {
    "status": "healthy",
    "timestamp": "2024-01-15T10:30:00Z",
    "services": {
      "database": "healthy",
      "redis": "healthy",
      "storage": "healthy"
    },
    "uptime": "99.9%",
    "version": "4.0.0"
  }
}
```

### **GET /api/system/status**
حالة النظام.

### **GET /api/system/logs**
سجلات النظام.

## 📱 **PWA APIs**

### **GET /api/pwa/manifest**
الحصول على PWA Manifest.

**Response:**
```json
{
  "name": "Blue Badge PWA",
  "short_name": "BlueBadge",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#1e3c72",
  "background_color": "#ffffff",
  "icons": [
    {
      "src": "/images/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    }
  ]
}
```

### **POST /api/pwa/subscribe**
الاشتراك في الإشعارات الدافعة.

**Request Body:**
```json
{
  "endpoint": "https://fcm.googleapis.com/fcm/send/...",
  "keys": {
    "p256dh": "BNcRd...",
    "auth": "tBHI..."
  }
}
```

## 🚀 **Rate Limiting**

جميع APIs تخضع لـ Rate Limiting:

- **Authentication APIs**: 5 requests per minute
- **General APIs**: 100 requests per minute
- **File Upload**: 10 requests per minute
- **Reports**: 20 requests per minute

**Headers:**
```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1642234567
```

## 🔍 **Error Codes**

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | خطأ في التحقق من البيانات |
| `AUTHENTICATION_ERROR` | خطأ في المصادقة |
| `AUTHORIZATION_ERROR` | خطأ في الصلاحيات |
| `NOT_FOUND` | المورد غير موجود |
| `CONFLICT` | تضارب في البيانات |
| `RATE_LIMIT_EXCEEDED` | تجاوز حد الطلبات |
| `INTERNAL_SERVER_ERROR` | خطأ داخلي في الخادم |

## 📚 **أمثلة الاستخدام**

### **JavaScript/TypeScript**
```typescript
// إنشاء تحقق جديد
const createVerification = async (data: VerificationData) => {
  const response = await fetch('/api/verifications', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });
  
  if (!response.ok) {
    throw new Error('فشل في إنشاء التحقق');
  }
  
  return response.json();
};

// الحصول على التحققات
const getVerifications = async (params: QueryParams) => {
  const queryString = new URLSearchParams(params).toString();
  const response = await fetch(`/api/verifications?${queryString}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  return response.json();
};
```

### **cURL**
```bash
# تسجيل الدخول
curl -X POST https://api.bluebadge.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'

# إنشاء تحقق جديد
curl -X POST https://api.bluebadge.com/api/verifications \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"businessName":"شركة جديدة","businessType":"retail"}'
```

---

## 🎉 **الخلاصة**

**Blue Badge PWA** يوفر مجموعة شاملة من APIs لتغطية جميع احتياجات التطبيق.

### **مميزات APIs:**
- 🔌 **واجهات شاملة** - تغطي جميع الوظائف
- 🔐 **مصادقة آمنة** - JWT مع refresh tokens
- 📊 **استجابات موحدة** - تنسيق ثابت
- 🛡️ **حماية متقدمة** - Rate limiting وأمان
- 📱 **دعم PWA** - Service Worker APIs
- 🔍 **معالجة أخطاء** - رموز خطأ واضحة

### **فئات APIs:**
- 🔐 **المصادقة** - تسجيل دخول وإدارة حسابات
- 📋 **التحقق** - إدارة التحققات التجارية
- 🏪 **Merchant Center** - إدارة حسابات التجار
- 📄 **المستندات** - رفع وإدارة الملفات
- 📊 **المراقبة** - تحليلات وإحصائيات
- 👥 **المستخدمين** - إدارة الملفات الشخصية
- 🔔 **الإشعارات** - تنبيهات وإشعارات
- 🛡️ **الأمان** - إدارة الجلسات والمصادقة
- 📈 **التقارير** - تقارير مفصلة
- 🔧 **النظام** - إدارة وصحة النظام

**استخدم هذه APIs لبناء تطبيقات قوية ومتكاملة! 🚀✨**