import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Sun, Moon, ShieldCheck, CreditCard, Landmark, Wallet, Banknote } from "lucide-react";

const jourItems = [
  { service: "Porte claquée", price: "89 €", note: null },
  { service: "Porte fermée à clé", price: "109 €", note: "Perte de clés, vol, clés cassées, serrure bloquée" },
  { service: "Changement de cylindre", price: "100 – 159 €", note: null },
];

const nuitItems = [
  { service: "Porte claquée", price: "120 €", note: null },
  { service: "Porte fermée à clé", price: "159 €", note: "Perte de clés, vol, clés cassées, serrure bloquée" },
];

const paiements = [
  { icon: Banknote, label: "Espèces" },
  { icon: CreditCard, label: "Carte bancaire" },
  { icon: Landmark, label: "Virement" },
  { icon: Wallet, label: "Chèque" },
];

export default function Tarifs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="tarifs" className="py-20 md:py-28 bg-black" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Transparence totale
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Tarifs <span className="text-primary">clairs et affichés</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Tous les prix sont TTC. Aucune intervention sans votre accord préalable.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Tarif jour */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-card border border-border rounded-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-amber-500/15 to-orange-500/10 border-b border-amber-500/20 p-6 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
                <Sun className="w-6 h-6 text-amber-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Tarif de jour</h3>
                <p className="text-amber-400/80 text-sm">8h00 – 21h00</p>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {jourItems.map(({ service, price, note }) => (
                <div key={service} className="flex items-start justify-between gap-4 py-3 border-b border-border/50 last:border-0">
                  <div>
                    <p className="text-white font-semibold text-sm">{service}</p>
                    {note && <p className="text-muted-foreground text-xs mt-0.5">{note}</p>}
                  </div>
                  <span className="text-primary font-black text-lg whitespace-nowrap">{price} TTC</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Tarif nuit */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border rounded-2xl overflow-hidden"
          >
            <div className="bg-gradient-to-r from-indigo-500/15 to-purple-500/10 border-b border-indigo-500/20 p-6 flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center">
                <Moon className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h3 className="text-white font-bold text-lg">Tarif de nuit</h3>
                <p className="text-indigo-400/80 text-sm">22h00 – 4h00 &mdash; Week-ends &amp; jours fériés</p>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {nuitItems.map(({ service, price, note }) => (
                <div key={service} className="flex items-start justify-between gap-4 py-3 border-b border-border/50 last:border-0">
                  <div>
                    <p className="text-white font-semibold text-sm">{service}</p>
                    {note && <p className="text-muted-foreground text-xs mt-0.5">{note}</p>}
                  </div>
                  <span className="text-primary font-black text-lg whitespace-nowrap">{price} TTC</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Accord préalable */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex items-start gap-4 bg-primary/5 border border-primary/20 rounded-2xl p-6 mb-8"
        >
          <ShieldCheck className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
          <p className="text-white font-semibold text-sm leading-relaxed">
            <span className="text-primary">Engagement qualité :</span>{" "}
            Aucune intervention n'est réalisée sans l'accord préalable du client. Vous êtes informé du tarif avant le début des travaux.
          </p>
        </motion.div>

        {/* Paiements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <p className="text-muted-foreground text-sm font-semibold uppercase tracking-wider mb-4">Moyens de paiement acceptés</p>
          <div className="flex flex-wrap gap-3">
            {paiements.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 bg-black/40 border border-border rounded-lg px-4 py-2 text-white text-sm font-medium">
                <Icon className="w-4 h-4 text-primary" />
                {label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
