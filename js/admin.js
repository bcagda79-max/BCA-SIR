/**
 * Admin Dashboard
 * Displays, filters, and manages inspection reports
 */

class AdminDashboard {
    constructor() {
        this.container = document.getElementById('reports-container');
        this.filterSort = document.getElementById('filter-sort');
        this.searchInput = document.getElementById('search-reports');
        this.refreshBtn = document.getElementById('btn-refresh');
        this.newReportBtn = document.getElementById('btn-new-report');
        this.logoutBtn = document.getElementById('btn-logout');
        this.statusDiv = document.getElementById('admin-status');

        this.allReports = [];
        this.filteredReports = [];
        this.isAuthenticated = false;

        this.init();
    }

    /**
     * Initialize admin dashboard
     */
    async init() {
        try {
            // Check authentication
            if (!await this.checkAuthentication()) {
                redirectToAdminLogin('admin.html');
                return;
            }

            // Check if Supabase is configured
            if (!isSupabaseConfigured()) {
                this.showError('Supabase is not configured. Please update credentials in config.js');
                return;
            }

            // Load reports
            await this.loadReports();

            // Setup event listeners
            this.setupEventListeners();

            // Show initial data
            this.renderReports(this.allReports);
        } catch (error) {
            console.error('Error initializing admin:', error);
            this.showError('Failed to load reports. Please try again.');
        }
    }

    /**
     * Check if user is authenticated
     */
    async checkAuthentication() {
        if (await validateAdminSession()) {
            this.isAuthenticated = true;
            return true;
        }
        return false;
    }

    /**
     * Setup event listeners
     */
    setupEventListeners() {
        if (this.filterSort) {
            this.filterSort.addEventListener('change', () => this.applyFilters());
        }

        if (this.searchInput) {
            this.searchInput.addEventListener('input', () => this.applyFilters());
        }

        if (this.refreshBtn) {
            this.refreshBtn.addEventListener('click', () => this.loadReports());
        }

        if (this.newReportBtn) {
            this.newReportBtn.addEventListener('click', () => {
                window.location.href = getPreferredFormRoute();
            });
        }

        if (this.logoutBtn) {
            this.logoutBtn.addEventListener('click', () => {
                clearAdminAuthenticated();
                redirectToAdminHome();
            });
        }
    }

    /**
     * Load reports from database
     */
    async loadReports() {
        try {
            this.container.innerHTML = '<div class="loading">Loading reports...</div>';
            
            this.allReports = await Database.getAllReports();
            this.filteredReports = [...this.allReports];

            if (this.allReports.length === 0) {
                this.container.innerHTML = '<div class="loading">No reports found. Create a new inspection report to get started.</div>';
                return;
            }

            this.renderReports(this.allReports);
        } catch (error) {
            console.error('Error loading reports:', error);
            this.showError('Failed to load reports');
        }
    }

    /**
     * Apply filters to reports
     */
    applyFilters() {
        let filtered = [...this.allReports];

        // Sort by date
        if (this.filterSort && this.filterSort.value === 'latest') {
            filtered.sort((a, b) => new Date(b.date || b.created_at) - new Date(a.date || a.created_at));
        } else if (this.filterSort && this.filterSort.value === 'oldest') {
            filtered.sort((a, b) => new Date(a.date || a.created_at) - new Date(b.date || b.created_at));
        }

        // Filter by search
        if (this.searchInput && this.searchInput.value.trim()) {
            const query = this.searchInput.value.toLowerCase();
            filtered = filtered.filter(report =>
                (report.file_plot_no && report.file_plot_no.toLowerCase().includes(query)) ||
                (report.owner_name && report.owner_name.toLowerCase().includes(query))
            );
        }

        this.filteredReports = filtered;
        this.renderReports(this.filteredReports);
    }

