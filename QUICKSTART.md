# 🚀 QUICK START - GDA BCA Violation Report System

## ⚡ 5-Minute Setup

### Step 1: Get Supabase Credentials
1. Create account on [supabase.com](https://supabase.com)
2. Create new project
3. Create table: `inspection_reports` (use SQL from SETUP_GUIDE.md)
4. Create storage bucket: `inspection-images` (PUBLIC)
5. Copy your URL and API key

### Step 2: Update Configuration
Edit `js/config.js`:
```javascript
const SUPABASE_URL = 'https://YOUR-PROJECT.supabase.co';
const SUPABASE_ANON_KEY = 'your-api-key-here';
```

### Step 3: Change Admin Password (IMPORTANT!)
Edit `admin-login.html`, find line ~50:
```javascript
if (password === 'admin@gda2024' || password === 'GDA@Abbottabad') {
```
Change to:
```javascript
if (password === 'YourSecurePassword') {
```

### Step 4: Test Locally
```bash
python -m http.server 8000
# Then open http://localhost:8000
```

### Step 5: Deploy
1. Push to GitHub
2. Connect to Vercel/Netlify
3. Done! ✅

---

## 📱 How to Use

### For Users (Submitting Reports)
1. Visit: `https://your-site.com`
2. Select language (English or Urdu)
3. Fill inspection form
4. Upload 5 images
5. Click "Submit Report"

### For Admins (Viewing Reports)
1. Visit: `https://your-site.com/admin-login.html`
2. Enter password
3. View dashboard with all reports
4. Sort by date or search
5. Click "View Report" to see details
6. Download PDF or print
7. Click "Logout" when done

---

## 🎨 Branding

### Logo
- Location: `assets/gdasitelogo.jpeg`
- Already integrated in header
- Used on all pages

### Colors (From Logo)
- Navy: `#1a3a5c`
- Green: `#2d8659`
- Already applied in CSS

---

## 🔐 Admin Credentials

### Default Passwords:
- `admin@gda2024`
- `GDA@Abbottabad`

### Change Before Going Live!
Edit `admin-login.html` and replace with your password.

---

## 📊 Database

### Table: inspection_reports
Auto-created fields:
- ID (UUID)
- file_plot_no
- owner_name
- location
- latitude, longitude
- inspecting_officer
- primary_photo_url (image)
- site_image_1-4_url (images)
- work_detail_1-3 (text)
- remark_1-3 (text)
- additional_info_1-3 (text)
- date
- official_name
- status (pending/approved/rejected)
- created_at (timestamp)

### Storage: inspection-images
- Bucket for storing all images
- Must be PUBLIC
- Max 5MB per file

---

## 📄 File Navigation

| File | Purpose | Access |
|------|---------|--------|
| index.html | Landing page | Public |
| form.html | Inspection form | Public |
| admin-login.html | Admin login | Public |
| admin.html | Dashboard | Protected (login required) |
| preview.html | Report details | Protected (login required) |

---

## ✨ Key Features

✅ Professional GDA branding  
✅ Secure admin access  
✅ Bilingual (English/Urdu with RTL support)  
✅ Image uploads to cloud storage  
✅ Database integration  
✅ PDF export  
✅ Search & sort reports  
✅ Mobile responsive  
✅ A4 print-perfect layout  

---

## 🆘 Common Issues

### Admin login not working?
- Check password in admin-login.html
- Clear browser cache
- Try incognito mode

### Images not uploading?
- Bucket name must be: `inspection-images`
- Bucket must be PUBLIC
- File must be < 5MB

### Reports not showing?
- Verify Supabase credentials in config.js
- Check database table exists
- Ensure form was submitted

### Logo not showing?
- Check file path: `assets/gdasitelogo.jpeg`
- Verify logo file exists
- Check URL path is correct

---

## 📞 Support

1. Check console: Press F12 → Console tab
2. Read SETUP_GUIDE.md for detailed steps
3. Read PROFESSIONAL_GUIDE.md for system overview
4. Check README.md for features

---

## 🎯 Deployment URLs

Once deployed:

- **Form**: `https://your-site.com/form.html`
- **Admin**: `https://your-site.com/admin-login.html`
- **Home**: `https://your-site.com/`

---

## ✅ Pre-Launch Checklist

- [ ] Supabase project created
- [ ] Table created
- [ ] Storage bucket created
- [ ] Credentials in config.js
- [ ] Admin password changed
- [ ] Tested form submission
- [ ] Tested admin login
- [ ] Tested PDF download
- [ ] Deployed to Vercel/Netlify
- [ ] Shared with users

---

**Ready to deploy!** 🚀

Good luck with your BCA Violation Report System!
