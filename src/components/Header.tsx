import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, MessageCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import LanguageSwitcher from "./LanguageSwitcher";
import logoImage from "@/assets/logo-bintang-batam.svg";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: t("About Us", "Tentang Kami") },
    { href: "#paket", label: t("Packages", "Paket Wisata") },
    { href: "#armada", label: t("Fleet", "Armada") },
    { href: "#destinasi", label: t("Destinations", "Destinasi") },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? "bg-warm-white/95 backdrop-blur-md shadow-soft py-3"
        : "bg-transparent py-5"
        }`}
    >
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center group">
          <img
            src={logoImage}
            alt="Bintang Batam Tour & Travel - Travel partner terpercaya di Batam dan Bintan"
            className={`h-14 md:h-16 w-auto transition-all duration-300 group-hover:scale-105 ${isScrolled ? "" : "brightness-0 invert"
              }`}
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`font-medium transition-all duration-300 hover:scale-105 ${isScrolled
                ? "text-foreground hover:text-primary"
                : "text-warm-white/90 hover:text-warm-white"
                }`}
            >
              {link.label}
            </a>
          ))}
          <LanguageSwitcher variant={isScrolled ? "dark" : "light"} />
          <Button variant="hero" size="lg" asChild>
            <a href="https://wa.me/6282311142626" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitcher variant={isScrolled ? "dark" : "light"} />
          <button
            className={`p-2 rounded-lg transition-colors ${isScrolled ? "text-foreground" : "text-warm-white"
              }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-warm-white shadow-elevated animate-fade-up">
          <nav className="px-6 py-5 flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-medium text-foreground hover:text-primary hover:bg-muted/50 transition-colors py-3 px-3 rounded-xl"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button variant="hero" size="lg" asChild className="mt-4">
              <a href="https://wa.me/6282311142626" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 justify-center">
                <MessageCircle className="w-4 h-4" />
                Chat WhatsApp
              </a>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
