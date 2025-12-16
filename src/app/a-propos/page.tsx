import Image from 'next/image';
import Link from 'next/link';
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
                  <span className="font-bold text-[#B8860B]">Le Président Djangoun</span> est plus qu'un simple styliste - c'est un visionnaire 
                  qui a transformé la perception de la mode africaine dans le monde entier.
                </p>
                <p>
                  Né à Lomé, au Togo, dans une famille de tisserands traditionnels, il a grandi 
                  entouré des plus beaux tissus wax d'Afrique de l'Ouest. Dès son plus jeune âge, 
                  il a développé une passion pour l'art de transformer ces étoffes colorées en 
                  œuvres vestimentaires.
                </p>
                <p>
                  Après des études de design à Accra et Paris, il a fondé sa maison de couture 
                  en 2008 avec une vision claire : marier l'héritage ancestral du wax avec les 
                  tendances contemporaines pour créer un style unique et reconnaissable.
                </p>
                <p>
                  Aujourd'hui, Le Président Djangoun habille des personnalités du monde entier 
                  et continue de faire rayonner la mode africaine sur les plus grandes scènes 
                  internationales.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#B8860B] to-[#DAA520] rounded-3xl p-10 md:p-16 text-center mb-20">
            <svg className="w-16 h-16 text-white/80 mx-auto mb-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
            <blockquote className="text-2xl md:text-3xl font-bold text-white mb-6 italic">
              "La mode africaine n'est pas un style, c'est une identité. 
              Porter le wax, c'est porter l'âme de tout un continent."
            </blockquote>
            <p className="text-white/80 text-lg">— Le Président Djangoun</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center card-hover">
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

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center card-hover">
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

            <div className="bg-white p-8 rounded-2xl shadow-lg text-center card-hover">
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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-[#B8860B] mb-2">15+</p>
              <p className="text-gray-600">Années d'expérience</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-[#8B4513] mb-2">5000+</p>
              <p className="text-gray-600">Clients satisfaits</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-[#B8860B] mb-2">200+</p>
              <p className="text-gray-600">Créations uniques</p>
            </div>
            <div className="text-center">
              <p className="text-4xl md:text-5xl font-bold text-[#8B4513] mb-2">20+</p>
              <p className="text-gray-600">Pays clients</p>
            </div>
          </div>

          <div className="bg-[#1a1a1a] rounded-3xl p-10 md:p-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Prêt à rejoindre la <span className="text-[#DAA520]">famille Djangoun</span> ?
            </h2>
            <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-10">
              Découvrez notre collection et laissez-vous séduire par l'élégance africaine. 
              Chaque pièce est une invitation au voyage, une célébration de notre héritage.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                href="/produits"
                className="px-8 py-4 bg-[#B8860B] text-white text-lg font-semibold rounded-lg hover:bg-[#DAA520] transition-all hover:scale-105"
              >
                Voir la collection
              </Link>
              <a 
                href={getWhatsAppLink('Bonjour Président Djangoun, je souhaite en savoir plus sur vos créations.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] text-white text-lg font-semibold rounded-lg hover:bg-[#128C7E] transition-all hover:scale-105"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Contactez-nous
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
