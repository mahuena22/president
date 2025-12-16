export interface Product {
  id: string;
  name: string;
  category: 'homme' | 'femme';
  description: string;
  image: string;
  price: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Ensemble Royale Wax Homme',
    category: 'homme',
    description: 'Un ensemble royal composé d\'une chemise et d\'un pantalon en wax authentique africain. Coupe moderne et élégante, parfait pour les grandes occasions. Motifs traditionnels revisités avec une touche contemporaine.',
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop',
    price: '150 000 FCFA'
  },
  {
    id: '2',
    name: 'Robe Princesse Wax',
    category: 'femme',
    description: 'Robe longue élégante en wax africain premium. Design fluide avec des détails dorés. Idéale pour les cérémonies et événements festifs.',
    image: 'https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=600&h=800&fit=crop',
    price: '120 000 FCFA'
  },
  {
    id: '3',
    name: 'Costume Président Wax',
    category: 'homme',
    description: 'Le costume signature du Président Djangoun. Wax premium avec finitions dorées. Un symbole d\'élégance et de puissance africaine.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop',
    price: '200 000 FCFA'
  },
  {
    id: '4',
    name: 'Ensemble Élégance Femme',
    category: 'femme',
    description: 'Ensemble deux pièces en wax pour femme moderne. Jupe crayon et haut assorti avec des motifs géométriques africains.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=800&fit=crop',
    price: '95 000 FCFA'
  },
  {
    id: '5',
    name: 'Chemise Luxe Wax',
    category: 'homme',
    description: 'Chemise en wax africain de haute qualité. Coupe slim fit avec col mao. Parfait pour un look décontracté chic.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&h=800&fit=crop',
    price: '65 000 FCFA'
  },
  {
    id: '6',
    name: 'Robe Cocktail Wax',
    category: 'femme',
    description: 'Robe cocktail mi-longue en wax coloré. Design moderne avec épaules dénudées. Parfaite pour les soirées.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop',
    price: '85 000 FCFA'
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const WHATSAPP_NUMBER = '22890000000';

export const getWhatsAppLink = (message: string): string => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
