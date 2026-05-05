/**
 * Report Preview and PDF Generation
 * Displays report in official document format and generates PDF
 */

class ReportPreview {
    constructor() {
        this.previewDoc = document.getElementById('preview-document');
        this.pdfBtn = document.getElementById('btn-pdf');
        this.printBtn = document.getElementById('btn-print');
        this.backBtn = document.getElementById('btn-back');
        
        this.reportData = null;
        this.reportId = this.getReportIdFromUrl();

        this.init();
    }

    /**
     * Initialize preview
     */
    async init() {
        try {
            if (!isSupabaseConfigured()) {
                this.previewDoc.innerHTML = '<div class="loading">Supabase is not configured. Please update credentials in config.js</div>';
                return;
            }

            if (!this.reportId) {
                this.previewDoc.innerHTML = '<div class="loading">No report ID provided.</div>';
                return;
            }

            // Load report
            await this.loadReport();

            // Setup event listeners
            this.setupEventListeners();

            // Render preview
            this.renderPreview();
        } catch (error) {
            console.error('Error loading preview:', error);
            this.previewDoc.innerHTML = `<div class="loading">Error loading report: ${error.message}</div>`;
        }
    }

    /**
     * Get report ID from URL query parameter
     */
    getReportIdFromUrl() {
        const params = new URLSearchParams(window.location.search);
        return params.get('id');
    }

    /**
     * Load report from database
     */
    async loadReport() {
        this.previewDoc.innerHTML = '<div class="loading">Loading report...</div>';
        
        this.reportData = await Database.getReportById(this.reportId);
        
        if (!this.reportData) {
            throw new Error('Report not found');
        }
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        if (this.pdfBtn) {
            this.pdfBtn.addEventListener('click', () => this.generatePDF());
        }

        if (this.printBtn) {
            this.printBtn.addEventListener('click', () => window.print());
        }

        if (this.backBtn) {
            this.backBtn.addEventListener('click', () => {
                window.location.href = 'admin.html';
            });
        }
    }

