# Wheel Shift - Car Marketplace Landing Page

## Project info

A modern, responsive landing page for Wheel Shift - a trusted car marketplace platform where users can buy and sell cars with confidence.

## How to run this project

Follow these steps to get the project running locally:

```sh
# Step 1: Clone the repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate to the project directory
cd wheel-shift-landing

# Step 3: Install the necessary dependencies
npm install

# Step 4: Start the development server
npm run dev
```

The development server will start on `http://localhost:8080` with hot-reloading enabled.

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run build:dev` - Build the project in development mode
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check for code quality issues

## What technologies are used for this project?

This project is built with:

- **Vite** - Fast build tool and development server
- **TypeScript** - Type-safe JavaScript development
- **React** - UI library for building user interfaces
- **shadcn/ui** - Modern UI components built on Radix UI
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful & consistent icon library

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components (shadcn/ui)
│   ├── Header.tsx      # Site header with navigation
│   ├── Hero.tsx        # Hero section
│   ├── FeaturedListings.tsx # Featured car listings
│   ├── SearchSection.tsx   # Car search functionality
│   ├── HowItWorks.tsx     # How it works section
│   ├── Testimonials.tsx   # Customer testimonials
│   ├── AdminHighlight.tsx # Admin features section
│   ├── CTABanner.tsx     # Call-to-action section
│   └── Footer.tsx       # Site footer
├── assets/             # Static assets (images, logos)
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── pages/              # Page components
```

## Features

- **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- **Modern UI** - Clean, professional design with smooth animations
- **Component Library** - Built with reusable shadcn/ui components
- **Type Safety** - Full TypeScript support
- **Performance** - Optimized build with Vite
- **Accessibility** - WCAG compliant components
