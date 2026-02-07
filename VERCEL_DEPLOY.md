# 🚀 Deploy BrickLabs Website to Vercel

## ✅ Pre-Deployment Checklist

- [x] Next.js 14 project initialized
- [x] All dependencies installed
- [x] Build successful (no errors)
- [x] All pages created
- [x] Components implemented
- [x] 1000+ library articles generated
- [x] Git repository initialized
- [x] Vercel configuration ready

## 📤 Deployment Instructions

### Step 1: Push to GitHub

```bash
cd /Users/safwaan/BrickLabs_Website/bricklabs-app

# If not already connected to GitHub:
git remote add origin https://github.com/YOUR_USERNAME/bricklabs-website.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

**Option A: Via Vercel Dashboard (Easiest)**

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub repository (`bricklabs-website` or `bricklabs-app`)
4. Vercel will auto-detect Next.js 14
5. **Configure Environment Variables**:
   - Click "Environment Variables"
   - Add:
     - `GEMINI_API_KEY` = Your Google Gemini API key
     - `NEXT_PUBLIC_SPLINE_SCENE_URL` = Your Spline scene URL (optional)
6. Click "Deploy"
7. Wait 2-3 minutes for build
8. Your site will be live at `https://your-project.vercel.app`

**Option B: Via Vercel CLI**

```bash
# Install Vercel CLI globally
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (from bricklabs-app directory)
cd /Users/safwaan/BrickLabs_Website/bricklabs-app
vercel

# Follow prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? bricklabs-website (or your choice)
# - Directory? ./
# - Override settings? No

# Set environment variables
vercel env add GEMINI_API_KEY
# Paste your API key when prompted

vercel env add NEXT_PUBLIC_SPLINE_SCENE_URL
# Paste your Spline URL (or leave empty for now)

# Deploy to production
vercel --prod
```

## 🔑 Required Environment Variables

### GEMINI_API_KEY (Required for Chatbot)

1. Go to https://makersuite.google.com/app/apikey
2. Create a new API key
3. Copy the key
4. Add to Vercel environment variables

### NEXT_PUBLIC_SPLINE_SCENE_URL (Optional for 3D Animation)

1. Create account at https://spline.design
2. Create a 3D scene with red LEGO bricks
3. Export and get the scene URL
4. Add to Vercel environment variables

**Note**: The site works without this - it will show a placeholder animation.

## ✅ Post-Deployment Verification

After deployment, verify:

1. **Home Page**: 
   - ✅ 3D animation loads (or placeholder)
   - ✅ Hero section displays correctly
   - ✅ Features section visible

2. **Library**:
   - ✅ 1000+ articles load
   - ✅ Search works
   - ✅ Pagination works
   - ✅ Category filtering works

3. **Competition**:
   - ✅ All tabs work
   - ✅ Submission form displays

4. **Forum**:
   - ✅ Posts display
   - ✅ Search works

5. **Chatbot**:
   - ✅ Opens when clicked
   - ✅ Sends messages (if API key set)

6. **All Pages**:
   - ✅ About, Charity, Sponsorship, Contact, FAQ, Privacy, Terms

## 🎨 Customization After Deployment

### Add Spline 3D Animation

1. Create Spline account: https://spline.design
2. Design red LEGO brick stacking animation
3. Export scene and get URL
4. Add `NEXT_PUBLIC_SPLINE_SCENE_URL` in Vercel
5. Redeploy or wait for automatic redeploy

### Add Real Content

- Replace generated articles with real content
- Add images to `public/images/`
- Update competition dates
- Add real forum posts

## 📊 Performance

- Build time: ~2-3 minutes
- First load: Optimized with Next.js
- 3D Animation: Lazy loaded
- Images: Optimized automatically

## 🔧 Troubleshooting

**Build Fails**:
- Check Vercel build logs
- Verify all dependencies in package.json
- Check for TypeScript errors

**Chatbot Not Working**:
- Verify GEMINI_API_KEY is set
- Check API key is valid
- Check Vercel function logs

**3D Animation Not Loading**:
- Check NEXT_PUBLIC_SPLINE_SCENE_URL
- Verify Spline scene is public
- Check browser console for errors

**Styling Issues**:
- Clear browser cache
- Check Tailwind is compiling
- Verify globals.css is imported

## 📝 Next Steps

1. **Add Spline Animation**: Create and add your 3D scene
2. **Set Up Database**: Optional Supabase integration
3. **Add Real Content**: Replace generated articles
4. **Custom Domain**: Add in Vercel project settings
5. **Analytics**: Add Google Analytics or Vercel Analytics

## 🎉 Success!

Your BrickLabs website is now live on Vercel!

**Default URL**: `https://your-project-name.vercel.app`

**Custom Domain**: Add in Vercel project settings → Domains

---

**Need Help?** Check Vercel documentation: https://vercel.com/docs
