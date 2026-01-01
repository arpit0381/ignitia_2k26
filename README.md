# Ignitia 2k26 - Festival Website

A modern, immersive festival website built with Next.js, TypeScript, GSAP, and React Three Fiber.

## Features

- **Immersive 3D Hero Section**: Interactive particle sphere and stars using React Three Fiber.
- **Smooth Animations**: complex scroll-triggered reveals using GSAP ScrollTrigger.
- **Responsive Design**: Pixel-perfect layout for Mobile, Tablet, and Desktop.
- **Modern Styling**: SCSS Modules with variables, mixins, and glassmorphism effects.
- **Performance Optimized**: Lazy loading of 3D scenes and components.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: SCSS Modules
- **Animation**: GSAP (GreenSock Animation Platform)
- **3D Graphics**: Three.js, React-Three-Fiber, Drei

## Getting Started

### Prerequisites

Ensure you have Node.js installed (v18+ recommended).

### Installation

1. Navigate to the project directory:
   ```bash
   cd "e:\ignitia 2k26\website"
   ```

2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
   *Note: Use `--legacy-peer-deps` to avoid potential React version conflicts with some Three.js libraries.*

### Running Development Server

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

Then start the production server:

```bash
npm start
```

## Project Structure

- `src/app`: App Router pages and layout.
- `src/components`: Reusable UI components (Hero, Navbar, About, etc.).
- `src/styles`: Global SCSS variables, mixins, and resets.
- `public`: Static assets (images, fonts).

## Customization

- **Colors & Fonts**: Edit `src/styles/_variables.scss` to change the theme.
- **Content**: Update text in individual component files (e.g., `Hero.tsx`, `About.tsx`).

---

**Ignitia 2k26** - Unleash the Future.
