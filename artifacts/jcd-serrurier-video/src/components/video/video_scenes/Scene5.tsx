import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import logoUrl from '@assets/WhatsApp_Image_2026-06-08_at_19.19.33_1781344690564.jpeg';
import cardUrl from '@assets/WhatsApp_Image_2026-06-08_at_20.06.05_(1)_1781344690565.jpeg';

export function Scene5() {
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
      className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-[#0D0D0D]"
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute inset-0 opacity-20 pointer-events-none">
         <img src={cardUrl} className="w-full h-full object-cover blur-md scale-110" />
      </div>

      <motion.div
        className="w-[20vw] h-[20vw] md:w-[15vw] md:h-[15vw] rounded-full overflow-hidden border-4 border-[#00D0C8] shadow-[0_0_50px_rgba(0,208,200,0.3)] mb-8 z-10"
        initial={{ scale: 0 }}
        animate={phase >= 1 ? { scale: 1 } : { scale: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        <img src={logoUrl} alt="JCD Serrurier Logo" className="w-full h-full object-cover" />
      </motion.div>

      <motion.div
        className="text-center z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      >
        <h2 className="text-[5vw] font-bold text-white uppercase tracking-tight">Appelez-nous</h2>
        <div className="text-[8vw] font-black text-[#00D0C8] tracking-tighter leading-none mt-2">
          06.25.96.43.70
        </div>
      </motion.div>

      <motion.div
        className="mt-12 bg-white/5 border border-white/10 px-8 py-4 rounded-2xl backdrop-blur-md z-10"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={phase >= 3 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        transition={{ duration: 0.6, type: 'spring' }}
      >
        <p className="text-[2.5vw] text-gray-300 uppercase tracking-widest font-semibold">
          Wattignies & Métropole Lilloise
        </p>
      </motion.div>
    </motion.div>
  );
}
