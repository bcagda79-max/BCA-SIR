# BCA Violation Report System - Complete Setup Guide

This guide will walk you through setting up the entire system from scratch.

## Prerequisites

- A web browser (Chrome, Firefox, Safari, or Edge)
- A Supabase account (free tier available)
- A code editor (VS Code recommended)
- Basic understanding of how to copy/paste API keys

## Step-by-Step Setup

### Phase 1: Create Supabase Account & Project

#### 1.1 Create Supabase Account

1. Go to [supabase.com](https://supabase.com)
2. Click **"Sign up"** or **"Start for free"**
3. Sign up with GitHub, Google, or email
4. Verify your email

#### 1.2 Create New Project

1. Click **"New project"**
2. Fill in details:
   - **Project name**: `Site Inspection` (or any name)
   - **Database password**: Create a strong password (save it!)
   - **Region**: Choose closest to your location
3. Click **"Create new project"** (takes 1-2 minutes)

### Phase 2: Create Database Table

#### 2.1 Open SQL Editor

1. In Supabase dashboard, click **"SQL Editor"** (left sidebar)
2. Click **"New Query"**

#### 2.2 Copy & Run SQL

Copy the entire SQL script below and paste it into the SQL editor:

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

-- Enable RLS (Row Level Security) - optional but recommended
ALTER TABLE inspection_reports ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public inserts
CREATE POLICY "Allow public insert" ON inspection_reports
  FOR INSERT WITH CHECK (true);

-- Create policy to allow public selects
CREATE POLICY "Allow public select" ON inspection_reports
  FOR SELECT USING (true);

-- Create policy to allow public updates
CREATE POLICY "Allow public update" ON inspection_reports
  FOR UPDATE USING (true);

-- Create policy to allow authenticated deletes for admin users
CREATE POLICY "Allow authenticated delete" ON inspection_reports
   FOR DELETE TO authenticated USING (true);
```

If you only want delete access and not row updates, the delete policy above is the only one required for the dashboard delete button.

3. Click **"Run"** button
4. You should see "Success" message

#### 2.3 Verify Table

1. Click **"Tables"** in left sidebar
2. You should see `inspection_reports` in the list
3. Click on it to verify the columns are created

### Phase 3: Create Storage Bucket

#### 3.1 Open Storage

1. In Supabase dashboard, click **"Storage"** (left sidebar)
2. Click **"Create a new bucket"**

#### 3.2 Configure Bucket

1. **Bucket name**: `inspection-images` (exact name)
2. **Public bucket**: Toggle **ON** (important!)
3. Click **"Create bucket"**

#### 3.3 Set Upload Limits (Optional)

1. Click the bucket name `inspection-images`
2. Click **"Bucket settings"** (gear icon)
3. Set max file size: `5242880` bytes (5MB)

#### 3.4 Add Storage Policies

Public buckets still need policies on `storage.objects` to allow uploads from the browser.

1. Open **SQL Editor** again
2. Run this SQL:

```sql
-- Allow public uploads into the inspection-images bucket
CREATE POLICY "Allow public upload to inspection-images"
ON storage.objects
FOR INSERT
TO public
WITH CHECK (bucket_id = 'inspection-images');

-- Allow public read access to files in the bucket
CREATE POLICY "Allow public read from inspection-images"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'inspection-images');

-- Optional: allow public updates if you ever overwrite files
CREATE POLICY "Allow public update to inspection-images"
ON storage.objects
FOR UPDATE
TO public
USING (bucket_id = 'inspection-images')
WITH CHECK (bucket_id = 'inspection-images');
```

3. Click **"Run"**
4. If you already created a bucket and upload still fails, this is the most common missing step.

### Phase 4: Get API Credentials

#### 4.1 Get Supabase URL

1. Click **"Settings"** → **"API"**
2. Find **"Project URL"**
3. Copy the URL (looks like: `https://xxxxxxxxxxx.supabase.co`)

#### 4.2 Get API Key

1. In same page, find **"Project API keys"**
2. Find **"anon public"** key
3. Copy the full key (starts with `eyJ...`)

⚠️ **IMPORTANT**: Keep these credentials safe! They're used in the application.

### Phase 5: Configure Application

#### 5.1 Open config.js

1. Open `js/config.js` in your code editor
2. Find these lines at the top:

```javascript
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key-here';
```

#### 5.2 Replace with Your Credentials

1. Replace `https://your-project.supabase.co` with your **Project URL**
2. Replace `your-anon-key-here` with your **API Key**

Example:
```javascript
const SUPABASE_URL = 'https://abcdefghijkl.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...';
```

3. Save the file

### Phase 6: Test Locally

#### 6.1 Start Local Server

Open terminal/command prompt in your project folder and run:

```bash
# Using Python 3
python -m http.server 8000

# Or using Node.js
npx http-server
```

#### 6.2 Test in Browser

1. Open browser
2. Go to: `http://localhost:8000`
3. You should see the language selection page

