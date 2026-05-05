# Quick Start - Deployment to Vercel/Netlify

This is the fastest way to get your application live.

## Prerequisites

- GitHub account
- Supabase project created with credentials ready
- Your repository uploaded to GitHub

## Deploy to Vercel (Recommended)

### Step 1: Prepare Your Code

1. Update `js/config.js` with your Supabase credentials
2. Commit and push to GitHub:

```bash
git add .
git commit -m "Configure Supabase credentials"
git push
```

### Step 2: Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"**
3. Choose GitHub and authorize

### Step 3: Import Project

1. Click **"Add New Project"** or **"New Project"**
2. Select your GitHub repository
3. Click **"Import"**

### Step 4: Configure Settings

1. **Framework**: Leave blank or set to "Other"
2. **Build Command**: Leave blank
3. **Output Directory**: Leave blank
4. Click **"Deploy"**

### Step 5: Done!

Your site is now live! You'll get a URL like:
```
https://your-project.vercel.app
```

## Deploy to Netlify

### Step 1: Connect Repository

1. Go to [netlify.com](https://netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Select GitHub
4. Authorize and select your repository

### Step 2: Configure Build Settings

1. **Build command**: Leave blank
2. **Publish directory**: `.` (or leave empty)
3. Click **"Deploy site"**

### Step 3: Done!

Your site will be deployed and you'll get a URL.

## Environment Variables (Optional)

If you want to keep secrets in environment variables instead of in config.js:

### Vercel:

1. Go to Project Settings
2. Click "Environment Variables"
3. Add:
   - Name: `SUPABASE_URL`
   - Value: `https://xxx.supabase.co`
4. Repeat for `SUPABASE_ANON_KEY`
5. Modify `js/config.js` to read from environment

### Netlify:

1. Go to Site Settings → Build & Deploy
2. Click "Environment"
3. Add variables same as Vercel

## Testing Live Deployment

1. Open your deployment URL in browser
2. Test language selection
3. Fill and submit a form
4. Verify images upload to Supabase
5. Check admin dashboard
6. Test PDF download

## Troubleshooting Deployment

### Site shows "404" or blank page
- Make sure `index.html` is in root directory
- Check build settings (should be blank for static site)
- Clear cache: Ctrl+Shift+R

### "Failed to fetch Supabase" error
- Check SUPABASE_URL in config.js
- Check SUPABASE_ANON_KEY is correct
- Verify Supabase project is active

### Images not uploading
- Verify bucket is PUBLIC
- Check bucket name is `inspection-images`
- Verify Supabase credentials

## Domain Setup

### Custom Domain on Vercel

1. Go to Project Settings
2. Click "Domains"
3. Add your custom domain
4. Follow DNS instructions

### Custom Domain on Netlify

1. Go to Domain settings
2. Click "Add custom domain"
3. Update DNS records (they'll provide instructions)

---

**Your application is now live and ready to use!**
