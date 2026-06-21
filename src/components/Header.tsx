import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Scissors, CalendarCheck } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
  activeSection: string;
}

export default function Header({ onBookClick, activeSection }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Monitor page scroll to raise the navigation bar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Testimonials', id: 'testimonials' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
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
    <header
      id="header-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0a0a]/95 backdrop-blur-md py-4 shadow-[0_4px_30px_rgba(0,0,0,0.8)] border-b border-neutral-900'
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <button
            onClick={() => handleScrollTo('home')}
            className="flex items-center gap-2 group cursor-pointer text-left focus:outline-none"
          >
            <div className="p-1.5 rounded-full border border-gold-500/20 bg-neutral-900 text-gold-500 group-hover:border-gold-500/50 group-hover:shadow-[0_0_10px_rgba(212,175,55,0.2)] transition-all duration-300">
              <Scissors className="h-5 w-5 rotate-45 group-hover:rotate-0 transition-transform duration-500" />
            </div>
            <span className="font-serif text-xl sm:text-2xl font-extrabold tracking-[0.2em] text-white">
              URBAN<span className="text-gold-500 group-hover:text-gold-400 transition-colors">TRIM.</span>
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleScrollTo(link.id)}
                  className={`relative px-4 py-2 font-sans text-xs uppercase tracking-widest transition-colors duration-300 cursor-pointer focus:outline-none ${
                    isActive ? 'text-gold-500 font-semibold' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-4 right-4 h-[1px] bg-gold-500"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Call to Action Button */}
          <div className="hidden lg:block">
            <button
              onClick={onBookClick}
              className="relative overflow-hidden group px-6 py-2.5 rounded-none border border-gold-500 bg-transparent text-xs font-semibold uppercase tracking-widest text-[#d4af37] cursor-pointer focus:outline-none hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transition-all duration-300"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-gold-600 to-gold-400 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
              <span className="relative z-10 flex items-center gap-2 group-hover:text-black transition-colors duration-300">
                <CalendarCheck className="h-4 w-4" />
                Book Appointment
              </span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-300 hover:text-gold-500 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-[#0d0d0d]/98 border-b border-neutral-900 w-full overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleScrollTo(link.id)}
                    className={`py-3 px-4 text-left font-sans text-xs uppercase tracking-widest border-l-2 transition-all ${
                      isActive
                        ? 'border-gold-500 bg-neutral-900/50 text-gold-500 font-semibold'
                        : 'border-transparent text-gray-400 hover:text-white hover:bg-neutral-950'
                    }`}
                  >
                    {link.name}
                  </button>
                );
              })}
              <button
                onClick={() => {
                  setIsOpen(false);
                  onBookClick();
                }}
                className="mt-4 w-full py-4 bg-gradient-to-r from-gold-600 to-gold-400 text-black text-center text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <CalendarCheck className="h-4 w-4" />
                Book Appointment Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
