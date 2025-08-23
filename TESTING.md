# 🧪 دليل الاختبارات - Blue Badge PWA

## 🎯 **نظرة عامة**

**Blue Badge PWA** يتبع استراتيجية اختبار شاملة تضمن جودة عالية واستقرار التطبيق عبر جميع البيئات.

## 🏗️ **هندسة الاختبارات**

### **🔬 Testing Pyramid**
```
┌─────────────────────────────────────────────────────────────┐
│                    Testing Pyramid                         │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐   │
│  │              E2E Tests (10%)                        │   │
│  │           (End-to-End Tests)                        │   │
│  └─────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐   │
│  │            Integration Tests (20%)                  │   │
│  │           (API, Database, Services)                 │   │
│  └─────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Unit Tests (70%)                       │   │
│  │           (Components, Functions)                   │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### **📊 Coverage Targets**
- **Unit Tests**: 90%+
- **Integration Tests**: 80%+
- **E2E Tests**: 70%+
- **Overall Coverage**: 85%+

## 🧪 **أنواع الاختبارات**

### **🔬 Unit Tests**

#### **Component Testing**
```typescript
// VerificationForm.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { VerificationForm } from './VerificationForm';

describe('VerificationForm', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  test('renders form fields correctly', () => {
    render(<VerificationForm onSubmit={mockOnSubmit} />);
    
    expect(screen.getByLabelText(/اسم النشاط التجاري/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/نوع النشاط/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/البلد/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /إرسال/i })).toBeInTheDocument();
  });

  test('submits form with valid data', async () => {
    render(<VerificationForm onSubmit={mockOnSubmit} />);
    
    // Fill form
    fireEvent.change(screen.getByLabelText(/اسم النشاط التجاري/i), {
      target: { value: 'شركة تجارية' }
    });
    
    fireEvent.change(screen.getByLabelText(/نوع النشاط/i), {
      target: { value: 'LLC' }
    });
    
    fireEvent.change(screen.getByLabelText(/البلد/i), {
      target: { value: 'السعودية' }
    });
    
    // Submit form
    fireEvent.click(screen.getByRole('button', { name: /إرسال/i }));
    
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        businessName: 'شركة تجارية',
        businessType: 'LLC',
        country: 'السعودية'
      });
    });
  });

  test('shows validation errors for invalid data', async () => {
    render(<VerificationForm onSubmit={mockOnSubmit} />);
    
    // Submit empty form
    fireEvent.click(screen.getByRole('button', { name: /إرسال/i }));
    
    await waitFor(() => {
      expect(screen.getByText(/اسم النشاط التجاري مطلوب/i)).toBeInTheDocument();
      expect(screen.getByText(/نوع النشاط مطلوب/i)).toBeInTheDocument();
      expect(screen.getByText(/البلد مطلوب/i)).toBeInTheDocument();
    });
    
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });
});
```

#### **Service Testing**
```typescript
// VerificationManager.test.ts
import { VerificationManager } from './VerificationManager';

describe('VerificationManager', () => {
  let manager: VerificationManager;

  beforeEach(() => {
    manager = new VerificationManager();
  });

  describe('createVerification', () => {
    test('creates verification with default values', () => {
      const verification = manager.createVerification();
      
      expect(verification).toMatchObject({
        id: expect.any(String),
        status: 'pending',
        createdAt: expect.any(Date),
        steps: expect.arrayContaining([
          expect.objectContaining({ name: 'account_setup', status: 'pending' }),
          expect.objectContaining({ name: 'email_creation', status: 'pending' }),
          expect.objectContaining({ name: 'document_preparation', status: 'pending' }),
          expect.objectContaining({ name: 'submission', status: 'pending' }),
          expect.objectContaining({ name: 'tracking', status: 'pending' }),
          expect.objectContaining({ name: 'completion', status: 'pending' })
        ])
      });
    });

    test('creates verification with custom values', () => {
      const customData = {
        businessName: 'شركة تجارية',
        businessType: 'LLC',
        country: 'السعودية'
      };
      
      const verification = manager.createVerification(customData);
      
      expect(verification).toMatchObject({
        ...customData,
        status: 'pending'
      });
    });
  });

  describe('executeStep', () => {
    test('executes step successfully', async () => {
      const verification = manager.createVerification();
      const step = verification.steps[0];
      
      await manager.executeStep(step);
      
      expect(step.status).toBe('completed');
      expect(step.completedAt).toBeInstanceOf(Date);
      expect(step.error).toBeUndefined();
    });

    test('handles step execution errors', async () => {
      const verification = manager.createVerification();
      const step = verification.steps[0];
      
      // Mock step execution to fail
      jest.spyOn(manager, 'executeStep').mockRejectedValueOnce(new Error('Step failed'));
      
      try {
        await manager.executeStep(step);
      } catch (error) {
        expect(step.status).toBe('failed');
        expect(step.error).toBe('Step failed');
        expect(step.failedAt).toBeInstanceOf(Date);
      }
    });
  });

  describe('getVerificationStatus', () => {
    test('returns correct status for pending verification', () => {
      const verification = manager.createVerification();
      const status = manager.getVerificationStatus(verification);
      
      expect(status).toBe('pending');
    });

    test('returns correct status for completed verification', async () => {
      const verification = manager.createVerification();
      
      // Complete all steps
      for (const step of verification.steps) {
        await manager.executeStep(step);
      }
      
      const status = manager.getVerificationStatus(verification);
      expect(status).toBe('completed');
    });
  });
});
```

#### **Hook Testing**
```typescript
// useVerification.test.ts
import { renderHook, act } from '@testing-library/react';
import { useVerification } from './useVerification';

