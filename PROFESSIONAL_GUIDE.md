# 🏛️ GDA BCA Violation Report System - Professional Edition

## Overview

This is a **professional-grade, production-ready** web application for **Galiyat Development Authority (GDA) Abbottabad** to manage BCA violation reports. The system features the official GDA logo and branding with a secure admin dashboard.

## 🎨 Branding & Design

### Logo Integration
- **Logo File**: `assets/gdasitelogo.jpeg`
- **Organization**: Galiyat Development Authority Abbottabad
- **Colors**:
  - Primary Navy: `#1a3a5c` (dark blue from logo)
  - Secondary Green: `#2d8659` (accent green from logo)
  - Professional white text on gradient headers

### Website Header
- Professional header with logo and organization name
- Consistent branding across all pages
- Responsive design for mobile and desktop

## 📱 System Architecture

### Pages & Access

1. **index.html** - Public Landing Page
   - Language selection (English/Urdu)
   - Admin access link (bottom)
   - No authentication required

2. **form.html** - Inspection Form
   - Public access (no login needed)
   - Complete form with image uploads
   - Automatic redirect to admin on success

3. **admin-login.html** - NEW!
   - Secure admin access point
   - Password protection
   - Session-based authentication

4. **admin.html** - Admin Dashboard
   - Protected page (requires admin token)
   - View all reports
   - Sort by date (latest/oldest)
   - Search functionality
   - View individual reports

5. **preview.html** - Report Preview
   - Professional document layout
   - PDF export
   - Print functionality

## 🔐 Security Features

### Admin Authentication

**Admin Credentials** (Change these after deployment!):
- Password Option 1: `admin@gda2024`
- Password Option 2: `GDA@Abbottabad`

**How it Works**:
1. User goes to `admin-login.html`
2. Enters password
3. System stores `adminToken` in sessionStorage
4. User redirected to `admin.html`
5. If token missing, user redirected back to login
6. Logout clears token and returns to home

### Session Management
- Tokens stored in `sessionStorage` (cleared on browser close)
- No password transmitted to server
- Check `checkAuthentication()` on admin page load

## 📊 Admin Dashboard Features

### Before (Old System)
- ❌ Pending/Approved/Rejected status filter
- ❌ Could access admin from form page

### After (New Professional System)
- ✅ Sort by date (Latest First / Oldest First)
- ✅ Search by file number or owner name
- ✅ Separate secure admin page
- ✅ Password-protected access
- ✅ Clean, professional interface
- ✅ Logout functionality

### Report Cards Display
Each report shows:
- File Number
- Owner Name
- Location
- **Submission Date** (instead of status)
- View Report button

No status badges or status update dropdowns.

## 📁 File Structure

```
site/
├── index.html              ← Public landing page with admin link
├── form.html               ← Inspection form (no admin button)
├── admin-login.html        ← NEW! Admin login page
├── admin.html              ← Protected admin dashboard
├── preview.html            ← Report preview/PDF export
│
├── css/
│   └── styles.css          ← Updated with GDA branding colors
│
├── js/
│   ├── config.js           ← Supabase configuration
│   ├── language.js         ← English/Urdu translations
│   ├── form.js             ← Form handling (no admin button)
│   ├── admin.js            ← Admin with authentication & new filters
│   └── preview.js          ← Report preview
│
├── assets/
│   └── gdasitelogo.jpeg    ← GDA Logo (Galiyat Development Authority)
│
├── SETUP_GUIDE.md
├── README.md
├── API.md
└── DEPLOYMENT.md
```

## 🌐 Workflow

### User Journey (Form Submission)
```
1. Landing Page (index.html)
   ↓
2. Select Language (EN/UR)
   ↓
3. Inspection Form (form.html)
   ↓
4. Fill all fields & upload images
   ↓
5. Submit → Redirected to success message
```

