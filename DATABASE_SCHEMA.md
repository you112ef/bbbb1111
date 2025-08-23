# 🗄️ مخطط قاعدة البيانات - Blue Badge PWA

## 🎯 **نظرة عامة**

هذا الدليل يوضح مخطط قاعدة البيانات المستخدم في **Blue Badge PWA**، بما في ذلك الجداول، العلاقات، والفهارس.

## 🏗️ **الهندسة المعمارية**

### **نوع قاعدة البيانات**
- **Primary Database**: PostgreSQL 16+
- **Cache Database**: Redis 7+
- **Document Database**: MongoDB 7+ (للمستندات والملفات)
- **Client Storage**: IndexedDB + LocalStorage

### **مميزات التصميم**
- 🔒 **أمان عالي** - تشفير البيانات الحساسة
- 📊 **أداء ممتاز** - فهارس محسنة
- 🔄 **مرونة** - دعم أنواع بيانات متعددة
- 📱 **قابلية التوسع** - تصميم قابل للنمو
- 🛡️ **حماية البيانات** - نسخ احتياطية تلقائية

## 🗄️ **PostgreSQL Schema**

### **👥 جدول المستخدمين (users)**

```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    business_name VARCHAR(255),
    business_type VARCHAR(50),
    business_address TEXT,
    business_phone VARCHAR(20),
    business_email VARCHAR(255),
    owner_name VARCHAR(200),
    owner_id VARCHAR(50),
    status VARCHAR(20) DEFAULT 'active',
    email_verified BOOLEAN DEFAULT FALSE,
    phone_verified BOOLEAN DEFAULT FALSE,
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret VARCHAR(255),
    last_login_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT chk_business_type CHECK (business_type IN ('retail', 'wholesale', 'manufacturing', 'services', 'other')),
    CONSTRAINT chk_status CHECK (status IN ('active', 'inactive', 'suspended', 'deleted')),
    CONSTRAINT chk_email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$')
);

-- فهارس
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_business_type ON users(business_type);
CREATE INDEX idx_users_status ON users(status);
CREATE INDEX idx_users_created_at ON users(created_at);
CREATE INDEX idx_users_business_name ON users(business_name);

-- فهرس مركب
CREATE INDEX idx_users_email_status ON users(email, status);
CREATE INDEX idx_users_business_type_status ON users(business_type, status);
```

### **📋 جدول التحققات (verifications)**

```sql
CREATE TABLE verifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    business_name VARCHAR(255) NOT NULL,
    business_type VARCHAR(50) NOT NULL,
    business_address TEXT,
    business_phone VARCHAR(20),
    business_email VARCHAR(255),
    owner_name VARCHAR(200) NOT NULL,
    owner_id VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    current_step VARCHAR(50) DEFAULT 'initial_submission',
    progress INTEGER DEFAULT 0,
    estimated_completion TIMESTAMP,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approved_at TIMESTAMP,
    rejected_at TIMESTAMP,
    rejection_reason TEXT,
    reviewer_id UUID REFERENCES users(id),
    review_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT chk_verification_status CHECK (status IN ('pending', 'in_review', 'approved', 'rejected', 'cancelled')),
    CONSTRAINT chk_progress CHECK (progress >= 0 AND progress <= 100),
    CONSTRAINT chk_business_type CHECK (business_type IN ('retail', 'wholesale', 'manufacturing', 'services', 'other'))
);

-- فهارس
CREATE INDEX idx_verifications_user_id ON verifications(user_id);
CREATE INDEX idx_verifications_status ON verifications(status);
CREATE INDEX idx_verifications_business_type ON verifications(business_type);
CREATE INDEX idx_verifications_submitted_at ON verifications(submitted_at);
CREATE INDEX idx_verifications_estimated_completion ON verifications(estimated_completion);

-- فهارس مركبة
CREATE INDEX idx_verifications_user_status ON verifications(user_id, status);
CREATE INDEX idx_verifications_status_submitted ON verifications(status, submitted_at);
```

### **🔄 جدول خطوات التحقق (verification_steps)**

