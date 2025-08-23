class DocumentsManager {
    constructor() {
        this.documents = [];
        this.categories = [
            'الهوية والوثائق الرسمية',
            'الرخص التجارية',
            'المستندات المالية',
            'العقود والاتفاقيات',
            'الصور والوسائط',
            'الوثائق القانونية',
            'الشهادات والجوائز',
            'التقارير والإحصائيات'
        ];
        this.supportedFormats = ['PDF', 'DOC', 'DOCX', 'JPG', 'JPEG', 'PNG', 'TXT', 'XLS', 'XLSX'];
        this.maxFileSize = 10 * 1024 * 1024; // 10 MB
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadDocuments();
        this.updateDocumentsDisplay();
        this.setupDragAndDrop();
    }

    setupEventListeners() {
        const uploadBtn = document.getElementById('uploadDocument');
        const categorySelect = document.getElementById('documentCategory');
        const searchInput = document.getElementById('documentSearch');
        const sortSelect = document.getElementById('documentSort');

        if (uploadBtn) {
            uploadBtn.addEventListener('click', () => this.openFileUpload());
        }

        if (categorySelect) {
            categorySelect.addEventListener('change', () => this.filterDocuments());
        }

        if (searchInput) {
            searchInput.addEventListener('input', () => this.searchDocuments());
        }

        if (sortSelect) {
            sortSelect.addEventListener('change', () => this.sortDocuments());
        }

        // إعداد event listeners للوثائق
        this.setupDocumentEventListeners();
    }

    setupDocumentEventListeners() {
        // سيتم إضافة event listeners ديناميكياً عند إنشاء الوثائق
    }

    setupDragAndDrop() {
        const dropZone = document.querySelector('.drop-zone');
        if (!dropZone) return;

        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('drag-over');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('drag-over');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('drag-over');
            
            const files = Array.from(e.dataTransfer.files);
            this.processFiles(files);
        });
    }

    openFileUpload() {
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.multiple = true;
        fileInput.accept = this.supportedFormats.map(format => `.${format.toLowerCase()}`).join(',');
        
        fileInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            this.processFiles(files);
        });
        
        fileInput.click();
    }

    async processFiles(files) {
        try {
            this.showLoading(true);
            this.showToast('📁 جاري معالجة الملفات...', 'info');
            
            for (const file of files) {
                await this.processFile(file);
            }
            
            this.showToast(`✅ تم معالجة ${files.length} ملف بنجاح`, 'success');
            this.updateDocumentsDisplay();
            this.saveDocuments();
            
        } catch (error) {
            console.error('🔵 Documents: Error processing files:', error);
            this.showToast('❌ حدث خطأ أثناء معالجة الملفات', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async processFile(file) {
        // التحقق من نوع الملف
        if (!this.isFileTypeSupported(file)) {
            throw new Error(`نوع الملف ${file.type} غير مدعوم`);
        }

        // التحقق من حجم الملف
        if (file.size > this.maxFileSize) {
            throw new Error(`حجم الملف ${this.formatFileSize(file.size)} يتجاوز الحد المسموح (10 MB)`);
        }

        // إنشاء وثيقة جديدة
        const document = await this.createDocument(file);
        this.documents.push(document);
    }

    isFileTypeSupported(file) {
        const extension = file.name.split('.').pop().toUpperCase();
        return this.supportedFormats.includes(extension);
    }

    async createDocument(file) {
        const document = {
            id: this.generateId(),
            name: file.name,
            originalName: file.name,
            size: file.size,
            type: file.type,
            extension: file.name.split('.').pop().toUpperCase(),
            category: this.getDefaultCategory(file),
            uploadDate: Date.now(),
            lastModified: file.lastModified,
            tags: this.generateTags(file),
            description: '',
            status: 'active',
            isPublic: false,
            downloadCount: 0,
            viewCount: 0,
            metadata: await this.extractMetadata(file),
            thumbnail: await this.generateThumbnail(file),
            checksum: await this.calculateChecksum(file)
        };

        return document;
    }

    getDefaultCategory(file) {
        const extension = file.name.split('.').pop().toUpperCase();
        
        if (['JPG', 'JPEG', 'PNG', 'GIF', 'BMP'].includes(extension)) {
            return 'الصور والوسائط';
        } else if (['PDF'].includes(extension)) {
            return 'الوثائق القانونية';
        } else if (['DOC', 'DOCX'].includes(extension)) {
            return 'العقود والاتفاقيات';
        } else if (['XLS', 'XLSX'].includes(extension)) {
            return 'المستندات المالية';
        } else if (['TXT'].includes(extension)) {
            return 'التقارير والإحصائيات';
        }
        
        return 'الوثائق القانونية';
    }

    generateTags(file) {
        const tags = [];
        const name = file.name.toLowerCase();
        
        // إضافة tags بناءً على اسم الملف
        if (name.includes('هوية') || name.includes('id')) {
            tags.push('هوية', 'وثيقة رسمية');
        }
        if (name.includes('رخصة') || name.includes('license')) {
            tags.push('رخصة', 'تجارية');
        }
        if (name.includes('عقد') || name.includes('contract')) {
            tags.push('عقد', 'اتفاقية');
        }
        if (name.includes('صورة') || name.includes('image')) {
            tags.push('صورة', 'وسائط');
        }
        if (name.includes('تقرير') || name.includes('report')) {
            tags.push('تقرير', 'إحصائيات');
        }
        
        return tags;
    }

    async extractMetadata(file) {
        const metadata = {
            fileName: file.name,
            fileSize: file.size,
            fileType: file.type,
            lastModified: file.lastModified,
            created: file.lastModified
        };

        // إضافة metadata إضافية حسب نوع الملف
        if (file.type.startsWith('image/')) {
            metadata.dimensions = await this.getImageDimensions(file);
        } else if (file.type.includes('pdf')) {
            metadata.pageCount = await this.getPDFPageCount(file);
        }

        return metadata;
    }

    async getImageDimensions(file) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                resolve({
                    width: img.width,
                    height: img.height,
                    aspectRatio: (img.width / img.height).toFixed(2)
                });
            };
            img.src = URL.createObjectURL(file);
        });
    }

    async getPDFPageCount(file) {
        // محاكاة عدد الصفحات
        return Math.floor(Math.random() * 50) + 1;
    }

    async generateThumbnail(file) {
        if (file.type.startsWith('image/')) {
            return URL.createObjectURL(file);
        } else {
            // إنشاء thumbnail للوثائق
            return this.getDocumentIcon(file.type);
        }
    }

    getDocumentIcon(mimeType) {
        const icons = {
            'application/pdf': '📄',
            'application/msword': '📝',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '📝',
            'application/vnd.ms-excel': '📊',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': '📊',
            'text/plain': '📄',
            'image/jpeg': '🖼️',
            'image/png': '🖼️',
            'image/gif': '🖼️'
        };
        
        return icons[mimeType] || '📄';
    }

    async calculateChecksum(file) {
        // محاكاة حساب checksum
        return 'checksum_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    updateDocumentsDisplay() {
        const documentsContainer = document.querySelector('#documents .documents-grid');
        if (!documentsContainer) return;

        const documentsHtml = this.generateDocumentsHTML();
        documentsContainer.innerHTML = documentsHtml;
        
        // إعادة إعداد event listeners
        this.setupDocumentEventListeners();
        
        // تحديث الإحصائيات
        this.updateDocumentsStats();
    }

    generateDocumentsHTML() {
        if (this.documents.length === 0) {
            return `
                <div class="no-documents">
                    <div class="no-documents-icon">📁</div>
                    <h3>لا توجد وثائق</h3>
                    <p>قم برفع وثيقة جديدة لتبدأ</p>
                    <button class="btn btn-primary" onclick="documentsManager.openFileUpload()">
                        رفع وثيقة
                    </button>
                </div>
            `;
        }

        let html = '';
        
        this.documents.forEach((doc, index) => {
            html += `
                <div class="document-card" data-document-id="${doc.id}">
                    <div class="document-header">
                        <div class="document-icon">${this.getDocumentIcon(doc.type)}</div>
                        <div class="document-actions">
                            <button class="btn-icon" onclick="documentsManager.viewDocument('${doc.id}')" title="عرض">
                                👁️
                            </button>
                            <button class="btn-icon" onclick="documentsManager.downloadDocument('${doc.id}')" title="تحميل">
                                ⬇️
                            </button>
                            <button class="btn-icon" onclick="documentsManager.editDocument('${doc.id}')" title="تعديل">
                                ✏️
                            </button>
                            <button class="btn-icon" onclick="documentsManager.deleteDocument('${doc.id}')" title="حذف">
                                🗑️
                            </button>
                        </div>
                    </div>
                    <div class="document-content">
                        <h4 class="document-name">${doc.name}</h4>
                        <p class="document-category">${doc.category}</p>
                        <p class="document-size">${this.formatFileSize(doc.size)}</p>
                        <p class="document-date">${this.formatDate(doc.uploadDate)}</p>
                        <div class="document-tags">
                            ${doc.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                    </div>
                    <div class="document-footer">
                        <div class="document-stats">
                            <span title="عدد المشاهدات">👁️ ${doc.viewCount}</span>
                            <span title="عدد التحميلات">⬇️ ${doc.downloadCount}</span>
                        </div>
                        <div class="document-status ${doc.status}">
                            ${this.getStatusIcon(doc.status)}
                        </div>
                    </div>
                </div>
            `;
        });

        return html;
    }

    getStatusIcon(status) {
        const icons = {
            'active': '✅',
            'archived': '📦',
            'deleted': '🗑️',
            'pending': '⏳',
            'approved': '✅',
            'rejected': '❌'
        };
        return icons[status] || '❓';
    }

    setupDocumentEventListeners() {
        const documentCards = document.querySelectorAll('.document-card');
        
        documentCards.forEach(card => {
            const documentId = card.dataset.documentId;
            
            // إضافة event listeners للتفاعل
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.btn-icon')) {
                    this.viewDocument(documentId);
                }
            });
            
            // إضافة hover effects
            card.addEventListener('mouseenter', () => {
                card.classList.add('hover');
            });
            
            card.addEventListener('mouseleave', () => {
                card.classList.remove('hover');
            });
        });
    }

    viewDocument(documentId) {
        const document = this.documents.find(doc => doc.id === documentId);
        if (!document) return;

        // زيادة عدد المشاهدات
        document.viewCount++;
        this.saveDocuments();
        this.updateDocumentsDisplay();

        // عرض تفاصيل الوثيقة
        this.showDocumentDetails(document);
    }

    downloadDocument(documentId) {
        const document = this.documents.find(doc => doc.id === documentId);
        if (!document) return;

        // زيادة عدد التحميلات
        document.downloadCount++;
        this.saveDocuments();
        this.updateDocumentsDisplay();

        // محاكاة التحميل
        this.showToast('⬇️ جاري تحميل الوثيقة...', 'info');
        
        setTimeout(() => {
            this.showToast('✅ تم تحميل الوثيقة بنجاح', 'success');
        }, 2000);
    }

    editDocument(documentId) {
        const document = this.documents.find(doc => doc.id === documentId);
        if (!document) return;

        // فتح نموذج التعديل
        this.openEditForm(document);
    }

    deleteDocument(documentId) {
        const document = this.documents.find(doc => doc.id === documentId);
        if (!document) return;

        // تأكيد الحذف
        if (confirm(`هل أنت متأكد من حذف الوثيقة "${document.name}"؟`)) {
            this.documents = this.documents.filter(doc => doc.id !== documentId);
            this.saveDocuments();
            this.updateDocumentsDisplay();
            this.showToast('🗑️ تم حذف الوثيقة بنجاح', 'success');
        }
    }

    showDocumentDetails(document) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>تفاصيل الوثيقة</h3>
                    <button class="close-btn" onclick="this.closest('.modal').remove()">×</button>
                </div>
                <div class="modal-body">
                    <div class="document-details">
                        <div class="detail-row">
                            <strong>اسم الملف:</strong>
                            <span>${document.name}</span>
                        </div>
                        <div class="detail-row">
                            <strong>النوع:</strong>
                            <span>${document.type}</span>
                        </div>
                        <div class="detail-row">
                            <strong>الحجم:</strong>
                            <span>${this.formatFileSize(document.size)}</span>
                        </div>
                        <div class="detail-row">
                            <strong>الفئة:</strong>
                            <span>${document.category}</span>
                        </div>
                        <div class="detail-row">
                            <strong>تاريخ الرفع:</strong>
                            <span>${this.formatDate(document.uploadDate)}</span>
                        </div>
                        <div class="detail-row">
                            <strong>آخر تعديل:</strong>
                            <span>${this.formatDate(document.lastModified)}</span>
                        </div>
                        <div class="detail-row">
                            <strong>العلامات:</strong>
                            <span>${document.tags.join(', ')}</span>
                        </div>
                        <div class="detail-row">
                            <strong>عدد المشاهدات:</strong>
                            <span>${document.viewCount}</span>
                        </div>
                        <div class="detail-row">
                            <strong>عدد التحميلات:</strong>
                            <span>${document.downloadCount}</span>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="this.closest('.modal').remove()">إغلاق</button>
                    <button class="btn btn-primary" onclick="documentsManager.downloadDocument('${document.id}')">تحميل</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    openEditForm(document) {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>تعديل الوثيقة</h3>
                    <button class="close-btn" onclick="this.closest('.modal').remove()">×</button>
                </div>
                <div class="modal-body">
                    <form class="edit-form">
                        <div class="form-group">
                            <label>اسم الوثيقة:</label>
                            <input type="text" value="${document.name}" id="editName">
                        </div>
                        <div class="form-group">
                            <label>الفئة:</label>
                            <select id="editCategory">
                                ${this.categories.map(cat => 
                                    `<option value="${cat}" ${cat === document.category ? 'selected' : ''}>${cat}</option>`
                                ).join('')}
                            </select>
                        </div>
                        <div class="form-group">
                            <label>الوصف:</label>
                            <textarea id="editDescription">${document.description}</textarea>
                        </div>
                        <div class="form-group">
                            <label>العلامات:</label>
                            <input type="text" value="${document.tags.join(', ')}" id="editTags" placeholder="افصل العلامات بفواصل">
                        </div>
                        <div class="form-group">
                            <label>الحالة:</label>
                            <select id="editStatus">
                                <option value="active" ${document.status === 'active' ? 'selected' : ''}>نشط</option>
                                <option value="archived" ${document.status === 'archived' ? 'selected' : ''}>مؤرشف</option>
                                <option value="pending" ${document.status === 'pending' ? 'selected' : ''}>في الانتظار</option>
                            </select>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="this.closest('.modal').remove()">إلغاء</button>
                    <button class="btn btn-primary" onclick="documentsManager.saveDocumentEdit('${document.id}')">حفظ التغييرات</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    saveDocumentEdit(documentId) {
        const document = this.documents.find(doc => doc.id === documentId);
        if (!document) return;

        // الحصول على القيم المحدثة
        const name = document.getElementById('editName').value;
        const category = document.getElementById('editCategory').value;
        const description = document.getElementById('editDescription').value;
        const tags = document.getElementById('editTags').value.split(',').map(tag => tag.trim()).filter(tag => tag);
        const status = document.getElementById('editStatus').value;

        // تحديث الوثيقة
        document.name = name;
        document.category = category;
        document.description = description;
        document.tags = tags;
        document.status = status;
        document.lastModified = Date.now();

        // حفظ التغييرات
        this.saveDocuments();
        this.updateDocumentsDisplay();
        
        // إغلاق النموذج
        document.querySelector('.modal').remove();
        
        this.showToast('✅ تم تحديث الوثيقة بنجاح', 'success');
    }

    filterDocuments() {
        const categorySelect = document.getElementById('documentCategory');
        if (!categorySelect) return;

        const selectedCategory = categorySelect.value;
        
        if (selectedCategory === 'all') {
            this.updateDocumentsDisplay();
        } else {
            const filteredDocuments = this.documents.filter(doc => doc.category === selectedCategory);
            this.updateDocumentsDisplay(filteredDocuments);
        }
    }

    searchDocuments() {
        const searchInput = document.getElementById('documentSearch');
        if (!searchInput) return;

        const searchTerm = searchInput.value.toLowerCase();
        
        if (searchTerm === '') {
            this.updateDocumentsDisplay();
        } else {
            const searchResults = this.documents.filter(doc => 
                doc.name.toLowerCase().includes(searchTerm) ||
                doc.category.toLowerCase().includes(searchTerm) ||
                doc.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
                doc.description.toLowerCase().includes(searchTerm)
            );
            this.updateDocumentsDisplay(searchResults);
        }
    }

    sortDocuments() {
        const sortSelect = document.getElementById('documentSort');
        if (!sortSelect) return;

        const sortBy = sortSelect.value;
        let sortedDocuments = [...this.documents];

        switch (sortBy) {
            case 'name':
                sortedDocuments.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'date':
                sortedDocuments.sort((a, b) => b.uploadDate - a.uploadDate);
                break;
            case 'size':
                sortedDocuments.sort((a, b) => b.size - a.size);
                break;
            case 'category':
                sortedDocuments.sort((a, b) => a.category.localeCompare(b.category));
                break;
            case 'views':
                sortedDocuments.sort((a, b) => b.viewCount - a.viewCount);
                break;
            case 'downloads':
                sortedDocuments.sort((a, b) => b.downloadCount - a.downloadCount);
                break;
        }

        this.updateDocumentsDisplay(sortedDocuments);
    }

    updateDocumentsDisplay(documentsToShow = null) {
        const documentsContainer = document.querySelector('#documents .documents-grid');
        if (!documentsContainer) return;

        const documentsToDisplay = documentsToShow || this.documents;
        const documentsHtml = this.generateDocumentsHTML(documentsToDisplay);
        documentsContainer.innerHTML = documentsHtml;
        
        // إعادة إعداد event listeners
        this.setupDocumentEventListeners();
        
        // تحديث الإحصائيات
        this.updateDocumentsStats();
    }

    generateDocumentsHTML(documents = null) {
        const docs = documents || this.documents;
        
        if (docs.length === 0) {
            return `
                <div class="no-documents">
                    <div class="no-documents-icon">📁</div>
                    <h3>لا توجد وثائق</h3>
                    <p>قم برفع وثيقة جديدة لتبدأ</p>
                    <button class="btn btn-primary" onclick="documentsManager.openFileUpload()">
                        رفع وثيقة
                    </button>
                </div>
            `;
        }

        let html = '';
        
        docs.forEach((doc, index) => {
            html += `
                <div class="document-card" data-document-id="${doc.id}">
                    <div class="document-header">
                        <div class="document-icon">${this.getDocumentIcon(doc.type)}</div>
                        <div class="document-actions">
                            <button class="btn-icon" onclick="documentsManager.viewDocument('${doc.id}')" title="عرض">
                                👁️
                            </button>
                            <button class="btn-icon" onclick="documentsManager.downloadDocument('${doc.id}')" title="تحميل">
                                ⬇️
                            </button>
                            <button class="btn-icon" onclick="documentsManager.editDocument('${doc.id}')" title="تعديل">
                                ✏️
                            </button>
                            <button class="btn-icon" onclick="documentsManager.deleteDocument('${doc.id}')" title="حذف">
                                🗑️
                            </button>
                        </div>
                    </div>
                    <div class="document-content">
                        <h4 class="document-name">${doc.name}</h4>
                        <p class="document-category">${doc.category}</p>
                        <p class="document-size">${this.formatFileSize(doc.size)}</p>
                        <p class="document-date">${this.formatDate(doc.uploadDate)}</p>
                        <div class="document-tags">
                            ${doc.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                    </div>
                    <div class="document-footer">
                        <div class="document-stats">
                            <span title="عدد المشاهدات">👁️ ${doc.viewCount}</span>
                            <span title="عدد التحميلات">⬇️ ${doc.downloadCount}</span>
                        </div>
                        <div class="document-status ${doc.status}">
                            ${this.getStatusIcon(doc.status)}
                        </div>
                    </div>
                </div>
            `;
        });

        return html;
    }

    updateDocumentsStats() {
        const totalDocuments = this.documents.length;
        const totalSize = this.documents.reduce((sum, doc) => sum + doc.size, 0);
        const totalViews = this.documents.reduce((sum, doc) => sum + doc.viewCount, 0);
        const totalDownloads = this.documents.reduce((sum, doc) => sum + doc.downloadCount, 0);

        // تحديث الإحصائيات في الواجهة
        const statsContainer = document.querySelector('#documents .documents-stats');
        if (statsContainer) {
            statsContainer.innerHTML = `
                <div class="stat-item">
                    <span class="stat-icon">📁</span>
                    <span class="stat-value">${totalDocuments}</span>
                    <span class="stat-label">إجمالي الوثائق</span>
                </div>
                <div class="stat-item">
                    <span class="stat-icon">💾</span>
                    <span class="stat-value">${this.formatFileSize(totalSize)}</span>
                    <span class="stat-label">إجمالي الحجم</span>
                </div>
                <div class="stat-item">
                    <span class="stat-icon">👁️</span>
                    <span class="stat-value">${totalViews}</span>
                    <span class="stat-label">إجمالي المشاهدات</span>
                </div>
                <div class="stat-item">
                    <span class="stat-icon">⬇️</span>
                    <span class="stat-value">${totalDownloads}</span>
                    <span class="stat-label">إجمالي التحميلات</span>
                </div>
            `;
        }
    }

    saveDocuments() {
        try {
            localStorage.setItem('documents', JSON.stringify(this.documents));
        } catch (error) {
            console.error('🔵 Documents: Error saving documents:', error);
        }
    }

    loadDocuments() {
        try {
            const stored = localStorage.getItem('documents');
            this.documents = stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('🔵 Documents: Error loading documents:', error);
            this.documents = [];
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

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    formatDate(timestamp) {
        const date = new Date(timestamp);
        return date.toLocaleDateString('ar-SA');
    }

    generateId() {
        return 'doc_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }
}

// إنشاء مثيل من Documents Manager
const documentsManager = new DocumentsManager();

// تصدير للاستخدام في ملفات أخرى
window.documentsManager = documentsManager;