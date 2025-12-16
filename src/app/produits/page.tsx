import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function ProductsPage() {
  const hommeProducts = products.filter(p => p.category === 'homme');
  const femmeProducts = products.filter(p => p.category === 'femme');

  return (
    <div className="min-h-screen bg-[#FFFDF7]">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
              Nos <span className="text-[#B8860B]">Créations</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Découvrez notre collection exclusive de vêtements en wax africain pour homme et femme
            </p>
          </div>

          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-bold text-[#8B4513] mb-8 flex items-center gap-3">
              <span className="w-12 h-1 bg-[#8B4513] rounded"></span>
              Collection Homme
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {hommeProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-[#B8860B] mb-8 flex items-center gap-3">
              <span className="w-12 h-1 bg-[#B8860B] rounded"></span>
              Collection Femme
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {femmeProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