```sql
CREATE TABLE verification_steps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    verification_id UUID NOT NULL REFERENCES verifications(id) ON DELETE CASCADE,
    step_name VARCHAR(50) NOT NULL,
    step_order INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    estimated_duration_hours INTEGER,
    actual_duration_hours INTEGER,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT chk_step_status CHECK (status IN ('pending', 'in_progress', 'completed', 'failed', 'skipped')),
    CONSTRAINT chk_step_order CHECK (step_order > 0),
    CONSTRAINT chk_duration CHECK (estimated_duration_hours > 0 AND actual_duration_hours >= 0)
);

-- فهارس
CREATE INDEX idx_verification_steps_verification_id ON verification_steps(verification_id);
CREATE INDEX idx_verification_steps_status ON verification_steps(status);
CREATE INDEX idx_verification_steps_order ON verification_steps(step_order);

-- فهرس مركب
CREATE INDEX idx_verification_steps_verification_status ON verification_steps(verification_id, status);
```

### **📄 جدول المستندات (documents)**

```sql
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    verification_id UUID REFERENCES verifications(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    file_path VARCHAR(500) NOT NULL,
    file_size BIGINT NOT NULL,
    mime_type VARCHAR(100),
    status VARCHAR(20) DEFAULT 'pending',
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    reviewed_at TIMESTAMP,
    reviewer_id UUID REFERENCES users(id),
    review_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT chk_document_status CHECK (status IN ('pending', 'approved', 'rejected', 'expired')),
    CONSTRAINT chk_file_size CHECK (file_size > 0)
);

-- فهارس
CREATE INDEX idx_documents_verification_id ON documents(verification_id);
CREATE INDEX idx_documents_user_id ON documents(user_id);
CREATE INDEX idx_documents_type ON documents(type);
CREATE INDEX idx_documents_status ON documents(status);
CREATE INDEX idx_documents_uploaded_at ON documents(uploaded_at);

-- فهارس مركبة
CREATE INDEX idx_documents_verification_status ON documents(verification_id, status);
CREATE INDEX idx_documents_user_type ON documents(user_id, type);
```

### **🏪 جدول حسابات Merchant Center (merchant_accounts)**

```sql
CREATE TABLE merchant_accounts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    account_name VARCHAR(255) NOT NULL,
    account_id VARCHAR(100) UNIQUE,
    country VARCHAR(2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    timezone VARCHAR(50) NOT NULL,
    status VARCHAR(20) DEFAULT 'active',
    api_key VARCHAR(500),
    api_secret VARCHAR(500),
    webhook_url VARCHAR(500),
    settings JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT chk_merchant_status CHECK (status IN ('active', 'inactive', 'suspended', 'deleted')),
    CONSTRAINT chk_country_code CHECK (country ~ '^[A-Z]{2}$'),
    CONSTRAINT chk_currency_code CHECK (currency ~ '^[A-Z]{3}$')
);

-- فهارس
CREATE INDEX idx_merchant_accounts_user_id ON merchant_accounts(user_id);
CREATE INDEX idx_merchant_accounts_country ON merchant_accounts(country);
CREATE INDEX idx_merchant_accounts_status ON merchant_accounts(status);
CREATE INDEX idx_merchant_accounts_created_at ON merchant_accounts(created_at);
```

### **📦 جدول المنتجات (products)**

```sql
CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    merchant_account_id UUID NOT NULL REFERENCES merchant_accounts(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) NOT NULL,
    category VARCHAR(100),
    subcategory VARCHAR(100),
    brand VARCHAR(100),
    model VARCHAR(100),
    sku VARCHAR(100),
    gtin VARCHAR(50),
    mpn VARCHAR(100),
    condition VARCHAR(20) DEFAULT 'new',
    availability VARCHAR(20) DEFAULT 'in_stock',
    status VARCHAR(20) DEFAULT 'active',
    images JSONB,
    attributes JSONB,
    shipping_info JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT chk_product_price CHECK (price >= 0),
    CONSTRAINT chk_product_condition CHECK (condition IN ('new', 'used', 'refurbished')),
    CONSTRAINT chk_product_availability CHECK (availability IN ('in_stock', 'out_of_stock', 'preorder')),
    CONSTRAINT chk_product_status CHECK (status IN ('active', 'inactive', 'draft', 'deleted'))
);

-- فهارس
CREATE INDEX idx_products_merchant_account_id ON products(merchant_account_id);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_created_at ON products(created_at);

-- فهارس مركبة
CREATE INDEX idx_products_merchant_status ON products(merchant_account_id, status);
CREATE INDEX idx_products_category_status ON products(category, status);
```

