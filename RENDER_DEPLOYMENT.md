# Render Deployment Guide

## Pre-Deployment Checklist

### 1. ✅ Updates Made
- Updated Node.js version: 18.17.1 → 20.18.0 (LTS)
- Updated Python dependencies for Python 3.14 compatibility:
  - numpy: 1.24.4 → 1.26.4
  - tensorflow: 2.16.2 → 2.17.0
  - h5py: 3.13.0 → 3.14.0
- Added `npm start` script to package.json
- Created render.yaml for Render configuration

### 2. Push Changes to GitHub
```powershell
git add .nvmrc package.json render.yaml requirements.txt
git commit -m "Prepare for Render deployment"
git push origin main
```

### 3. Connect to Render

**Option A: Node.js Frontend Only**
1. Go to [render.com](https://render.com)
2. Sign in with GitHub
3. Click "New +" → "Web Service"
4. Select your GitHub repo
5. Configure:
   - **Name**: cerulean-charm-folio
   - **Environment**: Node
   - **Node Version**: 20.18.0
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free (or paid)
6. Click "Deploy"

**Option B: Node.js + Python Backend**
If you have a Flask API that needs to run alongside:
1. Create two services in Render:
   - **Web Service** (Node.js frontend)
   - **Background Worker** (Python backend with gunicorn)
2. Configure environment variables for inter-service communication
3. Use render.yaml configuration file

### 4. Environment Variables (if needed)
Add in Render Dashboard → Environment:
```
NODE_ENV=production
```

### 5. Monitor Deployment
- Check logs: Render Dashboard → Logs
- View live URL after deployment completes (~10-15 min)

## Troubleshooting

If build fails:
1. Check Render logs for specific errors
2. Ensure all dependencies in package.json are installed
3. Verify Node/Python versions match requirements
4. Clear build cache and retry: Dashboard → Settings → Clear Build Cache

## Notes
- Free tier on Render will spin down after 15 min inactivity
- For production, upgrade to paid plan (prevents spin-down)
- Python backend requires separate service/worker on paid plans
