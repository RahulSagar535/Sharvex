import { useEffect, useState, useCallback, useRef } from 'react';
import Lenis from 'lenis';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';

import ServiceTeaser from './components/ServiceTeaser';

import FAQ from './components/FAQ';
import { ImmersiveScrollWorld } from './components/ImmersiveScrollWorld';
import Preloader from './components/Preloader';
import ContactPreloader from './components/ContactPreloader';
import ClientsSection from './components/ClientsSection';
import Contact from './components/Contact';
import WorkPage from './components/WorkPage';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import Footer from './components/Footer';
import FinalCTA from './components/FinalCTA';
import './App.css';

function App() {
  const [loading, setLoading] = useState(true);
  // 'home' | 'preloading' | 'contact' | 'work'
  const [pageState, setPageState] = useState<'home' | 'preloading' | 'contact' | 'work' | 'about' | 'services'>(
    window.location.hash === '#contact-page' ? 'contact'
    : window.location.hash === '#work' ? 'work'
    : window.location.hash === '#about' ? 'about'
    : window.location.hash === '#services' ? 'services'
    : 'home'
  );

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  // Intercept hash changes — state-only, scroll reset handled by pageState useEffect after render
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#contact-page') {
        setPageState('preloading');
      } else if (hash === '#work') {
        setPageState('work');
      } else if (hash === '#about') {
        setPageState('about');
      } else if (hash === '#services') {
        setPageState('services');
      } else {
        setPageState('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleContactPreloaderComplete = useCallback(() => {
    setPageState('contact');
  }, []);

  // ── Lenis smooth scroll (single instance, stored in ref so other effects can call it)
  const lenisRef = useRef<InstanceType<typeof Lenis> | null>(null);

  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [loading]);

  // ── Scroll-to-top on EVERY page state change (runs AFTER React paints new page)
  useEffect(() => {
    if (loading) return;
    // rAF ensures the new page DOM is mounted before we scroll
    const id = requestAnimationFrame(() => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
      // Belt-and-suspenders: also reset native scroll
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    });
    return () => cancelAnimationFrame(id);
  }, [pageState, loading]);

  return (
    <div className="app-container">
      <Analytics />
      {loading ? (
        <Preloader onComplete={handleLoadingComplete} />
      ) : pageState === 'preloading' ? (
        // Contact page renders behind the curtains so splitting reveals it
        <>
          <Navbar />
          <Contact />
          <Footer />
          <ContactPreloader onComplete={handleContactPreloaderComplete} />
        </>
      ) : pageState === 'contact' ? (
        <>
          <Navbar />
          <Contact />
          <Footer />
        </>
      ) : pageState === 'work' ? (
        <>
          <Navbar />
          <WorkPage />
          <Footer />
        </>
      ) : pageState === 'about' ? (
        <>
          <Navbar />
          <AboutPage />
          <Footer />
        </>
      ) : pageState === 'services' ? (
        <>
          <Navbar />
          <ServicesPage />
          <Footer />
        </>
      ) : (
        <>
          <Navbar />
          <main>
            <Hero />
            <ImmersiveScrollWorld />

            <ClientsSection />
            <ServiceTeaser />

            <FAQ />

            {/* Call to Action Section */}
            <FinalCTA />
          </main>

          <Footer />
        </>

      )}
    </div>
  );
}

export default App;
