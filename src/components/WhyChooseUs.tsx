import React from 'react';

interface Principle {
  number: string;
  title: string;
  desc: string;
}

const PRINCIPLES: Principle[] = [
  {
    number: '01',
    title: 'Thoughtful Composition',
    desc: 'Spaces that balance proportion, functionality, and visual harmony.',
  },
  {
    number: '02',
    title: 'Material & Texture',
    desc: 'A considered approach to finishes, textures, and colors.',
  },
  {
    number: '03',
    title: 'Personal Expression',
    desc: 'Interiors that reflect individual taste and lifestyle.',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-28 bg-charcoal text-ivory border-t border-emerald/30 relative overflow-hidden">
      {/* Decorative grid */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="max-w-2xl mb-16">
          <span className="text-[10px] uppercase tracking-wider text-gold mb-3 block font-sans">
            Our Principles
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-ivory leading-[1.12] font-light">
            Beauty Lives in the Details.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {PRINCIPLES.map((p) => (
            <div key={p.number} className="border-t border-emerald/30 pt-8">
              <span className="font-serif text-2xl text-gold">{p.number}</span>
              <h3 className="font-serif text-xl text-ivory mt-4 mb-3 font-light">{p.title}</h3>
              <p className="text-xs sm:text-sm text-charcoal/40 font-light leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
