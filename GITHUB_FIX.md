# GITHUB DEPLOYMENT FIX - Step by Step

## THE ERROR
You ran: `git remote add origin` (missing the URL)
Correct: `git remote add origin https://github.com/YOUR_USERNAME/unilag-agent.git`

## ALSO: If you already have a git repo initialized, here's the COMPLETE FIX

---

## METHOD 1: Fresh Start (Recommended - No Conflicts)

If your current folder has issues, do this:

```bash
# 1. Go to your project folder
cd "C:\Users\user\Documents\My Project\My Programming Project\Campus AI\unilag-agent"

# 2. Remove the broken git repo (start fresh)
Remove-Item -Recurse -Force .git

# 3. Initialize fresh
git init

# 4. Add all files
git add .

# 5. Commit
git commit -m "Initial commit: UNILAG Agent - Smart Campus Companion"

# 6. Create main branch (new standard)
git branch -M main

# 7. Add remote (REPLACE with your actual GitHub URL)
git remote add origin https://github.com/YOUR_USERNAME/unilag-agent.git

# 8. Push to GitHub
git push -u origin main
```

---

## METHOD 2: Fix Existing (If you want to keep current repo)

```bash
# 1. Check current remotes
git remote -v

# 2. If origin exists but is wrong, remove it
git remote remove origin

# 3. Add correct origin (REPLACE with your URL)
git remote add origin https://github.com/YOUR_USERNAME/unilag-agent.git

# 4. Verify
git remote -v

# 5. Push
git push -u origin main
```

---

## METHOD 3: Using GitHub Desktop (Easiest for Windows)

1. Download GitHub Desktop: https://desktop.github.com
2. File - Add local repository
3. Select your `unilag-agent` folder
4. It will detect the git repo
5. Publish repository - Name it `unilag-agent` - Make Public
6. Click "Publish"
7. Done!

---

## COMPLETE WINDOWS POWERSHELL SCRIPT

Copy and paste this ENTIRE block into PowerShell (replace YOUR_USERNAME):

```powershell
# CONFIGURE THIS:
$GITHUB_USERNAME = "YOUR_USERNAME"  # <-- REPLACE THIS
$PROJECT_PATH = "C:\Users\user\Documents\My Project\My Programming Project\Campus AI\unilag-agent"

# Navigate to project
cd "$PROJECT_PATH"

# Remove old git if exists
if (Test-Path .git) {
    Remove-Item -Recurse -Force .git
    Write-Host "Removed old .git folder" -ForegroundColor Green
}

# Initialize fresh
git init
Write-Host "Git initialized" -ForegroundColor Green

# Add all files
git add .
Write-Host "Files added" -ForegroundColor Green

# Commit
git commit -m "Initial commit: UNILAG Agent - Smart Campus Companion"
Write-Host "Committed" -ForegroundColor Green

# Rename branch to main
git branch -M main

# Add remote
git remote add origin "https://github.com/$GITHUB_USERNAME/unilag-agent.git"
Write-Host "Remote added" -ForegroundColor Green

# Push
git push -u origin main
Write-Host "Pushed to GitHub!" -ForegroundColor Green

Write-Host ""
Write-Host "DONE! Now go to https://vercel.com/new and import your repo" -ForegroundColor Cyan
```

---

## IMPORTANT: Before Pushing

Make sure you:
1. Created empty repo on GitHub (NO README, NO .gitignore)
2. Replaced `YOUR_USERNAME` with your actual GitHub username
3. Are in the correct project folder

---

## AFTER GITHUB PUSH - DEPLOY TO VERCEL

### Option A: Vercel Website (Easiest)
1. Go to https://vercel.com/new
2. Sign in with GitHub
3. Find `unilag-agent` repo - Click Import
4. Under "Environment Variables" click Add:
   - Name: `NEXT_PUBLIC_GROQ_API_KEY`
   - Value: `gsk_your_groq_key_here` (get from console.groq.com/keys)
5. Click Deploy
6. Live in 2 minutes!

### Option B: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
# When prompted, add NEXT_PUBLIC_GROQ_API_KEY
```

---

## YOUR LIVE URL WILL BE:
`https://unilag-agent.vercel.app`

Share this with all UNILAG students!