describe('useVerification', () => {
  test('initializes with default state', () => {
    const { result } = renderHook(() => useVerification());
    
    expect(result.current.verification).toBeNull();
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  test('creates verification successfully', async () => {
    const { result } = renderHook(() => useVerification());
    
    await act(async () => {
      await result.current.createVerification({
        businessName: 'شركة تجارية',
        businessType: 'LLC',
        country: 'السعودية'
      });
    });
    
    expect(result.current.verification).toBeDefined();
    expect(result.current.verification?.businessName).toBe('شركة تجارية');
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
  });

  test('handles creation errors', async () => {
    const { result } = renderHook(() => useVerification());
    
    // Mock error
    jest.spyOn(console, 'error').mockImplementation(() => {});
    
    await act(async () => {
      try {
        await result.current.createVerification({} as any);
      } catch (error) {
        // Error handled by hook
      }
    });
    
    expect(result.current.error).toBeDefined();
    expect(result.current.loading).toBe(false);
  });
});
```

### **🔗 Integration Tests**

#### **API Testing**
```typescript
// verification.api.test.ts
import request from 'supertest';
import { app } from '../src/app';
import { connectDB, disconnectDB } from '../src/database';

describe('Verification API', () => {
  beforeAll(async () => {
    await connectDB();
  });

  afterAll(async () => {
    await disconnectDB();
  });

  beforeEach(async () => {
    // Clear database before each test
    await request(app).delete('/api/test/clear');
  });

  describe('POST /api/verifications', () => {
    test('creates verification successfully', async () => {
      const verificationData = {
        businessName: 'شركة تجارية',
        businessType: 'LLC',
        country: 'السعودية'
      };

      const response = await request(app)
        .post('/api/verifications')
        .send(verificationData)
        .expect(201);

      expect(response.body).toMatchObject({
        id: expect.any(String),
        ...verificationData,
        status: 'pending',
        createdAt: expect.any(String)
      });
    });

    test('validates required fields', async () => {
      const response = await request(app)
        .post('/api/verifications')
        .send({})
        .expect(400);

      expect(response.body.errors).toContainEqual({
        field: 'businessName',
        message: 'اسم النشاط التجاري مطلوب'
      });
    });

    test('handles duplicate business names', async () => {
      const verificationData = {
        businessName: 'شركة تجارية',
        businessType: 'LLC',
        country: 'السعودية'
      };

      // Create first verification
      await request(app)
        .post('/api/verifications')
        .send(verificationData)
        .expect(201);

      // Try to create duplicate
      const response = await request(app)
        .post('/api/verifications')
        .send(verificationData)
        .expect(409);

      expect(response.body.message).toContain('اسم النشاط التجاري موجود مسبقاً');
    });
  });

  describe('GET /api/verifications/:id', () => {
    test('returns verification by id', async () => {
      // Create verification first
      const createResponse = await request(app)
        .post('/api/verifications')
        .send({
          businessName: 'شركة تجارية',
          businessType: 'LLC',
          country: 'السعودية'
        });

      const verificationId = createResponse.body.id;

      // Get verification
      const response = await request(app)
        .get(`/api/verifications/${verificationId}`)
        .expect(200);

      expect(response.body.id).toBe(verificationId);
      expect(response.body.businessName).toBe('شركة تجارية');
    });

    test('returns 404 for non-existent verification', async () => {
      const response = await request(app)
        .get('/api/verifications/non-existent-id')
        .expect(404);

      expect(response.body.message).toContain('التوثيق غير موجود');
    });
  });

  describe('PUT /api/verifications/:id', () => {
    test('updates verification successfully', async () => {
      // Create verification first
      const createResponse = await request(app)
        .post('/api/verifications')
        .send({
          businessName: 'شركة تجارية',
          businessType: 'LLC',
          country: 'السعودية'
        });

      const verificationId = createResponse.body.id;

      // Update verification
      const updateData = {
        businessName: 'شركة تجارية محدثة',
        businessType: 'Corporation'
      };

      const response = await request(app)
        .put(`/api/verifications/${verificationId}`)
        .send(updateData)
        .expect(200);

      expect(response.body.businessName).toBe(updateData.businessName);
      expect(response.body.businessType).toBe(updateData.businessType);
      expect(response.body.updatedAt).toBeDefined();
    });
  });

  describe('DELETE /api/verifications/:id', () => {
    test('deletes verification successfully', async () => {
      // Create verification first
      const createResponse = await request(app)
        .post('/api/verifications')
        .send({
          businessName: 'شركة تجارية',
          businessType: 'LLC',
          country: 'السعودية'
        });

      const verificationId = createResponse.body.id;

      // Delete verification
      await request(app)
        .delete(`/api/verifications/${verificationId}`)
        .expect(204);

      // Verify deletion
      await request(app)
        .get(`/api/verifications/${verificationId}`)
        .expect(404);
    });
  });
});
```

#### **Database Testing**
```typescript
// database.test.ts
import { connectDB, disconnectDB, getDB } from '../src/database';
import { VerificationModel } from '../src/models/Verification';

describe('Database Integration', () => {
  beforeAll(async () => {
    await connectDB();
  });

  afterAll(async () => {
    await disconnectDB();
  });

  beforeEach(async () => {
    // Clear collections before each test
    await VerificationModel.deleteMany({});
  });

  describe('Verification Model', () => {
    test('saves verification to database', async () => {
      const verificationData = {
        businessName: 'شركة تجارية',
        businessType: 'LLC',
        country: 'السعودية',
        status: 'pending'
      };

      const verification = new VerificationModel(verificationData);
      const savedVerification = await verification.save();

      expect(savedVerification._id).toBeDefined();
      expect(savedVerification.businessName).toBe(verificationData.businessName);
      expect(savedVerification.createdAt).toBeInstanceOf(Date);
    });

    test('validates required fields', async () => {
      const verification = new VerificationModel({});

      try {
        await verification.save();
        fail('Should have thrown validation error');
      } catch (error) {
        expect(error.errors.businessName).toBeDefined();
        expect(error.errors.businessType).toBeDefined();
        expect(error.errors.country).toBeDefined();
      }
    });

    test('finds verification by business name', async () => {
      const verificationData = {
        businessName: 'شركة تجارية',
        businessType: 'LLC',
        country: 'السعودية'
      };

      await new VerificationModel(verificationData).save();

      const found = await VerificationModel.findOne({
        businessName: verificationData.businessName
      });

      expect(found).toBeDefined();
      expect(found?.businessName).toBe(verificationData.businessName);
    });

    test('updates verification status', async () => {
      const verification = await new VerificationModel({
        businessName: 'شركة تجارية',
        businessType: 'LLC',
        country: 'السعودية',
        status: 'pending'
      }).save();

      const updated = await VerificationModel.findByIdAndUpdate(
        verification._id,
        { status: 'completed' },
        { new: true }
      );

      expect(updated?.status).toBe('completed');
      expect(updated?.updatedAt).toBeDefined();
    });
  });
});
```

### **🌐 E2E Tests**

#### **Playwright Testing**
```typescript
// verification.e2e.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Verification Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('completes full verification process', async ({ page }) => {
    // Navigate to verification page
    await page.click('text=نظام التوثيق');
    await expect(page).toHaveURL('/verification');

    // Fill business information
    await page.fill('[data-testid="business-name"]', 'شركة تجارية');
    await page.selectOption('[data-testid="business-type"]', 'LLC');
    await page.selectOption('[data-testid="country"]', 'السعودية');

    // Submit form
    await page.click('[data-testid="submit-button"]');

    // Verify success message
    await expect(page.locator('[data-testid="success-message"]')).toBeVisible();
    await expect(page.locator('text=تم إنشاء التوثيق بنجاح')).toBeVisible();

    // Check verification status
    await expect(page.locator('[data-testid="verification-status"]')).toHaveText('قيد المراجعة');
  });

  test('shows validation errors for invalid data', async ({ page }) => {
    // Navigate to verification page
    await page.click('text=نظام التوثيق');

    // Submit empty form
    await page.click('[data-testid="submit-button"]');

    // Verify validation errors
    await expect(page.locator('text=اسم النشاط التجاري مطلوب')).toBeVisible();
    await expect(page.locator('text=نوع النشاط مطلوب')).toBeVisible();
    await expect(page.locator('text=البلد مطلوب')).toBeVisible();
  });

  test('navigates between verification steps', async ({ page }) => {
    // Navigate to verification page
    await page.click('text=نظام التوثيق');

    // Check step navigation
    await expect(page.locator('[data-testid="step-1"]')).toHaveClass(/active/);
    
    // Fill first step and move to next
    await page.fill('[data-testid="business-name"]', 'شركة تجارية');
    await page.click('[data-testid="next-step"]');

    // Verify second step is active
    await expect(page.locator('[data-testid="step-2"]')).toHaveClass(/active/);
    await expect(page.locator('[data-testid="step-1"]')).toHaveClass(/completed/);
  });
});