### **🔔 جدول الإشعارات (notifications)**

```sql
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    type VARCHAR(50) NOT NULL,
    priority VARCHAR(20) DEFAULT 'normal',
    read BOOLEAN DEFAULT FALSE,
    action_url VARCHAR(500),
    action_text VARCHAR(100),
    scheduled_at TIMESTAMP,
    sent_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT chk_notification_priority CHECK (priority IN ('low', 'normal', 'high', 'urgent')),
    CONSTRAINT chk_notification_type CHECK (type IN ('verification_update', 'document_approved', 'system_alert', 'reminder'))
);

-- فهارس
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_type ON notifications(type);
CREATE INDEX idx_notifications_read ON notifications(read);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);
CREATE INDEX idx_notifications_scheduled_at ON notifications(scheduled_at);

-- فهارس مركبة
CREATE INDEX idx_notifications_user_read ON notifications(user_id, read);
CREATE INDEX idx_notifications_user_type ON notifications(user_id, type);
```

### **🛡️ جدول الجلسات (sessions)**

```sql
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) NOT NULL,
    device_info JSONB,
    ip_address INET,
    user_agent TEXT,
    location JSONB,
    is_active BOOLEAN DEFAULT TRUE,
    last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT chk_session_expiry CHECK (expires_at > created_at)
);

-- فهارس
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_token_hash ON sessions(token_hash);
CREATE INDEX idx_sessions_is_active ON sessions(is_active);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);
CREATE INDEX idx_sessions_last_activity ON sessions(last_activity);

-- فهرس مركب
CREATE INDEX idx_sessions_user_active ON sessions(user_id, is_active);
```

### **📊 جدول سجلات النشاط (activity_logs)**

```sql
CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) ON DELETE SET NULL,
    action VARCHAR(100) NOT NULL,
    entity_type VARCHAR(50),
    entity_id UUID,
    details JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- فهارس
CREATE INDEX idx_activity_logs_user_id ON activity_logs(user_id);
CREATE INDEX idx_activity_logs_action ON activity_logs(action);
CREATE INDEX idx_activity_logs_entity_type ON activity_logs(entity_type);
CREATE INDEX idx_activity_logs_created_at ON activity_logs(created_at);

-- فهرس مركب
CREATE INDEX idx_activity_logs_user_action ON activity_logs(user_id, action);
CREATE INDEX idx_activity_logs_entity ON activity_logs(entity_type, entity_id);
```

## 🔄 **Redis Schema**

### **💾 Cache Keys**

```redis
# User Sessions
user:session:{user_id} -> JSON session data
user:token:{token_hash} -> user_id

# Verification Cache
verification:{verification_id} -> JSON verification data
user:verifications:{user_id} -> List of verification IDs

# Document Cache
document:{document_id} -> JSON document data
user:documents:{user_id} -> List of document IDs

# Rate Limiting
rate_limit:{ip_address}:{endpoint} -> request count
rate_limit:{user_id}:{endpoint} -> request count

# Temporary Data
temp:upload:{upload_id} -> upload progress
temp:verification:{verification_id} -> draft data
```

### **🔔 Push Notifications**

```redis
# Notification Subscriptions
user:subscriptions:{user_id} -> Set of subscription endpoints
subscription:{endpoint} -> JSON subscription data

# Notification Queue
notifications:queue -> List of pending notifications
notifications:failed -> List of failed notifications
```

## 📄 **MongoDB Schema**

### **📋 Collections**

