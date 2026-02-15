# Laucha Performance App - Deployment Guide

## Quick Start (Local)

```bash
# Install dependencies
bun install

# Run development server
bun run dev

# Open http://localhost:3000
```

## Deploy to Vercel (Free, Recommended for iPhone Testing)

1. Create account at vercel.com
2. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```
3. Deploy:
   ```bash
   cd /home/z/my-project
   vercel
   ```
4. Your app will be live at `https://your-app-name.vercel.app`

## Deploy to Netlify (Alternative)

1. Build the project:
   ```bash
   bun run build
   ```
2. Upload the `.next` folder to Netlify

## iPhone 11 Specific Optimizations

The app includes:
- iOS Safari viewport fix (100dvh)
- Safe area insets for notch/home indicator
- Touch-optimized targets (44px minimum)
- WebKit-optimized scrolling
- PWA-ready meta tags

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Main app entry
│   ├── layout.tsx        # Root layout with PWA meta
│   └── globals.css       # Global styles + iOS fixes
├── components/
│   ├── modules/          # Main app modules
│   │   ├── TodayModule.tsx
│   │   ├── ProgressModule.tsx
│   │   ├── LibraryModule.tsx
│   │   └── AICoach.tsx
│   ├── training/         # Pintus methodology
│   ├── nutrition/        # Collins methodology
│   ├── mental/           # Abrahams methodology
│   ├── planning/         # MD-X calendar, pre-season
│   └── tracking/         # Body comp, performance
└── lib/
    ├── performance-data.ts  # MD-X microcycle data
    ├── exercise-coaching.ts # GPBT circuits
    └── db.ts                # Prisma client
```

## Features Implemented

### Pintus (Training) - 85%
- ✅ MAS Testing Center
- ✅ Interval Calculators (30-30, 15-15, 1000m)
- ✅ MD-X Microcycle Calendar
- ✅ 6-Week Pre-Season Program
- ✅ 180-min Peak Load Session
- ✅ GPBT Solo CDM Circuit
- ✅ ACWR Load Tracking
- ✅ Off-Season Protocol

### Collins (Nutrition) - 90%
- ✅ FFTWR Carb Periodization
- ✅ Performance Plate Guide
- ✅ Match Day Nutrition Timeline
- ✅ Protein Distribution Clock
- ✅ 3 Rs Recovery Protocol
- ✅ GI Food Database
- ✅ Ergogenic Aids Tracker
- ✅ Sweat Rate Calculator

### Abrahams (Psychology) - 95%
- ✅ Mental Tools Hub (10 techniques)
- ✅ Free Agent Toolkit (7 strategies)
- ✅ Game Face Configuration
- ✅ Visualization Scripts
- ✅ Interactive Journal
- ✅ Mental Cues Library
- ✅ Morning/Evening Routines
