import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Process } from './components/Process';
import { Equipment } from './components/Equipment';
import { ServiceArea } from './components/ServiceArea';
import { RequestQuote } from './components/RequestQuote';
import { Contact } from './components/Contact';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { NotificationProvider } from './components/Notification';
import { scrollToSection } from './utils/helpers';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    const handleNavigate = (e: CustomEvent) => {
      scrollToSection(e.detail);
    };

    window.addEventListener('navigate-to-contact', () => scrollToSection('contact'));
    window.addEventListener('navigate-to-services', () => scrollToSection('services'));
    window.addEventListener('navigate', handleNavigate as EventListener);

    return () => {
      window.removeEventListener('navigate-to-contact', () => scrollToSection('contact'));
      window.removeEventListener('navigate-to-services', () => scrollToSection('services'));
      window.removeEventListener('navigate', handleNavigate as EventListener);
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    scrollToSection(sectionId);
  };

  return (
    <NotificationProvider>
      <div className="min-h-screen bg-white">
        <Navbar onNavigate={handleNavigate} />

        <main id="main-content">
          <Hero />
          <Services />
          <WhyChooseUs />
          <About />
          <Projects />
          <Process />
          <Equipment />
          <ServiceArea />
          <RequestQuote />
          <Contact />
          <FAQ />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </NotificationProvider>
  );
}

export default App;