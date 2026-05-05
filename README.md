# BCA Violation Report System

A complete, production-ready web-based BCA Violation Report system built with **plain HTML, CSS, and JavaScript** (no frameworks). Features multilingual support (Urdu & English), Supabase integration, admin dashboard, and A4-perfect PDF generation.

## 🌟 Features

✅ **Language Support** - English (LTR) & Urdu (RTL) with localStorage persistence  
✅ **Responsive Design** - Works on all devices; A4-perfect print layout  
✅ **Form with Validation** - Comprehensive site inspection form with image uploads  
✅ **Image Storage** - Upload and manage up to 5 images per report (Supabase Storage)  
✅ **Database Integration** - Store all form data in Supabase  
✅ **Admin Dashboard** - View, filter, and manage all reports  
✅ **Report Preview** - Professional government-style document layout  
✅ **PDF Generation** - Download reports as perfectly formatted A4 PDFs  
✅ **Status Management** - Update report status (Pending/Approved/Rejected)  
✅ **Search & Filter** - Find reports by file number, owner name, or status  
✅ **Deployable** - Works on Vercel, Netlify, or any static host  

## 📁 Project Structure

```
site/
├── index.html                 # Language selection (landing page)
├── form.html                  # Site inspection form
├── admin.html                 # Admin dashboard
├── preview.html               # Report preview & PDF download
├── css/
│   └── styles.css            # All styling (RTL, A4 layout, responsive)
├── js/
│   ├── config.js             # Supabase configuration & API utilities
│   ├── language.js           # Multilingual support (EN/UR)
│   ├── form.js               # Form handling & image uploads
│   ├── admin.js              # Dashboard logic & report management
│   └── preview.js            # Report preview & PDF generation
└── assets/                    # Images, documents, etc.
```

## 🚀 Quick Start

### 1. Clone or Download Project

```bash
git clone <your-repo-url>
cd site
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. In your Supabase dashboard, create a table named `inspection_reports`:

```sql
CREATE TABLE inspection_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_plot_no TEXT NOT NULL,
  owner_name TEXT NOT NULL,
  location TEXT NOT NULL,
  latitude NUMERIC,
  longitude NUMERIC,
  inspecting_officer TEXT,
  primary_photo_url TEXT,
  site_image_1_url TEXT,
  site_image_2_url TEXT,
  site_image_3_url TEXT,
  site_image_4_url TEXT,
  work_detail_1 TEXT,
  work_detail_2 TEXT,
  work_detail_3 TEXT,
  remark_1 TEXT,
  remark_2 TEXT,
  remark_3 TEXT,
  additional_info_1 TEXT,
  additional_info_2 TEXT,
  additional_info_3 TEXT,
  date DATE,
  official_name TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW()
);
```

4. Create a storage bucket named `inspection-images`:
   - Go to **Storage** → **Create bucket**
   - Name: `inspection-images`
   - Make it **Public**

5. Get your Supabase credentials:
   - Go to **Settings** → **API**
   - Copy your `Project URL`
   - Copy your `anon public` API Key

### 3. Configure the Application

Edit `js/config.js` and replace the placeholder values:

```javascript
const SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'YOUR-ANON-KEY-HERE';
```

### 4. Deploy

#### Option A: Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variable: `SUPABASE_URL` and `SUPABASE_ANON_KEY` (optional, since they're in config.js)
5. Deploy!

#### Option B: Netlify

1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git" → Import your repo
4. Deploy!

#### Option C: Local Testing

Simply open `index.html` in your browser (use a local server for best results):

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server
```

Then visit: `http://localhost:8000`

## 📋 Usage Guide

### For Users (Creating Reports)

1. **Language Selection** (`index.html`)
   - Select English or Urdu
   - Choice is saved in localStorage

2. **Fill Inspection Form** (`form.html`)
   - Complete all required fields
   - Upload 1 primary photo + 4 site images
   - All images validated (JPEG/PNG/GIF/WebP, max 5MB)

3. **Submit**
   - Images upload to Supabase Storage
   - Form data saved to database
   - Automatic redirect to admin dashboard

### For Admins (Managing Reports)

1. **View Reports** (`admin.html`)
   - See all submitted inspection reports
   - Search by file number or owner name
   - Filter by status (Pending/Approved/Rejected)

2. **Update Status**
   - Click "⋮ Status" button on any report
   - Change status as needed

3. **View Details** (`preview.html`)
   - Click "View Report" to see full details
   - Download as PDF
   - Print directly

## 🎨 Customization

### Change Colors

Edit `css/styles.css` - CSS variables at the top:

