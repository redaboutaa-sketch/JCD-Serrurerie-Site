import { Phone, Mail, MapPin } from "lucide-react";
import logoImg from "@assets/WhatsApp_Image_2026-06-08_at_19.19.33_1781344690564.jpeg";

const services = [
  "Ouverture de porte claquée",
  "Ouverture de porte fermée à clé",
  "Ouverture de porte de voiture",
  "Changement de cylindre",
  "Changement de serrure",
  "Mise en sécurité après effraction",
  "Volet roulant",
];

const zones = [
  "Wattignies", "Lille", "Villeneuve-d'Ascq", "Roubaix",
  "Tourcoing", "Loos", "Seclin", "Lesquin",
];

const navLinks = [
  { label: "Accueil", href: "#accueil" },
  { label: "Services", href: "#services" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Avis", href: "#avis" },
  { label: "Réalisations", href: "#realisations" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const handleNav = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary/40">
                <img src={logoImg} alt="JCD Serrurier" className="w-full h-full object-cover" />
              </div>
              <div>
                <div className="text-white font-black text-lg leading-none">JCD Serrurier</div>
                <div className="text-primary text-xs font-semibold">Dépannage 24h/7j</div>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-5">
              Artisan serrurier à Wattignies. Intervention rapide, prix transparents, avis Google 5 étoiles.
            </p>
            <div className="space-y-2">
              <a href="tel:+33625964370" className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors text-sm font-semibold">
                <Phone className="w-4 h-4" />
                06.25.96.43.70
              </a>
              <a href="mailto:jcd.serrurier@gmail.com" className="flex items-center gap-2 text-muted-foreground hover:text-white transition-colors text-sm">
                <Mail className="w-4 h-4" />
                jcd.serrurier@gmail.com
              </a>
              <div className="flex items-start gap-2 text-muted-foreground text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>13B Avenue de la Drève, Apt 05<br />59139 Wattignies</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Navigation</h4>
            <ul className="space-y-2">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); handleNav(href); }}
                    className="text-muted-foreground hover:text-white transition-colors text-sm"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Services</h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s} className="text-muted-foreground text-sm flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Zone */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Zone d'intervention</h4>
            <ul className="space-y-2">
              {zones.map((z) => (
                <li key={z} className="text-muted-foreground text-sm flex items-center gap-2">
                  <MapPin className="w-3 h-3 text-primary flex-shrink-0" />
                  {z}
                </li>
              ))}
              <li className="text-muted-foreground text-sm">...et communes voisines</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs text-center sm:text-left">
            &copy; 2024 JCD Serrurier — Dupard Jean-Christophe. Tous droits réservés.
          </p>
          <p className="text-muted-foreground/60 text-xs">
            SIRET : 878 586 221 00029
          </p>
        </div>
      </div>
    </footer>
  );
}
