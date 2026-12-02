# Burney’s Sweets & More of Clayton

Official React + Vite multi-page digital storefront for **Burney’s Sweets & More of Clayton** (`312 E Main St, Clayton, NC 27520`).

## Pages & Features

- **Home & Flavors (`/`)**
  - Hero showcase with smooth-scroll & catering navigation
  - Live interactive Holiday Reservation Countdown widget
  - Digital Daily Showcase for all 4 signature stuffed croissants (Chocolate, Strawberry Cream Cheese, Bavarian Cream, Apple)
  - Location, live Eastern Time open/closed status, embedded map, and interactive E-Gift Card modal
- **Catering Boxes & Custom Pre-Orders (`/catering`)**
  - Structured packaging comparison (*The Morning Routine Office Dozen* & *The Elite Celebration Pastry Platter*)
  - Smart pre-order intake form that automatically excludes closed Sunday/Monday pickup dates and validates contact & event details

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Push to GitHub

1. Create a new empty repository on GitHub (e.g., `burneys-sweets-clayton`).
2. Link and push your local `main` branch:

```bash
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```

## Deploy to Vercel

- **Option 1 (GitHub Integration — Recommended):**
  1. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
  2. Vercel automatically detects **Vite** and uses the included `vercel.json` (SPA routing rewrites + asset caching).
  3. Click **Deploy**.
- **Option 2 (Vercel CLI):**

```bash
npx vercel --prod
```
