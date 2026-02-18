import PackageCard from "./PackageCard";
import { Compass, Car, Ship, Hotel, Receipt, Coffee, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import packageOneImage from "@/assets/packages/package-one_package-one.webp";
import packageTwoImage from "@/assets/packages/package-two_package-two.webp";
import packageThreeImage from "@/assets/packages/package-three_package-three.webp";
import packageFourImage from "@/assets/packages/package-four_package-four.webp";
import packageFiveImage from "@/assets/packages/package-five_package-five.webp";
import packageSixImage from "@/assets/packages/package-six_package-six.webp";
import packageSingaporeImage from "@/assets/packages/package-singapore.webp";

const Packages = () => {
  const { t } = useLanguage();

  const packages = [
    {
      title: "2 Day 1 Night Trip BATAM",
      subtitle: t(
        "Perfect for a quick weekend getaway — relaxed yet exciting!",
        "Cocok untuk trip singkat akhir pekan — santai tapi tetap seru!"
      ),
      duration: t("2 Days", "2 Hari"),
      location: "Batam",
      image: packageOneImage,
      prices: [
        { pax: "Min 4 Pax", price: "RM 400 / SGD 129" },
        { pax: "Min 8 Pax", price: "RM 390 / SGD 125" },
        { pax: "Min 12 Pax", price: "RM 365 / SGD 117" },
      ],
    },
    {
      title: "3 Day 2 Night Trip BATAM",
      subtitle: t(
        "Ideal duration for deeper exploration — enjoy Batam to the fullest.",
        "Durasi ideal untuk eksplorasi lebih dalam, nikmati Batam maksimal."
      ),
      duration: t("3 Days", "3 Hari"),
      location: "Batam",
      image: packageTwoImage,
      prices: [
        { pax: "Min 4 Pax", price: "RM 540 / SGD 174" },
        { pax: "Min 8 Pax", price: "RM 525 / SGD 169" },
        { pax: "Min 12 Pax", price: "RM 480 / SGD 155" },
      ],
    },
    {
      title: "4 Day 3 Night Trip BATAM",
      subtitle: t(
        "Complete experience exploring all of Batam's beauty over 4 days.",
        "Pengalaman lengkap menjelajahi keindahan Batam selama 4 hari."
      ),
      duration: t("4 Days", "4 Hari"),
      location: "Batam",
      image: packageThreeImage,
      prices: [
        { pax: "Min 4 Pax", price: "RM 675 / SGD 218" },
        { pax: "Min 8 Pax", price: "RM 660 / SGD 213" },
        { pax: "Min 12 Pax", price: "RM 600 / SGD 194" },
      ],
    },
    {
      title: "2 Day 1 Night Trip BATAM - BINTAN",
      subtitle: t(
        "Quick trip to two exotic islands in one journey!",
        "Trip singkat ke dua pulau eksotis dalam satu perjalanan!"
      ),
      duration: t("2 Days", "2 Hari"),
      location: "Batam & Bintan",
      image: packageFourImage,
      prices: [
        { pax: "Min 4 Pax", price: "RM 472 / SGD 157" },
        { pax: "Min 8 Pax", price: "RM 461 / SGD 154" },
        { pax: "Min 12 Pax", price: "RM 426 / SGD 142" },
      ],
    },
    {
      title: "3 Day 2 Night Trip BATAM - BINTAN",
      subtitle: t(
        "Explore two popular islands with more leisure time.",
        "Eksplorasi dua pulau populer dengan waktu yang lebih leluasa."
      ),
      duration: t("3 Days", "3 Hari"),
      location: "Batam & Bintan",
      image: packageFiveImage,
      prices: [
        { pax: "Min 4 Pax", price: "RM 545 / SGD 179" },
        { pax: "Min 8 Pax", price: "RM 608 / SGD 199" },
        { pax: "Min 12 Pax", price: "RM 595 / SGD 195" },
      ],
    },
    {
      title: "4 Day 3 Night Trip BATAM - BINTAN",
      subtitle: t(
        "Unforgettable experience exploring both islands to the fullest!",
        "Pengalaman tak terlupakan menjelajahi dua pulau secara maksimal!"
      ),
      duration: t("4 Days", "4 Hari"),
      location: "Batam & Bintan",
      image: packageSixImage,
      prices: [
        { pax: "Min 4 Pax", price: "RM 744 / SGD 241" },
        { pax: "Min 8 Pax", price: "RM 727 / SGD 236" },
        { pax: "Min 12 Pax", price: "RM 664 / SGD 216" },
      ],
    },
    {
      title: "One Trip Batam to Singapore",
      subtitle: t(
        "Quick ferry crossing to experience Singapore's modern wonders!",
        "Penyeberangan cepat untuk merasakan keajaiban modern Singapura!"
      ),
      duration: t("1 Day", "1 Hari"),
      location: "Batam → Singapore",
      image: packageSingaporeImage,
      prices: [
        { pax: t("Per Person", "Per Orang"), price: "Rp 1.350.000" },
      ],
    },
  ];

  const facilities = [
    { icon: Car, label: t("Car + Professional Driver", "Mobil + Driver Profesional") },
    { icon: Ship, label: t("Ferry Ticket ", "Tiket Ferry") },
    { icon: Hotel, label: t("4-Star Hotel", "Hotel Bintang 4") },
    { icon: Receipt, label: "Sea Port Tax" },
    { icon: Coffee, label: t("Breakfast", "Sarapan Pagi") },
    { icon: MapPin, label: t("Structured Itinerary", "Itinerary Terstruktur") },
  ];

  return (
    <section id="paket" className="py-20 md:py-28 relative overflow-hidden">
      {/* Beautiful Pattern Background */}
      <div className="absolute inset-0 bg-background">
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2302577e' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </div>
      <div className="container px-6 sm:px-8 md:px-10 lg:px-14 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral-light text-primary mb-4">
            <Compass className="w-4 h-4" />
            <span className="text-sm font-semibold">{t("Tour Packages", "Paket Wisata")}</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("Choose Your Perfect Duration", "Pilih Durasi Sesuai Waktu Liburan")}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t(
              "Just show up, we'll handle the rest. All packages include transport, accommodation, and local guide.",
              "Tinggal datang, sisanya kami yang atur. Semua paket termasuk transport, akomodasi, dan guide lokal."
            )}
          </p>
        </div>

        {/* Facilities */}
        <div className="bg-card rounded-3xl p-6 md:p-8 shadow-soft mb-14">
          <h3 className="font-heading font-semibold text-lg text-foreground mb-5 text-center">
            {t("All Packages Include", "Fasilitas Semua Paket")}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {facilities.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-sand/50 text-center"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Package Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <PackageCard key={index} {...pkg} />
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-muted-foreground mt-10 text-sm">
          {t(
            "Prices may change. Contact us for latest offers and custom trips.",
            "Harga dapat berubah sewaktu-waktu. Hubungi kami untuk penawaran terbaru dan custom trip."
          )}
        </p>
      </div>
    </section>
  );
};

export default Packages;