#### 6.3 Test Form Submission

1. Select **English** or **Urdu**
2. Fill in all form fields (required)
3. Upload all 5 images
4. Click **"Submit Report"**
5. Wait for upload to complete
6. You should be redirected to admin dashboard

#### 6.4 Verify Data in Supabase

1. Go to Supabase dashboard
2. Click **"Tables"**
3. Click **"inspection_reports"**
4. You should see your submitted report!

### Phase 7: Deploy to Vercel

#### 7.1 Push Code to GitHub

1. Initialize git (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Site inspection system"
```

2. Create repository on [github.com](https://github.com)
3. Push code:
```bash
git remote add origin https://github.com/YOUR-USERNAME/site-inspection.git
git push -u origin main
```

#### 7.2 Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. Select your GitHub repository
4. **Framework preset**: Leave blank (static site)
5. **Build command**: Leave blank
6. **Output directory**: Leave blank (or set to `.`)
7. Click **"Deploy"**

✅ **Your application is now live!**

#### 7.3 Get Your Live URL

After deployment:
1. You'll see a URL like: `https://site-inspection.vercel.app`
2. Share this link to use the application

### Phase 8: Deploy to Netlify (Alternative)

If you prefer Netlify instead:

1. Go to [netlify.com](https://netlify.com)
2. Click **"New site from Git"**
3. Select your GitHub repository
4. Default settings are fine
5. Click **"Deploy site"**

## Testing Checklist

- [ ] Language toggle works (EN/UR)
- [ ] RTL text displays correctly in Urdu
- [ ] All form fields accept input
- [ ] Image upload works (shows preview)
- [ ] Form validation works (required fields)
- [ ] Coordinates validation works
- [ ] Submit button uploads images and saves data
- [ ] Admin dashboard loads and shows reports
- [ ] Search and filter work
- [ ] Can view report details
- [ ] PDF download works
- [ ] Print functionality works

## Troubleshooting

### "Failed to fetch" or "Network Error"

**Problem**: Can't connect to Supabase

**Solution**:
1. Check internet connection
2. Verify SUPABASE_URL is correct
3. Verify SUPABASE_ANON_KEY is correct
4. Check that Supabase project is active

### Images not uploading

**Problem**: Upload fails or no error message

**Solution**:
1. Check bucket name is `inspection-images`
2. Check bucket is PUBLIC (not private)
3. Check file size is less than 5MB
4. Try a different image format (JPEG/PNG)

### "Table doesn't exist" error

**Problem**: Database table not found

**Solution**:
1. Go back to Supabase SQL Editor
2. Re-run the CREATE TABLE script
3. Wait for completion
4. Refresh page

### Reports not appearing in admin

**Problem**: Submit works but nothing in admin

**Solution**:
1. Go to Supabase dashboard
2. Click "Tables" → "inspection_reports"
3. Check if data is there
4. If yes: Clear browser cache and reload
5. If no: Check browser console for errors

### "new row violates row-level security policy" error

**Problem**: Supabase blocks inserts or storage uploads because RLS policies are missing or incomplete.

**Solution**:
1. Re-run the SQL in **Phase 2** for the `inspection_reports` table
2. Re-run the SQL in **Phase 3.4** for `storage.objects`
3. Make sure the bucket name is exactly `inspection-images`
4. Refresh the browser and submit again

### RLS (Row Level Security) Issues

If you get "policy" errors:

1. Go to Supabase Dashboard
2. Click **"Authentication"** → **"Policies"**
3. Look for `inspection_reports` table
4. Delete any policies and run the setup SQL again

## Advanced Customization

### Change Colors

Edit `css/styles.css` and modify CSS variables:

```css
:root {
    --primary-color: #1e3a8a;      /* Change blue to other color */
    --success-color: #16a34a;       /* Change green */
    --danger-color: #dc2626;        /* Change red */
}
```

### Add More Languages

1. Edit `js/language.js`
2. Add new language object in `translations`
3. Add buttons in `index.html`
4. Restart server

### Add Custom Fields

1. Edit `form.html` - add new input
2. Edit `js/form.js` - add to form data
3. Edit Supabase table - add new column
4. Edit `js/preview.js` - display new field

## Security Recommendations

### For Production Use

1. **Enable Authentication**
   - Only allow logged-in users to submit forms
   - Implement admin login

2. **Enable Row Level Security (RLS)**
   - Restrict who can read/write data
   - Set time-based expiration if needed

3. **Validate File Types**
   - Restrict uploads to specific formats
   - Scan for malicious files

4. **Backup Data Regularly**
   - Use Supabase automated backups
   - Export data periodically

5. **Monitor Usage**
   - Set up alerts for unusual activity
   - Track storage/API usage

## Getting Help

- **Supabase Docs**: [supabase.com/docs](https://supabase.com/docs)
- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Browser DevTools**: Press F12 to see errors

---

**Congratulations!** Your BCA Violation Report system is now set up and running! 🎉