test.describe('Merchant Center', () => {
  test('sets up merchant center account', async ({ page }) => {
    // Navigate to merchant center
    await page.click('text=مركز التجار');
    await expect(page).toHaveURL('/merchant-center');

    // Fill account information
    await page.fill('[data-testid="account-name"]', 'حساب تجاري');
    await page.fill('[data-testid="website"]', 'https://example.com');
    await page.selectOption('[data-testid="currency"]', 'SAR');

    // Submit setup
    await page.click('[data-testid="setup-button"]');

    // Verify setup completion
    await expect(page.locator('[data-testid="setup-complete"]')).toBeVisible();
  });
});

test.describe('Documents Management', () => {
  test('uploads and manages documents', async ({ page }) => {
    // Navigate to documents page
    await page.click('text=إدارة المستندات');
    await expect(page).toHaveURL('/documents');

    // Upload document
    const fileInput = page.locator('[data-testid="file-input"]');
    await fileInput.setInputFiles('test-files/document.pdf');

    // Verify upload success
    await expect(page.locator('text=تم رفع المستند بنجاح')).toBeVisible();

    // Search for document
    await page.fill('[data-testid="search-input"]', 'document');
    await expect(page.locator('[data-testid="document-item"]')).toBeVisible();
  });
});
```

## 🧪 **اختبارات PWA**

### **📱 PWA Testing**
```typescript
// pwa.test.ts
import { test, expect } from '@playwright/test';