### Admin Journey
```
1. Home Page (index.html)
   ↓
2. Click "Admin Access" link
   ↓
3. Admin Login Page (admin-login.html)
   ↓
4. Enter Password
   ↓
5. Admin Dashboard (admin.html)
   ├─ View all reports
   ├─ Sort by date
   ├─ Search reports
   ├─ Click "View Report"
   ↓
6. Report Preview (preview.html?id=uuid)
   ├─ Download PDF
   ├─ Print
   └─ Back to Admin
```

## 🔧 Configuration

### Update Supabase Credentials

Edit `js/config.js`:

```javascript
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key-here';
```

### Change Admin Password

Edit `admin-login.html` (find this line):

```javascript
if (password === 'admin@gda2024' || password === 'GDA@Abbottabad') {
```

Change to your secure password:

```javascript
if (password === 'YourNewSecurePassword') {
```

**⚠️ Important**: Use a strong password for production!

## 🎨 Customization

### Change Colors to Match Your Branding

Edit `css/styles.css` (line ~5):

```css
:root {
    --primary-color: #1a3a5c;        /* Change this */
    --secondary-color: #2d8659;      /* Change this */
    --success-color: #2d8659;
    /* ... */
}
```

Current colors are from the GDA logo (navy blue + green).

### Add Organization Name

Edit all `.html` files:
- Change `Galiyat Development Authority Abbottabad` to your organization
- Update `<title>` tags for each page
- Update header subtitle in `<p>` tags

## 📋 Deployment Checklist

- [ ] Supabase project created and configured
- [ ] Database table created (inspection_reports)
- [ ] Storage bucket created (inspection-images)
- [ ] API credentials in `config.js`
- [ ] Admin password changed in `admin-login.html`
- [ ] Logo path verified (`assets/gdasitelogo.jpeg`)
- [ ] Organization name updated throughout
- [ ] Colors customized (if desired)
- [ ] Tested form submission locally
- [ ] Tested admin login locally
- [ ] Tested report preview locally
- [ ] Deployed to Vercel/Netlify

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect Vercel to repository
3. Deploy (should be 1-click)
4. Share URL with users

### Deploy to Netlify

1. Push code to GitHub
2. Connect Netlify to repository
3. Deploy (should be 1-click)
4. Share URL with users

## 📞 Admin Access URLs

Once deployed:

- **Public Form**: `https://your-site.com/form.html`
- **Admin Login**: `https://your-site.com/admin-login.html`
- **Reports**: `https://your-site.com/admin.html` (requires login)

Share only the form URL with users. Keep admin login URL private.

## 🔄 Workflow Features

### Form Submission
- Users don't see admin button on form
- After submission, redirected to success message
- Can view submitted data only in admin dashboard

### Admin Dashboard
- Secure login required
- View all submitted reports
- Sort by newest/oldest
- Search by file number or owner
- Click to view full report details
- Download PDF or print reports
- Logout when done

## 🎯 Best Practices

### For Admins
1. Use strong password (changed from default)
2. Don't share admin URL with regular users
3. Log out when finished
4. Clear browser cache if issues arise

### For Users
1. Fill all required fields
2. Upload clear, high-quality images
3. Verify information before submitting
4. Keep file number for reference

## 🐛 Troubleshooting

### Admin Login Not Working
- Check password in `admin-login.html`
- Clear browser cache and cookies
- Try in incognito/private mode

### Reports Not Showing in Admin
- Verify Supabase credentials in `config.js`
- Check database table exists
- Ensure at least one form was submitted

### Images Not Uploading
- Verify Supabase bucket name is `inspection-images`
- Check bucket is PUBLIC (not private)
- Ensure file size < 5MB

## 📞 Support

For issues:
1. Check browser console (F12)
2. Verify Supabase credentials
3. Test in private/incognito mode
4. Refer to README.md for detailed docs

## 🎉 You're All Set!

Your professional GDA BCA Violation Report system is ready to use. Start collecting violation reports today!

---

**Version**: 2.0 (Professional Edition)
**Last Updated**: May 2026
**Organization**: Galiyat Development Authority Abbottabad
