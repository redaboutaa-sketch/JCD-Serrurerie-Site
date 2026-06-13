import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  DoorOpen, Lock, Car, Wrench, Replace, ShieldAlert, Wind, Home,
} from "lucide-react";

const services = [
  { icon: DoorOpen, title: "Ouverture de porte claquée", desc: "Bloqué dehors ? Intervention rapide pour ouvrir votre porte sans dégât." },
  { icon: Lock, title: "Ouverture de porte fermée à clé", desc: "Perte de clés, vol, clés cassées ou serrure bloquée — on intervient vite." },
  { icon: Car, title: "Ouverture de porte de voiture", desc: "Clés enfermées dans le véhicule ? Dépannage auto rapide et sans casse." },
  { icon: Wrench, title: "Changement de cylindre", desc: "Remplacement de cylindre pour renforcer la sécurité de votre habitation." },
  { icon: Replace, title: "Changement de serrure", desc: "Installation d'une serrure neuve, haute sécurité ou multipoints." },
  { icon: ShieldAlert, title: "Mise en sécurité après effraction", desc: "Votre logement a été visité ? Mise en sécurité immédiate pour reprendre possession." },
  { icon: Wind, title: "Volet roulant", desc: "Réparation et changement de volets roulants — motorisés ou manuels." },
  { icon: Home, title: "Tous types de portes", desc: "Maison, voiture, garage, boîte aux lettres, baie vitrée — on s'occupe de tout." },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-20 md:py-28 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Nos prestations
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Services de{" "}
            <span className="text-primary">serrurerie</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Intervention sur toutes problématiques de serrurerie — résidentielles, automobiles et commerciales.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group bg-card border border-border hover:border-primary/40 rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,209,200,0.1)] hover:-translate-y-1 cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="text-white font-bold text-base leading-snug">{title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">{desc}</p>
              <div className="h-px bg-gradient-to-r from-primary/40 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
