import { Button } from "@/components/ui/button";
import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const CTA = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero" />

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-warm-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-sunset/20 rounded-full blur-3xl" />

      <div className="container px-6 sm:px-8 md:px-10 lg:px-14 relative z-10">
        <div className="max-w-2xl mx-auto text-center">
          {/* Icon */}
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-warm-white/20 backdrop-blur-sm flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-warm-white" />
          </div>

          {/* Content */}
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-warm-white mb-4">
            {t("Let's Chat — Free Consultation!", "Ngobrol Dulu, Gratis Konsultasi!")}
          </h2>
          <p className="text-warm-white/80 text-lg mb-8 max-w-lg mx-auto">
            {t(
              "Ask about schedules, prices, or custom trips. Our team is ready to help anytime — friendly and no hassle!",
              "Tanya jadwal, harga, atau custom trip. Tim kami siap bantu kapan saja — friendly dan tanpa basa-basi!"
            )}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="hero"
              size="xl"
              className="bg-warm-white text-primary hover:bg-warm-white/90"
              asChild
            >
              <a href="https://wa.me/6282311142626" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5" />
                {t("Chat on WhatsApp", "Chat WhatsApp Sekarang")}
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-warm-white/50 text-warm-white hover:bg-warm-white hover:text-primary"
              asChild
            >
              <a href="tel:+6282311142626" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                {t("Call Us Directly", "Telepon Langsung")}
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
