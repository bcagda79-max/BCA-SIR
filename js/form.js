/**
 * Site Inspection Form Handling
 * Manages form validation, image uploads, and data submission
 */

class InspectionFormHandler {
    constructor() {
        this.form = document.getElementById('inspection-form');
        this.submitBtn = document.getElementById('btn-submit');
        this.resetBtn = document.getElementById('btn-reset');
        this.statusDiv = document.getElementById('submit-status');
        
        this.uploadedFiles = {};
        this.isSubmitting = false;

        this.init();
    }

    /**
     * Initialize form handlers
     */
    init() {
        if (!this.form) return;

        // File input listeners
        this.setupFileInputListeners();

        // Form submission
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // Reset button
        if (this.resetBtn) {
            this.resetBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.form.reset();
                this.uploadedFiles = {};
                this.clearPreviews();
            });
        }

        // Set today's date as default
        const dateInput = document.getElementById('inspection-date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.value = today;
        }
    }

    /**
     * Setup file input event listeners
     */
    setupFileInputListeners() {
        const fileInputs = this.form.querySelectorAll('input[type="file"]');
        
        fileInputs.forEach(input => {
            input.addEventListener('change', (e) => this.handleFileSelect(e));
        });
    }

    /**
     * Handle file selection
     */
    handleFileSelect(event) {
        const input = event.target;
        const file = input.files[0];
        const fileNameSpan = document.getElementById(`${input.id}-name`);
        const previewDiv = document.getElementById(`${input.id}-preview`);

        if (!file) return;

        try {
            // Validate file
            validateImageFile(file);

            // Store file
            this.uploadedFiles[input.id] = file;

            // Update file name display
            if (fileNameSpan) {
                fileNameSpan.textContent = file.name;
            }

            // Do not display an inline preview; file will be uploaded on submit
            // If any existing preview element exists, clear it to avoid showing images
            if (previewDiv) {
                previewDiv.innerHTML = '';
            }
        } catch (error) {
            this.showError(error.message);
            input.value = '';
        }
    }

    /**
     * Clear image previews
     */
    clearPreviews() {
        const previews = this.form.querySelectorAll('[id$="-preview"]');
        previews.forEach(preview => {
            preview.innerHTML = '';
        });

        const fileNames = this.form.querySelectorAll('[id$="-name"]');
        fileNames.forEach(nameSpan => {
            nameSpan.textContent = '';
        });
    }

    /**
     * Validate form
     */
    validateForm() {
        const errors = [];

        // Check required fields
        const requiredInputs = this.form.querySelectorAll('[required]');
        requiredInputs.forEach(input => {
            if (input.type === 'file') {
                if (!input.files || input.files.length === 0) {
                    errors.push(`${input.previousElementSibling.textContent} is required.`);
                }
            } else if (!input.value.trim()) {
                errors.push(`${input.previousElementSibling.textContent} is required.`);
            }
        });

        // Validate coordinates
        const latitude = document.getElementById('latitude').value;
        const longitude = document.getElementById('longitude').value;
        
        if (latitude && longitude) {
            if (!validateCoordinates(latitude, longitude)) {
                errors.push(languageManager.t('error-coordinates'));
            }
        }

        if (errors.length > 0) {
            this.showError(errors.join('\n'));
            return false;
        }

        return true;
    }

    /**
     * Handle form submission
     */
    async handleSubmit(event) {
        event.preventDefault();

        if (this.isSubmitting) return;

        if (!this.validateForm()) {
            return;
        }

        try {
            this.isSubmitting = true;
            this.submitBtn.disabled = true;
            this.showLoading('Uploading images and saving data...');

            // Check if Supabase is configured
            if (!isSupabaseConfigured()) {
                this.showError('Supabase is not configured. Please update SUPABASE_URL and SUPABASE_ANON_KEY in config.js');
                return;
            }

            // Upload images
            const imageUrls = await this.uploadImages();

            // Prepare form data
            const formData = {
                filePlotNo: document.getElementById('file-plot-no').value,
                ownerName: document.getElementById('owner-name').value,
                location: document.getElementById('location').value,
                latitude: document.getElementById('latitude').value,
                longitude: document.getElementById('longitude').value,
                inspectingOfficer: document.getElementById('inspecting-officer').value,
                primaryPhotoUrl: imageUrls['primary-photo'],
                siteImage1Url: imageUrls['site-image-1'],
                siteImage2Url: imageUrls['site-image-2'],
                siteImage3Url: imageUrls['site-image-3'],
                siteImage4Url: imageUrls['site-image-4'],
                workDetail1: document.getElementById('work-detail-1').value,
                workDetail2: document.getElementById('work-detail-2').value,
                workDetail3: document.getElementById('work-detail-3').value,
                remark1: document.getElementById('remark-1').value,
                remark2: document.getElementById('remark-2').value,
                remark3: document.getElementById('remark-3').value,
                additionalInfo1: document.getElementById('additional-info-1').value,
                additionalInfo2: document.getElementById('additional-info-2').value,
                additionalInfo3: document.getElementById('additional-info-3').value,
                date: document.getElementById('inspection-date').value,
                officialName: document.getElementById('official-name').value
            };

            // Save to database
            this.showLoading('Saving to database...');
            const result = await Database.saveReport(formData);

            if (result && result.id) {
                this.showSuccess(languageManager.t('success-submit'));
                
                // Store report ID in localStorage for redirect
                localStorage.setItem('lastReportId', result.id);

                // Reset form
                this.form.reset();
                this.uploadedFiles = {};
                this.clearPreviews();

                // Redirect to admin after 2 seconds
                setTimeout(() => {
                    window.location.href = 'admin.html';
                }, 2000);
            } else {
                throw new Error('No ID returned from database');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            this.showError(error.message || languageManager.t('error-submit'));
        } finally {
            this.isSubmitting = false;
            this.submitBtn.disabled = false;
        }
    }

    /**
     * Upload all images to storage
     */
    async uploadImages() {
        const imageUrls = {};
        const imageInputIds = [
            'primary-photo',
            'site-image-1',
            'site-image-2',
            'site-image-3',
            'site-image-4'
        ];

        for (const inputId of imageInputIds) {
            if (this.uploadedFiles[inputId]) {
                try {
                    const file = this.uploadedFiles[inputId];
                    const fileName = `${Date.now()}-${file.name}`;
                    const url = await Storage.uploadImage(file, fileName);
                    imageUrls[inputId] = url;
                } catch (error) {
                    throw new Error(`Failed to upload ${inputId}: ${error.message}`);
                }
            }
        }

        return imageUrls;
    }

    /**
     * Show success message
     */
    showSuccess(message) {
        this.statusDiv.textContent = message;
        this.statusDiv.className = 'submit-status success';
        this.statusDiv.style.display = 'block';
    }

    /**
     * Show error message
     */
    showError(message) {
        this.statusDiv.textContent = message;
        this.statusDiv.className = 'submit-status error';
        this.statusDiv.style.display = 'block';
    }

    /**
     * Show loading message
     */
    showLoading(message) {
        this.statusDiv.textContent = message;
        this.statusDiv.className = 'submit-status';
        this.statusDiv.style.display = 'block';
    }
}

// Initialize form handler when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new InspectionFormHandler();
});
