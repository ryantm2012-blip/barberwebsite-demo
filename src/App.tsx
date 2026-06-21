/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import WhyChooseUs from './components/WhyChooseUs';
import BookingForm from './components/BookingForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppWidget from './components/WhatsAppWidget';
import BackToTop from './components/BackToTop';
import { IMAGES } from './data';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedService, setSelectedService] = useState('');

  // Symmetrical scroll listener to trigger sticky header button updates
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'gallery', 'pricing', 'testimonials', 'contact'];
      // Offset matches header clearance
      const scrollPosition = window.scrollY + 160;

      for (const sec of sections) {
        const element = document.getElementById(sec);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set selected treatment and scroll smoothly to scheduling block
  const handleBookService = (serviceName: string) => {
    setSelectedService(serviceName);
    const element = document.getElementById('booking');
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Scroll directly to booking form without pre-selection
  const handleHeaderBookClick = () => {
    const element = document.getElementById('booking');
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // General header category link scroll helper
  const handleLinkNavigation = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="bg-[#0b0b0b] text-gray-200 min-h-screen relative font-sans overflow-x-hidden antialiased selection:bg-gold-500 selection:text-black">
      {/* Intro countdown pre-loader */}
      <Loader />

      {/* Navigation Layer */}
      <Header
        onBookClick={handleHeaderBookClick}
        activeSection={activeSection}
      />

      {/* Structured Sections */}
      <Hero
        onBookClick={handleHeaderBookClick}
        onServicesClick={() => handleLinkNavigation('services')}
        heroImage={IMAGES.hero}
      />

      <About />

      <Services onBookService={handleBookService} />

      <Pricing onBookService={handleBookService} />

      <Gallery />

      <WhyChooseUs />

      <Testimonials />

      <BookingForm
        selectedService={selectedService}
        onClearSelectedService={() => setSelectedService('')}
      />

      <Contact />

      <Footer onLinkClick={handleLinkNavigation} />

      {/* Persistent UI overlays (Floating float and reset top buttons) */}
      <WhatsAppWidget />
      <BackToTop />
    </div>
  );
}

