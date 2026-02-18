import { Button } from "@/components/ui/button";
import { MessageCircle, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImage from "@/assets/heros/barelang-hero.webp";
import barelangBridge from "@/assets/heros/vivio-hero.webp";
import heroBeach from "@/assets/heros/treasurebay-hero.webp";
import resortPool from "@/assets/heros/pulautunjuk-hero.webp";

const heroImages = [
  { src: heroImage, alt: "Jembatan Barelang Batam" },
  { src: barelangBridge, alt: "Vivio Beach" },
  { src: heroBeach, alt: "Treasure Bay" },
  { src: resortPool, alt: "Pulau Tunjuk" },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image Slider */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <img
            key={index}
            src={image.src}
            alt={image.alt}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"
              }`}
          />
        ))}
        {/* Stronger overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-24 left-8 md:left-16 z-20 flex gap-2">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-sm transition-all duration-300 ${index === currentSlide
              ? "bg-white w-6"
              : "bg-white/50 hover:bg-white/70"
              }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container px-6 sm:px-8 md:px-10 lg:px-14">
        <div className="max-w-2xl">

          {/* Main Heading */}
          <h1
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight animate-fade-up drop-shadow-lg"
            style={{
              animationDelay: "0.1s",
              textShadow: "0 4px 20px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3)"
            }}
          >
            {t("Planning a Trip to", "Mau Liburan ke")}{" "}<br />
            <span className="text-secondary">Batam & Bintan</span>
            ?
          </h1>

          {/* Subtitle */}
          <p
            className="text-base md:text-lg text-white/90 mb-8 max-w-xl animate-fade-up font-medium drop-shadow-md"
            style={{
              animationDelay: "0.2s",
              textShadow: "0 2px 10px rgba(0,0,0,0.4)"
            }}
          >
            {t(
              "Let's chat first. We'll handle everything — from accommodation to destinations, hassle-free!",
              "Ngobrol dulu aja. Kami bantu atur semuanya, dari akomodasi sampai destinasi — tanpa ribet!"
            )}
          </p>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-3 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            <Button variant="hero" size="lg" asChild className="shadow-xl shadow-primary/30">
              <a href="https://wa.me/6282311142626" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                {t("Chat on WhatsApp", "Chat WhatsApp Sekarang")}
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-white/60 text-white bg-white/10 backdrop-blur-sm hover:bg-white hover:text-foreground transition-all duration-300"
              asChild
            >
              <a href="#paket" className="flex items-center gap-2">
                {t("View Tour Packages", "Lihat Paket Wisata")}
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-sm border-2 border-white/50 flex justify-center pt-2 backdrop-blur-sm bg-white/5">
          <div className="w-1.5 h-3 bg-white/80 rounded-sm animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
