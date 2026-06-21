import { motion } from 'motion/react';
import { ShieldCheck, Award, Smile } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Master Barbers', value: '8+', icon: Award },
    { label: 'Perfect Shaves', value: '12k+', icon: ShieldCheck },
    { label: 'Happy Guests', value: '99%', icon: Smile },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#0c0c0c] overflow-hidden">
      {/* Background Decorative Gold accents */}
      <div className="absolute top-1/3 -right-64 w-96 h-96 rounded-full bg-gold-900/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 -left-64 w-96 h-96 rounded-full bg-gold-950/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Block: Image Collage with Gold Borders */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[3/4] w-full max-w-md mx-auto rounded-none border border-neutral-800 p-2 sm:p-3 bg-neutral-900"
            >
              {/* Outer floating golden geometric corners */}
              <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-gold-500" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-gold-500" />
              
              <img
                src="https://images.unsplash.com/photo-1605497746444-ac9dbd324486?auto=format&fit=crop&q=80&w=600&h=850"
                alt="Master Barber Crafting Line"
                className="w-full h-full object-cover filter brightness-90 contrast-105"
                referrerPolicy="no-referrer"
              />

              {/* Suspended badge overlay */}
              <div className="absolute bottom-6 -right-6 bg-neutral-950/95 backdrop-blur-md border border-gold-500/30 p-4 shadow-[0_10px_35px_rgba(0,0,0,0.8)] hidden sm:block max-w-xs unicode-badge">
                <p className="font-mono text-[9px] uppercase tracking-widest text-gold-500">Established In Style</p>
                <p className="font-serif text-lg font-bold text-white mt-1">Cape Town’s Finest</p>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed">Combining legacy razor work with modern trends since 2018.</p>
              </div>
            </motion.div>
          </div>

          {/* Right Block: Sophisticated Text & Stats */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Outline section header */}
            <div className="inline-flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold-500">
              <span className="w-8 h-[1px] bg-gold-500" />
              Heritage & Craftsmanship
            </div>

            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight"
            >
              About <span className="italic font-normal text-gold-400 font-serif">UrbanTrim.</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 space-y-4 font-sans text-sm sm:text-base text-gray-300 font-light leading-relaxed"
            >
              <p>
                UrbanTrim specializes in premium grooming experiences, modern skin fades, classic gentleman cuts, tailored beard grooming, hot towel shaves, and personalized styling advice. Situated in the vibrant heart of Cape Town on Long Street, our lounge provides an escape for the modern male who prioritizes grooming.
              </p>
              <p>
                To us, barbering is not simply a service—it is a meticulous art form. We treat every line, cut, and shave with absolute precision. Our space combines a traditional male social sanctuary with contemporary edge—giving you the ultimate grooming ritual finished with premium grade pomades and organic essential oils.
              </p>
            </motion.div>

            {/* List of sub features / bullet items */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 border-y border-neutral-900 py-6">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                <span className="text-xs sm:text-sm font-sans font-light tracking-wide text-gray-300">Customized Grooming Consul</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                <span className="text-xs sm:text-sm font-sans font-light tracking-wide text-gray-300">Signature Straight-Razor Outlining</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                <span className="text-xs sm:text-sm font-sans font-light tracking-wide text-gray-300">Warm Double-Steam Towels</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                <span className="text-xs sm:text-sm font-sans font-light tracking-wide text-gray-300">Complimentary Craft Shandy or Espresso</span>
              </div>
            </div>

            {/* Micro Counter Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-8">
              {stats.map((stat, i) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="flex flex-col text-left border-l border-neutral-800 pl-4 sm:pl-6"
                  >
                    <IconComponent className="h-4 w-4 text-gold-500 mb-1.5" />
                    <span className="font-serif text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{stat.value}</span>
                    <span className="font-sans text-[10px] sm:text-xs tracking-wider uppercase text-gray-400 mt-1">{stat.label}</span>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
