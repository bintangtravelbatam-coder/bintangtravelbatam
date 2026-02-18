import { useLanguage } from "@/contexts/LanguageContext";
import { Globe } from "lucide-react";

interface LanguageSwitcherProps {
  variant?: "light" | "dark";
}

const LanguageSwitcher = ({ variant = "dark" }: LanguageSwitcherProps) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={`flex items-center gap-1 px-2 py-1 rounded-full border ${variant === "light"
      ? "border-white/30 bg-white/10 backdrop-blur-sm"
      : "border-border bg-background/80 backdrop-blur-sm"
      }`}>
      <Globe className={`w-3.5 h-3.5 ${variant === "light" ? "text-white/70" : "text-muted-foreground"}`} />
      <button
        onClick={() => setLanguage("en")}
        className={`px-2 py-0.5 text-xs font-medium rounded-full transition-all ${language === "en"
          ? "bg-primary text-primary-foreground"
          : variant === "light"
            ? "text-white/70 hover:text-white"
            : "text-muted-foreground hover:text-foreground"
          }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("id")}
        className={`px-2 py-0.5 text-xs font-medium rounded-full transition-all ${language === "id"
          ? "bg-primary text-primary-foreground"
          : variant === "light"
            ? "text-white/70 hover:text-white"
            : "text-muted-foreground hover:text-foreground"
          }`}
      >
        ID
      </button>
    </div>
  );
};

export default LanguageSwitcher;
