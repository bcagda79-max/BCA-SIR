# BCA Violation Report Developer API Documentation

Complete API reference for the BCA Violation Report System.

## Supabase Client API (`js/config.js`)

### SupabaseClient Class

Core client for making authenticated requests to Supabase.

#### Methods

##### `request(endpoint, options)`
Make authenticated API request.

```javascript
const response = await supabase.request('/rest/v1/inspection_reports', {
    method: 'GET',
    body: JSON.stringify({...})
});
```

**Parameters:**
- `endpoint` (string): API endpoint path
- `options` (object): Fetch options (method, body, headers, etc.)

**Returns:** JSON response

---

##### `uploadFile(bucket, filePath, file)`
Upload file to storage bucket.

```javascript
const url = await supabase.uploadFile('inspection-images', 'photo.jpg', fileObject);
```

**Parameters:**
- `bucket` (string): Storage bucket name
- `filePath` (string): Path in bucket
- `file` (File): File object from input

**Returns:** Public URL string

---

##### `insert(table, data)`
Insert row into table.

```javascript
const result = await supabase.insert('inspection_reports', {
    file_plot_no: '123',
    owner_name: 'John Doe'
});
```

**Returns:** Inserted row with ID

---

##### `select(table, options)`
Query table data.

```javascript
const reports = await supabase.select('inspection_reports', {
    select: '*',
    order: 'created_at.desc',
    limit: 10
});
```

**Options:**
- `select` (string): Columns to return
- `filter` (string): WHERE condition
- `order` (string): ORDER BY clause
- `limit` (number): Limit results

**Returns:** Array of rows

---

##### `update(table, id, data)`
Update row by ID.

```javascript
await supabase.update('inspection_reports', 'uuid-here', {
    status: 'approved'
});
```

**Returns:** Updated row

---

##### `getPublicUrl(bucket, filePath)`
Get public URL for stored file.

```javascript
const url = supabase.getPublicUrl('inspection-images', 'photo.jpg');
```

**Returns:** Full public URL string

---

## Database API (`Database` Object)

High-level functions for business logic.

### `Database.saveReport(data)`
Save complete inspection report.

```javascript
const report = await Database.saveReport({
    filePlotNo: '123',
    ownerName: 'John Doe',
    location: 'Main St',
    latitude: 40.7128,
    longitude: -74.0060,
    inspectingOfficer: 'Officer Name',
    primaryPhotoUrl: 'https://...',
    siteImage1Url: 'https://...',
    // ... all fields
    date: '2024-01-15',
    officialName: 'Official Name'
});
```

**Returns:** Object with `id` field

---

### `Database.getAllReports()`
Get all inspection reports.

```javascript
const reports = await Database.getAllReports();
// Returns array of report objects
```

---

### `Database.getReportById(id)`
Get single report by ID.

```javascript
const report = await Database.getReportById('uuid-here');
// Returns report object or null
```

---

### `Database.updateReportStatus(id, status)`
Update report status.

```javascript
await Database.updateReportStatus('uuid', 'approved');
// Valid statuses: 'pending', 'approved', 'rejected'
```

---

### `Database.searchReports(query)`
Search reports by file number or owner name.

```javascript
const results = await Database.searchReports('file123');
// Returns matching reports array
```

---

## Storage API (`Storage` Object)

File management functions.

### `Storage.uploadImage(file, fileName)`
Upload image to storage.

```javascript
const url = await Storage.uploadImage(fileObject, 'primary-photo.jpg');
// Returns public URL
```

---

## Language Manager (`js/language.js`)

Multilingual support system.

### `languageManager.setLanguage(lang)`
Set current language.

```javascript
languageManager.setLanguage('en');  // English
languageManager.setLanguage('ur');  // Urdu
```

---

### `languageManager.getStoredLanguage()`
Get saved language preference.

```javascript
const lang = languageManager.getStoredLanguage();
// Returns 'en', 'ur', or null
```

---

### `languageManager.t(key)`
Get translation string.

```javascript
const text = languageManager.t('page-title');
// Returns translated text
```

---

### `languageManager.toggleLanguage()`
Switch to other language.

```javascript
languageManager.toggleLanguage();
// Reloads page with new language
```

---

### `translate(key)`
Utility function for translations.

```javascript
const text = translate('label-owner');
// Shorthand for languageManager.t()
```

---

## Form Handler (`js/form.js`)

Form validation and submission.

### `InspectionFormHandler` Class

Main form handler class (auto-initialized on page load).

#### Methods

##### `validateForm()`
Validate all form fields.

```javascript
const isValid = formHandler.validateForm();
// Returns boolean
```

**Checks:**
- All required fields filled
- Images uploaded
- Coordinates valid

---

##### `showSuccess(message)`
Display success message.

```javascript
formHandler.showSuccess('Report submitted successfully!');
```

---

##### `showError(message)`
Display error message.

```javascript
formHandler.showError('Failed to upload images');
```

---

## Admin Handler (`js/admin.js`)

Dashboard management.

### `AdminDashboard` Class

Main dashboard handler (auto-initialized on page load).

#### Methods

##### `loadReports()`
Reload reports from database.

