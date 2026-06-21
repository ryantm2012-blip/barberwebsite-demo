import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 bg-[#0c0c0c] overflow-hidden">
      {/* Background visual graphics */}
      <div className="absolute top-1/4 left-10 w-72 h-72 rounded-full bg-gold-950/5 blur-[100px] pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Department Title */}
        <div className="inline-flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold-500">
          <span className="w-8 h-[1px] bg-gold-400" />
          Guest Experiences
          <span className="w-8 h-[1px] bg-gold-400" />
        </div>
        
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Client Endorsements<span className="text-gold-500">.</span>
        </h2>
        
        <p className="font-sans text-sm sm:text-base text-gray-400 font-light mt-3 max-w-lg mx-auto">
          Hear from Cape Town's dapper clientele who trust us with their styles, contours, and straight-razor detailing.
        </p>

        {/* Carousel deck */}
        <div className="relative mt-16 px-4 md:px-12">
          
          {/* Animated Card Container */}
          <div className="min-h-[280px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="w-full bg-neutral-950 border border-neutral-900 p-8 md:p-12 shadow-2xl relative text-left"
              >
                {/* Floating quote label */}
                <Quote className="absolute top-6 right-8 h-10 w-10 text-neutral-900 pointer-events-none" />

                {/* Rating score row */}
                <div className="flex items-center gap-1 mb-6 text-gold-500">
                  {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold-500" />
                  ))}
                </div>

                {/* Main commentary text */}
                <blockquote className="font-serif text-lg sm:text-xl md:text-2xl italic font-light text-gray-100 leading-relaxed mb-8">
                  "{TESTIMONIALS[activeIndex].comment}"
                </blockquote>

                {/* Author profile avatar info */}
                <div className="flex items-center gap-4">
                  <img
                    src={TESTIMONIALS[activeIndex].avatar}
                    alt={TESTIMONIALS[activeIndex].name}
                    className="h-12 w-12 rounded-full border border-gold-500/30 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <cite className="not-italic font-serif text-base font-bold text-white block">
                      {TESTIMONIALS[activeIndex].name}
                    </cite>
                    <span className="font-mono text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest mt-0.5 block">
                      {TESTIMONIALS[activeIndex].role}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel Arrows */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
             onClick={prevTestimonial}
             className="p-3 border border-neutral-800 bg-neutral-950 hover:bg-neutral-900 text-gray-400 hover:text-gold-500 cursor-pointer rounded-none transition-all duration-300"
             title="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 transition-all duration-300 ${
                    activeIndex === idx ? 'w-6 bg-gold-500' : 'w-2 bg-neutral-850'
                  }`}
                  title={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
             onClick={nextTestimonial}
             className="p-3 border border-neutral-800 bg-neutral-950 hover:bg-neutral-900 text-gray-400 hover:text-gold-500 cursor-pointer rounded-none transition-all duration-300"
             title="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