```css
:root {
    --primary-color: #1e3a8a;  /* Main blue */
    --secondary-color: #64748b;
    --success-color: #16a34a;
    --danger-color: #dc2626;
    /* ... more colors ... */
}
```

### Add More Languages

Edit `js/language.js`:

1. Add new language object in `translations`:
```javascript
const translations = {
    en: { /* ... */ },
    ur: { /* ... */ },
    fr: {  // New language
        'page-title': 'Rapport d\'Inspection du Site',
        // ... all other keys ...
    }
};
```

2. Update language selection buttons in `index.html`

### Modify Form Fields

1. Edit `form.html` - add/remove form sections
2. Update CSS in `css/styles.css` for new fields
3. Update `js/form.js` to handle new fields in `handleSubmit()`
4. Update Supabase table schema
5. Update preview in `js/preview.js`

## 🔐 Security Notes

⚠️ **Important**: The Supabase API key in `config.js` is publicly visible. This is normal for public APIs, but set appropriate Supabase RLS (Row Level Security) policies:

1. Go to Supabase Dashboard → Authentication → Policies
2. Set read/write permissions as needed
3. For production, consider adding authentication

### Recommended Security Measures

1. **Enable Row Level Security (RLS)**
   - Only allow authenticated users to insert/update
   - Or restrict by time/IP

2. **Limit File Uploads**
   - Set file size limits in Supabase Storage policies
   - Validate file types on frontend and backend

3. **Add User Authentication**
   - Implement Supabase Auth for admin access
   - Require login before form submission

## 📱 Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers
- ⚠️ IE11 not supported

## 🐛 Troubleshooting

### "Supabase is not configured"
**Solution**: Update `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `js/config.js`

### Images not uploading
**Solution**: Check Supabase Storage bucket settings (must be Public)

### Reports not appearing in admin
**Solution**: Check database table has correct schema; verify Supabase credentials

### PDF not generating
**Solution**: Ensure html2pdf.js CDN is loaded (check Network tab in DevTools)

### RTL text not displaying
**Solution**: Ensure font supports Arabic/Urdu (system fonts usually do)

## 📊 Database Schema

### inspection_reports table

| Field | Type | Description |
|-------|------|-------------|
| id | UUID | Primary key |
| file_plot_no | TEXT | File/plot number |
| owner_name | TEXT | Owner/tenant name |
| location | TEXT | Site location |
| latitude | NUMERIC | Latitude coordinate |
| longitude | NUMERIC | Longitude coordinate |
| inspecting_officer | TEXT | Inspector name |
| primary_photo_url | TEXT | URL to primary image |
| site_image_1_url | TEXT | Site image 1 URL |
| site_image_2_url | TEXT | Site image 2 URL |
| site_image_3_url | TEXT | Site image 3 URL |
| site_image_4_url | TEXT | Site image 4 URL |
| work_detail_1-3 | TEXT | Work details |
| remark_1-3 | TEXT | Remarks/violations |
| additional_info_1-3 | TEXT | Additional info |
| date | DATE | Inspection date |
| official_name | TEXT | Official signature/name |
| status | TEXT | pending/approved/rejected |
| created_at | TIMESTAMP | Creation timestamp |

## 📄 PDF Export

The application uses [html2pdf.js](https://ekoopmans.github.io/html2pdf.js/) for PDF generation.

Features:
- ✅ Perfect A4 formatting (210mm × 297mm)
- ✅ Page breaks handled automatically
- ✅ Images embedded in PDF
- ✅ Responsive layout in PDF
- ✅ Print-ready output

## 🌍 Deployment Checklist

- [ ] Supabase project created and configured
- [ ] Database table created with correct schema
- [ ] Storage bucket created and set to public
- [ ] API credentials updated in `config.js`
- [ ] Tested all form fields and image uploads locally
- [ ] Tested admin dashboard and report preview
- [ ] PDF generation working
- [ ] Language switching tested
- [ ] Mobile responsiveness verified
- [ ] Deployed to Vercel/Netlify/hosting service

## 📞 Support & Issues

For issues or questions:
1. Check browser console for errors (F12)
2. Verify Supabase configuration
3. Test in incognito/private mode (clear cache)
4. Check Supabase dashboard for errors

## 📜 License

Free to use for personal and commercial projects.

## 🎯 Future Enhancements

- [ ] User authentication with Supabase Auth
- [ ] Email notifications on report submission
- [ ] Report templates
- [ ] Bulk export to Excel
- [ ] GPS coordinate picker widget
- [ ] Offline mode support
- [ ] Mobile app version

---

**Version**: 1.0.0  
**Last Updated**: 2026  
**Created with ❤️ for government inspection systems**
#   B C A - V i o l a t i o n - R e p o r t  
 #   b c a  
 