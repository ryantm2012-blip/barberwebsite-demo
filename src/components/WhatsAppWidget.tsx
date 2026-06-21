import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, X, ShieldAlert } from 'lucide-react';

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean; time: string }>>([
    {
      text: 'Greetings from UrbanTrim! ✂️ Ready for a dapper cut in Cape Town? Ask us any booking or price questions here, or click standard triggers below.',
      isUser: false,
      time: 'Just now',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [hasPrompted, setHasPrompted] = useState(false);

  // Trigger brief floating bubble hint after a few seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasPrompted(true);
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = inputValue;
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setMessages((prev) => [...prev, { text: userMsg, isUser: true, time: now }]);
    setInputValue('');

    // Simulated response logic
    setTimeout(() => {
      let botText = "Splendid! Our master stations are ready. To secure your appointment slot, please use our quick 'Reserve Your Station' form on the page, or tap the button below to reach our direct WhatsApp hotline (+27 71 234 5678).";
      if (userMsg.toLowerCase().includes('price') || userMsg.toLowerCase().includes('how much')) {
        botText = "Our cuts begin from R180 (Classic Cut), skin fades at R220, and beard shaping at R120. Check out our 'Rates & Packages' section above for the full lookbook menus!";
      } else if (userMsg.toLowerCase().includes('where') || userMsg.toLowerCase().includes('location') || userMsg.toLowerCase().includes('address')) {
        botText = "We are located at 123 Long Street in Cape Town's City Bowl. Convenient secure streetside parking is available right outside!";
      }

      setMessages((prev) => [
        ...prev,
        { text: botText, isUser: false, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
      ]);
    }, 1000);
  };

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-sans print:hidden">
      
      {/* Dynamic Pop-up Floating Greeting tag */}
      <AnimatePresence>
        {hasPrompted && !isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="absolute bottom-16 right-0 w-64 bg-neutral-950 border border-gold-500/30 p-4 shadow-2xl rounded-none text-left mb-2 cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                setHasPrompted(false);
              }}
              className="absolute top-2 right-2 text-gray-500 hover:text-white"
              title="Close tooltip"
            >
              <X className="h-3 w-3" />
            </button>
            <span className="font-mono text-[8px] tracking-widest text-[#d4af37] uppercase font-bold block mb-1">Live Concierge</span>
            <p className="text-xs text-gray-300 leading-normal font-light">
              "Need a skin fade or hot shave today? Chat with our Cape Town desk."
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Main Button Trigger */}
      <motion.button
        onClick={() => {
          setIsOpen(!isOpen);
          setHasPrompted(false);
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="h-14 w-14 rounded-full bg-emerald-600 text-white flex items-center justify-center cursor-pointer shadow-[0_8px_30px_rgba(16,185,129,0.3)] border border-emerald-500 hover:bg-emerald-500 transition-colors focus:outline-none relative"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="h-6 w-6 animate-pulse" />
        
        {/* Pulsing notification circle accent */}
        <span className="absolute top-0 right-0 h-3.5 w-3.5 rounded-full bg-gold-400 border-2 border-neutral-950 flex items-center justify-center">
          <span className="h-1.5 w-1.5 rounded-full bg-black animate-ping" />
        </span>
      </motion.button>

      {/* Full Simulated Message Panel Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 30 }}
            className="absolute bottom-18 right-0 w-[340px] sm:w-[380px] bg-neutral-950 border border-neutral-900 shadow-3xl text-left"
          >
            {/* Header banner */}
            <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-black/30 border border-white/20 flex items-center justify-center font-serif text-lg font-bold text-white relative">
                  UT
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-emerald-600 rounded-full" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold tracking-wide">UrbanTrim Desk</h4>
                  <span className="text-[10px] text-emerald-100 font-mono tracking-widest uppercase">Answers in seconds</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 text-emerald-100 hover:text-white hover:bg-black/10 rounded-full cursor-pointer transition-colors"
                title="Minimize chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Conversation Feed */}
            <div className="h-72 overflow-y-auto p-4 space-y-3 bg-[#0d0d0d]">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col max-w-[85%] ${msg.isUser ? 'ml-auto items-end' : 'mr-auto items-start'}`}
                >
                  <div
                    className={`p-3 text-xs leading-relaxed ${
                      msg.isUser
                        ? 'bg-emerald-650 text-white rounded-none border-r-2 border-emerald-400'
                        : 'bg-neutral-900 text-gray-200 rounded-none border-l-2 border-gold-500'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[8px] text-gray-500 mt-1 font-mono">{msg.time}</span>
                </div>
              ))}
            </div>

            {/* Quick Helper Suggestions */}
            <div className="px-4 py-2 bg-[#090909] border-t border-neutral-900 flex flex-wrap gap-1.5">
              <button
                onClick={() => handleQuickQuestion('What are your haircut prices?')}
                className="text-[9px] font-sans text-gray-400 border border-neutral-850 px-2.5 py-1 hover:border-gold-500/45 hover:text-white transition-colors cursor-pointer"
              >
                💰 Cut Prices?
              </button>
              <button
                onClick={() => handleQuickQuestion('How do I find your shop?')}
                className="text-[9px] font-sans text-gray-400 border border-neutral-850 px-2.5 py-1 hover:border-gold-500/45 hover:text-white transition-colors cursor-pointer"
              >
                📍 Our Location?
              </button>
              <button
                onClick={() => handleQuickQuestion('Are walk-ins allowed?')}
                className="text-[9px] font-sans text-gray-400 border border-neutral-850 px-2.5 py-1 hover:border-gold-500/45 hover:text-white transition-colors cursor-pointer"
              >
                💈 Walk-In Policy?
              </button>
            </div>

            {/* Bottom Input Area form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-neutral-900 bg-neutral-950 flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask our Cape Town receptionist..."
                className="flex-1 bg-[#090909] border border-neutral-850 text-xs px-3.5 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 transition-all font-sans"
              />
              <button
                type="submit"
                className="p-2.5 bg-emerald-600 text-white hover:bg-emerald-500 transition-colors flex items-center justify-center cursor-pointer"
                title="Send message"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>

            {/* Real Hotline Direct Action CTA button */}
            <div className="p-3 bg-neutral-950 border-t border-neutral-900 text-center">
              <a
                href="https://wa.me/27712345678"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 bg-neutral-900 text-[10px] font-bold text-gray-300 hover:text-white border border-neutral-850 hover:border-emerald-500 hover:bg-emerald-500/10 transition-all flex items-center justify-center gap-2"
              >
                <span>🚀 Connect to Direct WhatsApp Mobile</span>
              </a>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