    /**
     * Render reports to DOM
     */
    renderReports(reports) {
        if (reports.length === 0) {
            this.container.innerHTML = '<div class="loading">No reports match your filters.</div>';
            return;
        }

        this.container.innerHTML = '';

        reports.forEach(report => {
            const card = this.createReportCard(report);
            this.container.appendChild(card);
        });
    }

    /**
     * Create report card element
     */
    createReportCard(report) {
        const card = document.createElement('div');
        card.className = 'report-card';

        const reportInfo = document.createElement('div');
        reportInfo.className = 'report-info';

        // File No
        const fileField = document.createElement('div');
        fileField.className = 'report-field';
        fileField.innerHTML = `
            <span class="report-label">File No</span>
            <span class="report-value">${report.file_plot_no || '-'}</span>
        `;
        reportInfo.appendChild(fileField);

                // Owner Name
        const ownerField = document.createElement('div');
        ownerField.className = 'report-field';
        ownerField.innerHTML = `
            <span class="report-label">Owner Name</span>
            <span class="report-value">${report.owner_name || '-'}</span>
        `;
        reportInfo.appendChild(ownerField);

        // Diary Number
        const diaryField = document.createElement('div');
        diaryField.className = 'report-field';
        diaryField.innerHTML = `
            <span class="report-label">Diary No</span>
            <span class="report-value">${report.diary_no || '-'}</span>
        `;
        reportInfo.appendChild(diaryField);

        // Location
        const locationField = document.createElement('div');
        locationField.className = 'report-field';
        locationField.innerHTML = `
            <span class="report-label">Location</span>
            <span class="report-value">${report.location || '-'}</span>
        `;
        reportInfo.appendChild(locationField);

        // Date
        const dateField = document.createElement('div');
        dateField.className = 'report-field';
        const formattedDate = report.date ? formatDate(report.date) : formatDate(report.created_at);
        dateField.innerHTML = `
            <span class="report-label">Submission Date</span>
            <span class="report-value">${formattedDate}</span>
        `;
        reportInfo.appendChild(dateField);

        card.appendChild(reportInfo);

        // Actions
        const actions = document.createElement('div');
        actions.className = 'report-actions';

        // View button
        const viewBtn = document.createElement('button');
        viewBtn.className = 'btn-view';
        viewBtn.textContent = 'View Report';
        viewBtn.addEventListener('click', () => {
window.location.href = `preview.html?id=${report.id}&diary_no=${report.diary_no}`;        });
        actions.appendChild(viewBtn);

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn-view btn-delete';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => this.deleteReport(report));
        actions.appendChild(deleteBtn);

        card.appendChild(actions);

        return card;
    }

    /**
     * Delete a report after confirmation
     */
    async deleteReport(report) {
        const label = report.file_plot_no || report.owner_name || `ID ${report.id}`;
        const confirmed = window.confirm(`Delete report ${label}? This action cannot be undone.`);

        if (!confirmed) {
            return;
        }

        try {
            this.showSuccess('Deleting report...');
            const adminToken = getAdminAccessToken();

            if (!adminToken) {
                throw new Error('Admin session expired. Please log in again.');
            }

            await Database.deleteReport(report.id, adminToken);
            await this.loadReports();
            this.showSuccess('Report deleted successfully.');
        } catch (error) {
            console.error('Error deleting report:', error);
            this.showError(error.message || 'Failed to delete report');
        }
    }

    /**
     * Show success message
     */
    showSuccess(message) {
        this.statusDiv.textContent = message;
        this.statusDiv.className = 'admin-status success';
        this.statusDiv.style.display = 'block';
        
        setTimeout(() => {
            this.statusDiv.style.display = 'none';
        }, 3000);
    }

    /**
     * Show error message
     */
    showError(message) {
        this.statusDiv.textContent = message;
        this.statusDiv.className = 'admin-status error';
        this.statusDiv.style.display = 'block';
    }
}

// Initialize admin dashboard when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new AdminDashboard();
});
