import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scissors } from 'lucide-react';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setVisible(false), 600);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-[#070707]"
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-gradient-radial from-[#15120a] to-[#070707] opacity-60 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            {/* Animated Logo Icon */}
            <motion.div
              initial={{ scale: 0.8, rotate: -45 }}
              animate={{ scale: [0.8, 1.1, 1], rotate: [0, 15, 0] }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="mb-6 p-4 rounded-full border border-gold-500/25 bg-black/40 text-gold-500 shadow-[0_0_15px_rgba(212,175,55,0.1)]"
            >
              <Scissors className="h-8 w-8 animate-pulse text-gold-500" />
            </motion.div>

            {/* Typography brand */}
            <motion.h1
              initial={{ letterSpacing: '0.2em', opacity: 0 }}
              animate={{ letterSpacing: '0.4em', opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="font-serif text-3xl md:text-5xl font-extrabold tracking-[0.4em] text-white"
            >
              URBAN<span className="text-gold-500">TRIM</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.4 }}
              className="text-xs tracking-[0.3em] uppercase text-gray-400 mt-2 font-mono"
            >
              Cape Town • Est. 2024
            </motion.p>

            {/* Custom Loading bar */}
            <div className="w-48 h-[2px] bg-neutral-900 mt-8 rounded-full overflow-hidden relative">
              <motion.div
                className="h-full bg-gradient-to-r from-gold-600 to-gold-400"
                style={{ width: `${Math.min(progress, 100)}%` }}
                initial={{ width: '0%' }}
                animate={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>

            {/* Progress counter */}
            <motion.span
              key={progress}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] tracking-widest text-gold-500 font-mono mt-3"
            >
              {Math.min(progress, 100)}% SPECIFYING CUTS
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