#### **Document Files**
```javascript
{
  _id: ObjectId,
  documentId: "uuid-from-postgres",
  fileName: "commercial_register.pdf",
  fileType: "application/pdf",
  fileSize: 2500000,
  mimeType: "application/pdf",
  storagePath: "/documents/2024/01/15/",
  metadata: {
    uploadedBy: "user-uuid",
    verificationId: "verification-uuid",
    documentType: "commercial_register"
  },
  versions: [
    {
      version: 1,
      filePath: "/documents/2024/01/15/v1/",
      uploadedAt: ISODate("2024-01-15T10:30:00Z"),
      fileSize: 2500000
    }
  ],
  createdAt: ISODate("2024-01-15T10:30:00Z"),
  updatedAt: ISODate("2024-01-15T10:30:00Z")
}
```

#### **Audit Logs**
```javascript
{
  _id: ObjectId,
  timestamp: ISODate("2024-01-15T10:30:00Z"),
  userId: "user-uuid",
  action: "document_upload",
  entityType: "document",
  entityId: "document-uuid",
  changes: {
    before: {},
    after: {
      status: "pending",
      fileName: "commercial_register.pdf"
    }
  },
  metadata: {
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0...",
    sessionId: "session-uuid"
  }
}
```

#### **Analytics Data**
```javascript
{
  _id: ObjectId,
  date: "2024-01-15",
  metrics: {
    totalVerifications: 150,
    pendingVerifications: 25,
    approvedVerifications: 120,
    rejectedVerifications: 5,
    averageProcessingTime: 3.2,
    successRate: 96.7
  },
  breakdowns: {
    byBusinessType: {
      retail: 80,
      wholesale: 45,
      manufacturing: 25
    },
    byStatus: {
      pending: 25,
      approved: 120,
      rejected: 5
    }
  },
  createdAt: ISODate("2024-01-15T00:00:00Z")
}
```

## 📱 **Client Storage Schema**

### **💾 IndexedDB**

#### **Database: BlueBadgeDB**
```javascript
// Object Stores
const stores = {
  verifications: {
    keyPath: 'id',
    indexes: [
      { name: 'status', keyPath: 'status' },
      { name: 'submittedAt', keyPath: 'submittedAt' },
      { name: 'businessType', keyPath: 'businessType' }
    ]
  },
  documents: {
    keyPath: 'id',
    indexes: [
      { name: 'verificationId', keyPath: 'verificationId' },
      { name: 'type', keyPath: 'type' },
      { name: 'status', keyPath: 'status' }
    ]
  },
  notifications: {
    keyPath: 'id',
    indexes: [
      { name: 'read', keyPath: 'read' },
      { name: 'type', keyPath: 'type' },
      { name: 'createdAt', keyPath: 'createdAt' }
    ]
  },
  userProfile: {
    keyPath: 'id',
    indexes: [
      { name: 'email', keyPath: 'email' }
    ]
  }
};
```

### **🔑 LocalStorage Keys**

```javascript
// Authentication
localStorage.setItem('authToken', 'jwt-token');
localStorage.setItem('refreshToken', 'refresh-token');
localStorage.setItem('userProfile', JSON.stringify(userData));

// App Settings
localStorage.setItem('appTheme', 'light');
localStorage.setItem('language', 'ar');
localStorage.setItem('notificationsEnabled', 'true');

// Offline Data
localStorage.setItem('offlineQueue', JSON.stringify(pendingActions));
localStorage.setItem('lastSync', '2024-01-15T10:30:00Z');
```

## 🔗 **العلاقات (Relationships)**

### **One-to-Many**
- **User → Verifications**: مستخدم واحد يمكن أن يكون له عدة تحققات
- **User → Documents**: مستخدم واحد يمكن أن يكون له عدة مستندات
- **User → Notifications**: مستخدم واحد يمكن أن يكون له عدة إشعارات
- **Verification → Steps**: تحقق واحد يمكن أن يكون له عدة خطوات
- **Verification → Documents**: تحقق واحد يمكن أن يكون له عدة مستندات

### **Many-to-One**
- **Verifications → User**: عدة تحققات تنتمي لمستخدم واحد
- **Documents → User**: عدة مستندات تنتمي لمستخدم واحد
- **Steps → Verification**: عدة خطوات تنتمي لتحقق واحد

## 🔒 **الأمان (Security)**

