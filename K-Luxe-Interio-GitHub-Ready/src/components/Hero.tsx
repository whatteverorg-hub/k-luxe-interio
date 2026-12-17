import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BUSINESS } from '../config';

interface HeroProps {
  onBook: () => void;
}

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export const Hero: React.FC<HeroProps> = ({ onBook }) => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ivory">
      <div className="absolute inset-0 z-0">
        {/* Local K-Luxe design-gallery hero image */}
        <img
          src=`${import.meta.env.BASE_URL}images/living-double-height-green.png`
          alt="Contemporary luxury interior living space"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest/85 via-forest/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-forest to-transparent" />
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={container}
        className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center pt-24 pb-16"
      >
        <motion.div
          initial="hidden"
          animate="show"
          variants={item}
          className="inline-flex items-center gap-3 mb-8"
        >
          <span className="h-[1px] w-8 bg-gold" />
          <span className="text-[10px] sm:text-[11px] tracking-wide font-sans font-medium text-gold">
            K-Luxe Interio · Madurai
          </span>
          <span className="h-[1px] w-8 bg-gold" />
        </motion.div>

        <motion.h1
          initial="hidden"
          animate="show"
          variants={item}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl text-ivory leading-[1.08] tracking-tight mb-7 font-light italic"
        >
          Spaces That Reflect <br className="hidden sm:inline" />
          <span className="text-gold italic">Your Lifestyle.</span>
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="show"
          variants={item}
          className="max-w-xl text-sm sm:text-base text-ivory/90 font-light leading-relaxed mb-10 mx-auto"
        >
          Thoughtfully designed interiors. Exceptional craftsmanship. Beautiful spaces made for living.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          variants={item}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={onBook}
            className="w-full sm:w-auto px-8 py-4 bg-forest text-ivory font-sans text-xs font-bold uppercase tracking-wide transition-colors hover:bg-emerald"
          >
            Book a Free Consultation
          </button>

          <a
            href="#portfolio"
            className="w-full sm:w-auto px-8 py-4 border border-ivory/50 text-ivory font-sans text-xs font-medium uppercase tracking-wide transition-colors hover:border-gold hover:text-gold flex items-center justify-center gap-2"
          >
            <span>Explore Our Designs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>
      </motion.div>

      <motion.button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/70 hover:text-gold flex flex-col items-center gap-1 focus:outline-none"
        aria-label="Scroll down"
      >
        <span className="text-[9px] uppercase tracking-wide">Scroll</span>
      </motion.button>
    </section>
  );
};
