import { motion } from "framer-motion";
import { Phone, Mail, ShieldCheck, Clock, Star, FileText, ChevronDown } from "lucide-react";
import workerImg from "@assets/WhatsApp_Image_2026-06-08_at_20.06.05_1781344690565.jpeg";

const badges = [
  { icon: Clock, label: "Intervention rapide" },
  { icon: FileText, label: "Devis gratuit" },
  { icon: ShieldCheck, label: "Prix transparents" },
  { icon: Star, label: "Avis Google 5★" },
];

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={workerImg}
          alt="JCD Serrurier en intervention"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,rgba(0,209,200,0.08)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 text-primary px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Disponible 24h/7j — Wattignies & Métropole Lilloise
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6"
          >
            Serrurier à{" "}
            <span className="text-primary">Wattignies</span>
            {" "}et{" "}
            <span className="text-primary">métropole Lilloise</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed"
          >
            Ouverture de porte, changement de serrure, mise en sécurité et dépannage rapide{" "}
            <strong className="text-white">24h/7j</strong>. Intervention en moins de{" "}
            <strong className="text-white">30 minutes</strong> selon disponibilité et secteur.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 mb-10"
          >
            <a
              href="tel:+33625964370"
              className="flex items-center justify-center gap-3 bg-primary text-primary-foreground px-6 py-4 rounded-xl text-lg font-bold hover:bg-primary/90 transition-all hover:shadow-[0_0_40px_rgba(0,209,200,0.5)] active:scale-95 group"
            >
              <Phone className="w-5 h-5 group-hover:animate-bounce" />
              Appeler le 06.25.96.43.70
            </a>
            <a
              href="mailto:jcd.serrurier@gmail.com?subject=Demande de devis"
              className="flex items-center justify-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-6 py-4 rounded-xl text-lg font-semibold hover:bg-white/15 transition-all active:scale-95"
            >
              <Mail className="w-5 h-5" />
              Demander un devis gratuit
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-wrap gap-3"
          >
            {badges.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.08 }}
                className="flex items-center gap-2 bg-black/50 backdrop-blur-sm border border-primary/20 text-white px-3 py-2 rounded-lg text-sm font-medium"
              >
                <Icon className="w-4 h-4 text-primary flex-shrink-0" />
                {label}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <button
          onClick={() => document.querySelector("#avantages")?.scrollIntoView({ behavior: "smooth" })}
          className="text-muted-foreground hover:text-primary transition-colors animate-bounce"
          aria-label="Défiler vers le bas"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      </motion.div>
    </section>
  );
}
