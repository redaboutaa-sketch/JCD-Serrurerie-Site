import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, ExternalLink } from "lucide-react";
import avisImg from "@assets/WhatsApp_Image_2026-06-08_at_20.06.05_(2)_1781344690564.jpeg";

const avis = [
  {
    nom: "Marie-Claire D.",
    date: "Il y a 5 jours",
    texte: "J'avais oublié mes clés sur ma serrure. J'ai eu le contact de ce serrurier super pro et à un prix vraiment abordable qui a immédiatement répondu à mon besoin. Je recommande à 10000% !",
  },
  {
    nom: "Thomas R.",
    date: "Il y a 3 semaines",
    texte: "INCROYABLE !! J'étais bloqué, je l'ai appelé et hop en moins de 5 minutes j'ai pu rentrer, et en plus il est hyper sympa vraiment !! Je recommande fortement.",
  },
  {
    nom: "Isabelle M.",
    date: "Il y a 21 semaines",
    texte: "Très sérieux, je vous les recommande. Ponctuel, très professionnel et agréable. Rapide et efficace. Pas les escrocs que l'on peut voir sur la profession de serrurier. Merci à JCD, continuez votre travail bien fait.",
  },
  {
    nom: "Philippe B.",
    date: "Il y a 6 semaines",
    texte: "Intervention rapide et efficace. Un vrai pro avec le souci du détail. Jean-Christophe est, par ailleurs, quelqu'un de sympathique. Je recommande !",
  },
  {
    nom: "Sandra L.",
    date: "Il y a 4 semaines",
    texte: "J'ai envoyé un mail pour un devis de changement de serrure : réponse par SMS dans le quart d'heure, appel dans la foulée, rendez-vous le lendemain. Cylindre changé en toute transparence et sympathie ! Vous pouvez appeler ce professionnel les yeux fermés.",
  },
  {
    nom: "François T.",
    date: "Il y a 2 mois",
    texte: "Bonjour j'ai eu deux fois besoin de leurs services et je dois dire que je n'ai pas été déçu. Le technicien a toujours été là dans les 30 minutes. Prix plus que corrects, services irréprochables, un pro !",
  },
];

export default function Avis() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="avis" className="py-20 md:py-28 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Témoignages clients
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Avis <span className="text-primary">Google 5 étoiles</span>
          </h2>
          <div className="flex items-center justify-center gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
            ))}
            <span className="ml-2 text-muted-foreground text-sm">Noté 5/5 sur Google</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {avis.map(({ nom, date, texte }, i) => (
            <motion.div
              key={nom}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-card border border-border rounded-2xl p-6 flex flex-col gap-4 hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">{date}</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed flex-1 italic">"{texte}"</p>
              <div className="flex items-center gap-2 pt-2 border-t border-border">
                <div className="w-8 h-8 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center text-primary text-xs font-bold">
                  {nom.charAt(0)}
                </div>
                <span className="text-white text-sm font-semibold">{nom}</span>
                <div className="ml-auto">
                  <svg viewBox="0 0 24 24" className="w-4 h-4" aria-label="Google">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Screenshot des avis Google */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col items-center gap-6"
        >
          <div className="max-w-md w-full rounded-2xl overflow-hidden border border-border shadow-[0_0_40px_rgba(0,209,200,0.1)]">
            <img src={avisImg} alt="Avis Google JCD Serrurier" className="w-full h-auto" />
          </div>
          <a
            href="https://www.google.com/search?q=JCD+Serrurier+Wattignies+avis"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/15 transition-all"
          >
            Voir tous les avis Google
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
