import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import workerImg from "@assets/WhatsApp_Image_2026-06-08_at_20.06.05_1781344690565.jpeg";
import logoImg from "@assets/WhatsApp_Image_2026-06-08_at_19.19.33_1781344690564.jpeg";
import carteImg from "@assets/WhatsApp_Image_2026-06-08_at_20.06.05_(1)_1781344690565.jpeg";
import interventionVid from "@assets/intervention_1781344809237.mp4";
import presentationVid from "@assets/Presentation_1781344809238.mp4";

const photos = [
  { src: workerImg, alt: "JCD Serrurier en intervention", caption: "Intervention en cours" },
  { src: logoImg, alt: "Logo JCD Serrurier", caption: "JCD Serrurier — Dépannage 24h/7j" },
  { src: carteImg, alt: "Carte de visite JCD Serrurier", caption: "Coordonnées & informations" },
];

export default function Galerie() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="realisations" className="py-20 md:py-28 bg-black" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Galerie
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Nos <span className="text-primary">réalisations</span>
          </h2>
        </motion.div>

        {/* Photos grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {photos.map(({ src, alt, caption }, i) => (
            <motion.div
              key={alt}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl overflow-hidden border border-border hover:border-primary/40 transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={src}
                  alt={alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <p className="text-white text-sm font-semibold">{caption}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Videos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="rounded-2xl overflow-hidden border border-border bg-card"
          >
            <video
              src={interventionVid}
              controls
              preload="metadata"
              className="w-full aspect-video bg-black"
              aria-label="Vidéo d'intervention JCD Serrurier"
            />
            <div className="px-4 py-3">
              <p className="text-white text-sm font-semibold">Vidéo d'intervention</p>
              <p className="text-muted-foreground text-xs">Jean-Christophe en action</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="rounded-2xl overflow-hidden border border-border bg-card"
          >
            <video
              src={presentationVid}
              controls
              preload="metadata"
              className="w-full aspect-video bg-black"
              aria-label="Vidéo de présentation JCD Serrurier"
            />
            <div className="px-4 py-3">
              <p className="text-white text-sm font-semibold">Présentation de l'entreprise</p>
              <p className="text-muted-foreground text-xs">Découvrez JCD Serrurier</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