    /**
     * Render preview
     */
    renderPreview() {
        const data = this.reportData;
        const html = `
            <div class="a4-page">
                <div class="document-header official-header">
                    <div class="document-heading-row official-heading-row">
                        <img class="document-logo" src="assets/gda_logo_p.png" alt="GDA Logo" crossorigin="anonymous">
                        <h1 class="document-title">BCA VIOLATION REPORT</h1>
                    </div>
                    <div class="document-subtitle official-subtitle">Galiyat Development Authority Abbottabad</div>
                    <div class="document-meta-row">
                        <span><strong>File / Plot No:</strong> ${data.file_plot_no || '-'}</span>
                        <span><strong>Date:</strong> ${formatDate(data.date || data.created_at)}</span>
                    </div>
                </div>

                <!-- General Information -->
                <div class="document-section">
                    <h2 class="document-section-title">I. General Information</h2>
                    <div class="general-layout">
                        <div class="general-list">
                            <div class="general-item"><span class="general-label">File / Plot No:</span><span class="general-value">${data.file_plot_no || '-'}</span></div>
                            <div class="general-item"><span class="general-label">Owner Name / Tenant / Leaseholder:</span><span class="general-value">${data.owner_name || '-'}</span></div>
                            <div class="general-item"><span class="general-label">Location:</span><span class="general-value">${data.location || '-'}</span></div>
                            <div class="general-item"><span class="general-label">Coordinates:</span><span class="general-value">${data.latitude || '-'} / ${data.longitude || '-'}</span></div>
                            <div class="general-item"><span class="general-label">Inspecting Officer:</span><span class="general-value">${data.inspecting_officer || '-'}</span></div>
                        </div>
                        <div class="primary-photo-panel">
                            <div class="primary-photo-title">Place Official Primary Photo Here with time stamped</div>
                            <div class="image-box primary-photo-box">
                                ${data.primary_photo_url ? 
                                        `<img src="${data.primary_photo_url}" alt="Primary Photo" crossorigin="anonymous">` :
                                    '<span style="color: #94a3b8; font-size: 12px;">No image</span>'
                                }
                            </div>
                        </div>
                    </div>

                <!-- Visual Documentation -->
                <div class="document-section">
                    <h2 class="document-section-title">II. Visual Documentation</h2>
                    <div class="section-note">Site Pictures</div>
                    <div class="images-grid photos-four-up">
                        <div>
                            <div class="image-box">
                                ${data.site_image_1_url ? 
                                    `<img src="${data.site_image_1_url}" alt="Site Image 1" crossorigin="anonymous">` :
                                    '<span style="color: #94a3b8; font-size: 12px;">No image</span>'
                                }
                            </div>
                            <div class="image-label">Site Image 1</div>
                        </div>
                        <div>
                            <div class="image-box">
                                ${data.site_image_2_url ? 
                                    `<img src="${data.site_image_2_url}" alt="Site Image 2" crossorigin="anonymous">` :
                                    '<span style="color: #94a3b8; font-size: 12px;">No image</span>'
                                }
                            </div>
                            <div class="image-label">Site Image 2</div>
                        </div>
                        <div>
                            <div class="image-box">
                                ${data.site_image_3_url ? 
                                    `<img src="${data.site_image_3_url}" alt="Site Image 3" crossorigin="anonymous">` :
                                    '<span style="color: #94a3b8; font-size: 12px;">No image</span>'
                                }
                            </div>
                            <div class="image-label">Site Image 3</div>
                        </div>
                        <div>
                            <div class="image-box">
                                ${data.site_image_4_url ? 
                                    `<img src="${data.site_image_4_url}" alt="Site Image 4" crossorigin="anonymous">` :
                                    '<span style="color: #94a3b8; font-size: 12px;">No image</span>'
                                }
                            </div>
                            <div class="image-label">Site Image 4</div>
                        </div>
                    </div>
                </div>

                <!-- Detail of Work -->
                <div class="document-section">
                    <h2 class="document-section-title">${languageManager.t('detail-of-work')}</h2>
                    <div class="document-field">
                        <div class="document-label">Work Detail 1</div>
                        <div class="document-value" style="min-height: auto; white-space: pre-wrap;">${data.work_detail_1 || '-'}</div>
                    </div>
                    <div class="document-field">
                        <div class="document-label">Work Detail 2</div>
                        <div class="document-value" style="min-height: auto; white-space: pre-wrap;">${data.work_detail_2 || '-'}</div>
                    </div>
                    <div class="document-field">
                        <div class="document-label">Work Detail 3</div>
                        <div class="document-value" style="min-height: auto; white-space: pre-wrap;">${data.work_detail_3 || '-'}</div>
                    </div>
                </div>

                <!-- Remarks / Violations -->
                <div class="document-section">
                    <h2 class="document-section-title">${languageManager.t('remarks-violations')}</h2>
                    <div class="document-field">
                        <div class="document-label">Remark 1</div>
                        <div class="document-value" style="min-height: auto; white-space: pre-wrap;">${data.remark_1 || '-'}</div>
                    </div>
                    <div class="document-field">
                        <div class="document-label">Remark 2</div>
                        <div class="document-value" style="min-height: auto; white-space: pre-wrap;">${data.remark_2 || '-'}</div>
                    </div>
                    <div class="document-field">
                        <div class="document-label">Remark 3</div>
                        <div class="document-value" style="min-height: auto; white-space: pre-wrap;">${data.remark_3 || '-'}</div>
                    </div>
                </div>

                <!-- Additional Information -->
                <div class="document-section">
                    <h2 class="document-section-title">${languageManager.t('additional-info')}</h2>
                    <div class="document-field">
                        <div class="document-label">Additional Information 1</div>
                        <div class="document-value" style="min-height: auto; white-space: pre-wrap;">${data.additional_info_1 || '-'}</div>
                    </div>
                    <div class="document-field">
                        <div class="document-label">Additional Information 2</div>
                        <div class="document-value" style="min-height: auto; white-space: pre-wrap;">${data.additional_info_2 || '-'}</div>
                    </div>
                    <div class="document-field">
                        <div class="document-label">Additional Information 3</div>
                        <div class="document-value" style="min-height: auto; white-space: pre-wrap;">${data.additional_info_3 || '-'}</div>
                    </div>
                </div>

                <!-- Final Details -->
                <div class="document-section">
                    <h2 class="document-section-title">VI. Final Details</h2>
                    <div class="document-grid final-grid">
                        <div class="document-field">
                            <div class="document-label">Name of Official</div>
                            <div class="document-value">${data.official_name || '-'}</div>
                        </div>
                        <div class="document-field">
                            <div class="document-label">Date</div>
                            <div class="document-value">${formatDate(data.date) || '-'}</div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.previewDoc.innerHTML = html;
        this.preparePdfImages();
    }

    async preparePdfImages() {
        const images = Array.from(this.previewDoc.querySelectorAll('img'));
        await Promise.all(images.map(img => {
            if (img.complete) return Promise.resolve();
            return new Promise(resolve => {
                img.onload = () => resolve();
                img.onerror = () => resolve();
            });
        }));
    }

    /**
     * Generate PDF
     */
    async generatePDF() {
        try {
            const element = document.querySelector('.a4-page');
            await this.preparePdfImages();
            const opt = {
                margin: [8, 8, 8, 8],
                filename: `Inspection_Report_${this.reportData.file_plot_no || 'Unknown'}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' },
                jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
            };

            // Use html2pdf to generate PDF
            await html2pdf().set(opt).from(element).save();
        } catch (error) {
            console.error('Error generating PDF:', error);
            alert('Error generating PDF: ' + error.message);
        }
    }
}

// Initialize preview when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new ReportPreview();
});
