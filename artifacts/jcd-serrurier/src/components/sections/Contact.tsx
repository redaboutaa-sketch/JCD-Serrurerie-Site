import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Phone, Mail, MapPin, Hash, Send } from "lucide-react";
import carteImg from "@assets/WhatsApp_Image_2026-06-08_at_20.06.05_(1)_1781344690565.jpeg";

const interventionTypes = [
  "Porte claquée",
  "Porte fermée à clé",
  "Ouverture de voiture",
  "Changement de cylindre",
  "Changement de serrure",
  "Mise en sécurité après effraction",
  "Réparation / changement de volet roulant",
  "Autre",
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [form, setForm] = useState({ nom: "", telephone: "", email: "", type: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Demande d'intervention — ${form.type || "Serrurerie"}`);
    const body = encodeURIComponent(
      `Nom : ${form.nom}\nTéléphone : ${form.telephone}\nType d'intervention : ${form.type}\n\n${form.message}`
    );
    window.location.href = `mailto:jcd.serrurier@gmail.com?subject=${subject}&body=${body}`;
  };

  const inputClass =
    "w-full bg-black/50 border border-border rounded-xl px-4 py-3 text-white placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary/60 focus:ring-1 focus:ring-primary/30 transition-all text-sm";

  return (
    <section id="contact" className="py-20 md:py-28 bg-black" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-primary text-sm font-bold uppercase tracking-widest mb-3">
            Contactez-nous
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-white">
            Besoin d'un <span className="text-primary">serrurier ?</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Remplissez le formulaire ou appelez directement. Réponse garantie dans les plus brefs délais.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-card border border-border rounded-2xl p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                    Nom *
                  </label>
                  <input
                    name="nom"
                    required
                    value={form.nom}
                    onChange={handleChange}
                    placeholder="Jean Dupont"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                    Téléphone *
                  </label>
                  <input
                    name="telephone"
                    required
                    type="tel"
                    value={form.telephone}
                    onChange={handleChange}
                    placeholder="06 12 34 56 78"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Email
                </label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="vous@example.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Type d'intervention
                </label>
                <select name="type" value={form.type} onChange={handleChange} className={inputClass}>
                  <option value="">Sélectionnez...</option>
                  {interventionTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Décrivez votre situation..."
                  rows={4}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all hover:shadow-[0_0_20px_rgba(0,209,200,0.4)] active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  Envoyer ma demande
                </button>
                <a
                  href="tel:+33625964370"
                  className="flex-1 flex items-center justify-center gap-2 bg-white/10 border border-white/20 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/15 transition-all active:scale-95"
                >
                  <Phone className="w-4 h-4" />
                  Appeler maintenant
                </a>
              </div>
            </form>
          </motion.div>

          {/* Coordonnées */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-5"
          >
            <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
              <h3 className="text-white font-bold text-lg">Coordonnées</h3>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: "Téléphone", value: "06.25.96.43.70", href: "tel:+33625964370" },
                  { icon: Mail, label: "Email", value: "jcd.serrurier@gmail.com", href: "mailto:jcd.serrurier@gmail.com" },
                  { icon: MapPin, label: "Adresse", value: "13B Avenue de la Drève, Apt 05, 59139 Wattignies", href: null },
                  { icon: Hash, label: "SIRET", value: "878 586 221 00029", href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{label}</p>
                      {href ? (
                        <a href={href} className="text-white font-semibold text-sm hover:text-primary transition-colors">
                          {value}
                        </a>
                      ) : (
                        <p className="text-white font-semibold text-sm">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/33625964370"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 bg-[#25D366]/10 border border-[#25D366]/30 text-[#25D366] px-6 py-4 rounded-xl font-bold hover:bg-[#25D366]/15 transition-all"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Écrire sur WhatsApp
            </a>

            <div className="rounded-2xl overflow-hidden border border-border">
              <img src={carteImg} alt="Carte de visite JCD Serrurier" className="w-full h-auto" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
