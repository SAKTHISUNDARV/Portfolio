# Sakthi Sundar – Personal Developer Portfolio

A modern, professional personal developer portfolio website designed for **Sakthi Sundar** (AI & Data Science Undergraduate & Aspiring Software Developer).

Built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**.

## 🎨 Design System

- **Main Background**: `#FFFFFF`
- **Secondary Background**: `#FAF9FF`
- **Primary Text**: `#111127`
- **Secondary Text**: `#626274`
- **Primary Accent**: `#5420C9`
- **Accent Hover**: `#4015A5`
- **Light Purple Surface**: `#F0EAFE`
- **Subtle Border**: `#E9E5F3`
- **Typography**: Inter / Manrope with Playfair Display monogram

## 📁 Project Architecture

```
src/
├── assets/                  # Static assets
├── components/
│   ├── Button.tsx           # Reusable accessible button with variants
│   ├── Hero.tsx             # Two-column hero section with orbital visual
│   ├── Navbar.tsx           # Sticky nav with SS monogram & mobile drawer
│   ├── SocialLinks.tsx      # Configurable GitHub, LinkedIn & Email links
│   └── Stats.tsx            # 4-item achievement & stats banner
├── data/
│   └── portfolio.ts         # Central configuration for content & links
├── pages/
│   └── Home.tsx             # Home page view with anchors for future sections
├── styles/
│   └── index.css            # Tailwind directives & smooth micro-animations
├── App.tsx                  # Root application component
└── main.tsx                 # React entry point
public/
├── images/
│   └── profile.png          # Replaceable profile portrait image
└── resume.pdf               # Downloadable resume PDF
```

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Run Local Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### Configure Contact Links

Set your public contact details in `.env`:

```env
VITE_LINKEDIN_URL=https://www.linkedin.com/in/your-actual-profile/
VITE_GITHUB_URL=https://github.com/your-actual-username
VITE_GMAIL_ADDRESS=your-public-email@example.com
```

These `VITE_` variables are included in the client-side app, so only use them for contact information you want to make public. Restart the development server after editing `.env`. Placeholder values are not rendered as active links.

## ⚙️ Updating Profile & Content

All personal information, social handles, statistics, and navigation items are configured in a single file:
[`src/data/portfolio.ts`](./src/data/portfolio.ts).

- **Profile Picture**: Replace [`public/images/profile.png`](./public/images/profile.png) with your own portrait photograph.
- **Resume File**: Replace [`public/resume.pdf`](./public/resume.pdf) with your updated resume PDF.
- **Social Links**: Configure GitHub, LinkedIn, and email in `.env`.
