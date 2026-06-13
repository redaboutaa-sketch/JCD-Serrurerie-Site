import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Star, Clock, FileCheck, ShieldCheck } from "lucide-react";

const badges = [
  { icon: Clock, label: "Intervention rapide" },
  { icon: FileCheck, label: "Devis gratuit" },
  { icon: ShieldCheck, label: "Prix annoncés avant intervention" },
  { icon: Star, label: "Avis Google 5★" },
];

export default function VideoPresentationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="presentation-video"
      className="relative py-20 md:py-28 bg-black overflow-hidden"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black pointer-events-none" />

      {/* Decorative blobs */}
      <div className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[hsl(177,100%,41%)]/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[hsl(177,100%,41%)]/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-0 h-64 w-64 -translate-y-1/2 rounded-full bg-[hsl(177,100%,41%)]/5 blur-3xl pointer-events-none" />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-10 md:mb-14"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(177,100%,41%)]/40 bg-[hsl(177,100%,41%)]/10 px-4 py-2 text-sm font-semibold text-[hsl(177,100%,65%)]">
            <Star className="h-4 w-4 fill-current" />
            Avis Google 5★
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
            Découvrez JCD Serrurier{" "}
            <span className="text-[hsl(177,100%,41%)]">en action</span>
          </h2>

          <p className="mt-4 max-w-2xl mx-auto text-zinc-300 text-base md:text-lg leading-relaxed">
            Un artisan serrurier local, réactif et transparent pour vos urgences
            à Wattignies et dans toute la métropole Lilloise.
          </p>
        </motion.div>

        {/* Video card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto max-w-4xl"
        >
          {/* Outer glow */}
          <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-r from-[hsl(177,100%,41%)]/60 via-[hsl(177,100%,41%)]/20 to-[hsl(177,100%,41%)]/60 blur-xl opacity-70" />

          {/* Video wrapper with hover zoom */}
          <motion.div
            whileHover={{ scale: 1.015 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative overflow-hidden rounded-[2rem] border border-[hsl(177,100%,41%)]/40 bg-zinc-950 shadow-2xl shadow-[hsl(177,100%,41%)]/20"
          >
            <video
              className="w-full aspect-video object-cover"
              src={`${import.meta.env.BASE_URL}videos/presentation-jcd-v2.mp4`}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            >
              Votre navigateur ne supporte pas la lecture vidéo.
            </video>
          </motion.div>
        </motion.div>

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {badges.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2 text-sm text-white backdrop-blur-sm"
            >
              <Icon className="h-4 w-4 text-[hsl(177,100%,65%)] shrink-0" />
              {label}
            </div>
          ))}
        </motion.div>

        {/* CTA button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 text-center"
        >
          <a
            href="tel:+33625964370"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[hsl(177,100%,41%)] px-8 py-4 text-base font-bold text-black shadow-lg shadow-[hsl(177,100%,41%)]/30 transition-all duration-200 hover:bg-[hsl(177,100%,50%)] hover:scale-105 hover:shadow-[hsl(177,100%,41%)]/50 active:scale-95"
          >
            <Phone className="h-5 w-5" />
            Appeler maintenant
          </a>
        </motion.div>
      </div>
    </section>
  );
}
