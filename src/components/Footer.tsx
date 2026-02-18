import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import logoImage from "@/assets/logo-bintang-batam.svg";
import Tiktok from "@/assets/tiktok.svg?react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  const quickLinks = [
    { label: t("About", "Tentang Kami"), href: "#about" },
    { label: t("Packages", "Paket Wisata"), href: "#paket" },
    { label: t("Fleet", "Armada"), href: "#armada" },
    { label: t("Destinations", "Destinasi"), href: "#destinasi" },
  ];

  return (
    <footer className="bg-foreground text-warm-white py-16">
      <div className="container px-6 sm:px-8 md:px-10 lg:px-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <img
                src={logoImage}
                alt="Bintang Batam Tour & Travel - Travel partner terpercaya di Batam dan Bintan"
                className="h-16 w-auto brightness-0 invert"
              />
            </div>
            <p className="text-warm-white/70 text-sm leading-relaxed">
              {t(
                "Your trusted travel partner in Batam & Bintan. Relaxed, safe, and hassle-free.",
                "Partner liburan terpercaya di Batam & Bintan. Santai, aman, dan tanpa ribet."
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-sunset mb-4">
              {t("Quick Links", "Menu")}
            </h4>
            <nav className="space-y-2">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-warm-white/70 hover:text-warm-white transition-colors text-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-sunset mb-4">
              {t("Contact", "Kontak")}
            </h4>
            <div className="space-y-3">
              <a href="tel:+6282311142626" className="flex items-start gap-2 text-warm-white/70 hover:text-warm-white transition-colors text-sm">
                <Phone className="w-4 h-4 flex-shrink-0 mt-0.5" />
                +62 823 1114 2626
              </a>
              <a href="mailto:bintangtravelbatam@gmail.com" className="flex items-start gap-2 text-warm-white/70 hover:text-warm-white transition-colors text-sm">
                <Mail className="w-4 h-4 flex-shrink-0 mt-0.5" />
                bintangtravelbatam@gmail.com
              </a>
              <div className="flex items-start gap-2 text-warm-white/70 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{t("Komplek Pertokoan Sentra Niaga Mas, Blok P, No.06, Kel. Tanjung Riau, Kec. Sekupang, Batam, Kep. Riau, Batam, Indonesia", "Komplek Pertokoan Sentra Niaga Mas, Blok P, No. 06, Kel. Tanjung Pinang, Kec. Sekupang, Batam, Kep. Riau, Batam, Indonesia")}</span>
              </div>
            </div>
          </div>

          {/* Info & Social */}
          <div>
            <h4 className="font-heading font-semibold text-sunset mb-4">
              {t("Follow Us", "Ikuti Kami")}
            </h4>
            <div className="flex gap-3 mb-6">
              <a href="https://www.facebook.com/people/Ptbintang-Travels-Batam/61586485425923/" className="w-10 h-10 rounded-full bg-warm-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.instagram.com/pt.bintangtravelbatam?igsh=eThzbW8wZnZydnA0" className="w-10 h-10 rounded-full bg-warm-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.tiktok.com/@bintangtravelbatam?_r=1&_t=ZS-93IxvWq2qsz" className="w-10 h-10 rounded-full bg-warm-white/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Tiktok className="w-5 h-5" fill="#fff" />
              </a>
            </div>
            <div className="text-warm-white/50 text-xs space-y-1">
              <p>{t("* Prices may change", "* Harga dapat berubah sewaktu-waktu")}</p>
              <p>{t("** Book at least 3 days ahead", "** Reservasi minimal H-3")}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-warm-white/10 text-center text-warm-white/50 text-sm">
          © {currentYear} PT BINTANG TRAVEL BATAM. {t("All rights reserved.", "Hak cipta dilindungi.")}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
