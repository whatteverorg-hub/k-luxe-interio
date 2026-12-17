import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BUSINESS } from '../config';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <aside aria-label="Quick contact" className="fixed bottom-6 right-6 z-50 flex items-center group">
      <span className="hidden sm:inline-block mr-3 px-3.5 py-1.5 bg-charcoal text-ivory text-[11px] tracking-wide font-sans border border-emerald/30 shadow-luxe opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        WhatsApp Enquiry
      </span>
      <a
        href={BUSINESS.whatsAppHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 rounded-full bg-emerald hover:bg-emerald/90 text-ivory flex items-center justify-center shadow-luxe hover:scale-105 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald focus:ring-offset-2"
      >
        <MessageCircle className="w-7 h-7 fill-ivory" />
      </a>
    </aside>
  );
};
