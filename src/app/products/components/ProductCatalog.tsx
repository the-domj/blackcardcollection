'use client';

import React, { useState, useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  features: string[];
  image: string;
  alt: string;
  badge?: string;
}

type CategoryKey = 'all' | 'handbags' | 'sunglasses' | 'scarves' | 'timepieces' | 'jewelry';

const CATEGORIES: {key: CategoryKey;label: string;count: number;}[] = [
{ key: 'all', label: 'All Items', count: 15 },
{ key: 'handbags', label: 'Handbags', count: 3 },
{ key: 'sunglasses', label: 'Sunglasses', count: 4 },
{ key: 'scarves', label: 'Scarves', count: 3 },
{ key: 'timepieces', label: 'Timepieces', count: 3 },
{ key: 'jewelry', label: 'Jewelry', count: 2 }];


const PRODUCTS: Product[] = [
// Handbags
{
  id: 'hb-001',
  name: 'GG Marmont Shoulder Bag',
  brand: 'Gucci',
  category: 'handbags',
  description: 'The iconic GG Marmont in supple matelassé leather with a distinctive chevron design and double G hardware.',
  features: ['Premium matelassé leather', 'Gold-toned hardware', 'Adjustable strap', 'Original dust bag included'],
  image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
  alt: 'Gucci GG Marmont shoulder bag in premium leather with gold hardware',
  badge: 'Most Requested'
},
{
  id: 'hb-002',
  name: 'Ophidia GG Tote',
  brand: 'Gucci',
  category: 'handbags',
  description: 'A spacious tote crafted in signature GG Supreme canvas with Web stripe detailing and leather trim.',
  features: ['GG Supreme canvas', 'Web stripe detail', 'Spacious interior', 'Factory packaging'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1551a92d9-1769743822052.png",
  alt: 'Gucci Ophidia tote bag in GG Supreme canvas with leather trim'
},
{
  id: 'hb-003',
  name: 'Diana Medium Tote',
  brand: 'Gucci',
  category: 'handbags',
  description: 'Reimagined from the House\'s archives, the Diana tote in smooth leather with the iconic bamboo handles.',
  features: ['Smooth calfskin leather', 'Bamboo top handles', 'Archive-inspired design', 'Dust bag included'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a7f4e6c1-1772732475580.png",
  alt: 'Gucci Diana medium tote in smooth leather with bamboo handles'
},
// Sunglasses
{
  id: 'sg-001',
  name: 'BB0096S Oversized',
  brand: 'Balenciaga',
  category: 'sunglasses',
  description: 'Signature oversized square frame in acetate with BB logo temples. Arrives in original factory case.',
  features: ['100% UV protection', 'Original factory case', 'BB logo hardware', 'Acetate frame'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_125b228d4-1773075741117.png",
  alt: 'Balenciaga oversized square sunglasses with BB logo in black acetate',
  badge: 'Factory Packaged'
},
{
  id: 'sg-002',
  name: 'SL 574 Cat Eye',
  brand: 'Saint Laurent',
  category: 'sunglasses',
  description: 'The SL 574 features a refined cat-eye silhouette in premium acetate with gold-tone metal accents.',
  features: ['Cat-eye silhouette', 'Premium acetate', 'Gold-tone accents', 'Original case & cloth'],
  image: "https://images.unsplash.com/photo-1650417137577-6d7c0e0b359e",
  alt: 'Saint Laurent cat eye sunglasses in tortoiseshell acetate with gold accents'
},
{
  id: 'sg-003',
  name: 'GG1300S Round',
  brand: 'Gucci',
  category: 'sunglasses',
  description: 'Round metal frame sunglasses with gradient lenses and the House\'s signature interlocking G detail.',
  features: ['Metal frame', 'Gradient lenses', 'Interlocking G detail', 'Gucci case included'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1d457c814-1770704203338.png",
  alt: 'Gucci round metal frame sunglasses with gradient lenses and GG logo'
},
{
  id: 'sg-004',
  name: 'VE4406 Shield',
  brand: 'Valentino',
  category: 'sunglasses',
  description: 'Bold shield-style sunglasses featuring Valentino\'s iconic VLogo stud detailing in gold-tone metal.',
  features: ['Shield silhouette', 'VLogo stud detail', '100% UV protection', 'Premium case'],
  image: "https://images.unsplash.com/photo-1584096009758-ccaaabe4bd76",
  alt: 'Valentino shield sunglasses with VLogo stud detailing in gold metal'
},
// Scarves
{
  id: 'sc-001',
  name: 'Heritage Check Cashmere',
  brand: 'Burberry',
  category: 'scarves',
  description: 'The iconic Burberry check in 100% cashmere, a timeless piece that defines British luxury heritage.',
  features: ['100% cashmere', 'Iconic Heritage check', 'Fringe detailing', 'Burberry gift box'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b06e5af0-1773728754631.png",
  alt: 'Burberry Heritage Check cashmere scarf in classic tan and black plaid pattern',
  badge: 'Iconic Design'
},
{
  id: 'sc-002',
  name: 'GG Wool Scarf',
  brand: 'Gucci',
  category: 'scarves',
  description: 'A luxurious wool scarf featuring the iconic GG motif in a refined color palette with fringe hem.',
  features: ['Wool blend', 'GG motif jacquard', 'Fringe hem', 'Gucci gift packaging'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_17658a41c-1767218294100.png",
  alt: 'Gucci GG motif wool scarf with fringe hem in neutral tones'
},
{
  id: 'sc-003',
  name: 'Logo Silk Scarf',
  brand: 'Givenchy',
  category: 'scarves',
  description: 'A refined silk scarf featuring Givenchy\'s 4G logo pattern in a rich, saturated palette.',
  features: ['100% silk', '4G logo pattern', 'Hand-rolled edges', 'Original Givenchy box'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1aa64fee2-1773728757461.png",
  alt: 'Givenchy silk scarf with 4G logo pattern in vibrant colors with hand-rolled edges'
},
// Timepieces
{
  id: 'tp-001',
  name: 'G-Timeless Automatic',
  brand: 'Gucci',
  category: 'timepieces',
  description: 'The G-Timeless features a clean dial with applied logo and a stainless steel bracelet with GG clasp.',
  features: ['Swiss automatic movement', 'Sapphire crystal', 'Stainless steel', 'Factory packaging'],
  image: "https://images.unsplash.com/photo-1681091637874-bbfd7f63dbc5",
  alt: 'Gucci G-Timeless automatic watch with silver dial and stainless steel bracelet',
  badge: 'Swiss Movement'
},
{
  id: 'tp-002',
  name: 'Medusa Infinite',
  brand: 'Versace',
  category: 'timepieces',
  description: 'The Medusa Infinite watch features Versace\'s iconic Medusa head at 12 o\'clock on a bold dial.',
  features: ['Quartz movement', 'Medusa head detail', 'IP gold-tone case', 'Versace box included'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_122c728f3-1767279722917.png",
  alt: 'Versace Medusa Infinite watch with gold-tone case and iconic Medusa head detail'
},
{
  id: 'tp-003',
  name: 'Skull P2P Chrono',
  brand: 'Philipp Plein',
  category: 'timepieces',
  description: 'Bold chronograph watch featuring the Plein skull motif on the dial with a high-polished steel case.',
  features: ['Chronograph function', 'Skull motif dial', 'High-polish steel', 'Luxury box set'],
  image: "https://images.unsplash.com/photo-1540858134900-543d7b75602d",
  alt: 'Philipp Plein skull chronograph watch with high-polished steel case'
},
// Jewelry
{
  id: 'jw-001',
  name: 'Pavé Diamond Cuff',
  brand: 'Artisan Collection',
  category: 'jewelry',
  description: 'A statement cuff bracelet set with certified pavé diamonds in 18k white gold by master artisans.',
  features: ['18k white gold', 'Certified diamonds', 'Hand-crafted', 'Premium jewel box'],
  image: "https://images.unsplash.com/photo-1720528347585-02ae5d2504bf",
  alt: 'Diamond pavé cuff bracelet in 18k white gold with certified gemstones',
  badge: 'Certified Gemstones'
},
{
  id: 'jw-002',
  name: 'Emerald Statement Necklace',
  brand: 'Artisan Collection',
  category: 'jewelry',
  description: 'A hand-crafted necklace featuring vivid certified emeralds set in 18k yellow gold with diamond accents.',
  features: ['18k yellow gold', 'Certified emeralds', 'Diamond accents', 'Artisan crafted'],
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_11023315f-1767338786213.png",
  alt: 'Emerald statement necklace in 18k yellow gold with certified emeralds and diamond accents'
}];


const ProductCatalog: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [visibleProducts, setVisibleProducts] = useState<Product[]>(PRODUCTS);
  const [animating, setAnimating] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal-on-scroll');
            reveals.forEach((el) => el.classList.add('revealed'));
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleCategoryChange = (cat: CategoryKey) => {
    if (cat === activeCategory) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveCategory(cat);
      setVisibleProducts(cat === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === cat));
      setAnimating(false);
    }, 250);
  };

  return (
    <section ref={sectionRef} className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Category Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto pb-4 mb-12 reveal-on-scroll scrollbar-hide">
          {CATEGORIES.map((cat) =>
          <button
            key={cat.key}
            onClick={() => handleCategoryChange(cat.key)}
            className={`shrink-0 px-6 py-3 rounded-sm text-[10px] font-bold uppercase tracking-widest transition-all duration-300 border ${
            activeCategory === cat.key ?
            'bg-gold text-luxury-bg border-gold' : 'border-luxury-border text-luxury-muted hover:border-gold/50 hover:text-gold'}`
            }>
            
              {cat.label}
              <span className={`ml-2 text-[8px] ${activeCategory === cat.key ? 'text-luxury-bg/60' : 'text-luxury-dim'}`}>
                ({cat.count})
              </span>
            </button>
          )}
        </div>

        {/* Products Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-opacity duration-250 ${
          animating ? 'opacity-0' : 'opacity-100'}`
          }>
          
          {visibleProducts.map((product, i) =>
          <ProductCard key={product.id} product={product} index={i} />
          )}
        </div>

        {/* Empty state */}
        {visibleProducts.length === 0 &&
        <div className="text-center py-24">
            <p className="font-display text-2xl text-luxury-dim">No products found</p>
          </div>
        }
      </div>
    </section>);

};

const ProductCard: React.FC<{product: Product;index: number;}> = ({ product, index }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              if (cardRef.current) {
                cardRef.current.style.opacity = '1';
                cardRef.current.style.transform = 'translateY(0)';
              }
            }, index % 6 * 80);
          }
        });
      },
      { threshold: 0.1 }
    );
    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={cardRef}
      className="product-card rounded-2xl overflow-hidden group"
      style={{
        opacity: 0,
        transform: 'translateY(24px)',
        transition: 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.16,1,0.3,1), border-color 0.4s ease, box-shadow 0.4s ease'
      }}>
      
      {/* Image */}
      <div className="card-image relative h-64 overflow-hidden bg-luxury-surface">
        <AppImage
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover" />
        
        {/* Badge */}
        {product.badge &&
        <div className="absolute top-4 left-4 z-10">
            <span className="text-[7px] font-black uppercase tracking-widest px-2.5 py-1 bg-gold text-luxury-bg rounded">
              {product.badge}
            </span>
          </div>
        }
        {/* Brand overlay on hover */}
        <div className="absolute inset-0 bg-luxury-bg/0 group-hover:bg-luxury-bg/20 transition-all duration-500 flex items-center justify-center">
          <span className="font-display text-lg font-bold text-luxury-fg opacity-0 group-hover:opacity-100 transition-opacity duration-400 tracking-widest uppercase">
            {product.brand}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Brand + category */}
        <div className="flex items-center justify-between mb-3">
          <span className="text-[9px] font-black uppercase tracking-widest text-gold">
            {product.brand}
          </span>
          <span className="text-[8px] font-bold uppercase tracking-widest text-luxury-dim px-2 py-1 border border-luxury-border rounded">
            {product.category}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-display text-lg font-bold text-luxury-fg mb-2 tracking-tight leading-tight">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-[12px] text-luxury-muted font-sans leading-relaxed mb-5">
          {product.description}
        </p>

        {/* Features */}
        <ul className="space-y-1.5 mb-6">
          {product.features.slice(0, 3).map((feature) =>
          <li key={feature} className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-gold shrink-0" />
              <span className="text-[11px] text-luxury-muted font-sans">{feature}</span>
            </li>
          )}
        </ul>

        {/* CTA */}
        <a
          href="mailto:sales@blackcardcollections.com"
          className="w-full flex items-center justify-center gap-2 border border-luxury-border py-3 rounded-sm text-[9px] font-black uppercase tracking-widest text-luxury-muted hover:border-gold hover:text-gold transition-all duration-300 group/btn">
          
          <span>Inquire About This Item</span>
          <svg
            className="w-3 h-3 transition-transform duration-300 group-hover/btn:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}>
            
            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
          </svg>
        </a>
      </div>
    </div>);

};

export default ProductCatalog;