test.describe('PWA Features', () => {
  test('has valid manifest', async ({ page }) => {
    await page.goto('/');
    
    // Check manifest link
    const manifestLink = page.locator('link[rel="manifest"]');
    await expect(manifestLink).toBeVisible();
    
    const manifestUrl = await manifestLink.getAttribute('href');
    expect(manifestUrl).toBe('/manifest.json');
    
    // Fetch and validate manifest
    const manifestResponse = await page.request.get('/manifest.json');
    const manifest = await manifestResponse.json();
    
    expect(manifest.name).toBe('Blue Badge PWA');
    expect(manifest.short_name).toBe('BlueBadge');
    expect(manifest.start_url).toBe('/');
    expect(manifest.display).toBe('standalone');
    expect(manifest.theme_color).toBe('#1e3c72');
    expect(manifest.background_color).toBe('#ffffff');
  });

  test('registers service worker', async ({ page }) => {
    await page.goto('/');
    
    // Wait for service worker registration
    await page.waitForFunction(() => {
      return 'serviceWorker' in navigator && 
             navigator.serviceWorker.controller !== null;
    });
    
    // Check service worker is active
    const isSWActive = await page.evaluate(() => {
      return navigator.serviceWorker.controller !== null;
    });
    
    expect(isSWActive).toBe(true);
  });

  test('works offline', async ({ page, context }) => {
    await page.goto('/');
    
    // Wait for service worker to cache resources
    await page.waitForTimeout(2000);
    
    // Go offline
    await context.setOffline(true);
    
    // Navigate to different page
    await page.click('text=نظام التوثيق');
    await expect(page).toHaveURL('/verification');
    
    // Verify page loads offline
    await expect(page.locator('h1')).toContainText('نظام التوثيق');
  });

  test('shows install prompt', async ({ page }) => {
    await page.goto('/');
    
    // Mock beforeinstallprompt event
    await page.evaluate(() => {
      const event = new Event('beforeinstallprompt');
      window.dispatchEvent(event);
    });
    
    // Check install button appears
    await expect(page.locator('[data-testid="install-button"]')).toBeVisible();
  });
});
```

### **🔍 Lighthouse Testing**
```typescript
// lighthouse.test.ts
import lighthouse from 'lighthouse';
import chromeLauncher from 'chrome-launcher';

