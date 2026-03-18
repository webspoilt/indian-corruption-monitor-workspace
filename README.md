# 🔍 CID: Corruption Intelligence Dashboard

![CID Banner](https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=1200)

**cid-workspace** is a specialized version of the India Corruption Monitor. It is a full-stack, eye-catching dashboard built with Next.js, explicitly designed to identify corruption hotspots, track questionable spending algorithms, and isolate problematic tenders using static and machine-learning flagged risk profiles.

## ✨ Features

*   🌍 **Live Threat Map**: Powered by interactive graphics to quickly gauge state-level risk via "Corruption Severity hotspots."
*   👤 **High-Risk Official Profiles**: A rich tracking system detailing asset multipliers, pending cases, and dynamic AI-flagged risk scores.
*   📋 **Suspect Tender Feed**: Real-time ticker of "Single Bid Submissions," "Bidder Cartels," and "Price manipulations" pulled straight from the SQLite database.
*   📊 **Financial Distillation**: Quick readouts to see the status of Active Investigations, Assets Traced, and Resolved Cases.
*   ⚡ **Extremely Fast & SEO-Ready**: Entirely built on Next.js 14 App Router with React Server Components.

## 🛠 Tech Stack

*   **Frontend**: Next.js 14 (App Router), React, Framer Motion (for eye-catching animations)
*   **Styling**: Tailwind CSS, shadcn/ui components
*   **Database**: SQLite via **Prisma ORM**
*   **Deployment**: Vercel-ready!

## 🚀 Getting Started Locally

1. **Install dependencies**
   We strongly recommend using `bun` for blazingly fast installations.
   ```bash
   bun install
   ```

2. **Initialize Database**
   This command automatically creates your local SQLite database inside your workspace based on the `schema.prisma` rules.
   ```bash
   bunx prisma db push
   ```

3. **Seed Database**
   Fill your application with initial analytic data so you can view the dashboard out of the box.
   ```bash
   bun run prisma/seed.ts
   ```

4. **Run Development Server**
   ```bash
   bun run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## ☁️ Deploying to Vercel

The application is thoroughly verified to deploy cleanly on Vercel without build issues. 

1. Push your code to your GitHub repository.
2. Sign in to [Vercel](https://vercel.com).
3. Select "Add New Project" and choose your repository.
4. **Important**: Under **Environment Variables**, you *do not* need to add SQLite configuration variables for temporary static testing, but for production, you should switch your Prisma schema to an edge-compatible provider like PostgreSQL or Neon and provide the `DATABASE_URL`.
5. Click **Deploy**.

## 🤝 Contributing
Issues and Pull Requests are heavily encouraged! To ensure UI consistency, please remember to utilize standard standard Shadcn/Tailwind design palettes.
