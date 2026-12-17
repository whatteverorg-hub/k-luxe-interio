import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
}

// Local K-Luxe interior design gallery images
const PROJECTS: Project[] = [
  { id: 'p1', title: 'Contemporary Green Kitchen', category: 'Kitchen', image: `${import.meta.env.BASE_URL}images/kitchen-green.png` },
  { id: 'p2', title: 'Double-Height Living Space', category: 'Living Room', image: `${import.meta.env.BASE_URL}images/living-double-height-green.png` },
  { id: 'p3', title: 'Feature-Wall Living Room', category: 'Living Room', image: `${import.meta.env.BASE_URL}images/living-room-feature-wall.png` },
  { id: 'p4', title: 'Purple Accent Bedroom', category: 'Bedroom', image: `${import.meta.env.BASE_URL}images/purple-bedroom.png` },
  { id: 'p5', title: 'Green Contemporary Interior', category: 'Living Room', image: `${import.meta.env.BASE_URL}images/green-living-room.png` },
  { id: 'p6', title: 'Modern Blue Kitchen', category: 'Kitchen', image: `${import.meta.env.BASE_URL}images/blue-kitchen.png` },
  { id: 'p7', title: 'Wood & Curtain Feature Detail', category: 'Interior Details', image: `${import.meta.env.BASE_URL}images/curtain-feature-room.png` },
];

export const Portfolio: React.FC = () => {
  const [active, setActive] = useState<Project | null>(null);

  const close = () => setActive(null);

  return (
    <section id="portfolio" className="py-28 bg-ivory border-b border-emerald/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-16">
          <span className="text-[10px] uppercase tracking-wider text-emerald mb-3 block font-sans">
            Project Portfolio
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-forest leading-[1.12] font-light">
            Spaces That Inspire.
          </h2>
          <p className="text-sm sm:text-base text-charcoal/70 font-light mt-4 max-w-md">
            A curated gallery of interior styles, finishes, and room concepts.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((p) => (
            <div
              key={p.id}
              onClick={() => setActive(p)}
              className="group relative h-64 sm:h-72 overflow-hidden border border-emerald/20 rounded-lg cursor-pointer shadow-soft hover:shadow-luxe transition-all"
            >
              <SmartImage
                src={p.image}
                alt={p.title}
                className="w-full h-full"
                imgClassName="group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                <span className="text-[10px] uppercase tracking-wide bg-ivory/90 text-forest px-2.5 py-1 font-sans">
                  {p.category}
                </span>
                <div className="flex items-end justify-between">
                  <h3 className="font-serif text-xl text-ivory font-light">{p.title}</h3>
                  <div className="w-8 h-8 rounded-full bg-ivory/20 backdrop-blur text-ivory flex items-center justify-center">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest/95 backdrop-blur-md"
          onClick={close}
        >
          <div
            className="relative max-w-4xl w-full bg-forest border border-emerald/30 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={close} className="absolute top-4 right-4 z-10 p-2 text-ivory/70 hover:text-ivory bg-charcoal/50 border border-emerald/30 transition-colors" aria-label="Close">
              <X className="w-5 h-5" />
            </button>

            <div className="h-[500px] w-full">
              <SmartImage src={active.image} alt={active.title} className="w-full h-full" fit="cover" />
            </div>

            <div className="p-6 bg-forest border-t border-emerald/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-wide text-gold font-sans">
                  {active.category}
                </span>
                <h4 className="font-serif text-2xl text-ivory font-light mt-0.5">{active.title}</h4>
              </div>
              <span className="text-xs text-charcoal/40 font-serif italic">K-Luxe Interio</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
