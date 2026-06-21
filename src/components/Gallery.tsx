import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<'all' | 'fades' | 'beard' | 'interior' | 'styles'>('all');
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Prevent scroll when lightbox open
  useEffect(() => {
    if (selectedImage !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [selectedImage]);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage === null) return;
    const prevIdx = selectedImage === 0 ? filteredItems.length - 1 : selectedImage - 1;
    setSelectedImage(prevIdx);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImage === null) return;
    const nextIdx = selectedImage === filteredItems.length - 1 ? 0 : selectedImage + 1;
    setSelectedImage(nextIdx);
  };

  return (
    <section id="gallery" className="relative py-24 sm:py-32 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold-500">
            <span className="w-8 h-[1px] bg-gold-400" />
            Visual Portfolios
            <span className="w-8 h-[1px] bg-gold-400" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            The Lookbook<span className="text-gold-500">.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 font-light mt-4">
            Browse authentic cuts crafted in our stations. Features razor taper fades, clean beard trims, and dapper style profiles.
          </p>
        </div>

        {/* Gallery Segment select row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-8 mb-12">
          {(['all', 'fades', 'beard', 'interior', 'styles'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setSelectedImage(null);
              }}
              className={`px-4 py-2 text-[10px] sm:text-xs font-semibold uppercase tracking-widest cursor-pointer border transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-transparent text-gold-500 border-gold-500 font-bold shadow-[0_0_8px_rgba(212,175,55,0.15)]'
                  : 'bg-transparent text-gray-500 border-transparent hover:text-white'
              }`}
            >
              {cat === 'all' ? 'View All' : cat}
            </button>
          ))}
        </div>

        {/* Masonry or Grid Display */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                onClick={() => setSelectedImage(idx)}
                className="group relative cursor-pointer aspect-square overflow-hidden bg-neutral-900 border border-neutral-950 hover:border-gold-500/30 shadow-md transition-all duration-500"
              >
                {/* Standard zoom on hover image tag */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-108 duration-700 select-none filter contrast-105 saturate-95 pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay hover shades */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4" />
                
                {/* Overlay text / details fading in */}
                <div className="absolute inset-0 flex flex-col justify-between p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 painter-events-none">
                  {/* Top camera logo badge */}
                  <div className="flex justify-between items-center">
                    <span className="p-1.5 bg-black/85 backdrop-blur-sm border border-neutral-800 text-gold-500 rounded-full">
                      <Camera className="h-3 w-3" />
                    </span>
                    <span className="text-[9px] font-mono tracking-widest text-[#d4af37] uppercase bg-black/80 px-2 py-0.5 rounded-full">
                      {item.category}
                    </span>
                  </div>

                  {/* Bottom descriptive metadata */}
                  <div>
                    <h4 className="font-serif text-base font-bold text-white leading-tight">
                      {item.title}
                    </h4>
                    <p className="font-sans text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-mono">
                      By {item.photographer}
                    </p>
                  </div>
                </div>

                {/* Floating gold zoom button icon for layout helper */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-75 group-hover:scale-100 transform delay-75 pointer-events-none z-10 bg-gold-500/25 p-3 rounded-full border border-gold-500 text-gold-500 backdrop-blur-sm">
                  <ZoomIn className="h-5 w-5" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal Carousel */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-8 cursor-zoom-out"
            >
              {/* Top status bar details */}
              <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-white z-50">
                <div className="font-serif text-sm">
                  <span className="text-gray-400">UrbanTrim Profile &bull; </span>
                  <span className="text-gold-500 font-bold">{filteredItems[selectedImage].title}</span>
                </div>
                <button
                  onClick={() => setSelectedImage(null)}
                  className="p-2 border border-neutral-800 bg-neutral-900/60 rounded-full text-gray-400 hover:text-white transition-colors cursor-pointer"
                  title="Close lookbook"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Navigation Left */}
              <button
                onClick={handlePrev}
                className="absolute left-6 p-3 border border-neutral-800 bg-neutral-900/60 rounded-full text-gray-300 hover:text-[#d4af37] transition-all cursor-pointer z-50 hover:bg-neutral-900"
                title="Previous cut"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              {/* Main lightbox photo container */}
              <motion.div
                initial={{ scale: 0.95, y: 10 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 10 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-w-3xl max-h-[75vh] bg-black border border-neutral-900 p-2 sm:p-3 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
              >
                <img
                  src={filteredItems[selectedImage].imageUrl}
                  alt={filteredItems[selectedImage].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-none select-none filter contrast-102 cursor-default pointer-events-none"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* Navigation Right */}
              <button
                onClick={handleNext}
                className="absolute right-6 p-3 border border-neutral-800 bg-neutral-900/60 rounded-full text-gray-300 hover:text-[#d4af37] transition-all cursor-pointer z-50 hover:bg-neutral-900"
                title="Next cut"
              >
                <ChevronRight className="h-6 w-6" />
              </button>

              {/* Bottom image indexing counter bar */}
              <div className="absolute bottom-6 font-mono text-xs text-gray-500 tracking-widest">
                {selectedImage + 1} / {filteredItems.length} PHOTO
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
