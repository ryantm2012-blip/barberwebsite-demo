import { motion } from 'motion/react';
import { Calendar, Crown, ShieldAlert } from 'lucide-react';
import { SERVICES } from '../data';

interface PricingProps {
  onBookService: (serviceName: string) => void;
}

export default function Pricing({ onBookService }: PricingProps) {
  // Let's divide services for a professional board look
  const hairServices = SERVICES.filter(s => s.category === 'hair' && s.id !== 'haircut-beard-package' && s.id !== 'premium-grooming-package');
  const beardServices = SERVICES.filter(s => s.category === 'beard');
  const packageServices = SERVICES.filter(s => s.category === 'package' || s.id === 'haircut-beard-package' || s.id === 'premium-grooming-package');

  return (
    <section id="pricing" className="relative py-24 sm:py-32 bg-[#0b0b0b] overflow-hidden">
      {/* Decorative vertical lines representing a traditional barbershop pole accent subtilely */}
      <div className="absolute top-0 bottom-0 left-10 w-[1px] bg-neutral-950 pointer-events-none hidden xl:block" />
      <div className="absolute top-0 bottom-0 right-10 w-[1px] bg-neutral-950 pointer-events-none hidden xl:block" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold-500">
            <span className="w-8 h-[1px] bg-gold-400" />
            Clear Transparency
            <span className="w-8 h-[1px] bg-gold-400" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Rates & Packages<span className="text-gold-500">.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 font-light mt-3">
            Honest, competitive, and flat-rate pricing. Select individual treatments or premium combined experiences for comprehensive pampering.
          </p>
        </div>

        {/* Highlighted Premium Packages (Full-Width Header Board) */}
        <div className="mb-20">
          <div className="text-left mb-6">
            <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-3">
              <Crown className="h-5 w-5 text-gold-500" />
              Signature Combined Experiences
            </h3>
            <p className="text-xs text-gray-400 mt-1">Carefully combined services for maximum wellness and style values.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {packageServices.map((pkg) => {
              const isPopular = pkg.id === 'haircut-beard-package';
              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`relative p-8 rounded-none flex flex-col justify-between transition-all duration-350 bg-neutral-950/70 ${
                    isPopular
                      ? 'border-2 border-gold-500 shadow-[0_15px_40px_rgba(212,175,55,0.12)] bg-gradient-to-b from-neutral-950 to-neutral-900/30'
                      : 'border border-neutral-900 hover:border-neutral-800'
                  }`}
                >
                  {isPopular && (
                    <span className="absolute -top-3.5 left-6 bg-gold-500 text-black px-4 py-1 text-[9px] font-mono font-black tracking-widest uppercase rounded-full">
                      🔥 Most Popular
                    </span>
                  )}

                  <div>
                    <div className="flex justify-between items-baseline mb-3">
                      <h4 className="font-serif text-2xl font-bold text-white tracking-tight">
                        {pkg.name}
                      </h4>
                      <span className="font-serif text-2xl font-extrabold text-gold-500">
                        R{pkg.price}
                      </span>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-gray-400 font-light leading-relaxed mb-6">
                      {pkg.description}
                    </p>
                  </div>

                  <button
                    onClick={() => onBookService(pkg.name)}
                    className={`w-full py-4 text-center text-xs font-semibold uppercase tracking-widest cursor-pointer transition-all duration-300 ${
                      isPopular
                        ? 'bg-gold-500 text-black font-extrabold hover:bg-gold-400 hover:shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                        : 'bg-neutral-900 border border-neutral-800 text-white hover:border-gold-500/50 hover:text-gold-500'
                    }`}
                  >
                    Select Experience Card
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Vintage Style Menu Directory Boards (Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16">
          
          {/* Haircuts Menu Board */}
          <div>
            <div className="border-b border-neutral-900 pb-4 mb-6">
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold-500">Department I</span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">Haircut Directory</h3>
            </div>
            
            <div className="space-y-6">
              {hairServices.map((service) => (
                <div
                  key={service.id}
                  onClick={() => onBookService(service.name)}
                  className="group cursor-pointer"
                >
                  <div className="flex justify-between items-baseline">
                    <span className="font-serif text-base sm:text-lg font-bold text-gray-100 group-hover:text-gold-400 transition-colors">
                      {service.name}
                    </span>
                    {/* Retro Dot-Leaders */}
                    <span className="flex-1 mx-4 h-[1px] border-b border-dashed border-neutral-800 group-hover:border-gold-500/40 transition-colors" />
                    <span className="font-mono text-base font-semibold text-gold-500 group-hover:scale-105 duration-300">
                      R{service.price}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1 flex justify-between pr-4 items-center">
                    <p className="font-light line-clamp-1 flex-1">{service.description}</p>
                    <span className="text-[10px] tracking-wider text-gray-500 pl-4">{service.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Beards & Shaving Menu Board */}
          <div>
            <div className="border-b border-neutral-900 pb-4 mb-6">
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold-500">Department II</span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">Beards & Shaves</h3>
            </div>

            <div className="space-y-6">
              {beardServices.map((service) => (
                <div
                  key={service.id}
                  onClick={() => onBookService(service.name)}
                  className="group cursor-pointer"
                >
                  <div className="flex justify-between items-baseline">
                    <span className="font-serif text-base sm:text-lg font-bold text-gray-100 group-hover:text-gold-400 transition-colors">
                      {service.name}
                    </span>
                    {/* Retro Dot-Leaders */}
                    <span className="flex-1 mx-4 h-[1px] border-b border-dashed border-neutral-800 group-hover:border-gold-500/40 transition-colors" />
                    <span className="font-mono text-base font-semibold text-gold-500 group-hover:scale-105 duration-300">
                      R{service.price}
                    </span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1 flex justify-between pr-4 items-center">
                    <p className="font-light line-clamp-1 flex-1">{service.description}</p>
                    <span className="text-[10px] tracking-wider text-gray-500 pl-4">{service.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Booking Tip Banner */}
        <div className="mt-16 p-6 border border-neutral-900 text-center bg-neutral-950/40">
          <p className="font-sans text-xs tracking-wide font-light text-gray-400">
            💡 <strong className="text-white">Pro Tip:</strong> Click any service listed on the directory boards above to instantly select and register it in our appointment request ledger below.
          </p>
        </div>

      </div>
    </section>
  );
}
