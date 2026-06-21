import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Instagram, Mail, MessageSquare, Copy, Check, ExternalLink } from 'lucide-react';

export default function Contact() {
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const contactItems = [
    {
      id: 'addr',
      label: 'Visit Our Lounge',
      value: '123 Long Street, Cape Town, 8001',
      link: 'https://maps.google.com/?q=123+Long+Street,+Cape+Town',
      icon: MapPin,
      actionLabel: 'Open in Maps',
      isExternal: true
    },
    {
      id: 'phone',
      label: 'Call Direct',
      value: '+27 71 234 5678',
      link: 'tel:+27712345678',
      icon: Phone,
      actionLabel: 'Call Now',
      isExternal: false
    },
    {
      id: 'wa',
      label: 'WhatsApp Concierge',
      value: '+27 71 234 5678',
      link: 'https://wa.me/27712345678?text=Hello%20UrbanTrim,%20I%20would%20like%20to%20inquire%20about%20a%20booking.',
      icon: MessageSquare,
      actionLabel: 'Chat Live',
      isExternal: true
    },
    {
      id: 'insta',
      label: 'Instagram Showcase',
      value: '@UrbanTrimSA',
      link: 'https://instagram.com/UrbanTrimSA',
      icon: Instagram,
      actionLabel: 'Follow Us',
      isExternal: true
    },
    {
      id: 'email',
      label: 'Email Queries',
      value: 'info@urbantrim.co.za',
      link: 'mailto:info@urbantrim.co.za',
      icon: Mail,
      actionLabel: 'Email Now',
      isExternal: false
    }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2500);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-4 font-mono text-xs uppercase tracking-[0.3em] text-gold-500">
            <span className="w-8 h-[1px] bg-gold-400" />
            Establish Communications
            <span className="w-8 h-[1px] bg-gold-400" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Connect With Us<span className="text-gold-500">.</span>
          </h2>
          <p className="font-sans text-sm sm:text-base text-gray-400 font-light mt-4">
            Walk-ins are welcomed, but priority reservations are encouraged. Our stations remain aligned to highest standards of service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
          
          {/* Left Block: Symmetrical Contact Rows */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight mb-8">
              Touchpoints & Inquiries
            </h3>

            <div className="space-y-4">
              {contactItems.map((item) => {
                const IconComponent = item.icon;
                const isCopied = copiedText === item.id;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-neutral-950 border border-neutral-900 group hover:border-gold-500/25 transition-all duration-300 gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-neutral-900 border border-neutral-850 text-gold-500 group-hover:border-gold-500/10 group-hover:bg-gold-500/5 transition-colors">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-gray-500 block mb-0.5">
                          {item.label}
                        </span>
                        {item.isExternal ? (
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-sans text-sm sm:text-base text-gray-100 hover:text-gold-400 font-medium transition-colors flex items-center gap-1.5"
                          >
                            {item.value}
                            <ExternalLink className="h-3 w-3 text-gold-500/58 inline" />
                          </a>
                        ) : (
                          <a
                            href={item.link}
                            className="font-sans text-sm sm:text-base text-gray-100 hover:text-gold-400 font-medium transition-colors"
                          >
                            {item.value}
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Copier & Interaction CTAs */}
                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      <button
                        onClick={() => handleCopy(item.value, item.id)}
                        className="p-2 border border-neutral-850 hover:border-neutral-800 text-gray-500 hover:text-white rounded-none cursor-pointer transition-colors"
                        title={`Copy ${item.label}`}
                      >
                        {isCopied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
                      </button>
                      <a
                        href={item.link}
                        target={item.isExternal ? '_blank' : undefined}
                        className="px-3.5 py-2 text-[10px] font-mono tracking-widest uppercase border border-neutral-800 bg-neutral-900 text-gold-300 hover:bg-gold-500 hover:text-black hover:border-gold-500 transition-all font-semibold"
                      >
                        {item.actionLabel}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Block: Fully Styled Mock G-Map Card */}
          <div className="lg:col-span-6">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white tracking-tight mb-8">
              Location Map & Operations
            </h3>

            <div className="relative border border-neutral-900 bg-neutral-950 p-2 overflow-hidden shadow-xl aspect-video md:aspect-[4/3] flex flex-col justify-between">
              
              {/* Symmetrical golden framing border corner */}
              <div className="absolute top-1 left-1 w-4 h-4 border-t border-l border-gold-500/45" />
              <div className="absolute bottom-1 right-1 w-4 h-4 border-b border-r border-gold-500/45" />

              {/* Styled Mock Dark City Grid Map Canvas */}
              <div className="absolute inset-2 bg-[#090909] overflow-hidden flex items-center justify-center pointer-events-none select-none">
                {/* Visual grid line vectors representing a classic city block map structure */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-1/4 bottom-0 left-0 right-0 border-t-2 border-dashed border-gray-400" />
                  <div className="absolute top-2/3 bottom-0 left-0 right-0 border-t-2 border-dashed border-gray-400" />
                  <div className="absolute top-0 bottom-0 left-1/3 right-0 border-l-2 border-dashed border-gray-400" />
                  <div className="absolute top-0 bottom-0 left-3/4 right-0 border-l-2 border-dashed border-gray-400" />
                  {/* Diagonal blocks */}
                  <div className="absolute -top-1/2 bottom-0 left-2/3 right-0 w-[2px] h-[300%] bg-gray-300 rotate-45 transform" />
                  <div className="absolute top-0 bottom-0 left-10 right-0 w-[4px] h-[200%] bg-gray-300 -rotate-12 transform" />
                </div>

                {/* Simulated Street text tags */}
                <span className="absolute top-12 left-8 text-[9px] font-mono tracking-widest text-neutral-800 uppercase font-semibold">Loop St.</span>
                <span className="absolute top-[45%] left-[45%] text-[10px] font-mono tracking-widest text-gold-500/20 uppercase font-bold rotate-12">LONG STREET</span>
                <span className="absolute bottom-12 right-12 text-[9px] font-mono tracking-widest text-neutral-800 uppercase font-semibold">Bree St.</span>
                <span className="absolute top-8 right-[25%] text-[9px] font-mono tracking-widest text-neutral-800 uppercase font-semibold">Wale St.</span>

                {/* Ocean vector simulation */}
                <div className="absolute -left-32 bottom-[-160px] w-80 h-80 rounded-full border border-gold-500/5 bg-neutral-900/40 pointer-events-none" />

                {/* Interactive pulsing golden pinpoint */}
                <motion.div
                  initial={{ scale: 0.9 }}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                  className="relative z-30 flex items-center justify-center p-3.5 bg-gold-500/10 border border-[#d4af37]/35 rounded-full"
                >
                  <MapPin className="h-6 w-6 text-gold-500 fill-gold-500/10" />
                  <span className="absolute h-10 w-10 bg-[#d4af37]/15 rounded-full animate-ping pointer-events-none" />
                </motion.div>
              </div>

              {/* Bottom floating location info label overlay */}
              <div className="relative z-40 bg-neutral-950/95 border border-neutral-900 m-4 p-4 shadow-xl flex flex-col justify-between sm:flex-row sm:items-center gap-4 mt-auto">
                <div>
                  <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">
                    UrbanTrim Headquarters
                  </h4>
                  <p className="font-sans text-[11px] text-gray-400 mt-0.5">
                    123 Long Street, City Bowl, Cape Town
                  </p>
                </div>
                <a
                  href="https://maps.google.com/?q=123+Long+Street,+Cape+Town"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-gold-500 text-black text-[9px] font-mono font-bold tracking-widest uppercase flex items-center gap-1 hover:brightness-110 active:scale-97 cursor-pointer transition-all self-start sm:self-auto"
                >
                  Navigate
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
