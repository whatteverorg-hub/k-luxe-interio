
import React from 'react';
import { motion } from 'framer-motion';
import { SmartImage } from './SmartImage';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-28 bg-ivory border-b border-emerald/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          <div className="lg:col-span-6 relative order-2 lg:order-1">
            <div className="relative shadow-luxe overflow-hidden border border-emerald/20 rounded-lg">
              <SmartImage
                src={`${import.meta.env.BASE_URL}images/living-room-feature-wall.png`}
                alt="Contemporary interior with elegant finishes"
                className="h-[480px] w-full"
                imgClassName="hover:scale-103 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-10 -right-6 hidden lg:block w-64 border-4 border-ivory shadow-luxe overflow-hidden">
              <SmartImage
                src={`${import.meta.env.BASE_URL}images/curtain-feature-room.png`}
                alt="Interior detail shot"
                className="h-56 w-full"
              />
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-wider text-emerald mb-4 font-sans">
              <span>Design Philosophy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-forest leading-[1.12] tracking-tight mb-7 font-light">
              Where Vision Meets <br className="hidden sm:inline" />
              <span className="italic text-gold">Living.</span>
            </h2>

            <div className="space-y-5 text-charcoal/80 text-sm sm:text-base font-light leading-relaxed mb-10">
              <p>
                K-Luxe Interio is an interior design studio based in Madurai, Tamil Nadu. We believe that interiors should feel as good as they look — balanced, livable, and deeply personal.
              </p>
              <p>
                Our approach combines architectural thinking with refined material selection to create spaces that support your daily life while expressing quiet luxury.
              </p>
            </div>

            <button
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest hover:text-emerald transition-colors self-start"
            >
              <span>Start a Conversation</span>
              <span className="h-px w-8 bg-forest" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

