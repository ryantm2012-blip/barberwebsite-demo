import React from 'react';
import { Scissors, Instagram, Mail, Phone, MapPin, Facebook, Youtube } from 'lucide-react';

interface FooterProps {
  onLinkClick: (sectionId: string) => void;
}

export default function Footer({ onLinkClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLink = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    onLinkClick(id);
  };

  return (
    <footer className="bg-[#050505] border-t border-neutral-950 text-gray-400 font-sans text-sm relative overflow-hidden">
      
      {/* Background glow shadow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-gold-900/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 items-start">
          
          {/* Column 1: Brand & Bio description */}
          <div className="space-y-6">
            <button
              onClick={(e) => handleLink('home', e as any)}
              className="flex items-center gap-2 group cursor-pointer text-left focus:outline-none"
            >
              <div className="p-1.5 rounded-full border border-gold-500/20 bg-neutral-900 text-gold-500 group-hover:border-gold-500/40 transition-colors">
                <Scissors className="h-4.5 w-4.5 rotate-45" />
              </div>
              <span className="font-serif text-xl font-black tracking-[0.2em] text-white">
                URBAN<span className="text-gold-500">TRIM.</span>
              </span>
            </button>
            <p className="font-sans text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
              Cape Town's preeminent male grooming salon combining historical straight razor discipline with sharp modern design elements. Experience premier cuts in our Long Street social lounge.
            </p>
            
            {/* Social Circle Links */}
            <div className="flex items-center gap-3">
              {[
                { icon: Instagram, href: 'https://instagram.com/UrbanTrimSA', title: 'Instagram' },
                { icon: Facebook, href: '#', title: 'Facebook' },
                { icon: Youtube, href: '#', title: 'Youtube' }
              ].map((soc, idx) => (
                <a
                  key={idx}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-neutral-900 bg-neutral-950 text-gray-500 hover:text-gold-500 hover:border-gold-500/25 rounded-full transition-all"
                  title={soc.title}
                >
                  <soc.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-base font-bold text-white tracking-widest uppercase mb-6 relative">
              Quick Navigation
              <span className="absolute bottom-[-10px] left-0 w-8 h-[1.5px] bg-gold-500" />
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm font-light">
              {[
                { label: 'Home Front', id: 'home' },
                { label: 'The Shop Story', id: 'about' },
                { label: 'Men\'s Treatment Menu', id: 'services' },
                { label: 'Style Lookbook', id: 'gallery' },
                { label: 'Service Pricing', id: 'pricing' },
                { label: 'Guest Endorsements', id: 'testimonials' },
                { label: 'Connect Desk', id: 'contact' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={(e) => handleLink(link.id, e)}
                    className="hover:text-gold-400 cursor-pointer flex items-center gap-1.5 transition-colors focus:outline-none"
                  >
                    <span className="text-[10px] text-gray-600 font-mono">/</span>
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Operational Business Hours */}
          <div>
            <h4 className="font-serif text-base font-bold text-white tracking-widest uppercase mb-6 relative">
              Business Hours
              <span className="absolute bottom-[-10px] left-0 w-8 h-[1.5px] bg-gold-500" />
            </h4>
            <div className="space-y-4 text-xs sm:text-sm font-light">
              <div className="flex justify-between border-b border-neutral-950 pb-2">
                <span className="text-gray-300 font-semibold">Monday – Friday</span>
                <span className="font-mono text-gold-500">08:00 – 18:00</span>
              </div>
              <div className="flex justify-between border-b border-neutral-950 pb-2">
                <span className="text-gray-300 font-semibold">Saturday</span>
                <span className="font-mono text-gold-500">08:00 – 16:00</span>
              </div>
              <div className="flex justify-between border-b border-neutral-950 pb-2">
                <span className="text-gray-300 font-semibold">Sunday</span>
                <span className="font-mono text-gray-500 uppercase tracking-widest">Closed</span>
              </div>
              <p className="text-[11px] font-mono text-gray-500 leading-normal italic">
                * Reserve ahead via our concierge workspace to avoid waiting.
              </p>
            </div>
          </div>

          {/* Column 4: Location details */}
          <div>
            <h4 className="font-serif text-base font-bold text-white tracking-widest uppercase mb-6 relative">
              Get in Touch
              <span className="absolute bottom-[-10px] left-0 w-8 h-[1.5px] bg-gold-500" />
            </h4>
            <ul className="space-y-4 text-xs sm:text-sm font-light">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
                <span className="leading-snug">
                  123 Long Street, City Bowl,<br />
                  Cape Town, South Africa, 8001
                </span>
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 text-gold-500 shrink-0" />
                <a href="tel:+27712345678" className="hover:text-gold-400 transition-colors">
                  +27 71 234 5678
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 text-gold-500 shrink-0" />
                <a href="mailto:info@urbantrim.co.za" className="hover:text-gold-400 transition-colors">
                  info@urbantrim.co.za
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Symmetrical Copyright Banner */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-neutral-950 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500 uppercase tracking-widest">
          <p className="text-center sm:text-left">
            &copy; {currentYear} UrbanTrim Inc. All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold-500 transition-colors">Terms of Grooming</a>
            <a href="#" className="hover:text-gold-500 transition-colors">Privacy Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
