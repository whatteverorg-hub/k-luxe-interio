import React from 'react';
import { Phone, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { BUSINESS } from '../config';

const encodedMapsQuery = encodeURIComponent('K-Luxe Interio, Madurai, Tamil Nadu, India');

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-28 bg-forest text-ivory border-t border-emerald/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <span className="text-[10px] uppercase tracking-wider text-gold mb-3 block font-sans">
            Get In Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-ivory leading-[1.12] font-light">
            Visit Our Studio.
          </h2>
          <p className="text-sm sm:text-base text-ivory/80 font-light mt-4">
            K-Luxe Interio · Madurai, Tamil Nadu
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 bg-forest/60 border border-emerald/30 rounded-lg shadow-luxe">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase tracking-wide text-gold-light font-sans">Studio Address</p>
                  <p className="text-sm text-ivory font-light mt-1 leading-relaxed">
                    K-Luxe Interio<br />
                    Madurai, Tamil Nadu, India
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodedMapsQuery}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-gold hover:text-ivory font-bold uppercase tracking-wide mt-3"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-emerald/30 flex items-start gap-4">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] uppercase tracking-wide text-gold-light font-sans">Telephone</p>
                  <a href={BUSINESS.phoneHref} className="text-lg text-ivory font-bold hover:text-gold transition-colors block mt-1">
                    {BUSINESS.phone}
                  </a>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-emerald/30">
                <a
                  href={BUSINESS.whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold text-gold hover:bg-gold hover:text-forest text-[11px] font-bold uppercase tracking-wide transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <iframe
              title="K-Luxe Interio location"
              src={`https://www.google.com/maps?q=${encodedMapsQuery}&output=embed`}
              className="w-full h-[400px] rounded-lg border border-emerald/20 shadow-lg"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
