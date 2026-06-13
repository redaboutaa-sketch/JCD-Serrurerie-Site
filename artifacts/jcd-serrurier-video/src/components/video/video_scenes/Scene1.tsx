import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import logoUrl from '@assets/WhatsApp_Image_2026-06-08_at_19.19.33_1781344690564.jpeg';

export function Scene1() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 500),  // Logo reveals
      setTimeout(() => setPhase(2), 1500), // Text staggers
      setTimeout(() => setPhase(3), 4000), // Exit
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center z-10"
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="w-[30vw] h-[30vw] md:w-[25vw] md:h-[25vw] rounded-full overflow-hidden border-4 border-[#00D0C8] shadow-[0_0_50px_rgba(0,208,200,0.3)] relative z-20"
        initial={{ scale: 0, rotate: -90, y: 50 }}
        animate={phase >= 1 ? { scale: 1, rotate: 0, y: 0 } : { scale: 0, rotate: -90, y: 50 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <img src={logoUrl} alt="JCD Serrurier Logo" className="w-full h-full object-cover" />
      </motion.div>

      <div className="mt-[5vh] text-center flex flex-col items-center">
        <motion.h1 
          className="text-[6vw] font-bold text-white tracking-tight uppercase"
          initial={{ opacity: 0, y: 20, clipPath: 'inset(100% 0 0 0)' }}
          animate={phase >= 2 ? { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' } : { opacity: 0, y: 20, clipPath: 'inset(100% 0 0 0)' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          Artisan Serrurier
        </motion.h1>
        
        <motion.div
          className="mt-4 px-8 py-3 bg-[#00D0C8] text-black text-[3vw] font-black tracking-widest uppercase inline-block rounded-full"
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={phase >= 2 ? { opacity: 1, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.8, rotate: -5 }}
          transition={{ duration: 0.6, delay: 0.2, type: 'spring' }}
        >
          24H/7J
        </motion.div>
      </div>
    </motion.div>
  );
}
