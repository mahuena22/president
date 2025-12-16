export interface Product {
  id: string;
  name: string;
  category: 'homme' | 'femme' | 'mixte';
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
  },
  {
    id: '7',
    name: 'Tunique Africaine Mixte',
    category: 'mixte',
    description: 'Tunique unisexe en wax authentique. Coupe ample et confortable, parfaite pour toutes les occasions. Design moderne et intemporel.',
    image: 'https://images.unsplash.com/photo-1516802273409-68526ee1bdd6?w=600&h=800&fit=crop',
    price: '55 000 FCFA'
  },
  {
    id: '8',
    name: 'Pantalon Wax Premium',
    category: 'mixte',
    description: 'Pantalon en wax de qualité supérieure. Coupe droite élégante, disponible en plusieurs tailles. Convient à tous les styles.',
    image: 'https://images.unsplash.com/photo-1521566652839-697aa473761a?w=600&h=800&fit=crop',
    price: '45 000 FCFA'
  },
  {
    id: '9',
    name: 'Veste Cérémonie Homme',
    category: 'homme',
    description: 'Veste de cérémonie en wax africain brodé. Finitions dorées et boutons personnalisés. L\'élégance africaine à son apogée.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=800&fit=crop',
    price: '180 000 FCFA'
  },
  {
    id: '10',
    name: 'Robe Sirène Wax',
    category: 'femme',
    description: 'Robe sirène époustouflante en wax. Coupe ajustée mettant en valeur les courbes. Idéale pour les grandes occasions.',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&h=800&fit=crop',
    price: '140 000 FCFA'
  },
  {
    id: '11',
    name: 'Chemise Col Mandarin',
    category: 'homme',
    description: 'Chemise à col mandarin en wax raffiné. Look moderne et élégant pour les hommes distingués.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=800&fit=crop',
    price: '70 000 FCFA'
  },
  {
    id: '12',
    name: 'Jupe Longue Wax',
    category: 'femme',
    description: 'Jupe longue fluide en wax coloré. Motifs traditionnels africains. Élégance et confort au quotidien.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop',
    price: '50 000 FCFA'
  },
  {
    id: '13',
    name: 'Ensemble Décontracté Mixte',
    category: 'mixte',
    description: 'Ensemble décontracté unisexe en wax léger. Parfait pour le quotidien avec une touche africaine.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&h=800&fit=crop',
    price: '75 000 FCFA'
  },
  {
    id: '14',
    name: 'Blouson Wax Moderne',
    category: 'mixte',
    description: 'Blouson moderne en wax africain. Design contemporain avec fermeture éclair. Style urbain africain.',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop',
    price: '110 000 FCFA'
  },
  {
    id: '15',
    name: 'Boubou Grand Luxe',
    category: 'homme',
    description: 'Boubou traditionnel revisité en wax premium. Broderies dorées et finitions soignées. Pour les grandes cérémonies.',
    image: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&h=800&fit=crop',
    price: '250 000 FCFA'
  },
  {
    id: '16',
    name: 'Robe Bustier Wax',
    category: 'femme',
    description: 'Robe bustier glamour en wax africain. Design audacieux et féminin. Parfaite pour briller en soirée.',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=800&fit=crop',
    price: '130 000 FCFA'
  }
];

export const featuredProducts = products.slice(0, 6);

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};

export const WHATSAPP_NUMBER = '22890000000';

export const getWhatsAppLink = (message: string): string => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
