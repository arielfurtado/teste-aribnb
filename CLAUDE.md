# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Coastal Stays** property rental website built with Next.js 15, featuring properties in Búzios (Brazil) and Orlando (USA). The project is optimized for performance, SEO, and responsive design.

**Tech Stack:**
- **Next.js 15.4.2** with App Router
- **React 19.1.0** (no TypeScript)
- **CSS Modules** for styling
- **Turbopack** for development
- **Vercel** deployment ready

## Essential Commands

```bash
# Development server with Turbopack
yarn dev

# Production build
yarn build

# Start production server
yarn start

# Run ESLint
yarn lint

# Install dependencies
yarn install
```

## Architecture & Structure

### App Router Pages
- **Home** (`src/app/page.js`) - Landing page with hero section, features, and property previews
- **Property Listing** (`src/app/imoveis/page.js`) - Filterable grid of all properties
- **Property Details** (`src/app/imovel/[id]/page.js`) - Individual property page with gallery and booking info

### Components (`src/components/`)
- **Header.js** - Navigation with city filters and responsive design
- **Footer.js** - Site footer with contact information
- **PropertyCard.js** - Reusable property preview card with hover effects

### Data Layer (`src/data/`)
- **properties.js** - Mock data for 10 properties (5 Búzios + 5 Orlando)
- Helper functions: `getPropertyById()`, `getPropertiesByCity()`

### Utilities (`src/utils/`)
- **metadata.js** - SEO optimization utilities and Open Graph configuration

## Key Features

### Property System
- **Dual Location**: Properties in Búzios (🇧🇷) and Orlando (🇺🇸)
- **Rich Data**: Images, amenities, bed types, pricing, location details
- **Filtering**: By city with URL params (`/imoveis?city=buzios`)

### Performance Optimizations
- Next.js Image optimization with WebP/AVIF support
- CSS Modules for scoped styling
- Lazy loading and prefetching
- Compressed assets and minification
- GPU acceleration for animations

### SEO & Accessibility
- Dynamic metadata generation per property
- Open Graph and Twitter Cards
- Semantic HTML structure
- Focus states and keyboard navigation
- Reduced motion support

## Data Structure

Each property contains:
```javascript
{
  id: number,
  title: string,
  location: string,
  city: 'buzios' | 'orlando',
  price: string,
  images: string[],
  mainImage: string,
  description: string,
  amenities: string[],
  bedrooms: number,
  bathrooms: number,
  guests: number,
  bedTypes: string[],
  area: string
}
```

## Styling System

- **Global Styles**: Reset, typography, utilities in `globals.css`
- **CSS Modules**: Component-specific styles with `.module.css`
- **Responsive Design**: Mobile-first with 640px, 768px, 1024px breakpoints
- **Color Palette**: Blue primary (#2563eb), neutral grays, semantic colors
- **Typography**: Geist Sans/Mono fonts with variable font loading

## Configuration

### Next.js Config (`next.config.mjs`)
- Image optimization with remote patterns
- Compression and minification
- Console removal in production
- SWC compiler optimizations

### Path Aliases (`jsconfig.json`)
- `@/*` maps to `./src/*`

## Development Guidelines

### Component Patterns
- Functional components with hooks
- CSS Modules for styling
- Next.js Image for all images
- Semantic HTML structure

### File Naming
- PascalCase for components
- kebab-case for pages/routes
- camelCase for utilities

### Performance Best Practices
- Use Next.js Image with proper sizing
- Implement lazy loading where appropriate
- Minimize bundle size with tree shaking
- Optimize Core Web Vitals

## Deployment

### Vercel Configuration
- Zero-config deployment
- Automatic HTTPS and CDN
- Environment variables support
- Preview deployments for PRs

### Build Optimization
- Static generation where possible
- Optimized bundle splitting
- Asset compression
- Performance monitoring ready

## Future Integration Notes

The codebase is prepared for WordPress Headless integration:
- Clean separation of data layer (`src/data/properties.js`)
- Flexible component architecture
- SEO utilities ready for dynamic content
- Image optimization configured for external sources