import { motion } from 'motion/react';
import { CalendarCheck, Scissors, ArrowDown } from 'lucide-react';

interface HeroProps {
  onBookClick: () => void;
  onServicesClick: () => void;
  heroImage: string;
}

export default function Hero({ onBookClick, onServicesClick, heroImage }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Cinematic Image with High-End Dark Gold Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Luxury Cape Town Barber Interior"
          className="w-full h-full object-cover scale-105 filter brightness-50 contrast-110 saturate-75 transform transition-transform duration-[10s]"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        {/* Dynamic gradient overlay to ensure perfect contrast and text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0b] via-[#0d0d0d]/80 to-[#121212]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0b] via-transparent to-[#0b0b0b]/60" />
        
        {/* Radial ambient gold backlight */}
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[80%] h-1/3 bg-gold-900/10 rounded-full blur-[120px] pointer-events-none" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Badge Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 border border-gold-500/30 bg-black/60 backdrop-blur-md"
        >
          <span className="h-2 w-2 rounded-full bg-gold-500 animate-pulse" />
          <span className="font-mono text-[10px] sm:text-xs tracking-[0.3em] uppercase text-gold-200">
            Cape Town's Ultimate Grooming Lounge
          </span>
        </motion.div>

        {/* Big Serif Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="font-serif text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tight leading-[1.05]"
        >
          Precision Cuts.<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-400 font-serif italic font-normal">
            Timeless Style.
          </span>
        </motion.h1>

        {/* Content Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-gray-300 font-sans font-light tracking-wide mt-6 leading-relaxed"
        >
          Cape Town's premium destination for modern haircuts, beard grooming, and luxury barbering experiences. Combining legendary blade discipline with modern style.
        </motion.p>

        {/* Interactive Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-10"
        >
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-black text-xs sm:text-sm font-semibold uppercase tracking-widest hover:brightness-110 active:scale-98 cursor-pointer shadow-[0_4px_20px_rgba(212,175,55,0.25)] transition-all duration-300"
          >
            <CalendarCheck className="h-4 w-4" />
            Book Appointment Now
          </button>

          <button
            onClick={onServicesClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 border border-white/20 bg-black/40 text-white text-xs sm:text-sm font-semibold uppercase tracking-widest hover:border-gold-500 hover:text-gold-500 hover:bg-neutral-900/50 active:scale-98 cursor-pointer transition-all duration-300"
          >
            <Scissors className="h-4 w-4" />
            View Services
          </button>
        </motion.div>

        {/* Operating Hour Micro Detail banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-16 text-[10px] sm:text-xs tracking-[0.2em] uppercase font-mono text-gray-400 flex flex-wrap gap-x-6 gap-y-2 justify-center"
        >
          <span>Mon-Fri: 08:00 – 18:00</span>
          <span className="hidden sm:inline">•</span>
          <span>Sat: 08:00 – 16:00</span>
          <span className="hidden sm:inline">•</span>
          <span>123 Long Street, Cape Town</span>
        </motion.div>
      </div>

      {/* Down Arrow Scroll Assist Indicator */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 0.7, y: 0 }}
        transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 cursor-pointer hidden md:flex flex-col items-center gap-1.5"
        onClick={onServicesClick}
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.4em] text-gray-500">Explore Shop</span>
        <ArrowDown className="h-4 w-4 text-gold-500" />
      </motion.div>
    </section>
  );
}
