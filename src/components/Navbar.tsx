'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl sm:text-2xl font-bold text-[#B8860B] hover:text-[#DAA520] transition-colors">
            Le Président Djangoun
          </Link>
          
          <button 
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6 text-[#8B4513]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-[#8B4513] hover:text-[#B8860B] transition-colors font-medium">
              Accueil
            </Link>
            <Link href="/produits" className="text-[#8B4513] hover:text-[#B8860B] transition-colors font-medium">
              Produits
            </Link>
            <Link href="/a-propos" className="text-[#8B4513] hover:text-[#B8860B] transition-colors font-medium">
              À propos
            </Link>
            <Link href="/contact" className="text-[#8B4513] hover:text-[#B8860B] transition-colors font-medium">
              Contact
            </Link>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block py-2 text-[#8B4513] hover:text-[#B8860B] transition-colors font-medium" onClick={() => setIsOpen(false)}>
              Accueil
            </Link>
            <Link href="/produits" className="block py-2 text-[#8B4513] hover:text-[#B8860B] transition-colors font-medium" onClick={() => setIsOpen(false)}>
              Produits
            </Link>
            <Link href="/a-propos" className="block py-2 text-[#8B4513] hover:text-[#B8860B] transition-colors font-medium" onClick={() => setIsOpen(false)}>
              À propos
            </Link>
            <Link href="/contact" className="block py-2 text-[#8B4513] hover:text-[#B8860B] transition-colors font-medium" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