```javascript
await adminDashboard.loadReports();
```

---

##### `applyFilters()`
Apply status and search filters.

```javascript
adminDashboard.applyFilters();
// Uses current filter/search values
```

---

##### `renderReports(reports)`
Render reports to DOM.

```javascript
adminDashboard.renderReports(reportArray);
```

---

## Preview Handler (`js/preview.js`)

Report preview and PDF generation.

### `ReportPreview` Class

Main preview handler (auto-initialized on page load).

#### Methods

##### `loadReport()`
Load report data from database.

```javascript
await preview.loadReport();
// Populates this.reportData
```

---

##### `renderPreview()`
Render preview HTML.

```javascript
preview.renderPreview();
// Generates official document layout
```

---

##### `generatePDF()`
Generate and download PDF.

```javascript
await preview.generatePDF();
// Downloads file as "Inspection_Report_[FileNo].pdf"
```

---

## Utility Functions (`js/config.js`)

Helper functions.

### `validateCoordinates(latitude, longitude)`
Validate coordinate values.

```javascript
const valid = validateCoordinates(40.7128, -74.0060);
// Returns true if both in valid range
```

**Ranges:**
- Latitude: -90 to 90
- Longitude: -180 to 180

---

### `validateImageFile(file)`
Validate image file.

```javascript
try {
    validateImageFile(fileObject);
} catch (error) {
    console.error(error.message);
}
```

**Checks:**
- Type: JPEG, PNG, GIF, WebP
- Size: Max 5MB

---

### `generateId()`
Generate unique ID.

```javascript
const id = generateId();
// Returns string like "id_abc123_1234567890"
```

---

### `formatDate(dateString)`
Format date for display.

```javascript
const formatted = formatDate('2024-01-15');
// Returns "January 15, 2024"
```

---

### `isSupabaseConfigured()`
Check if Supabase is configured.

```javascript
if (!isSupabaseConfigured()) {
    console.error('Configure Supabase first!');
}
```

---

## Event Listeners

### Form Submission

```javascript
document.getElementById('inspection-form').addEventListener('submit', (e) => {
    e.preventDefault();
    // Form handler processes submission
});
```

### Language Toggle

```javascript
document.getElementById('lang-toggle').addEventListener('click', () => {
    languageManager.toggleLanguage();
});
```

### File Input

```javascript
document.getElementById('primary-photo').addEventListener('change', (e) => {
    // FormHandler processes file
});
```

---

## Error Handling

All async operations throw errors on failure:

```javascript
try {
    await Database.saveReport(data);
} catch (error) {
    console.error('Save failed:', error.message);
    // Show user-friendly message
}
```

**Common errors:**
- Network errors
- Invalid credentials
- Bucket not found
- File too large
- Invalid data format

---

## Data Types

### Report Object

```javascript
{
    id: 'uuid-string',
    file_plot_no: 'FILE-123',
    owner_name: 'John Doe',
    location: 'Main Street',
    latitude: 40.7128,
    longitude: -74.0060,
    inspecting_officer: 'Officer Name',
    primary_photo_url: 'https://...',
    site_image_1_url: 'https://...',
    site_image_2_url: 'https://...',
    site_image_3_url: 'https://...',
    site_image_4_url: 'https://...',
    work_detail_1: 'Text...',
    work_detail_2: 'Text...',
    work_detail_3: 'Text...',
    remark_1: 'Text...',
    remark_2: 'Text...',
    remark_3: 'Text...',
    additional_info_1: 'Text...',
    additional_info_2: 'Text...',
    additional_info_3: 'Text...',
    date: '2024-01-15',
    official_name: 'Name',
    status: 'pending',
    created_at: '2024-01-15T10:30:00Z'
}
```

---

## URL Query Parameters

### preview.html

Get report by ID:
```
preview.html?id=uuid-here
```

---

## LocalStorage Keys

- `selectedLanguage` - Current language ('en' or 'ur')
- `lastReportId` - Last submitted report ID (temporary)

---

## CSS Classes for Styling

### Form
- `.inspection-form` - Main form
- `.form-section` - Form section
- `.form-group` - Form field
- `.submit-status` - Status message

### Admin
- `.report-card` - Report item
- `.report-status` - Status badge
- `.status-pending` / `.status-approved` / `.status-rejected` - Status styles

### Preview
- `.a4-page` - A4 document page
- `.document-section` - Document section
- `.image-box` - Image container

### RTL
- `[dir="rtl"]` - RTL container
- `[dir="ltr"]` - LTR container

---

## Performance Tips

1. **Cache images**: Browsers cache images automatically
2. **Minimize API calls**: Batch requests where possible
3. **Lazy load**: Only load visible reports in admin
4. **Optimize PDF**: Use lower resolution for faster generation
5. **Enable compression**: Set Supabase Storage to compress

---

## Security Best Practices

1. Never expose sensitive credentials in frontend code
2. Use Supabase RLS for production
3. Validate all user input server-side
4. Set file size limits in Supabase
5. Monitor storage usage
6. Regular data backups
7. Use HTTPS only

---

## Version

API Version: 1.0.0  
Last Updated: 2026

For more help, check the README.md and SETUP_GUIDE.md files.
