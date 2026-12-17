import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SmartImage } from './SmartImage';

interface Service {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
}

const SERVICES: Service[] = [
  {
    id: 'modular-kitchen',
    title: 'Modular Kitchen Design',
    subtitle: 'Contemporary Kitchen Solutions',
    desc: 'Efficient layouts, premium finishes, and intelligent storage designed around how you cook and live.',
    image: `${import.meta.env.BASE_URL}images/kitchen-green.png`,
  },
  {
    id: 'living-room',
    title: 'Living Room Interiors',
    subtitle: 'Elegant Social Spaces',
    desc: 'Living rooms designed for comfort, conversation, and timeless visual harmony.',
    image: `${import.meta.env.BASE_URL}images/living-room-feature-wall.png`,
  },
  {
    id: 'bedroom',
    title: 'Bedroom Interiors',
    subtitle: 'Restful Retreats',
    desc: 'Serene bedroom environments with considered lighting, texture, and proportion.',
    image: `${import.meta.env.BASE_URL}images/purple-bedroom.png`,
  },
  {
    id: 'wardrobes',
    title: 'Wardrobes & Storage',
    subtitle: 'Tailored Organisation',
    desc: 'Custom wardrobes and storage systems that keep your home calm and clutter-free.',
    image: `${import.meta.env.BASE_URL}images/blue-kitchen.png`,
  },
  {
    id: 'ceiling-lighting',
    title: 'False Ceiling & Lighting',
    subtitle: 'Architectural Detail',
    desc: 'Layered lighting and ceiling treatments that add depth and drama to every room.',
    image: `${import.meta.env.BASE_URL}images/curtain-feature-room.png`,
  },
  {
    id: 'complete-home',
    title: 'Complete Home Interiors',
    subtitle: 'End-to-End Design',
    desc: 'Comprehensive interior solutions from concept to completion for your entire home.',
    image: `${import.meta.env.BASE_URL}images/living-double-height-green.png`,
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-28 bg-forest text-ivory border-t border-emerald/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-18">
          <span className="text-[10px] uppercase tracking-wider text-gold mb-3 block font-sans">
            Our Services
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-ivory leading-[1.12] font-light">
            Spaces Crafted with Intention.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((s) => (
            <div key={s.id} className="group relative bg-forest/70 border border-emerald/30 rounded-lg overflow-hidden shadow-luxe hover:border-gold/50 transition-colors">
              <div className="h-48 overflow-hidden">
                <SmartImage
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full"
                  imgClassName="group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="p-6">
                <span className="text-[10px] uppercase tracking-wide text-gold font-sans mb-2 block">
                  {s.subtitle}
                </span>
                <h3 className="font-serif text-xl text-ivory mb-3">{s.title}</h3>
                <p className="text-xs sm:text-sm text-ivory/70 font-light leading-relaxed mb-6">
                  {s.desc}
                </p>

                <button
                  className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-gold hover:text-ivory transition-colors"
                >
                  <span>Enquire About {s.title}</span>
                  <ArrowUpRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
