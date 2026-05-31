import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1.5">
      <Globe className="w-4 h-4 text-muted-foreground" />
      <button
        onClick={() => setLanguage("pt-BR")}
        className={`px-2 py-1 text-xs rounded transition-colors ${
          language === "pt-BR"
            ? "bg-gold/20 text-gold font-medium"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        PT
      </button>
      <span className="text-muted-foreground/30">|</span>
      <button
        onClick={() => setLanguage("en")}
        className={`px-2 py-1 text-xs rounded transition-colors ${
          language === "en"
            ? "bg-gold/20 text-gold font-medium"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        EN
      </button>
    </div>
  );
}
