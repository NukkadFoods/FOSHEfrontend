# FOSHE Frontend - Vercel Deployment Guide

## 🚀 Quick Deployment Steps

### Option 1: Deploy via Vercel Dashboard (Recommended)

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub account

2. **Import GitHub Repository**
   - Click "New Project"
   - Import your `FOSHEfrontend` repository
   - Vercel will auto-detect it's a React app

3. **Configure Environment Variables**
   - In Vercel dashboard, go to Project Settings → Environment Variables
   - Add: `REACT_APP_API_URL` = `https://your-backend-url.com`
   - Add: `REACT_APP_APP_NAME` = `FOSHE`
   - Add: `REACT_APP_VERSION` = `1.0.0`

4. **Deploy**
   - Click Deploy
   - Vercel will automatically build and deploy your app
   - You'll get a URL like: `https://foshe-frontend-xyz.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Set Environment Variables**
   ```bash
   vercel env add REACT_APP_API_URL
   # Enter your backend API URL when prompted
   ```

## 📋 Pre-Deployment Checklist

- ✅ Git repository created and pushed to GitHub
- ✅ `.env.example` file created with all required variables
- ✅ `vercel.json` configuration file present
- ✅ Build process tested locally (`npm run build`)
- ✅ All dependencies listed in `package.json`
- ✅ `.gitignore` file prevents sensitive files from being committed

## 🔧 Build Settings (Auto-configured)

- **Framework Preset**: Create React App
- **Build Command**: `npm run build`
- **Output Directory**: `build`
- **Install Command**: `npm install`

## 🌐 Domain Configuration

1. **Custom Domain** (Optional)
   - In Vercel dashboard, go to Project Settings → Domains
   - Add your custom domain (e.g., `foshe.com`)
   - Follow DNS configuration instructions

2. **SSL Certificate**
   - Automatically provided by Vercel
   - No additional configuration needed

## 📊 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `REACT_APP_API_URL` | Backend API endpoint | `https://api.foshe.com` |
| `REACT_APP_APP_NAME` | Application name | `FOSHE` |
| `REACT_APP_VERSION` | App version | `1.0.0` |

## 🔄 Automatic Deployments

- **Main Branch**: Automatically deploys to production
- **Feature Branches**: Creates preview deployments
- **Pull Requests**: Generates preview URLs for testing

## 📈 Performance Optimization

The app is optimized for production with:
- Code splitting with React.lazy()
- Tailwind CSS purging for minimal bundle size
- Image optimization
- Static asset caching
- CDN distribution via Vercel Edge Network

## 🐛 Troubleshooting

### Build Failures
- Check all imports are correct
- Ensure all dependencies are in `package.json`
- Verify environment variables are set

### Runtime Errors
- Check browser console for JavaScript errors
- Verify API endpoints are accessible
- Test locally with `npm start`

### Deployment Issues
- Check Vercel build logs
- Ensure all required files are committed to Git
- Verify `vercel.json` configuration

## 📞 Support

- **Vercel Documentation**: [vercel.com/docs](https://vercel.com/docs)
- **React Documentation**: [reactjs.org](https://reactjs.org)
- **FOSHE Technical Support**: tech@foshe.com

---

**Ready to deploy! 🚀**

After deployment, your FOSHE website will be live and accessible worldwide with Vercel's global CDN.
