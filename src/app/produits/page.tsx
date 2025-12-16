import ProductCard from '@/components/ProductCard';
import { products, getWhatsAppLink } from '@/data/products';

export default function ProductsPage() {
  const hommeProducts = products.filter(p => p.category === 'homme');
  const femmeProducts = products.filter(p => p.category === 'femme');
  const mixteProducts = products.filter(p => p.category === 'mixte');

  return (
    <div className="min-h-screen bg-[#FFFDF7]">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
              Nos <span className="text-[#B8860B]">Créations</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Découvrez notre collection exclusive de {products.length} vêtements en wax africain pour homme, femme et mixte
            </p>
          </div>

          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-bold text-[#8B4513] mb-8 flex items-center gap-3">
              <span className="w-12 h-1 bg-[#8B4513] rounded"></span>
              Collection Homme
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
              {hommeProducts.map((product) => (
                <ProductCard key={product.id} product={product} showWhatsApp />
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-bold text-[#B8860B] mb-8 flex items-center gap-3">
              <span className="w-12 h-1 bg-[#B8860B] rounded"></span>
              Collection Femme
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
              {femmeProducts.map((product) => (
                <ProductCard key={product.id} product={product} showWhatsApp />
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3">
              <span className="w-12 h-1 bg-gradient-to-r from-[#8B4513] to-[#B8860B] rounded"></span>
              <span className="bg-gradient-to-r from-[#8B4513] to-[#B8860B] bg-clip-text text-transparent">Collection Mixte</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
              {mixteProducts.map((product) => (
                <ProductCard key={product.id} product={product} showWhatsApp />
              ))}
            </div>
          </div>

          <div className="text-center bg-[#1a1a1a] rounded-3xl p-10 md:p-16">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Vous avez trouvé votre <span className="text-[#DAA520]">coup de cœur</span> ?
            </h2>
            <p className="text-gray-400 mb-8">
              Commandez directement via WhatsApp avec un message personnalisé
            </p>
            <a 
              href={getWhatsAppLink('Bonjour Président Djangoun, je souhaite commander un vêtement de votre collection.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] text-white text-lg font-semibold rounded-lg hover:bg-[#128C7E] transition-all hover:scale-105"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Commander sur WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
