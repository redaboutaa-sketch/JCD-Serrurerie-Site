import { Phone } from "lucide-react";

export default function MobileCallBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 md:hidden">
      <a
        href="tel:+33625964370"
        className="flex items-center justify-center gap-3 w-full bg-primary text-primary-foreground py-4 font-bold text-base shadow-[0_-4px_30px_rgba(0,209,200,0.3)] hover:bg-primary/90 active:scale-[0.99] transition-all"
      >
        <Phone className="w-5 h-5 animate-pulse" />
        Appeler maintenant — 06.25.96.43.70
      </a>
    </div>
  );
}
