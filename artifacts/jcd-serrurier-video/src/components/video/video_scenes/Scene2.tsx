import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import techUrl from '@assets/WhatsApp_Image_2026-06-08_at_20.06.05_1781344690565.jpeg';

export function Scene2() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),  
      setTimeout(() => setPhase(2), 1200), 
      setTimeout(() => setPhase(3), 2000), 
      setTimeout(() => setPhase(4), 6000), 
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center z-10"
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '-100%', opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="w-1/2 h-full flex flex-col justify-center px-[8vw]">
        <motion.h2 
          className="text-[6vw] font-black text-white leading-tight uppercase"
          initial={{ opacity: 0, x: -50 }}
          animate={phase >= 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.6 }}
        >
          Bloqué<br/>
          <span className="text-[#00D0C8]">Dehors ?</span>
        </motion.h2>

        <motion.div 
          className="h-1 w-24 bg-[#00D0C8] my-8"
          initial={{ scaleX: 0, transformOrigin: 'left' }}
          animate={phase >= 2 ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.5 }}
        />

        <motion.h3 
          className="text-[4vw] font-semibold text-gray-300 uppercase"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          Porte claquée ?
        </motion.h3>
        <motion.h3 
          className="text-[3vw] font-normal text-gray-400 mt-2"
          initial={{ opacity: 0, y: 20 }}
          animate={phase >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Perte de clés, cambriolage...
        </motion.h3>
      </div>

      <motion.div 
        className="w-1/2 h-full absolute right-0 top-0 overflow-hidden"
        initial={{ opacity: 0, clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
        animate={phase >= 1 ? { opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0% 100%)' } : { opacity: 0, clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-transparent to-transparent z-10" 
        />
        <motion.img 
          src={techUrl} 
          className="w-full h-full object-cover"
          animate={{ scale: [1.2, 1] }}
          transition={{ duration: 7, ease: 'easeOut' }}
        />
      </motion.div>
    </motion.div>
  );
}
