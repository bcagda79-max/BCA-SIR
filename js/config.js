/**
 * Supabase Configuration
 * Replace YOUR_SUPABASE_URL and YOUR_SUPABASE_ANON_KEY with your actual Supabase credentials
 */

// Supabase Configuration - REPLACE THESE WITH YOUR ACTUAL VALUES
const SUPABASE_URL = 'https://fqofgqqljzuxuijgqhks.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZxb2ZncXFsanp1eHVpamdxaGtzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc5NjExNzAsImV4cCI6MjA5MzUzNzE3MH0.sV2jLaoqBz16Q_mVY8AFQNYZZ5x4FcrDrdqXCHfpuW0';
const STORAGE_BUCKET = 'inspection-images';
const TABLE_NAME = 'inspection_reports';

/**
 * Initialize Supabase Client
 * Uses Supabase REST API instead of JS client library
 */
class SupabaseClient {
    constructor(url, anonKey) {
        this.url = url;
        this.anonKey = anonKey;
    }

    /**
     * Make authenticated requests to Supabase
     */
    async request(endpoint, options = {}, bearerToken = this.anonKey) {
        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${bearerToken}`,
            'apikey': this.anonKey,
            ...options.headers
        };

        const response = await fetch(`${this.url}${endpoint}`, {
            ...options,
            headers
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({}));
            throw new Error(error.message || `Request failed: ${response.status}`);
        }

        return response.json().catch(() => null);
    }

    /**
     * Upload file to storage
     */
    async uploadFile(bucket, filePath, file) {
        const formData = new FormData();
        formData.append('file', file, file.name);

        const headers = {
            'Authorization': `Bearer ${this.anonKey}`,
            'apikey': this.anonKey,
            'x-upsert': 'false'
        };

        const response = await fetch(
            `${this.url}/storage/v1/object/${bucket}/${filePath}`,
            {
                method: 'POST',
                headers,
                body: formData
            }
        );

        if (!response.ok) {
            const errorText = await response.text();
            let errorMessage = errorText;

            if (!errorMessage) {
                errorMessage = `Upload failed: ${response.status}`;
            }

            throw new Error(errorMessage);
        }

        // Return public URL
        return `${this.url}/storage/v1/object/public/${bucket}/${filePath}`;
    }

    /**
     * Insert data into table
     */
    async insert(table, data) {
        return this.request(`/rest/v1/${table}`, {
            method: 'POST',
            headers: {
                'Prefer': 'return=representation'
            },
            body: JSON.stringify(data)
        });
    }

    /**
     * Select data from table
     */
    async select(table, options = {}) {
        let endpoint = `/rest/v1/${table}`;
        
        // Build query string
        const params = [];
        if (options.select) params.push(`select=${encodeURIComponent(options.select)}`);
        if (options.filter) params.push(`${options.filter}`);
        if (options.order) params.push(`order=${options.order}`);
        if (options.limit) params.push(`limit=${options.limit}`);
        
        if (params.length > 0) {
            endpoint += '?' + params.join('&');
        }

        return this.request(endpoint);
    }

    /**
     * Update data in table
     */
    async update(table, id, data) {
        return this.request(`/rest/v1/${table}?id=eq.${id}`, {
            method: 'PATCH',
            body: JSON.stringify(data)
        });
    }

    /**
     * Delete data from table
     */
    async delete(table, id, bearerToken = this.anonKey) {
        return this.request(`/rest/v1/${table}?id=eq.${id}`, {
            method: 'DELETE',
            headers: {
                'Prefer': 'return=representation'
            }
        }, bearerToken);
    }

    /**
     * Get file public URL
     */
    getPublicUrl(bucket, filePath) {
        return `${this.url}/storage/v1/object/public/${bucket}/${filePath}`;
    }
}

// Initialize Supabase client
const supabase = new SupabaseClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/**
 * Utility functions for database operations
 */
const Database = {
    /**
     * Generate the next sequential diary number
     */
    async getNextDiaryNo() {
        try {
            // Fetch the latest entry ordered by creation date
            const last = await supabase.select(TABLE_NAME, {
                select: 'diary_no',
                order: 'created_at.desc',
                limit: 1
            });

            let next = 1;

            if (last && last[0] && last[0].diary_no) {
                // Extract number from last diary number
                const parts = last[0].diary_no.split('-');
                const num = parseInt(parts[1] || "0");
                next = num + 1;
            }

            return `GDA-${String(next).padStart(6, '0')}`;

        } catch (err) {
            console.error("Diary generation error:", err);
            // Fallback if something goes wrong
            return `GDA-${Date.now()}`;
        }
    },

    /**
     * Save inspection report
     */
    async saveReport(data) {
        try {
            // Generate sequential diary number
            const diaryNo = await this.getNextDiaryNo();

            // Insert the report into the table
            const result = await supabase.insert(TABLE_NAME, {
                diary_no: diaryNo, // save receipt number
                file_plot_no: data.filePlotNo,
                owner_name: data.ownerName,
                location: data.location,
                latitude: parseFloat(data.latitude),
                longitude: parseFloat(data.longitude),
                inspecting_officer: data.inspectingOfficer,
                primary_photo_url: data.primaryPhotoUrl,
                site_image_1_url: data.siteImage1Url,
                site_image_2_url: data.siteImage2Url,
                site_image_3_url: data.siteImage3Url,
                site_image_4_url: data.siteImage4Url,
                work_detail_1: data.workDetail1,
                work_detail_2: data.workDetail2,
                work_detail_3: data.workDetail3,
                remark_1: data.remark1,
                remark_2: data.remark2,
                remark_3: data.remark3,
                additional_info_1: data.additionalInfo1,
                additional_info_2: data.additionalInfo2,
                additional_info_3: data.additionalInfo3,
                date: data.date,
                official_name: data.officialName,
                status: 'pending',
                created_at: new Date().toISOString()
            });

            // Return the result with diary number for the receipt
            return {
                ...(result?.[0] || result),
                diaryNo
            };

        } catch (error) {
            console.error('Error saving report:', error);
            throw error;
        }
    },

    /**
     * Get all reports
     */
    async getAllReports() {
        try {
            const result = await supabase.select(TABLE_NAME, {
                order: 'created_at.desc'
            });
            return result || [];
        } catch (error) {
            console.error('Error fetching reports:', error);
            throw error;
        }
    },

    /**
     * Get report by ID
     */
    async getReportById(id) {
        try {
            const result = await supabase.select(TABLE_NAME, {
                filter: `id=eq.${id}`
            });
            return result && result.length > 0 ? result[0] : null;
        } catch (error) {
            console.error('Error fetching report:', error);
            throw error;
        }
    },

    /**
     * Update report status
     */
    async updateReportStatus(id, status) {
        try {
            return await supabase.update(TABLE_NAME, id, { status });
        } catch (error) {
            console.error('Error updating report:', error);
            throw error;
        }
    },

    /**
     * Delete report
     */
    async deleteReport(id, bearerToken = null) {
        try {
            return await supabase.delete(TABLE_NAME, id, bearerToken || undefined);
        } catch (error) {
            console.error('Error deleting report:', error);
            throw error;
        }
    },

    /**
     * Search reports
     */
    async searchReports(query) {
        try {
            const allReports = await this.getAllReports();
            return allReports.filter(report =>
                report.file_plot_no.toLowerCase().includes(query.toLowerCase()) ||
                report.owner_name.toLowerCase().includes(query.toLowerCase())
            );
        } catch (error) {
            console.error('Error searching reports:', error);
            throw error;
        }
    }
};

/**
 * Utility functions for storage operations
 */
const Storage = {
    /**
     * Upload image file
     */
    async uploadImage(file, fileName) {
        try {
            const timestamp = Date.now();
            const filePath = `${timestamp}-${fileName}`;
            const url = await supabase.uploadFile(STORAGE_BUCKET, filePath, file);
            return url;
        } catch (error) {
            console.error('Error uploading image:', error);
            throw error;
        }
    },

    /**
     * Delete image file
     */
    async deleteImage(fileName) {
        try {
            // Note: Deletion requires authenticated user with proper permissions
            // This is a placeholder for the delete functionality
            console.log('Delete functionality requires authentication setup');
        } catch (error) {
            console.error('Error deleting image:', error);
            throw error;
        }
    }
};

/**
 * Utility: Validate coordinates
 */
function validateCoordinates(latitude, longitude) {
    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);
    
    return lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180;
}

/**
 * Utility: Validate image file
 */
function validateImageFile(file) {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
        throw new Error('Invalid image type. Only JPEG, PNG, GIF, and WebP are allowed.');
    }

    if (file.size > maxSize) {
        throw new Error('Image size exceeds 5MB limit.');
    }

    return true;
}

/**
 * Utility: Generate unique ID
 */
function generateId() {
    return 'id_' + Math.random().toString(36).substr(2, 9) + '_' + Date.now();
}

/**
 * Utility: Format date
 */
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * Utility: Check if Supabase is configured
 */
function isSupabaseConfigured() {
    return SUPABASE_URL !== 'https://your-project.supabase.co' &&
           SUPABASE_ANON_KEY !== 'your-anon-key-here';
}