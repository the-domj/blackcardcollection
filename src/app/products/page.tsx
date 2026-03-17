import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProductsHero from './components/ProductsHero';
import ProductCatalog from './components/ProductCatalog';
import ProductsCTA from './components/ProductsCTA';

export default function ProductsPage() {
  return (
    <main className="bg-luxury-bg min-h-screen">
      <Header />
      <ProductsHero />
      <ProductCatalog />
      <ProductsCTA />
      <Footer />
    </main>
  );
}