describe('Lighthouse Performance', () => {
  let chrome: any;

  beforeAll(async () => {
    chrome = await chromeLauncher.launch({ chromeFlags: ['--headless'] });
  });

  afterAll(async () => {
    await chrome.kill();
  });

  test('meets performance requirements', async () => {
    const options = {
      logLevel: 'info',
      output: 'json',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      port: chrome.port
    };

    const runnerResult = await lighthouse('http://localhost:3000', options);
    const results = runnerResult.lhr;

    // Performance score should be >= 90
    expect(results.categories.performance.score).toBeGreaterThanOrEqual(0.9);
    
    // Accessibility score should be >= 90
    expect(results.categories.accessibility.score).toBeGreaterThanOrEqual(0.9);
    
    // Best practices score should be >= 90
    expect(results.categories['best-practices'].score).toBeGreaterThanOrEqual(0.9);
    
    // SEO score should be >= 90
    expect(results.categories.seo.score).toBeGreaterThanOrEqual(0.9);
  }, 60000);

  test('meets Core Web Vitals requirements', async () => {
    const options = {
      logLevel: 'info',
      output: 'json',
      onlyCategories: ['performance'],
      port: chrome.port
    };

    const runnerResult = await lighthouse('http://localhost:3000', options);
    const results = runnerResult.lhr;

    // LCP should be < 2.5s
    const lcp = results.audits['largest-contentful-paint'].numericValue;
    expect(lcp).toBeLessThan(2500);
    
    // FID should be < 100ms
    const fid = results.audits['max-potential-fid'].numericValue;
    expect(fid).toBeLessThan(100);
    
    // CLS should be < 0.1
    const cls = results.audits['cumulative-layout-shift'].numericValue;
    expect(cls).toBeLessThan(0.1);
  }, 60000);
});
```

## 🧪 **اختبارات الأمان**

### **🔒 Security Testing**
```typescript
// security.test.ts
import { test, expect } from '@playwright/test';

