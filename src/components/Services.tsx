import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors, Sparkles, Crown, Clock, CalendarCheck2 } from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onBookService: (serviceName: string) => void;
}

export default function Services({ onBookService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'hair' | 'beard' | 'package'>('all');

  const filteredServices = SERVICES.filter(
    (service) => activeTab === 'all' || service.category === activeTab
  );

  const getIcon = (category: string) => {
    switch (category) {
      case 'hair':
        return <Scissors className="h-4 w-4" />;
      case 'beard':
        return <Sparkles className="h-4 w-4" />;
      case 'package':
        return <Crown className="h-4 w-4 text-gold-400" />;
      default:
        return <Scissors className="h-4 w-4" />;
    }
  };

  const getTabLabel = (tab: typeof activeTab) => {
    switch (tab) {
      case 'all':
        return 'All Services';
      case 'hair':
        return 'Haircuts';
      case 'beard':
        return 'Beard & Shaves';
      case 'package':
        return 'Packages';
    }
  };

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-[#080808]">
      {/* Background visual detail */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold-500">
            <span className="w-8 h-[1px] bg-gold-400" />
            Boutique Services
            <span className="w-8 h-[1px] bg-gold-400" />
          </div>
          
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Our Barber <span className="italic font-normal text-gold-400 font-serif">Menu.</span>
          </h2>
          
          <p className="font-sans text-sm sm:text-base text-gray-400 font-light mt-4 max-w-lg mx-auto leading-relaxed">
            Choose from our highly specialized treatments. Each grooming service is delivered with classic razor detailing, hot steam linens, and scalp stimulation.
          </p>
        </div>

        {/* Dynamic Category Filter Tab Row */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-12 mb-16">
          {(['all', 'hair', 'beard', 'package'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-widest cursor-pointer border transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-[#d4af37] text-black border-[#d4af37] font-bold shadow-[0_0_15px_rgba(212,175,55,0.15)]'
                  : 'bg-transparent text-gray-400 border-neutral-800 hover:text-white hover:border-neutral-700'
              }`}
            >
              {getTabLabel(tab)}
            </button>
          ))}
        </div>

        {/* Responsive Service Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => (
              <motion.div
                layout
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative flex flex-col justify-between overflow-hidden border border-neutral-900 bg-neutral-950 p-5 hover:border-gold-500/40 hover:shadow-[0_8px_30px_rgba(0,0,0,0.8)] transition-all duration-500"
              >
                {/* Thin top accent light line on hover */}
                <div className="absolute top-0 left-0 w-0 h-[2px] bg-gradient-to-r from-gold-600 to-gold-400 group-hover:w-full transition-all duration-500" />
                
                <div>
                  {/* Service Thumbnail & Timing Badge */}
                  <div className="relative aspect-[16/10] overflow-hidden mb-5">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 duration-700 select-none"
                      referrerPolicy="no-referrer"
                    />
                    {/* Shadow overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Timing badge on image */}
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-mono tracking-widest bg-black/80 backdrop-blur-sm border border-neutral-800 text-gray-300 uppercase">
                      <Clock className="h-3 w-3 text-gold-500" />
                      {service.duration}
                    </span>

                    {/* Category icon badge */}
                    <span className="absolute top-3 left-3 p-1.5 bg-black/80 backdrop-blur-sm border border-neutral-800 text-gold-500">
                      {getIcon(service.category)}
                    </span>
                  </div>

                  {/* Pricing / Name Line */}
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-white group-hover:text-gold-350 transition-colors">
                      {service.name}
                    </h3>
                    <div className="text-right flex flex-col">
                      <span className="font-serif text-lg font-extrabold text-gold-500">
                        R{service.price}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-gray-400 font-light leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Interaction Action CTA */}
                <button
                  type="button"
                  onClick={() => onBookService(service.name)}
                  className="w-full py-3 bg-neutral-900 border border-neutral-800 text-[10px] font-semibold uppercase tracking-widest text-gold-200 cursor-pointer group-hover:bg-gradient-to-r group-hover:from-gold-600 group-hover:to-gold-400 group-hover:text-black group-hover:border-gold-500 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <CalendarCheck2 className="h-3.5 w-3.5" />
                  Book This Service
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
