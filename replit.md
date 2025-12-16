# Le Président Djangoun - Site Vitrine Mode Africaine

## Overview

Site vitrine moderne et élégant pour "Le Président Djangoun", star de la mode africaine. Le site présente une collection de vêtements en wax africain avec intégration WhatsApp pour les commandes.

## Recent Changes

- **16 Dec 2025**: Création complète du site avec toutes les pages
  - Page Accueil avec section héro, collection phare, et section "Qui suis-je"
  - Page Produits avec 16 articles (Homme/Femme/Mixte) en grille responsive
  - Page Détails produit avec sélection de taille et bouton WhatsApp prérempli
  - Page À propos avec biographie et citation inspirante
  - Configuration Next.js pour images Unsplash et origines de développement

## Project Architecture

```
src/
├── app/
│   ├── page.tsx              # Page d'accueil
│   ├── layout.tsx            # Layout principal avec Navbar et Footer
│   ├── globals.css           # Styles globaux et thème
│   ├── produits/
│   │   ├── page.tsx          # Liste des produits
│   │   └── [id]/page.tsx     # Détails d'un produit
│   ├── a-propos/page.tsx     # Page À propos
│   └── contact/page.tsx      # Page Contact
├── components/
│   ├── Navbar.tsx            # Navigation responsive
│   ├── Footer.tsx            # Pied de page
│   └── ProductCard.tsx       # Carte produit réutilisable
└── data/
    └── products.ts           # Données des produits et fonctions WhatsApp
```

## Key Features

- **16 produits** avec catégories Homme, Femme et Mixte
- **Intégration WhatsApp** avec messages préremplis incluant nom du produit et taille
- **Design responsive** : 2 colonnes mobile, 3-4 colonnes desktop
- **Sélection de taille** sur la page détail produit (XS à XXL)
- **Animations** au hover sur les cartes produits

## Color Scheme

- Couleur principale (Or): `#B8860B`
- Couleur accent (Marron): `#8B4513`
- Fond clair: `#FFFDF7`
- Texte sombre: `#1a1a1a`

## Technical Stack

- Next.js 16 avec App Router et Turbopack
- TailwindCSS pour le styling
- TypeScript pour la sécurité du typage
- Images hébergées sur Unsplash

## WhatsApp Configuration

Le numéro WhatsApp est configuré dans `src/data/products.ts`:
```typescript
export const WHATSAPP_NUMBER = '22890000000';
```

Pour modifier le numéro, éditez cette constante.