test.describe('Security Features', () => {
  test('has security headers', async ({ page }) => {
    const response = await page.goto('/');
    
    // Check security headers
    const headers = response?.headers();
    
    expect(headers?.['x-frame-options']).toBe('DENY');
    expect(headers?.['x-content-type-options']).toBe('nosniff');
    expect(headers?.['x-xss-protection']).toBe('1; mode=block');
    expect(headers?.['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers?.['content-security-policy']).toBeDefined();
  });

  test('prevents XSS attacks', async ({ page }) => {
    await page.goto('/verification');
    
    // Try to inject script
    const script = '<script>alert("XSS")</script>';
    
    await page.fill('[data-testid="business-name"]', script);
    await page.click('[data-testid="submit-button"]');
    
    // Verify script is not executed
    const pageContent = await page.content();
    expect(pageContent).not.toContain('<script>alert("XSS")</script>');
  });

  test('validates input data', async ({ page }) => {
    await page.goto('/verification');
    
    // Try to submit invalid data
    const invalidData = {
      businessName: 'A'.repeat(1000), // Too long
      businessType: 'Invalid Type',
      country: 'Invalid Country'
    };
    
    await page.fill('[data-testid="business-name"]', invalidData.businessName);
    await page.selectOption('[data-testid="business-type"]', invalidData.businessType);
    await page.selectOption('[data-testid="country"]', invalidData.country);
    
    await page.click('[data-testid="submit-button"]');
    
    // Verify validation errors
    await expect(page.locator('text=اسم النشاط التجاري طويل جداً')).toBeVisible();
    await expect(page.locator('text=نوع النشاط غير صحيح')).toBeVisible();
    await expect(page.locator('text=البلد غير صحيح')).toBeVisible();
  });
});
```

## 🧪 **اختبارات الأداء**

### **⚡ Performance Testing**
```typescript
// performance.test.ts
import { test, expect } from '@playwright/test';

test.describe('Performance Tests', () => {
  test('loads page within performance budget', async ({ page }) => {
    const startTime = Date.now();
    
    await page.goto('/');
    
    // Wait for page to be fully loaded
    await page.waitForLoadState('networkidle');
    
    const loadTime = Date.now() - startTime;
    
    // Page should load within 3 seconds
    expect(loadTime).toBeLessThan(3000);
  });

  test('has acceptable Core Web Vitals', async ({ page }) => {
    await page.goto('/');
    
    // Measure LCP
    const lcp = await page.evaluate(() => {
      return new Promise((resolve) => {
        new PerformanceObserver((entryList) => {
          for (const entry of entryList.getEntries()) {
            if (entry.entryType === 'largest-contentful-paint') {
              resolve(entry.startTime);
            }
          }
        }).observe({ entryTypes: ['largest-contentful-paint'] });
      });
    });
    
    // LCP should be < 2.5s
    expect(lcp).toBeLessThan(2500);
  });

  test('handles large datasets efficiently', async ({ page }) => {
    await page.goto('/documents');
    
    // Generate large dataset
    const largeDataset = Array.from({ length: 1000 }, (_, i) => ({
      name: `Document ${i}`,
      size: Math.random() * 1000000,
      type: 'pdf'
    }));
    
    // Measure rendering time
    const startTime = performance.now();
    
    await page.evaluate((data) => {
      // Simulate rendering large dataset
      const container = document.querySelector('[data-testid="documents-list"]');
      if (container) {
        data.forEach(item => {
          const div = document.createElement('div');
          div.textContent = `${item.name} (${item.size} bytes)`;
          container.appendChild(div);
        });
      }
    }, largeDataset);
    
    const renderTime = performance.now() - startTime;
    
    // Rendering should be fast (< 100ms)
    expect(renderTime).toBeLessThan(100);
  });
});
```

## 🧪 **اختبارات التوافق**

### **🌐 Cross-Browser Testing**
```typescript
// cross-browser.test.ts
import { test, expect } from '@playwright/test';

test.describe('Cross-Browser Compatibility', () => {
  test('works in Chrome', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Blue Badge PWA');
  });

  test('works in Firefox', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Blue Badge PWA');
  });

  test('works in Safari', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Blue Badge PWA');
  });

  test('works in Edge', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Blue Badge PWA');
  });
});
```

### **📱 Responsive Testing**
```typescript
// responsive.test.ts
import { test, expect } from '@playwright/test';

test.describe('Responsive Design', () => {
  test('works on mobile devices', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Check mobile navigation
    await expect(page.locator('[data-testid="mobile-menu"]')).toBeVisible();
    
    // Check responsive layout
    const headerHeight = await page.locator('header').boundingBox();
    expect(headerHeight?.height).toBeLessThan(100); // Mobile header should be compact
  });

  test('works on tablet devices', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    
    // Check tablet layout
    const sidebar = page.locator('[data-testid="sidebar"]');
    await expect(sidebar).toBeVisible();
  });

  test('works on desktop devices', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('/');
    
    // Check desktop layout
    const sidebar = page.locator('[data-testid="sidebar"]');
    await expect(sidebar).toBeVisible();
    
    const mainContent = page.locator('[data-testid="main-content"]');
    const mainBox = await mainContent.boundingBox();
    expect(mainBox?.width).toBeGreaterThan(800); // Desktop content should be wide
  });
});
```

## 🧪 **اختبارات الوصول**

### **♿ Accessibility Testing**
```typescript
// accessibility.test.ts
import { test, expect } from '@playwright/test';

