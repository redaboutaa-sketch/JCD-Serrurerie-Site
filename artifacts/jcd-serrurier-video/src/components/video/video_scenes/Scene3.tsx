import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import techUrl from '@assets/WhatsApp_Image_2026-06-08_at_20.06.05_1781344690565.jpeg';

export function Scene3() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),  
      setTimeout(() => setPhase(2), 1200), 
      setTimeout(() => setPhase(3), 2000), 
      setTimeout(() => setPhase(4), 7000), 
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center z-10"
      initial={{ scale: 1.2, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute inset-0 z-0">
        <motion.img 
          src={techUrl} 
          className="w-full h-full object-cover opacity-30 grayscale"
          animate={{ scale: [1, 1.1] }}
          transition={{ duration: 8, ease: 'linear' }}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="z-10 text-center flex flex-col items-center">
        <motion.div
          className="w-32 h-32 md:w-40 md:h-40 border-4 border-[#00D0C8] rounded-full flex items-center justify-center mb-8 bg-[#0D0D0D]"
          initial={{ scale: 0, rotate: 180 }}
          animate={phase >= 1 ? { scale: 1, rotate: 0 } : { scale: 0, rotate: 180 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        >
          <span className="text-[5vw] font-black text-[#00D0C8]">-30</span>
        </motion.div>

        <motion.h2 
          className="text-[7vw] font-black text-white uppercase tracking-tight leading-none"
          initial={{ opacity: 0, y: 30 }}
          animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          Intervention
        </motion.h2>

        <motion.h3 
          className="text-[4vw] font-bold text-[#00D0C8] uppercase mt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          En moins de 30 minutes
        </motion.h3>

        <motion.p
          className="text-[2.5vw] text-gray-300 mt-6 max-w-[60vw]"
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Expertise, rapidité, et transparence des prix.
        </motion.p>
      </div>
    </motion.div>
  );
}
