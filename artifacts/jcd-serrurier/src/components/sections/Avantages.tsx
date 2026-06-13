import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Zap, Euro, Star, ShieldCheck } from "lucide-react";

const avantages = [
  {
    icon: MapPin,
    title: "Artisan local",
    desc: "Basé à Wattignies, Jean-Christophe intervient dans toute la métropole lilloise. Un vrai artisan de proximité que vous pouvez appeler en toute confiance.",
  },
  {
    icon: Zap,
    title: "Intervention rapide",
    desc: "Dépannage en moins de 30 minutes selon disponibilité et secteur. Disponible 24h/7j, même la nuit, les week-ends et jours fériés.",
  },
  {
    icon: Euro,
    title: "Prix transparents",
    desc: "Tarifs clairs affichés avant toute intervention. Aucun frais caché, devis gratuit et obligation de recueillir votre accord avant de commencer.",
  },
  {
    icon: Star,
    title: "Avis Google 5 étoiles",
    desc: "Une réputation construite sur la satisfaction client. Des dizaines d'avis vérifiés Google témoignent du sérieux et du professionnalisme de JCD Serrurier.",
  },
  {
    icon: ShieldCheck,
    title: "Accord client avant intervention",
    desc: "Aucune intervention n'est réalisée sans votre accord préalable. Vous êtes informé du tarif avant que les travaux ne commencent.",
  },
];

export default function Avantages() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="avantages" className="py-20 md:py-28 bg-black" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Pourquoi nous choisir
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Un artisan de confiance,{" "}
            <span className="text-primary">à votre service</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {avantages.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative bg-card border border-border hover:border-primary/40 rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,209,200,0.1)] hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/15 transition-colors">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-white font-bold text-base leading-snug">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
