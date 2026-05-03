# 🎓 UNILAG Agent - Smart Campus Companion

> **Winner-ready AI Agent for Vercel's Zero to Agent Competition**
> 
> Built for University of Lagos students to find cheap food, affordable transport, free academic resources, and side hustles.

## ✨ Features

### 🤖 AI Chat Agent (Groq AI - FREE)
- Natural language conversations about campus life
- Instant answers about food, transport, academics, and hustles
- Context-aware responses tailored for UNILAG students
- **100% FREE** - No credit card needed

### 🍽️ Food Discovery
- 8+ verified food vendors on campus
- Live interactive map with exact locations
- Menu items with real prices in Naira (₦)
- Filter by category, price range, and availability
- Get directions to any vendor

### 🚌 Transport Navigator
- 6+ transport options: Shuttle, Keke, Bike, Bolt, Danfo, Carpool
- Live map showing all pickup points
- Route prices and duration
- Student discounts and cheapest options

### 📚 Academic Resources
- 12+ free global academic resources
- Filter by subject and level (100-500)
- PDFs, videos, courses from MIT, Khan Academy, Coursera, edX
- Direct links to free materials

### 💰 Side Hustles
- 10+ verified student-friendly earning opportunities
- Requirements, earnings, time commitment details
- Skills needed and contact information
- Verified opportunities with ratings

### 🗺️ Live Map (OpenStreetMap - FREE)
- **NO Google Maps API key needed**
- Completely free using OpenStreetMap + Leaflet
- Real-time vendor locations on campus
- User geolocation support
- Interactive popups with full details
- Get directions to any location

## 🚀 Tech Stack (All FREE)

| Technology | Cost | Purpose |
|-----------|------|---------|
| **Next.js 14** | Free | React framework |
| **React 18** | Free | UI library |
| **Tailwind CSS** | Free | Styling |
| **OpenStreetMap** | Free | Maps (no API key) |
| **Leaflet** | Free | Map interactivity |
| **Groq AI** | Free | AI chat (30 RPM, no CC) |
| **Framer Motion** | Free | Animations |
| **Radix UI** | Free | Accessible components |
| **Vercel** | Free | Hosting & deployment |
| **GitHub** | Free | Source control |

## 🛠️ Deployment Steps

### Step 1: Get Free Groq API Key
1. Go to [console.groq.com/keys](https://console.groq.com/keys)
2. Sign up with email (no credit card required)
3. Create a new API key
4. Copy the key (starts with `gsk_`)

### Step 2: Push to GitHub
```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: UNILAG Agent"

# Add remote (replace with your repo)
git remote add origin https://github.com/YOUR_USERNAME/unilag-agent.git

# Push
git push -u origin main
```

### Step 3: Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub (free)
3. Click "Add New Project"
4. Import your `unilag-agent` repository
5. In "Environment Variables", add:
   - Name: `NEXT_PUBLIC_GROQ_API_KEY`
   - Value: Your Groq API key from Step 1
6. Click "Deploy"
7. Your site will be live in ~2 minutes!

### Alternative: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod

# Set environment variable
vercel env add NEXT_PUBLIC_GROQ_API_KEY
```

## 📁 Project Structure

```
unilag-agent/
├── app/
│   ├── globals.css          # Global styles + custom animations
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main application page
├── components/
│   ├── ui/                  # Reusable UI components
│   ├── Map.tsx              # OpenStreetMap integration
│   ├── ChatInterface.tsx    # AI chat with Groq
│   ├── VendorCard.tsx       # Food/Transport cards
│   ├── AcademicCard.tsx     # Academic resource cards
│   ├── HustleCard.tsx       # Side hustle cards
│   ├── Header.tsx           # Navigation header
│   └── HeroSection.tsx      # Landing hero
├── lib/
│   ├── utils.ts             # Utility functions
│   ├── data.ts              # UNILAG data (vendors, resources)
│   └── groq.ts              # Groq AI integration
├── types/
│   └── index.ts             # TypeScript types
├── public/                  # Static assets
├── package.json
├── next.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## 🎯 Why This Wins

1. **Real Problem**: Solves actual daily struggles of UNILAG students
2. **Zero Cost**: Every tool is free - no credit card anywhere
3. **Live Map**: OpenStreetMap integration (free alternative to Google Maps)
4. **AI Powered**: Groq LLM for intelligent conversations (free tier)
5. **Enterprise Grade**: Professional UI, responsive, accessible, animated
6. **Instant Deploy**: One-click Vercel deployment from GitHub
7. **Global Access**: Works on any device, anywhere, no installation
8. **Scalable**: Next.js architecture ready for thousands of users

## 📝 License

MIT License - Free for all UNILAG students forever.

---

**Built with ❤️ for the Vercel Zero to Agent Competition • Lagos, Nigeria • May 2026**