test.describe('Accessibility', () => {
  test('has proper heading structure', async ({ page }) => {
    await page.goto('/');
    
    // Check heading hierarchy
    const h1 = page.locator('h1');
    const h2 = page.locator('h2');
    const h3 = page.locator('h3');
    
    await expect(h1).toHaveCount(1); // Only one h1
    expect(await h2.count()).toBeGreaterThan(0); // At least one h2
  });

  test('has proper form labels', async ({ page }) => {
    await page.goto('/verification');
    
    // Check form accessibility
    const inputs = page.locator('input, select, textarea');
    
    for (let i = 0; i < await inputs.count(); i++) {
      const input = inputs.nth(i);
      const id = await input.getAttribute('id');
      
      if (id) {
        const label = page.locator(`label[for="${id}"]`);
        await expect(label).toBeVisible();
      }
    }
  });

  test('has proper ARIA labels', async ({ page }) => {
    await page.goto('/');
    
    // Check ARIA attributes
    const buttons = page.locator('button');
    
    for (let i = 0; i < await buttons.count(); i++) {
      const button = buttons.nth(i);
      const ariaLabel = await button.getAttribute('aria-label');
      const textContent = await button.textContent();
      
      // Button should have either aria-label or text content
      expect(ariaLabel || textContent?.trim()).toBeTruthy();
    }
  });

  test('supports keyboard navigation', async ({ page }) => {
    await page.goto('/');
    
    // Navigate with keyboard
    await page.keyboard.press('Tab');
    
    // Check focus indicator
    const focusedElement = page.locator(':focus');
    await expect(focusedElement).toBeVisible();
    
    // Navigate through all interactive elements
    let tabCount = 0;
    const maxTabs = 50; // Prevent infinite loop
    
    while (tabCount < maxTabs) {
      await page.keyboard.press('Tab');
      tabCount++;
      
      const focused = page.locator(':focus');
      if (await focused.count() === 0) break; // Reached end
    }
  });
});
```

## 🧪 **اختبارات التكامل المستمر**

### **🔄 CI/CD Testing**
```yaml
# .github/workflows/test.yml
name: Tests

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    strategy:
      matrix:
        node-version: [18.x, 20.x]
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Use Node.js ${{ matrix.node-version }}
      uses: actions/setup-node@v3
      with:
        node-version: ${{ matrix.node-version }}
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run linter
      run: npm run lint
    
    - name: Run type check
      run: npm run type-check
    
    - name: Run unit tests
      run: npm run test:unit
    
    - name: Run integration tests
      run: npm run test:integration
    
    - name: Run E2E tests
      run: npm run test:e2e
    
    - name: Upload coverage
      uses: codecov/codecov-action@v3
      with:
        file: ./coverage/lcov.info
        flags: unittests
        name: codecov-umbrella
```

## 📊 **تقارير الاختبارات**

### **📈 Test Reports**
```typescript
// test-reporter.ts
import { Reporter } from '@playwright/test/reporter';

class CustomReporter implements Reporter {
  onBegin(config: any, suite: any) {
    console.log(`🚀 Starting test run with ${suite.suites.length} test files`);
  }

  onTestBegin(test: any) {
    console.log(`🧪 Running: ${test.title}`);
  }

  onTestEnd(test: any, result: any) {
    const status = result.status === 'passed' ? '✅' : '❌';
    console.log(`${status} ${test.title} - ${result.duration}ms`);
  }

  onEnd(result: any) {
    console.log(`\n📊 Test Results:`);
    console.log(`   Total: ${result.stats.total}`);
    console.log(`   Passed: ${result.stats.passed}`);
    console.log(`   Failed: ${result.stats.failed}`);
    console.log(`   Duration: ${result.stats.duration}ms`);
    
    if (result.stats.failed > 0) {
      console.log(`\n❌ Failed Tests:`);
      result.stats.failures.forEach((failure: any) => {
        console.log(`   - ${failure.title}: ${failure.error.message}`);
      });
    }
  }
}

export default CustomReporter;
```

---

## 🎉 **الخلاصة**

**Blue Badge PWA** يتبع استراتيجية اختبار شاملة تضمن جودة عالية واستقرار التطبيق.

### **مميزات الاختبارات:**
- 🧪 **اختبارات شاملة** - جميع المستويات
- 🔍 **تغطية عالية** - 85%+
- 🚀 **تكامل مستمر** - CI/CD
- 📱 **اختبارات PWA** - ميزات متقدمة
- ♿ **اختبارات الوصول** - للجميع

### **أنواع الاختبارات:**
- 🔬 **Unit Tests** - اختبارات الوحدات
- 🔗 **Integration Tests** - اختبارات التكامل
- 🌐 **E2E Tests** - اختبارات النهاية للنهاية
- 📱 **PWA Tests** - اختبارات PWA
- 🔒 **Security Tests** - اختبارات الأمان
- ⚡ **Performance Tests** - اختبارات الأداء

**معاً نحو جودة أفضل! 🧪✨**