### **تشفير البيانات**
```sql
-- تشفير البيانات الحساسة
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- تشفير كلمة المرور
UPDATE users SET password_hash = crypt(password, gen_salt('bf', 12));

-- تشفير البيانات الحساسة الأخرى
UPDATE users SET 
  owner_id = pgp_sym_encrypt(owner_id, 'encryption_key'),
  api_secret = pgp_sym_encrypt(api_secret, 'encryption_key');
```

### **Row Level Security (RLS)**
```sql
-- تفعيل RLS
ALTER TABLE verifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

-- سياسات الأمان
CREATE POLICY user_verifications_policy ON verifications
  FOR ALL USING (user_id = current_setting('app.current_user_id')::UUID);

CREATE POLICY user_documents_policy ON documents
  FOR ALL USING (user_id = current_setting('app.current_user_id')::UUID);
```

## 📊 **الفهارس (Indexes)**

### **فهارس الأداء**
```sql
-- فهارس للاستعلامات السريعة
CREATE INDEX CONCURRENTLY idx_verifications_status_date 
ON verifications(status, submitted_at DESC);

CREATE INDEX CONCURRENTLY idx_documents_type_status 
ON documents(type, status);

CREATE INDEX CONCURRENTLY idx_notifications_user_created 
ON notifications(user_id, created_at DESC);
```

### **فهارس فريدة**
```sql
-- فهارس فريدة
CREATE UNIQUE INDEX idx_users_email_lower ON users(LOWER(email));
CREATE UNIQUE INDEX idx_verifications_user_business ON verifications(user_id, business_name);
```

## 🔄 **النسخ الاحتياطية (Backups)**

### **إستراتيجية النسخ الاحتياطية**
```bash
#!/bin/bash
# backup_script.sh

# نسخ احتياطية يومية
pg_dump -h localhost -U postgres -d bluebadge > daily_backup_$(date +%Y%m%d).sql

# نسخ احتياطية أسبوعية
if [ $(date +%u) -eq 1 ]; then
  pg_dump -h localhost -U postgres -d bluebadge > weekly_backup_$(date +%Y%m%d).sql
fi

# نسخ احتياطية شهرية
if [ $(date +%d) -eq 01 ]; then
  pg_dump -h localhost -U postgres -d bluebadge > monthly_backup_$(date +%Y%m%d).sql
fi
```

## 📈 **مراقبة الأداء (Performance Monitoring)**

### **استعلامات المراقبة**
```sql
-- بطيء الاستعلامات
SELECT 
  query,
  calls,
  total_time,
  mean_time,
  rows
FROM pg_stat_statements 
ORDER BY mean_time DESC 
LIMIT 10;

-- استخدام الفهارس
SELECT 
  schemaname,
  tablename,
  indexname,
  idx_scan,
  idx_tup_read,
  idx_tup_fetch
FROM pg_stat_user_indexes 
ORDER BY idx_scan DESC;

-- حجم الجداول
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) as size
FROM pg_tables 
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
```

---

## 🎉 **الخلاصة**

**Blue Badge PWA** يستخدم قاعدة بيانات متقدمة ومحسنة لضمان الأداء والأمان.

### **مميزات قاعدة البيانات:**
- 🗄️ **PostgreSQL** - قاعدة بيانات علائقية قوية
- 💾 **Redis** - تخزين مؤقت سريع
- 📄 **MongoDB** - تخزين المستندات والملفات
- 📱 **IndexedDB** - تخزين محلي للمتصفح
- 🔒 **أمان عالي** - تشفير وحماية متقدمة

### **مكونات قاعدة البيانات:**
- 👥 **المستخدمين** - إدارة الحسابات والصلاحيات
- 📋 **التحققات** - تتبع عملية التحقق التجاري
- 📄 **المستندات** - إدارة الملفات والوثائق
- 🏪 **Merchant Center** - حسابات التجار
- 📦 **المنتجات** - إدارة المنتجات التجارية
- 🔔 **الإشعارات** - نظام التنبيهات
- 🛡️ **الجلسات** - إدارة الجلسات النشطة
- 📊 **سجلات النشاط** - تتبع العمليات

**قاعدة البيانات مصممة لضمان الأداء والأمان والقابلية للتوسع! 🚀✨**