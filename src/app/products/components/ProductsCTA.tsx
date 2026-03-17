'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const ProductsCTA: React.FC = () => {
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
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 border-t border-luxury-border">
      <div className="max-w-4xl mx-auto text-center reveal-on-scroll">
        <p className="text-[9px] font-black uppercase tracking-widest2 text-gold mb-6">
          Gaming Industry Partners
        </p>
        <h2 className="font-display text-4xl md:text-6xl font-black tracking-tight leading-none text-luxury-fg mb-6">
          Ready to Reward
          <br />
          <em className="text-gold not-italic">Your Elite Players?</em>
        </h2>
        <p className="text-base text-luxury-muted font-sans leading-relaxed max-w-xl mx-auto mb-10">
          The Black Card Collection is exclusively available to select gaming industry partners. Contact our sales team to discuss how these luxury rewards can elevate your VIP program.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:sales@blackcardcollections.com"
            className="btn-gold px-10 py-4 rounded-sm text-[10px] font-bold uppercase tracking-widest"
          >
            Contact Sales Team
          </a>
          <Link
            href="/homepage"
            className="border border-luxury-border px-10 py-4 rounded-sm text-[10px] font-bold uppercase tracking-widest text-luxury-muted hover:border-gold hover:text-gold transition-all duration-300"
          >
            Back to Home
          </Link>
        </div>

        <div className="mt-12 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-gold/20" />
          <p className="text-[9px] font-bold uppercase tracking-widest2 text-luxury-dim">
            sales@blackcardcollections.com · blackcardcollections.com
          </p>
          <div className="h-px w-16 bg-gold/20" />
        </div>
      </div>
    </section>
  );
};

export default ProductsCTA;