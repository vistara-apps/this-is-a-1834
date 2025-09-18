# GuestlistAI Deployment Guide

## ✅ Build Issue Resolution

The build error has been **FIXED**! The issue was in `/src/index.css` line 41 where `resize-vertical` (invalid Tailwind class) was changed to `resize-y` (correct Tailwind class).

### What was fixed:
```diff
- @apply ... resize-vertical min-h-[120px];
+ @apply ... resize-y min-h-[120px];
```

## 🚀 Deployment Options

### Option 1: Static Hosting (Recommended for React Apps)

#### Vercel (Easiest)
1. Connect your GitHub repository to Vercel
2. Build command: `npm run build`
3. Output directory: `dist`
4. Deploy automatically on git push

#### Netlify
1. Connect your GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy automatically on git push

#### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json scripts:
   ```json
   "deploy": "gh-pages -d dist"
   ```
3. Run: `npm run build && npm run deploy`

### Option 2: Docker Deployment

#### Build and Run Locally
```bash
# Build the Docker image
docker build -t guestlist-ai .

# Run the container
docker run -p 3000:3000 guestlist-ai
```

#### Deploy to Cloud Services
- **Railway**: Connect GitHub repo, auto-deploy from Dockerfile
- **Render**: Connect GitHub repo, auto-deploy from Dockerfile  
- **DigitalOcean App Platform**: Connect GitHub repo, auto-deploy
- **AWS ECS/Fargate**: Push to ECR and deploy
- **Google Cloud Run**: Push to GCR and deploy

### Option 3: Traditional VPS/Server

#### Using PM2 (Node.js Process Manager)
```bash
# Install dependencies
npm install

# Build the application
npm run build

# Install serve globally
npm install -g serve

# Install PM2
npm install -g pm2

# Create ecosystem file
echo 'module.exports = {
  apps: [{
    name: "guestlist-ai",
    script: "serve",
    args: "-s dist -l 3000",
    env: {
      NODE_ENV: "production"
    }
  }]
}' > ecosystem.config.js

# Start with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

## 🔧 Build Verification

✅ **Build Status**: SUCCESSFUL
- Fixed CSS class error (`resize-vertical` → `resize-y`)
- Build completes without errors
- Output files generated in `dist/` directory
- Bundle size: ~320KB JS, ~24KB CSS

## 📋 Pre-Deployment Checklist

- [x] Build errors fixed
- [x] Build completes successfully  
- [x] Dockerfile is configured
- [ ] Environment variables configured (if needed)
- [ ] Domain/DNS configured
- [ ] SSL certificate configured
- [ ] Analytics/monitoring setup
- [ ] Error tracking setup (Sentry, etc.)

## 🌐 Environment Variables

If your app needs environment variables, create a `.env.production` file:

```env
VITE_API_URL=https://your-api-domain.com
VITE_OPENAI_API_KEY=your-openai-key
```

**Note**: For security, API keys should be handled server-side, not in frontend builds.

## 📊 Performance Recommendations

1. **Enable Gzip/Brotli** compression on your server
2. **Set up CDN** (CloudFlare, AWS CloudFront)
3. **Configure caching headers** for static assets
4. **Monitor Core Web Vitals** with Google PageSpeed Insights

## 🚨 Security Notes

- The build is a static React app (secure by default)
- No server-side code or database connections
- API keys should be handled by a backend service
- Consider implementing CSP (Content Security Policy) headers

## 🎯 Quick Deploy Commands

```bash
# Verify build works
npm run build

# Test locally
npm run preview

# Deploy to Vercel (if vercel CLI installed)
vercel --prod

# Deploy to Netlify (if netlify CLI installed)  
netlify deploy --prod --dir=dist
```

Your app is now **ready for live deployment**! 🎉