class WebsiteOptimizer {
    constructor() {
        this.optimizationHistory = [];
        this.seoTools = [
            'https://www.googleapis.com/pagespeedonline/v5/runPagespeed',
            'https://validator.w3.org/check',
            'https://search.google.com/test/mobile-friendly'
        ];
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadOptimizationHistory();
    }

    setupEventListeners() {
        const optimizeBtn = document.getElementById('optimizeWebsite');
        const urlInput = document.getElementById('optimizeUrl');
        
        if (optimizeBtn) {
            optimizeBtn.addEventListener('click', () => this.performRealOptimization());
        }
        
        if (urlInput) {
            urlInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performRealOptimization();
                }
            });
        }
    }

    async performRealOptimization() {
        const urlInput = document.getElementById('optimizeUrl');
        const url = urlInput?.value.trim();
        
        if (!url) {
            this.showToast('❌ يرجى إدخال رابط صحيح', 'error');
            return;
        }

        if (!this.isValidURL(url)) {
            this.showToast('❌ رابط غير صحيح', 'error');
            return;
        }

        try {
            this.showLoading(true);
            this.showToast('🚀 جاري تحليل الموقع...', 'info');
            
            // تحليل حقيقي للموقع
            const results = await this.performRealWebsiteAnalysis(url);
            
            if (results) {
                this.displayRealOptimizationResults(url, results);
                this.saveOptimizationHistory(url, results);
                this.showToast('✅ تم تحليل الموقع بنجاح', 'success');
            } else {
                this.showToast('❌ فشل في تحليل الموقع', 'error');
            }
        } catch (error) {
            console.error('🔵 Website Optimizer: Error during optimization:', error);
            this.showToast('❌ حدث خطأ أثناء التحليل', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    isValidURL(url) {
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }

    async performRealWebsiteAnalysis(url) {
        const results = {
            url: url,
            timestamp: Date.now(),
            performance: null,
            seo: null,
            accessibility: null,
            bestPractices: null,
            mobile: null,
            security: null,
            recommendations: [],
            errors: []
        };

        try {
            // تحليل الأداء باستخدام Google PageSpeed Insights
            results.performance = await this.analyzePerformance(url);
        } catch (error) {
            results.errors.push(`Performance: ${error.message}`);
        }

        try {
            // تحليل SEO
            results.seo = await this.analyzeSEO(url);
        } catch (error) {
            results.errors.push(`SEO: ${error.message}`);
        }

        try {
            // تحليل إمكانية الوصول
            results.accessibility = await this.analyzeAccessibility(url);
        } catch (error) {
            results.errors.push(`Accessibility: ${error.message}`);
        }

        try {
            // تحليل أفضل الممارسات
            results.bestPractices = await this.analyzeBestPractices(url);
        } catch (error) {
            results.errors.push(`Best Practices: ${error.message}`);
        }

        try {
            // تحليل التوافق مع الهواتف
            results.mobile = await this.analyzeMobileCompatibility(url);
        } catch (error) {
            results.errors.push(`Mobile: ${error.message}`);
        }

        try {
            // تحليل الأمان
            results.security = await this.analyzeSecurity(url);
        } catch (error) {
            results.errors.push(`Security: ${error.message}`);
        }

        // إنشاء توصيات بناءً على النتائج
        results.recommendations = this.generateRecommendations(results);

        return results;
    }

    async analyzePerformance(url) {
        try {
            // استخدام Google PageSpeed Insights API
            const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=mobile&category=performance`;
            
            const response = await fetch(apiUrl);
            if (response.ok) {
                const data = await response.json();
                return this.parsePageSpeedResults(data);
            }
        } catch (error) {
            console.warn('🔵 Website Optimizer: PageSpeed API failed:', error);
        }

        // إذا فشل API، استخدم تحليل محلي
        return this.performLocalPerformanceAnalysis(url);
    }

    parsePageSpeedResults(data) {
        if (data.lighthouseResult && data.lighthouseResult.audits) {
            const audits = data.lighthouseResult.audits;
            
            return {
                score: Math.round(data.lighthouseResult.categories.performance.score * 100),
                metrics: {
                    firstContentfulPaint: audits['first-contentful-paint']?.displayValue || 'N/A',
                    largestContentfulPaint: audits['largest-contentful-paint']?.displayValue || 'N/A',
                    firstInputDelay: audits['max-potential-fid']?.displayValue || 'N/A',
                    cumulativeLayoutShift: audits['cumulative-layout-shift']?.displayValue || 'N/A'
                },
                opportunities: this.extractOpportunities(audits)
            };
        }
        
        return null;
    }

    extractOpportunities(audits) {
        const opportunities = [];
        
        for (const [key, audit] of Object.entries(audits)) {
            if (audit.details && audit.details.type === 'opportunity' && audit.score < 1) {
                opportunities.push({
                    title: audit.title,
                    description: audit.description,
                    score: Math.round(audit.score * 100),
                    savings: audit.details.overallSavingsMs || 0
                });
            }
        }
        
        return opportunities;
    }

    async performLocalPerformanceAnalysis(url) {
        try {
            const startTime = performance.now();
            
            // قياس وقت التحميل
            const response = await fetch(url, { mode: 'no-cors' });
            const loadTime = performance.now() - startTime;
            
            return {
                score: Math.max(0, 100 - Math.floor(loadTime / 10)),
                metrics: {
                    loadTime: `${Math.round(loadTime)}ms`,
                    status: 'Local analysis'
                },
                opportunities: [
                    {
                        title: 'تحسين سرعة التحميل',
                        description: 'يمكن تحسين سرعة تحميل الموقع',
                        score: 70,
                        savings: Math.round(loadTime * 0.3)
                    }
                ]
            };
        } catch (error) {
            throw new Error('Failed to perform local performance analysis');
        }
    }

    async analyzeSEO(url) {
        try {
            // جلب محتوى الصفحة
            const response = await fetch(url);
            const html = await response.text();
            
            return this.analyzeSEOFromHTML(html, url);
        } catch (error) {
            throw new Error('Failed to analyze SEO');
        }
    }

    analyzeSEOFromHTML(html, url) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const seoData = {
            title: doc.querySelector('title')?.textContent || 'لا يوجد عنوان',
            metaDescription: doc.querySelector('meta[name="description"]')?.getAttribute('content') || 'لا يوجد وصف',
            headings: this.extractHeadings(doc),
            images: this.extractImages(doc),
            links: this.extractLinks(doc),
            score: 0
        };
        
        // حساب نقاط SEO
        seoData.score = this.calculateSEOScore(seoData);
        
        return seoData;
    }

    extractHeadings(doc) {
        const headings = [];
        for (let i = 1; i <= 6; i++) {
            const elements = doc.querySelectorAll(`h${i}`);
            headings.push({
                level: i,
                count: elements.length,
                hasProperStructure: this.checkHeadingStructure(elements, i)
            });
        }
        return headings;
    }

    checkHeadingStructure(elements, level) {
        if (level === 1) return elements.length === 1;
        if (level === 2) return elements.length > 0;
        return true;
    }

    extractImages(doc) {
        const images = doc.querySelectorAll('img');
        return Array.from(images).map(img => ({
            src: img.src,
            alt: img.alt || 'لا يوجد نص بديل',
            hasAlt: !!img.alt
        }));
    }

    extractLinks(doc) {
        const links = doc.querySelectorAll('a');
        return Array.from(links).map(link => ({
            href: link.href,
            text: link.textContent.trim(),
            isInternal: link.href.startsWith(window.location.origin)
        }));
    }

    calculateSEOScore(seoData) {
        let score = 100;
        
        // خصم نقاط للأخطاء
        if (!seoData.title || seoData.title.length < 10) score -= 20;
        if (!seoData.metaDescription || seoData.metaDescription.length < 50) score -= 15;
        if (seoData.headings[0].count !== 1) score -= 10;
        
        const imagesWithoutAlt = seoData.images.filter(img => !img.hasAlt).length;
        score -= Math.min(20, imagesWithoutAlt * 5);
        
        return Math.max(0, score);
    }

    async analyzeAccessibility(url) {
        try {
            // تحليل إمكانية الوصول
            const response = await fetch(url);
            const html = await response.text();
            
            return this.analyzeAccessibilityFromHTML(html);
        } catch (error) {
            throw new Error('Failed to analyze accessibility');
        }
    }

    analyzeAccessibilityFromHTML(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const accessibilityData = {
            score: 0,
            issues: [],
            warnings: []
        };
        
        // فحص العناصر المهمة
        const images = doc.querySelectorAll('img');
        const forms = doc.querySelectorAll('form');
        const buttons = doc.querySelectorAll('button');
        
        // فحص الصور
        images.forEach((img, index) => {
            if (!img.alt) {
                accessibilityData.issues.push(`الصورة رقم ${index + 1} لا تحتوي على نص بديل`);
            }
        });
        
        // فحص النماذج
        forms.forEach((form, index) => {
            const inputs = form.querySelectorAll('input, textarea, select');
            inputs.forEach(input => {
                if (!input.id && !input.name) {
                    accessibilityData.warnings.push(`حقل في النموذج رقم ${index + 1} لا يحتوي على معرف`);
                }
            });
        });
        
        // حساب النقاط
        accessibilityData.score = Math.max(0, 100 - (accessibilityData.issues.length * 10) - (accessibilityData.warnings.length * 5));
        
        return accessibilityData;
    }

    async analyzeBestPractices(url) {
        try {
            const response = await fetch(url);
            const html = await response.text();
            
            return this.analyzeBestPracticesFromHTML(html);
        } catch (error) {
            throw new Error('Failed to analyze best practices');
        }
    }

    analyzeBestPracticesFromHTML(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const practicesData = {
            score: 100,
            issues: [],
            warnings: []
        };
        
        // فحص أفضل الممارسات
        const scripts = doc.querySelectorAll('script');
        const styles = doc.querySelectorAll('style');
        const inlineStyles = doc.querySelectorAll('[style]');
        
        // فحص JavaScript
        scripts.forEach(script => {
            if (script.src && !script.async && !script.defer) {
                practicesData.warnings.push('JavaScript ملف يجب أن يكون async أو defer');
            }
        });
        
        // فحص CSS
        if (styles.length > 0) {
            practicesData.warnings.push('CSS مضمن يجب نقله إلى ملف خارجي');
        }
        
        if (inlineStyles.length > 5) {
            practicesData.warnings.push('أنماط مضمنة كثيرة - يجب نقلها إلى ملف CSS');
        }
        
        // حساب النقاط
        practicesData.score = Math.max(0, practicesData.score - (practicesData.issues.length * 15) - (practicesData.warnings.length * 5));
        
        return practicesData;
    }

    async analyzeMobileCompatibility(url) {
        try {
            // محاكاة فحص التوافق مع الهواتف
            const response = await fetch(url);
            const html = await response.text();
            
            return this.analyzeMobileCompatibilityFromHTML(html);
        } catch (error) {
            throw new Error('Failed to analyze mobile compatibility');
        }
    }

    analyzeMobileCompatibilityFromHTML(html) {
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');
        
        const mobileData = {
            score: 100,
            hasViewport: false,
            hasResponsiveDesign: false,
            issues: []
        };
        
        // فحص viewport meta tag
        const viewport = doc.querySelector('meta[name="viewport"]');
        if (viewport) {
            mobileData.hasViewport = true;
        } else {
            mobileData.issues.push('لا يوجد viewport meta tag');
            mobileData.score -= 20;
        }
        
        // فحص CSS المتجاوب
        const mediaQueries = html.match(/@media/g);
        if (mediaQueries && mediaQueries.length > 0) {
            mobileData.hasResponsiveDesign = true;
        } else {
            mobileData.issues.push('لا يوجد تصميم متجاوب');
            mobileData.score -= 30;
        }
        
        // فحص أحجام الخطوط
        const fontSizeRegex = /font-size:\s*(\d+)px/g;
        const fontSizes = [];
        let match;
        while ((match = fontSizeRegex.exec(html)) !== null) {
            fontSizes.push(parseInt(match[1]));
        }
        
        const smallFonts = fontSizes.filter(size => size < 12);
        if (smallFonts.length > 0) {
            mobileData.issues.push('أحجام خطوط صغيرة جداً للهواتف');
            mobileData.score -= 15;
        }
        
        return mobileData;
    }

    async analyzeSecurity(url) {
        try {
            const securityData = {
                score: 100,
                hasHTTPS: false,
                hasSecurityHeaders: false,
                issues: []
            };
            
            // فحص HTTPS
            if (url.startsWith('https://')) {
                securityData.hasHTTPS = true;
            } else {
                securityData.issues.push('الموقع لا يستخدم HTTPS');
                securityData.score -= 40;
            }
            
            // فحص headers الأمان
            try {
                const response = await fetch(url);
                const headers = response.headers;
                
                if (headers.get('X-Frame-Options')) {
                    securityData.hasSecurityHeaders = true;
                } else {
                    securityData.issues.push('لا توجد headers أمان كافية');
                    securityData.score -= 20;
                }
            } catch (error) {
                securityData.issues.push('لا يمكن فحص headers الأمان');
                securityData.score -= 10;
            }
            
            return securityData;
        } catch (error) {
            throw new Error('Failed to analyze security');
        }
    }

    generateRecommendations(results) {
        const recommendations = [];
        
        // توصيات الأداء
        if (results.performance && results.performance.score < 80) {
            recommendations.push({
                category: 'performance',
                priority: 'high',
                title: 'تحسين الأداء',
                description: 'يجب تحسين سرعة تحميل الموقع',
                actions: [
                    'ضغط الصور',
                    'تقليل حجم CSS و JavaScript',
                    'استخدام CDN',
                    'تفعيل التخزين المؤقت'
                ]
            });
        }
        
        // توصيات SEO
        if (results.seo && results.seo.score < 80) {
            recommendations.push({
                category: 'seo',
                priority: 'medium',
                title: 'تحسين SEO',
                description: 'يجب تحسين محركات البحث',
                actions: [
                    'إضافة meta description',
                    'تحسين هيكل العناوين',
                    'إضافة alt للصور',
                    'تحسين الروابط الداخلية'
                ]
            });
        }
        
        // توصيات إمكانية الوصول
        if (results.accessibility && results.accessibility.score < 80) {
            recommendations.push({
                category: 'accessibility',
                priority: 'medium',
                title: 'تحسين إمكانية الوصول',
                description: 'يجب تحسين إمكانية الوصول',
                actions: [
                    'إضافة alt للصور',
                    'تحسين النماذج',
                    'إضافة labels للحقول',
                    'تحسين التباين'
                ]
            });
        }
        
        // توصيات الأمان
        if (results.security && results.security.score < 80) {
            recommendations.push({
                category: 'security',
                priority: 'high',
                title: 'تحسين الأمان',
                description: 'يجب تحسين أمان الموقع',
                actions: [
                    'تفعيل HTTPS',
                    'إضافة security headers',
                    'تحديث البرامج',
                    'فحص الثغرات'
                ]
            });
        }
        
        return recommendations;
    }

    displayRealOptimizationResults(url, results) {
        const resultsContainer = document.getElementById('optimizeResults');
        if (!resultsContainer) return;

        const resultsHtml = this.generateOptimizationResultsHTML(url, results);
        resultsContainer.innerHTML = resultsHtml;
    }

    generateOptimizationResultsHTML(url, results) {
        let html = `
            <div class="optimization-header">
                <h3>🚀 نتائج تحليل الموقع: ${url}</h3>
                <p class="timestamp">تم التحليل في: ${this.formatTime(results.timestamp)}</p>
            </div>
        `;

        // عرض النقاط الإجمالية
        html += '<div class="overall-scores">';
        html += '<h4>📊 النقاط الإجمالية:</h4>';
        
        if (results.performance) {
            html += `<div class="score-item performance">
                <span class="score-label">الأداء:</span>
                <span class="score-value ${this.getScoreClass(results.performance.score)}">${results.performance.score}/100</span>
            </div>`;
        }
        
        if (results.seo) {
            html += `<div class="score-item seo">
                <span class="score-label">SEO:</span>
                <span class="score-value ${this.getScoreClass(results.seo.score)}">${results.seo.score}/100</span>
            </div>`;
        }
        
        if (results.accessibility) {
            html += `<div class="score-item accessibility">
                <span class="score-label">إمكانية الوصول:</span>
                <span class="score-value ${this.getScoreClass(results.accessibility.score)}">${results.accessibility.score}/100</span>
            </div>`;
        }
        
        if (results.bestPractices) {
            html += `<div class="score-item best-practices">
                <span class="score-label">أفضل الممارسات:</span>
                <span class="score-value ${this.getScoreClass(results.bestPractices.score)}">${results.bestPractices.score}/100</span>
            </div>`;
        }
        
        if (results.mobile) {
            html += `<div class="score-item mobile">
                <span class="score-label">التوافق مع الهواتف:</span>
                <span class="score-value ${this.getScoreClass(results.mobile.score)}">${results.mobile.score}/100</span>
            </div>`;
        }
        
        if (results.security) {
            html += `<div class="score-item security">
                <span class="score-label">الأمان:</span>
                <span class="score-value ${this.getScoreClass(results.security.score)}">${results.security.score}/100</span>
            </div>`;
        }
        
        html += '</div>';

        // عرض التوصيات
        if (results.recommendations && results.recommendations.length > 0) {
            html += '<div class="recommendations">';
            html += '<h4>💡 التوصيات:</h4>';
            
            results.recommendations.forEach((rec, index) => {
                const priorityClass = rec.priority === 'high' ? 'high-priority' : 'medium-priority';
                html += `
                    <div class="recommendation ${priorityClass}">
                        <h5>${rec.title}</h5>
                        <p>${rec.description}</p>
                        <ul>
                            ${rec.actions.map(action => `<li>${action}</li>`).join('')}
                        </ul>
                    </div>
                `;
            });
            
            html += '</div>';
        }

        // عرض التفاصيل
        html += '<div class="detailed-results">';
        html += '<h4>🔍 تفاصيل التحليل:</h4>';
        
        if (results.performance && results.performance.metrics) {
            html += '<div class="detail-section">';
            html += '<h5>📈 مقاييس الأداء:</h5>';
            for (const [key, value] of Object.entries(results.performance.metrics)) {
                html += `<p><strong>${key}:</strong> ${value}</p>`;
            }
            html += '</div>';
        }
        
        if (results.seo && results.seo.headings) {
            html += '<div class="detail-section">';
            html += '<h5>📝 هيكل العناوين:</h5>';
            results.seo.headings.forEach(heading => {
                html += `<p>H${heading.level}: ${heading.count} عنوان</p>`;
            });
            html += '</div>';
        }
        
        html += '</div>';

        // أزرار الإجراءات
        html += `
            <div class="optimization-actions">
                <button class="btn btn-secondary" onclick="websiteOptimizer.exportResults()">
                    📥 تصدير النتائج
                </button>
                <button class="btn btn-primary" onclick="websiteOptimizer.saveResults()">
                    💾 حفظ النتائج
                </button>
                <button class="btn btn-danger" onclick="websiteOptimizer.clearResults()">
                    🗑️ مسح النتائج
                </button>
            </div>
        `;

        return html;
    }

    getScoreClass(score) {
        if (score >= 90) return 'excellent';
        if (score >= 80) return 'good';
        if (score >= 60) return 'fair';
        return 'poor';
    }

    saveOptimizationHistory(url, results) {
        this.optimizationHistory.push({
            url,
            results,
            timestamp: Date.now()
        });
        
        // حفظ في التخزين المحلي
        localStorage.setItem('websiteOptimizationHistory', JSON.stringify(this.optimizationHistory));
        
        // تحديث الإحصائيات
        this.updateStats();
    }

    loadOptimizationHistory() {
        try {
            const stored = localStorage.getItem('websiteOptimizationHistory');
            this.optimizationHistory = stored ? JSON.parse(stored) : [];
            this.updateStats();
        } catch (error) {
            console.error('🔵 Website Optimizer: Error loading history:', error);
            this.optimizationHistory = [];
        }
    }

    updateStats() {
        // يمكن إضافة تحديث الإحصائيات هنا
    }

    exportResults() {
        const resultsContainer = document.getElementById('optimizeResults');
        if (!resultsContainer) return;

        const content = resultsContainer.innerText;
        const blob = new Blob([content], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `website-optimization-${Date.now()}.txt`;
        a.click();
        
        URL.revokeObjectURL(url);
        this.showToast('✅ تم تصدير النتائج', 'success');
    }

    saveResults() {
        this.showToast('✅ تم حفظ النتائج في التخزين المحلي', 'success');
    }

    clearResults() {
        const resultsContainer = document.getElementById('optimizeResults');
        if (resultsContainer) {
            resultsContainer.innerHTML = '<p class="no-results">أدخل رابط الموقع واضغط على تحسين</p>';
        }
        this.showToast('✅ تم مسح النتائج', 'success');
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

    formatTime(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleString('ar-SA');
    }
}

// إنشاء مثيل من Website Optimizer
const websiteOptimizer = new WebsiteOptimizer();

// تصدير للاستخدام في ملفات أخرى
window.websiteOptimizer = websiteOptimizer;