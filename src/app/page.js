import Navbar from '@/components/Navbar';
import ScrollProgress from '@/components/ScrollProgress';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import Pricing from '@/components/Pricing';
import About from '@/components/About';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

/**
 * Page d'accueil — assemble toutes les sections du site dans l'ordre.
 */
export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Marquee />
        <Stats />
        <Services />
        <Process />
        <Testimonials />
        <Pricing />
        <About />
        <FAQ />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
