'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, use } from 'react';
import { products, getProductById, getWhatsAppLink, sizes } from '@/data/products';

interface Props {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: Props) {
  const { id } = use(params);
  const product = getProductById(id);
  const [selectedSize, setSelectedSize] = useState('M');

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FFFDF7] py-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-[#1a1a1a] mb-4">Produit non trouvé</h1>
          <Link href="/produits" className="text-[#B8860B] hover:underline">
            Retour aux produits
          </Link>
        </div>
      </div>
    );
  }

  const whatsappMessage = `Bonjour Président Djangoun, je veux commander ${product.name} taille ${selectedSize}`;

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'homme':
        return 'bg-[#8B4513]';
      case 'femme':
        return 'bg-[#B8860B]';
      case 'mixte':
        return 'bg-gradient-to-r from-[#8B4513] to-[#B8860B]';
      default:
        return 'bg-[#B8860B]';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'homme':
        return 'Homme';
      case 'femme':
        return 'Femme';
      case 'mixte':
        return 'Mixte';
      default:
        return category;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link 
          href="/produits"
          className="inline-flex items-center gap-2 text-[#8B4513] hover:text-[#B8860B] mb-8 transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Retour aux produits
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="relative h-[500px] lg:h-[700px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute top-6 right-6">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold uppercase text-white ${getCategoryColor(product.category)}`}>
                {getCategoryLabel(product.category)}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1a1a1a] mb-6">
              {product.name}
            </h1>
            
            <p className="text-3xl font-bold text-[#B8860B] mb-8">
              {product.price}
            </p>

            <div className="prose prose-lg text-gray-600 mb-8">
              <p>{product.description}</p>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-semibold text-[#1a1a1a] mb-4">Choisir la taille</h3>
              <div className="flex flex-wrap gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                      selectedSize === size
                        ? 'bg-[#B8860B] text-white'
                        : 'bg-white border-2 border-[#B8860B] text-[#B8860B] hover:bg-[#B8860B] hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <a 
                href={getWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] text-white text-lg font-semibold rounded-lg hover:bg-[#128C7E] transition-all hover:scale-105"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Commander sur WhatsApp
              </a>

              <Link 
                href="/produits"
                className="w-full flex items-center justify-center px-8 py-4 border-2 border-[#B8860B] text-[#B8860B] text-lg font-semibold rounded-lg hover:bg-[#B8860B] hover:text-white transition-all"
              >
                Voir d'autres produits
              </Link>
            </div>

            <div className="mt-10 p-6 bg-white rounded-xl shadow-md">
              <h3 className="text-lg font-semibold text-[#1a1a1a] mb-3">Informations</h3>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#B8860B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Wax africain authentique
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#B8860B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Confection sur mesure
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#B8860B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Livraison disponible
                </li>
                <li className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-[#B8860B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Retouches gratuites
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
