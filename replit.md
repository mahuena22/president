# Le Président Djangoun - Site Vitrine

## Overview
Site vitrine moderne pour Le Président Djangoun, star de la mode africaine. Le site présente sa marque et ses créations uniques de vêtements en wax africain moderne pour homme et femme.

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Styling**: TailwindCSS v4
- **Language**: TypeScript
- **Port**: 5000

## Project Structure
```
src/
├── app/
│   ├── page.tsx           # Home page with hero section
│   ├── layout.tsx         # Root layout with Navbar/Footer
│   ├── globals.css        # Global styles and Tailwind
│   ├── produits/
│   │   ├── page.tsx       # Products listing page
│   │   └── [id]/page.tsx  # Product detail page
│   ├── a-propos/page.tsx  # About page
│   └── contact/page.tsx   # Contact page
├── components/
│   ├── Navbar.tsx         # Fixed navigation bar
│   ├── Footer.tsx         # Site footer
│   └── ProductCard.tsx    # Product card component
└── data/
    └── products.ts        # Product data and WhatsApp config
```

## Key Features
- Responsive design (mobile, tablet, desktop)
- Fixed navbar with smooth navigation
- Hero section with background image
- Product grid with hover animations
- WhatsApp integration for orders
- Gold (#B8860B) and brown (#8B4513) color scheme

## Configuration
- WhatsApp number: Update `WHATSAPP_NUMBER` in `src/data/products.ts`
- Products: Add/edit products in `src/data/products.ts`

## Commands
- `npm run dev` - Development server on port 5000
- `npm run build` - Production build
- `npm run start` - Production server on port 5000
