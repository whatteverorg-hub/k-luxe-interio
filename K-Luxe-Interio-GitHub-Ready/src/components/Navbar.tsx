import React, { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { BUSINESS } from '../config';

interface NavbarProps {
  onBookClick: () => void;
  onNavigate: (id: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookClick, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Portfolio', id: 'portfolio' },
    { label: 'Why Us', id: 'why-us' },
    { label: 'Contact', id: 'contact' },
  ];

  const go = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-ivory/95 backdrop-blur-md border-b border-emerald/20 shadow-soft py-3.5'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between">
          <button
            onClick={() => go('home')}
            aria-label="K-Luxe Interio home"
            className="flex flex-col items-start text-left focus:outline-none rounded-sm px-2.5 py-1.5 -ml-2.5 bg-forest/35 backdrop-blur-sm border border-ivory/15 shadow-lg"
          >
            <span className={`font-serif text-xl sm:text-2xl font-semibold tracking-[0.12em] leading-tight uppercase drop-shadow-md ${scrolled ? 'text-forest' : 'text-ivory'}`}>
              K-LUXE INTERIO
            </span>
            <span className={`mt-1 text-[9px] sm:text-[10px] font-semibold tracking-[0.18em] uppercase ${scrolled ? 'text-emerald' : 'text-gold'}`}>
              Interior Design Studio · Madurai
            </span>
          </button>

          <nav className="hidden lg:flex items-center space-x-9">
            {links.map((l) => (
              <button
                key={l.label}
                onClick={() => go(l.id)}
                className={`text-xs tracking-wide font-medium transition-colors ${
                  scrolled ? 'text-charcoal hover:text-emerald' : 'text-ivory/85 hover:text-gold'
                }`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-5">
            <a
              href={BUSINESS.phoneHref}
              className={`flex items-center gap-2 text-xs tracking-wide transition-colors ${
                scrolled ? 'text-charcoal hover:text-emerald' : 'text-ivory hover:text-gold'
              }`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{BUSINESS.phone}</span>
            </a>

            <button
              onClick={onBookClick}
              className={`px-5 py-2.5 border text-[11px] font-bold uppercase tracking-wide transition-all rounded-full ${
                scrolled
                  ? 'border-forest text-forest hover:bg-forest hover:text-ivory'
                  : 'border-gold text-gold hover:bg-gold hover:text-forest'
              }`}
            >
              Book Consultation
            </button>
          </div>

          <div className="flex sm:hidden items-center gap-3">
            <a
              href={BUSINESS.phoneHref}
              className={`p-2 rounded-full border ${
                scrolled ? 'border-forest/30 text-forest' : 'border-ivory/40 text-ivory'
              }`}
              aria-label="Call"
            >
              <Phone className="w-4 h-4" />
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`p-2 rounded-full border transition-colors ${
                scrolled ? 'text-forest' : 'text-ivory'
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-forest text-ivory border-b border-emerald/30 px-6 py-8">
          <ul className="space-y-4">
            {links.map((l) => (
              <li key={l.label}>
                <button
                  onClick={() => go(l.id)}
                  className="block py-3 text-lg font-serif tracking-wide hover:text-gold transition-colors"
                >
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-6 border-t border-emerald/30 flex flex-col gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="flex items-center gap-2.5 text-xs tracking-wide text-gold-light py-2"
            >
              <Phone className="w-4 h-4 text-gold" />
              <span>{BUSINESS.phone}</span>
            </a>
            <button
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="w-full py-3 bg-gold text-forest font-bold text-xs uppercase tracking-wide"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
