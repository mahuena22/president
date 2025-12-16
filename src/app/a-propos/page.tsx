import Image from 'next/image';
import { getWhatsAppLink } from '@/data/products';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFFDF7]">
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-[#1a1a1a] mb-4">
              À Propos du <span className="text-[#B8860B]">Président Djangoun</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Découvrez l'histoire et la vision derrière la marque
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&h=1000&fit=crop"
                alt="Le Président Djangoun"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-[#8B4513] mb-6">
                L'Homme derrière la Marque
              </h2>
              <div className="space-y-4 text-gray-600 text-lg">
                <p>
                  Le Président Djangoun est plus qu'un simple styliste - c'est un visionnaire 
                  qui a transformé la perception de la mode africaine dans le monde entier.
                </p>
                <p>
                  Né avec une passion pour les tissus traditionnels africains, il a su 
                  marier l'héritage ancestral du wax avec les tendances contemporaines 
                  pour créer un style unique et reconnaissable.
                </p>
                <p>
                  Chaque création du Président Djangoun raconte une histoire - celle de 
                  l'Afrique moderne, fière de ses racines et tournée vers l'avenir.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-20 h-20 bg-[#B8860B] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Notre Vision</h3>
              <p className="text-gray-600">
                Faire rayonner la mode africaine à travers le monde en proposant des 
                créations qui allient tradition et modernité.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-20 h-20 bg-[#8B4513] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Notre Passion</h3>
              <p className="text-gray-600">
                Le wax africain est notre toile de création. Nous y puisons notre 
                inspiration pour créer des pièces uniques et élégantes.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
              <div className="w-20 h-20 bg-[#B8860B] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#1a1a1a] mb-3">Nos Valeurs</h3>
              <p className="text-gray-600">
                Qualité, authenticité et innovation sont les piliers de notre marque. 
                Chaque vêtement est confectionné avec soin et attention.
              </p>
            </div>
          </div>

          <div className="bg-[#1a1a1a] rounded-3xl p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              L'Inspiration <span className="text-[#DAA520]">Wax Africaine</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-10">
              Le wax, ce tissu emblématique aux motifs colorés et symboliques, est au cœur 
              de notre identité. Nous sélectionnons les plus beaux tissus pour créer des 
              vêtements qui célèbrent l'art et la culture africaine, tout en répondant 
              aux exigences de l'élégance moderne.
            </p>
            <a 
              href={getWhatsAppLink('Bonjour, je souhaite en savoir plus sur vos créations.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#B8860B] text-white text-lg font-semibold rounded-lg hover:bg-[#DAA520] transition-all hover:scale-105"
            >
              Contactez-nous
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
