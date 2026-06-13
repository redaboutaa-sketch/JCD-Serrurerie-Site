import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import reviewsUrl from '@assets/WhatsApp_Image_2026-06-08_at_20.06.05_(2)_1781344690564.jpeg';

export function Scene4() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400),  
      setTimeout(() => setPhase(2), 1500), 
      setTimeout(() => setPhase(3), 2200), 
      setTimeout(() => setPhase(4), 7000), 
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center z-10 px-[10vw]"
      initial={{ opacity: 0, filter: 'blur(20px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="w-1/2 pr-8 flex flex-col justify-center">
        <motion.div
          className="flex gap-2 mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={phase >= 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
        >
          {[1, 2, 3, 4, 5].map((star, i) => (
            <motion.svg 
              key={i}
              className="w-[4vw] h-[4vw] text-yellow-400" 
              fill="currentColor" 
              viewBox="0 0 20 20"
              initial={{ scale: 0, rotate: -180 }}
              animate={phase >= 1 ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -180 }}
              transition={{ delay: 0.4 + i * 0.1, type: 'spring' }}
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </motion.svg>
          ))}
        </motion.div>

        <motion.h2 
          className="text-[6vw] font-black text-white uppercase leading-none"
          initial={{ opacity: 0, y: 30 }}
          animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
        >
          Avis Google<br/>
          <span className="text-[#00D0C8]">5 Étoiles</span>
        </motion.h2>

        <motion.p
          className="text-[2.5vw] text-gray-300 mt-6"
          initial={{ opacity: 0 }}
          animate={phase >= 3 ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          La confiance de nos clients est notre plus grande fierté.
        </motion.p>
      </div>

      <motion.div 
        className="w-1/2 relative"
        initial={{ opacity: 0, x: 50, rotateY: 30 }}
        animate={phase >= 2 ? { opacity: 1, x: 0, rotateY: 0 } : { opacity: 0, x: 50, rotateY: 30 }}
        transition={{ duration: 0.8, type: 'spring', damping: 20 }}
        style={{ perspective: 1000 }}
      >
        <div className="absolute inset-0 bg-[#00D0C8] rounded-xl transform translate-x-4 translate-y-4 opacity-50 blur-sm" />
        <img 
          src={reviewsUrl} 
          alt="Avis Google" 
          className="w-full rounded-xl border border-white/10 relative z-10 shadow-2xl" 
        />
      </motion.div>
    </motion.div>
  );
}
