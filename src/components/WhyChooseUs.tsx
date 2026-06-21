import { motion } from 'motion/react';
import * as LucideIcons from 'lucide-react';
import { FEATURES } from '../data';

export default function WhyChooseUs() {
  // Simple helper to load lucide icons dynamically using the feature list
  const renderIcon = (name: string) => {
    switch (name) {
      case 'Award':
        return <LucideIcons.Award className="h-6 w-6 text-gold-500" />;
      case 'Crown':
        return <LucideIcons.Crown className="h-6 w-6 text-gold-500" />;
      case 'Scissors':
        return <LucideIcons.Scissors className="h-6 w-6 text-gold-500 font-light" />;
      case 'Coffee':
        return <LucideIcons.Coffee className="h-6 w-6 text-gold-500" />;
      case 'CalendarRange':
        return <LucideIcons.CalendarRange className="h-6 w-6 text-gold-500" />;
      case 'Sparkles':
        return <LucideIcons.Sparkles className="h-6 w-6 text-gold-500" />;
      default:
        return <LucideIcons.CheckSquare className="h-6 w-6 text-gold-500" />;
    }
  };

  return (
    <section className="relative py-24 sm:py-32 bg-[#080808] overflow-hidden">
      {/* Decorative vertical lines representing a traditional barbershop pole accent subtilely */}
      <div className="absolute top-0 bottom-0 left-[20%] w-[1px] bg-neutral-900/50 pointer-events-none hidden lg:block" />
      <div className="absolute top-0 bottom-0 right-[20%] w-[1px] bg-neutral-900/50 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold-500">
            <span className="w-8 h-[1px] bg-gold-400" />
            Core Values
            <span className="w-8 h-[1px] bg-gold-400" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Why Distinguish Us<span className="text-gold-500">?</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 font-light mt-3">
            Every hairline contoured, every beard shaped, every client welcomed. We combine high professionalism with welcoming hospitality.
          </p>
        </div>

        {/* Feature Bento Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FEATURES.map((feat, idx) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-neutral-950/80 border border-neutral-900 p-8 shadow-lg hover:border-gold-500/35 transition-all duration-300 relative group flex flex-col justify-between"
            >
              {/* Bottom gold-lining indicator of highlight on hover */}
              <div className="absolute bottom-0 left-0 h-[2px] bg-gold-500 w-0 group-hover:w-full transition-all duration-400" />
              
              <div>
                {/* Floating icon widget */}
                <div className="p-3 w-fit border border-neutral-850 bg-neutral-900/40 text-gold-500 mb-6 group-hover:border-gold-500/20 group-hover:shadow-[0_0_12px_rgba(212,175,55,0.15)] transition-all duration-300">
                  {renderIcon(feat.iconName)}
                </div>

                <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-3">
                  {feat.title}
                </h3>
                
                <p className="font-sans text-xs sm:text-sm text-gray-400 font-light leading-relaxed">
                  {feat.description}
                </p>
              </div>

              {/* Decorative indexing element */}
              <span className="absolute top-4 right-6 font-mono text-[10px] text-neutral-850 font-bold group-hover:text-gold-500/10 select-none">
                0{idx + 1}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
