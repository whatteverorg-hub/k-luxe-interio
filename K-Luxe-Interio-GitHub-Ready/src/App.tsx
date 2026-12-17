import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Consultation } from './components/Consultation';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal selection:bg-gold/30 selection:text-forest">
      <Navbar
        onBookClick={() => scrollTo('consultation')}
        onNavigate={scrollTo}
      />

      <main className="flex-grow">
        <Hero onBook={() => scrollTo('consultation')} />
        <About />
        <Services />
        <Portfolio />
        <WhyChooseUs />
        <Consultation />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
