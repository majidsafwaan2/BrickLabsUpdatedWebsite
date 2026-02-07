# Vercel Deployment Guide

## Prerequisites

1. **Vercel Account**: Sign up at https://vercel.com
2. **GitHub Account**: Your code should be in a GitHub repository
3. **Environment Variables**: Prepare your API keys

## Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Push to GitHub**:
   ```bash
   cd bricklabs-app
   git init
   git add .
   git commit -m "Initial commit - BrickLabs website"
   git remote add origin https://github.com/YOUR_USERNAME/bricklabs-website.git
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to https://vercel.com/new
   - Click "Import Git Repository"
   - Select your GitHub repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**:
   - In Vercel project settings → Environment Variables
   - Add:
     - `GEMINI_API_KEY` = your Google Gemini API key
     - `NEXT_PUBLIC_SPLINE_SCENE_URL` = your Spline scene URL (optional)

4. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete
   - Your site will be live!

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   cd bricklabs-app
   vercel
   ```

4. **Set Environment Variables**:
   ```bash
   vercel env add GEMINI_API_KEY
   vercel env add NEXT_PUBLIC_SPLINE_SCENE_URL
   ```

5. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

## Environment Variables Required

- `GEMINI_API_KEY`: Google Gemini API key for chatbot
- `NEXT_PUBLIC_SPLINE_SCENE_URL`: Spline 3D scene URL (optional)

## Post-Deployment

1. **Verify Deployment**: Check your site is live
2. **Test Features**: 
   - Home page with 3D animation
   - Library search and pagination
   - Competition submission
   - Forum functionality
   - Chatbot (requires API key)
3. **Custom Domain** (Optional): Add in Vercel project settings

## Troubleshooting

- **Build Fails**: Check build logs in Vercel dashboard
- **Chatbot Not Working**: Verify GEMINI_API_KEY is set correctly
- **3D Animation Not Loading**: Check NEXT_PUBLIC_SPLINE_SCENE_URL or use placeholder
- **Styling Issues**: Ensure Tailwind CSS is properly configured

## Next Steps

1. Add your Spline 3D scene URL for the LEGO brick animation
2. Set up Supabase for database (optional)
3. Configure custom domain
4. Set up analytics (optional)
