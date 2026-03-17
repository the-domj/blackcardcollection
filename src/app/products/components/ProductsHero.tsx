'use client';

import React, { useEffect, useState } from 'react';

const ProductsHero: React.FC = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative pt-40 pb-20 px-6 overflow-hidden grid-luxury">
      {/* Ghost text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <span className="font-display font-black text-[18vw] text-gold/[0.025] uppercase tracking-tighter leading-none whitespace-nowrap select-none">
          COLLECTION
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10">
          {/* Left */}
          <div
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? 'translateY(0)' : 'translateY(30px)',
              transition: 'opacity 0.9s ease, transform 0.9s cubic-bezier(0.16,1,0.3,1)',
            }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-luxury-border rounded-full bg-luxury-surface/50 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-[9px] font-bold uppercase tracking-widest2 text-gold">
                2026 Full Catalog
              </span>
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-black tracking-tight leading-none text-luxury-fg mb-4">
              The Complete
              <br />
              <em className="text-gold not-italic">Collection.</em>
            </h1>
            <p className="text-sm text-luxury-muted font-sans leading-relaxed max-w-lg">
              Five categories of factory-authorized luxury goods from the world's most iconic fashion houses — exclusively available to gaming industry partners.
            </p>
          </div>

          {/* Right — category count */}
          <div
            className="flex items-center gap-8"
            style={{
              opacity: mounted ? 1 : 0,
              transition: 'opacity 0.9s ease 0.3s',
            }}
          >
            {[
              { n: '5', label: 'Categories' },
              { n: '10+', label: 'Brands' },
              { n: '100%', label: 'Authentic' },
            ].map((item, i) => (
              <React.Fragment key={item.label}>
                {i > 0 && <div className="h-8 w-px bg-luxury-border" />}
                <div className="text-center">
                  <p className="font-display text-2xl font-black text-gold">{item.n}</p>
                  <p className="text-[8px] font-bold uppercase tracking-widest text-luxury-muted">{item.label}</p>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Gold divider */}
        <div className="gold-divider mt-12" />
      </div>
    </section>
  );
};

export default ProductsHero;