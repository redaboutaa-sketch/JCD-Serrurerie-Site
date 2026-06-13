import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Navigation } from "lucide-react";

const villes = [
  "Wattignies", "Lille", "Villeneuve-d'Ascq", "Roubaix", "Tourcoing",
  "Loos", "Lambersart", "Marcq-en-Barœul", "Seclin", "Lesquin",
  "Templemars", "Vendeville", "Faches-Thumesnil", "Mons-en-Barœul", "Hellemmes",
];

export default function ZoneIntervention() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="zone" className="py-20 md:py-28 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Déplacement inclus
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Zone d'<span className="text-primary">intervention</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="bg-card border border-border rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Navigation className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg">Basé à Wattignies</h3>
                  <p className="text-muted-foreground text-sm">Toute la métropole lilloise couverte</p>
                </div>
              </div>
              <p className="text-gray-300 leading-relaxed mb-6">
                Basé à Wattignies, JCD Serrurier intervient rapidement à Lille, Villeneuve-d'Ascq, Roubaix, Tourcoing, Loos, Lambersart, Marcq-en-Barœul, Seclin, Lesquin et dans toutes les communes voisines de la métropole lilloise.
              </p>
              <div className="flex flex-wrap gap-2">
                {villes.map((ville, i) => (
                  <motion.span
                    key={ville}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.2 + i * 0.04 }}
                    className="flex items-center gap-1.5 bg-black/50 border border-primary/20 text-white px-3 py-1.5 rounded-lg text-xs font-medium"
                  >
                    <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
                    {ville}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
              <h3 className="text-white font-bold text-lg mb-2">Intervention rapide garantie</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Grâce à notre localisation centrale à Wattignies, nous atteignons la plupart des communes en moins de <strong className="text-white">30 minutes</strong> selon disponibilité et trafic.
              </p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-white font-bold text-lg mb-2">Disponible 24h/7j</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Urgence de serrurerie à n'importe quelle heure ? Jean-Christophe est disponible <strong className="text-white">nuits, week-ends et jours fériés</strong> pour tous vos dépannages.
              </p>
            </div>
            <a
              href="tel:+33625964370"
              className="flex items-center justify-center gap-3 w-full bg-primary text-primary-foreground px-6 py-4 rounded-xl font-bold hover:bg-primary/90 transition-all hover:shadow-[0_0_30px_rgba(0,209,200,0.4)] active:scale-95"
            >
              <MapPin className="w-5 h-5" />
              Vérifier ma zone — 06.25.96.43.70
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
