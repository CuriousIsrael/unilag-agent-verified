# 🚀 DEPLOYMENT GUIDE - UNILAG Agent

## ZERO TO LIVE IN 10 MINUTES

---

## STEP 1: Get Your FREE Groq API Key (2 minutes)

1. Open browser → Go to **https://console.groq.com/keys**
2. Click **"Sign Up"** → Use your email or GitHub account
3. **NO CREDIT CARD REQUIRED** — Completely free
4. Once logged in, click **"Create API Key"**
5. Give it a name: `unilag-agent`
6. **COPY THE KEY** (starts with `gsk_`) — Save it somewhere safe

> **Free Tier Limits:** 30 requests/minute, 14,400 requests/day — more than enough!

---

## STEP 2: Create GitHub Repository (2 minutes)

1. Go to **https://github.com/new**
2. Repository name: `unilag-agent`
3. Make it **Public** (free)
4. Click **"Create repository"**
5. **DON'T** initialize with README (we have our own)

---

## STEP 3: Push Code to GitHub (3 minutes)

Open terminal in your project folder and run these commands:

```bash
# 1. Initialize git
git init

# 2. Add all files
git add .

# 3. Commit
git commit -m "Initial commit: UNILAG Agent - Smart Campus Companion"

# 4. Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/unilag-agent.git

# 5. Push to GitHub
git push -u origin main
```

✅ Your code is now on GitHub!

---

## STEP 4: Deploy to Vercel (3 minutes)

### Option A: Web Interface (Easiest)

1. Go to **https://vercel.com/new**
2. Click **"Import Git Repository"**
3. Find and select your `unilag-agent` repo
4. In the **"Environment Variables"** section, click **"Add"**:
   - **Name:** `NEXT_PUBLIC_GROQ_API_KEY`
   - **Value:** Paste your Groq API key from Step 1
5. Click **"Deploy"**
6. Wait ~2 minutes...
7. 🎉 **YOUR SITE IS LIVE!** Vercel will give you a URL like `https://unilag-agent.vercel.app`

### Option B: Vercel CLI

```bash
# 1. Install Vercel CLI globally
npm i -g vercel

# 2. Login to Vercel
vercel login

# 3. Deploy (from project folder)
vercel --prod

# 4. When prompted, add environment variable:
# Name: NEXT_PUBLIC_GROQ_API_KEY
# Value: your_groq_api_key_here
```

---

## STEP 5: Verify Everything Works (Optional)

1. Open your live URL
2. Test the AI chat — ask "Where can I get cheap food?"
3. Click **Food** tab — check the map loads
4. Click **Transport** tab — verify routes show
5. Click **Academics** tab — confirm resources load
6. Click **Hustles** tab — check opportunities display

---

## 🎉 YOU'RE DONE!

Your enterprise-grade UNILAG Agent is now:
- ✅ **Live globally** — accessible from any device
- ✅ **100% FREE** — no credit cards, no bills
- ✅ **AI-powered** — intelligent responses via Groq
- ✅ **Map-enabled** — OpenStreetMap (free alternative to Google Maps)
- ✅ **Ready to win** — built for Vercel Zero to Agent competition

---

## 🔧 TROUBLESHOOTING

### "Groq API error" in chat?
- Check your API key is correctly set in Vercel Environment Variables
- Go to Vercel Dashboard → Your Project → Settings → Environment Variables
- Make sure the key starts with `gsk_`

### Map not loading?
- OpenStreetMap is free and doesn't need an API key
- Check browser console for errors
- Ensure you're not blocking third-party content

### Build fails on Vercel?
- Make sure `next.config.js` has `output: 'export'`
- Check that all imports are correct
- Verify `package.json` dependencies are correct

### Want a custom domain?
- Vercel gives you a free `.vercel.app` domain
- For custom domain: Vercel Dashboard → Domains → Add
- Free SSL certificate included automatically

---

## 📱 SHARE WITH STUDENTS

Your live URL is all students need! They can:
- Open it on any phone, tablet, or laptop
- No app installation needed
- Works offline after first load (Next.js caching)
- Bookmark it for instant access

**Share message:**
```
🎓 UNILAG Agent is LIVE!
Find cheap food, transport, study materials & side hustles — all for FREE!
🔗 https://your-url.vercel.app
Built for UNILAG students by UNILAG students 💚
```

---

**Built for Vercel Zero to Agent Competition • Lagos, Nigeria • May 2026**
