import { Users, Award, Heart, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const About = () => {
  const { t } = useLanguage();

  const features = [
    { icon: Users, label: t("Professional Drivers", "Driver Profesional") },
    { icon: Award, label: t("Flexible Packages", "Paket Fleksibel") },
    { icon: Heart, label: t("Local Expertise", "Ahli Lokal") },
    { icon: Clock, label: t("Hassle-Free Booking", "Pemesanan Mudah") },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-gradient-to-br from-primary via-primary to-secondary">
      <div className="container px-6 sm:px-8 md:px-10 lg:px-14">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white mb-6">
              <Heart className="w-4 h-4" />
              <span className="text-sm font-semibold">{t("About Us", "Tentang Kami")}</span>
            </div>

            {/* Heading */}
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
              {t(
                "Your Trusted Travel Partner in",
                "Partner Perjalanan Terpercaya di"
              )}{" "}
              <span className="text-secondary">Batam & Bintan</span>
            </h2>

            {/* Description */}
            <div className="space-y-4 text-white/80">
              <p>
                {t(
                  "Welcome to Bintang Batam Tour & Travel — your friendly local guide to exploring the beautiful islands of Batam and Bintan. We believe that every journey should be stress-free, memorable, and tailored just for you.",
                  "Selamat datang di Bintang Batam Tour & Travel — panduan lokal Anda untuk menjelajahi keindahan Pulau Batam dan Bintan. Kami percaya setiap perjalanan harus bebas stres, berkesan, dan disesuaikan untuk Anda."
                )}
              </p>
              <p>
                {t(
                  "With years of experience and deep local knowledge, we handle everything from transportation and accommodation to crafting the perfect itinerary. Whether you're traveling with family, friends, or a corporate group — we've got you covered.",
                  "Dengan pengalaman bertahun-tahun dan pengetahuan lokal yang mendalam, kami menangani segalanya mulai dari transportasi dan akomodasi hingga menyusun itinerary yang sempurna. Baik Anda bepergian bersama keluarga, teman, atau grup perusahaan — kami siap melayani."
                )}
              </p>
            </div>

          </div>

          {/* Features Cards */}
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 md:p-8 text-center hover:bg-white/20 transition-all duration-300 border border-white/10"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-secondary flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="text-white font-medium text-sm">{feature.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
