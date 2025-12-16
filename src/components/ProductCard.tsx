import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg card-hover">
      <div className="relative h-80 overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
            product.category === 'homme' 
              ? 'bg-[#8B4513] text-white' 
              : 'bg-[#B8860B] text-white'
          }`}>
            {product.category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">{product.name}</h3>
        <p className="text-[#B8860B] font-semibold text-lg mb-4">{product.price}</p>
        <Link 
          href={`/produits/${product.id}`}
          className="inline-block w-full text-center py-3 px-6 bg-[#B8860B] text-white rounded-lg font-medium hover:bg-[#8B4513] transition-colors"
        >
          Voir détails
        </Link>
      </div>
    </div>
  );
}
