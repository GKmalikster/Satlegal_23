# SatLegal v14 — Deployment Guide
**Frontend → Vercel | Backend → Railway.app**

---

## Overview

| Layer | Platform | URL Pattern |
|-------|----------|-------------|
| Frontend (HTML/CSS/JS) | Vercel | `https://satlegal.vercel.app` |
| Backend (Node.js/Express) | Railway | `https://satlegal-backend.up.railway.app` |
| Database | MongoDB Atlas | Cloud-hosted (free tier) |

---

## Prerequisites

Before you begin, make sure you have:
- [ ] GitHub account (free)
- [ ] Vercel account (free) — [vercel.com](https://vercel.com)
- [ ] Railway account (free) — [railway.app](https://railway.app)
- [ ] MongoDB Atlas account (free) — [cloud.mongodb.com](https://cloud.mongodb.com)
- [ ] Node.js 18+ installed locally
- [ ] Git installed locally

---

## STEP 1 — Push Your Code to GitHub

```bash
# Navigate to your project folder
cd /path/to/Satlegal

# Initialize git (skip if already done)
git init
git add .
git commit -m "SatLegal v14 initial commit"

# Create a new repo on GitHub (github.com/new)
# Then push:
git remote add origin https://github.com/YOUR_USERNAME/satlegal.git
git branch -M main
git push -u origin main
```

Your repo should have this structure:
```
satlegal/
├── frontend/          ← HTML/CSS/JS files
│   ├── index.html
│   ├── about.html
│   ├── laws-reference.html
│   ├── legal-topics.html
│   ├── dashboard/
│   │   ├── admin-cms.html
│   │   └── ...
│   └── js/
│       ├── laws-client.js
│       └── ...
├── backend/           ← Node.js/Express API
│   ├── server.js
│   ├── models/
│   ├── routes/
│   └── package.json
└── DEPLOY.md
```

---

## STEP 2 — Set Up MongoDB Atlas (Database)

1. Go to [cloud.mongodb.com](https://cloud.mongodb.com) → **Sign Up / Log In**
2. Click **"Build a Database"** → Choose **Free (M0)**
3. Select region: **Mumbai (ap-south-1)** for lowest latency in India
4. Click **Create** → Set username & password (save these!)
5. Under **Network Access** → **Add IP Address** → Click **"Allow Access from Anywhere"** (for team testing)
6. Under **Database** → **Connect** → **Drivers** → Copy your connection string:

```
mongodb+srv://YOUR_USER:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/satlegal?retryWrites=true&w=majority
```

> ⚠️ Replace `YOUR_USER` and `YOUR_PASSWORD` with what you set in step 4.

---

## STEP 3 — Deploy Backend to Railway

### 3a. Create Railway Project

1. Go to [railway.app](https://railway.app) → **Log in with GitHub**
2. Click **"New Project"**
3. Select **"Deploy from GitHub repo"**
4. Choose your `satlegal` repository
5. Railway will auto-detect Node.js — click **Deploy Now**

### 3b. Set Environment Variables on Railway

In your Railway project → go to **Variables** tab → Add these:

| Variable | Value | Notes |
|----------|-------|-------|
| `MONGODB_URI` | `mongodb+srv://user:pass@cluster...` | Your Atlas connection string |
| `JWT_SECRET` | `satlegal_jwt_super_secret_2024_xyz` | Use a long random string |
| `PORT` | `3000` | Railway uses this automatically |
| `NODE_ENV` | `production` | Enables production mode |
| `FRONTEND_URL` | `https://satlegal.vercel.app` | For CORS whitelist |

### 3c. Configure Start Command

If Railway doesn't auto-detect, go to **Settings** → **Deploy** → Set:
```
Start Command: node backend/server.js
```

Or if your `package.json` is in the `backend/` folder:
```
Root Directory: backend
Start Command: node server.js
```

### 3d. Get Your Railway Backend URL

After deployment succeeds:
- Go to **Settings** → **Domains** → Railway gives you a URL like:
  ```
  https://satlegal-backend-production.up.railway.app
  ```
- Copy this URL — you'll need it for Vercel

### 3e. Verify Backend is Running

Open in browser:
```
https://YOUR_RAILWAY_URL/api/health
```
Should return: `{"status":"ok","version":"14.0"}`

---

## STEP 4 — Deploy Frontend to Vercel

### 4a. Import Project

1. Go to [vercel.com](https://vercel.com) → **Add New Project**
2. **Import** your GitHub repository
3. Set **Root Directory** to: `frontend`
4. Framework Preset: **Other** (static HTML)
5. Click **Deploy**

### 4b. Update API Base URL in Frontend

Since SatLegal uses plain HTML/JS, create a config file `frontend/js/config.js`:

```javascript
// frontend/js/config.js
const SATLEGAL_CONFIG = {
  API_BASE: 'https://YOUR_RAILWAY_URL',   // ← Replace with your Railway URL
  VERSION: '14.0',
  ENV: 'production'
};
```

Then include it in all HTML files (before other scripts):
```html
<script src="/js/config.js"></script>
```

And in your fetch calls, use:
```javascript
fetch(`${SATLEGAL_CONFIG.API_BASE}/api/lawyers`)
```

### 4c. Redeploy After Config Change

```bash
git add frontend/js/config.js
git commit -m "Add production API config"
git push
```
Vercel auto-deploys on every push to `main`.

---

## STEP 5 — Backend CORS Configuration

In your `backend/server.js`, make sure CORS allows your Vercel domain:

```javascript
const cors = require('cors');

app.use(cors({
  origin: [
    'https://satlegal.vercel.app',
    'https://www.yourdomain.com',   // if using custom domain
    'http://localhost:3000',         // for local dev
    'http://localhost:5500',         // for VS Code Live Server
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

---

## STEP 6 — Custom Domain (Optional)

### For Vercel (Frontend)

1. Buy a domain (e.g., `satlegal.in`) from GoDaddy / Namecheap / Google Domains
2. In Vercel → **Settings** → **Domains** → Add `satlegal.in`
3. Vercel shows you DNS records to add — add them at your registrar:
   ```
   Type: A     Name: @      Value: 76.76.19.19
   Type: CNAME Name: www    Value: cname.vercel-dns.com
   ```
4. Wait 10–30 minutes for DNS to propagate
5. Vercel auto-provisions SSL certificate

### For Railway (Backend)

1. In Railway → **Settings** → **Domains** → **Custom Domain**
2. Enter `api.satlegal.in`
3. Add CNAME record at your registrar:
   ```
   Type: CNAME  Name: api   Value: YOUR_RAILWAY_DOMAIN.up.railway.app
   ```

Then update your `config.js`:
```javascript
const SATLEGAL_CONFIG = {
  API_BASE: 'https://api.satlegal.in',
  ...
};
```

---

## STEP 7 — Share with Team

Once deployed, share these URLs with your team:

| Access | URL |
|--------|-----|
| Main App | `https://satlegal.vercel.app` |
| Admin CMS | `https://satlegal.vercel.app/dashboard/admin-cms.html` |
| Law Reference | `https://satlegal.vercel.app/laws-reference.html` |
| Legal Topics | `https://satlegal.vercel.app/legal-topics.html` |
| About Us | `https://satlegal.vercel.app/about.html` |
| API Health | `https://YOUR_RAILWAY_URL/api/health` |

### Default Admin Credentials (Change After First Login!)

```
Email:    admin@satlegal.in
Password: SatLegal@Admin2024
```

---

## STEP 8 — Environment Variables Summary

### Railway (Backend) — Complete List

```env
MONGODB_URI=mongodb+srv://user:password@cluster0.xxxxx.mongodb.net/satlegal
JWT_SECRET=your_very_long_random_secret_string_here_min_32_chars
PORT=3000
NODE_ENV=production
FRONTEND_URL=https://satlegal.vercel.app
JWT_EXPIRES_IN=7d
MAX_LOGIN_ATTEMPTS=5
RATE_LIMIT_WINDOW=15
RATE_LIMIT_MAX=100
```

---

## Troubleshooting

### Backend Not Starting on Railway

Add to your `backend/package.json`:
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  }
}
```
Check Railway Logs tab for specific errors.

### CORS Errors in Browser Console

`Access to fetch blocked by CORS policy` — Add the exact Vercel URL (with `https://`, no trailing slash) to your CORS origins array in `server.js`.

### MongoDB Connection Failed

`MongoServerError: Authentication failed` — URL-encode special characters in your password (`@` → `%40`, `#` → `%23`, `!` → `%21`).

### JWT Token Errors

`invalid signature` — Ensure `JWT_SECRET` on Railway exactly matches what was used when tokens were originally signed. If changed, all users must log in again.

### Frontend Shows "API Offline"

The frontend has mock data fallback built in — law browsing works without backend. Login and admin features require Railway backend to be running.

---

## Local Development Setup

```bash
# Terminal 1 — Backend
cd backend
npm install
cp .env.example .env     # Fill in your dev MongoDB URI and JWT secret
npm run dev              # Starts on http://localhost:3000

# Terminal 2 — Frontend
cd frontend
npx serve . -p 5500      # Starts on http://localhost:5500
```

Update `frontend/js/config.js` for local dev:
```javascript
const SATLEGAL_CONFIG = {
  API_BASE: 'http://localhost:3000',
  VERSION: '14.0',
  ENV: 'development'
};
```

---

## Cost Summary

| Service | Plan | Monthly Cost |
|---------|------|-------------|
| Vercel | Hobby (Free) | ₹0 |
| Railway | Starter | ~₹420/mo (after $5 free credit) |
| MongoDB Atlas | M0 Free | ₹0 |
| Custom Domain | .in domain | ~₹800/year |
| **Total** | | **~₹420/mo** |

> Railway's free tier gives $5/month in credits — sufficient for a small API with low traffic. Upgrade to Pro ($20/mo) when you need higher uptime guarantees.

---

## Quick Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] MongoDB Atlas cluster created + connection string copied
- [ ] Railway project created + 5 environment variables set
- [ ] Railway deployment successful + health endpoint responding
- [ ] Vercel project created + root directory set to `frontend`
- [ ] `config.js` updated with Railway URL + committed + pushed
- [ ] CORS updated in `server.js` with Vercel URL
- [ ] Admin login tested at `/dashboard/admin-cms.html`
- [ ] Law analysis tested on homepage
- [ ] Team URLs shared

---

*SatLegal v14 — Deployment Guide | Vercel + Railway + MongoDB Atlas*
