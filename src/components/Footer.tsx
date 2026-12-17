import React from 'react';
import { Phone, MapPin, MessageCircle, ArrowUp } from 'lucide-react';
import { BUSINESS } from '../config';

export const Footer: React.FC = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-charcoal text-charcoal/40 pt-16 pb-12 border-t border-emerald/20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-t border-emerald/10 pt-8">
          <div className="lg:col-span-5">
            <span className="font-serif text-xl text-ivory font-normal uppercase tracking-wide block mb-2">
              K-LUXE INTERIO
            </span>
            <span className="text-[10px] tracking-wide text-gold block mb-4">
              Interior Design Studio · Madurai
            </span>
            <p className="text-xs font-light leading-relaxed max-w-sm">
              Contemporary interiors. Thoughtful composition. Spaces that reflect your lifestyle.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[10px] uppercase tracking-wide text-gold font-bold mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5 text-xs font-light">
              <li><span className="hover:text-ivory transition-colors">Home</span></li>
              <li><span className="hover:text-ivory transition-colors">About</span></li>
              <li><span className="hover:text-ivory transition-colors">Services</span></li>
              <li><span className="hover:text-ivory transition-colors">Portfolio</span></li>
              <li><span className="hover:text-ivory transition-colors">Contact</span></li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h4 className="text-[10px] uppercase tracking-wide text-gold font-bold mb-4">
              Contact
            </h4>
            <div className="space-y-3 text-xs font-light">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-2 transition-colors hover:text-ivory"
              >
                <Phone className="w-3.5 h-3.5 text-gold shrink-0" />
                {BUSINESS.phone}
              </a>
              <a
                href={BUSINESS.whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-ivory"
              >
                <MessageCircle className="w-3.5 h-3.5 text-gold shrink-0" />
                WhatsApp
              </a>
              <div className="flex items-start gap-2 leading-relaxed">
                <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                <span>Madurai, Tamil Nadu, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-charcoal/40 gap-4">
          <p>© {new Date().getFullYear()} K-LUXE INTERIO. All rights reserved.</p>
          <button onClick={scrollTop} className="p-2 border border-emerald/30 rounded-full hover:text-ivory hover:border-gold transition-colors" aria-label="Back to top">
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
