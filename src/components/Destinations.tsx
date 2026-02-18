import { MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

// Import all destination images from assets
import ocarinaImage from "@/assets/destinations/ocarina-new.webp";
import putriIslandImage from "@/assets/destinations/putri-island.webp";
import panbilNatureImage from "@/assets/destinations/panbil-nature.webp";
import elyoraBeachImage from "@/assets/destinations/elyora-beach.webp";
import bluefireBeachImage from "@/assets/destinations/bluefire-beach.webp";
import infinityBeachImage from "@/assets/destinations/infinity-beach.webp";
import masjidAgungImage from "@/assets/destinations/masjid-agung.webp";
import masjidSultanImage from "@/assets/destinations/masjid-sultan.webp";
import barelangBridgeImage from "@/assets/destinations/barelang-bridge.webp";
import dinosGateImage from "@/assets/destinations/dinos-gate.webp";
import batamZooImage from "@/assets/destinations/batam-zoo.webp";
import puncakBeliungImage from "@/assets/destinations/puncak-beliung.webp";
import kampungSawahImage from "@/assets/destinations/kampung-sawah.webp";
import fahrenheitCafeImage from "@/assets/destinations/70fahrenheit-cafe.webp";
import maruBakeHouseImage from "@/assets/destinations/maru-cafe.webp";
import telagaBiruImage from "@/assets/destinations/telaga-biru.webp";
import desaEkangImage from "@/assets/destinations/desa-ekang.webp";
import gedungGonggongImage from "@/assets/destinations/gedung-gonggong.webp";
import pulauPenyengatImage from "@/assets/destinations/pulau-penyengat.webp";
import lagoiBayImage from "@/assets/destinations/lagoi-bay.webp";
import treasureBayImage from "@/assets/destinations/treasure-bay.webp";

const Destinations = () => {
  const { t } = useLanguage();

  const destinations = [
    {
      name: "Mega Wisata Ocarina",
      location: "Batam Centre",
      description: t(
        "Mega Wisata Ocarina is a vibrant recreational park in Batam, offering fun attractions for everyone.",
        "Mega Wisata Ocarina adalah taman rekreasi yang penuh warna di Batam, menawarkan atraksi seru untuk semua orang."
      ),
      image: ocarinaImage,
    },
    {
      name: t("Putri Island", "Pulau Putri"),
      location: "Galang, Batam",
      description: t(
        "Pulau Putri is a serene island getaway in Batam, perfect for relaxation and scenic coastal views.",
        "Pulau Putri adalah destinasi pulau yang tenang di Batam, sempurna untuk relaksasi dan pemandangan pantai indah."
      ),
      image: putriIslandImage,
    },
    {
      name: "Panbil Nature Reserve",
      location: "Muka Kuning, Batam",
      description: t(
        "Panbil Nature Reserve, nestled in the Riau Archipelago, is a 260-hectare natural tourism park.",
        "Panbil Nature Reserve, yang terletak di Kepulauan Riau, adalah taman wisata alam seluas 260 hektare."
      ),
      image: panbilNatureImage,
    },
    {
      name: "Elyora Beach",
      location: "Galang, Batam",
      description: t(
        "Elyora Beach is a tranquil coastal escape in Batam, offering white sands and serene turquoise waters.",
        "Pantai Elyora adalah destinasi pantai yang tenang di Batam, menawarkan pasir putih dan air biru jernih yang damai."
      ),
      image: elyoraBeachImage,
    },
    {
      name: "Blue Fire Beach Club",
      location: "Nongsa, Batam",
      description: t(
        "Blue Fire Beach Club is a vibrant seaside hotspot in Batam, blending beach vibes with lively entertainment.",
        "Blue Fire Beach Club adalah destinasi pantai yang semarak di Batam, menggabungkan suasana pantai dengan hiburan yang meriah."
      ),
      image: bluefireBeachImage,
    },
    {
      name: "Infinity Beach Club",
      location: "Nongsa, Batam",
      description: t(
        "A sophisticated beach club where top DJs curate unforgettable nights with the perfect playlist and vibrant energy.",
        "Klub pantai eksklusif di mana DJ ternama menghadirkan malam tak terlupakan dengan playlist sempurna dan energi meriah."
      ),
      image: infinityBeachImage,
    },
    {
      name: t("Masjid Agung Batam", "Masjid Agung Batam"),
      location: "Batam Centre",
      description: t(
        "Masjid Agung Batam is a grand Islamic landmark blending modern architecture with serene spiritual ambiance.",
        "Masjid Agung Batam adalah landmark Islam megah yang memadukan arsitektur modern dengan suasana spiritual yang tenang."
      ),
      image: masjidAgungImage,
    },
    {
      name: t("Masjid Raya Sultan Riau", "Masjid Raya Sultan Riau"),
      location: "Pulau Penyengat",
      description: t(
        "Historic yellow mosque built with egg whites. A symbol of Malay Islamic heritage.",
        "Masjid kuning bersejarah dibangun dengan putih telur. Simbol warisan Islam Melayu."
      ),
      image: masjidSultanImage,
    },
    {
      name: t("Barelang Bridge", "Jembatan Barelang"),
      location: "Barelang, Batam",
      description: t(
        "Batam's iconic cable-stayed bridge connecting 6 islands. Best views at golden hour.",
        "Jembatan kabel ikonik Batam yang menghubungkan 6 pulau. Terbaik saat golden hour."
      ),
      image: barelangBridgeImage,
    },
    {
      name: "Dino's Gate",
      location: "Bengkong, Batam",
      description: t(
        "Dino's Gate is a popular dinosaur-themed family attraction and mini zoo located in Batam, Indonesia.",
        "Dino's Gate adalah atraksi keluarga bertema dinosaurus dan kebun binatang mini populer di Batam, Indonesia."
      ),
      image: dinosGateImage,
    },
    {
      name: "Batam Zoo Paradise",
      location: "Tanjung Uncang, Batam",
      description: t(
        "Tropical zoo with exotic animals and lush greenery. Great for family outings.",
        "Kebun binatang tropis dengan satwa eksotis dan taman hijau. Cocok untuk keluarga."
      ),
      image: batamZooImage,
    },
    {
      name: "Puncak Beliung",
      location: "Batu Aji, Batam",
      description: t(
        "Puncak Beliung is a scenic hilltop spot in Batam offering panoramic views and refreshing natural breezes.",
        "Puncak Beliung adalah destinasi puncak bukit di Batam yang menawarkan pemandangan panorama dan angin segar alami."
      ),
      image: puncakBeliungImage,
    },
    {
      name: "Kampung Sawah",
      location: "Nongsa, Batam",
      description: t(
        "Rice paddy village experience with traditional Indonesian rural atmosphere.",
        "Pengalaman desa sawah dengan suasana pedesaan Indonesia tradisional."
      ),
      image: kampungSawahImage,
    },
    {
      name: "70 Fahrenheit Coffee Factory",
      location: "Lubuk Baja, Batam",
      description: t(
        "Industrial-style coffee factory cafe. Watch beans roasted while enjoying premium coffee.",
        "Kafe pabrik kopi bergaya industrial. Lihat proses roasting sambil nikmati kopi premium."
      ),
      image: fahrenheitCafeImage,
    },
    {
      name: "Maru Bake House",
      location: "Sungai Panas, Batam",
      description: t(
        "Maru Bake House is a cozy, cave-themed café and bakery in Batam, welcoming everyone with warmth and charm.",
        "Maru Bake House adalah kafe dan toko roti bertema gua yang nyaman di Batam, menyambut semua orang dengan hangat dan menawan."
      ),
      image: maruBakeHouseImage,
    },
    {
      name: t("Telaga Biru & Gurun Pasir", "Telaga Biru & Gurun Pasir"),
      location: "Bintan",
      description: t(
        "Stunning blue lake surrounded by white sand dunes. Bintan's most unique photo spot.",
        "Danau biru menakjubkan dikelilingi bukit pasir putih. Spot foto paling unik di Bintan."
      ),
      image: telagaBiruImage,
    },
    {
      name: "Desa Ekang Wisata Safari",
      location: "Bintan",
      description: t(
        "Village eco-tourism with glamping, farm activities, and safari experience.",
        "Ekowisata desa dengan glamping, aktivitas pertanian, dan pengalaman safari."
      ),
      image: desaEkangImage,
    },
    {
      name: "Gedung Gonggong",
      location: "Tanjung Pinang",
      description: t(
        "Unique shell-shaped building. The iconic tourism landmark of Tanjung Pinang.",
        "Bangunan berbentuk kerang unik. Landmark wisata ikonik Tanjung Pinang."
      ),
      image: gedungGonggongImage,
    },
    {
      name: t("Pulau Penyengat", "Pulau Penyengat"),
      location: "Tanjung Pinang",
      description: t(
        "Historic island rich in Malay-Riau heritage. Home to royal palaces and ancient mosques.",
        "Pulau bersejarah kaya warisan Melayu-Riau. Rumah istana kerajaan dan masjid kuno."
      ),
      image: pulauPenyengatImage,
    },
    {
      name: "Lagoi Bay",
      location: "Bintan",
      description: t(
        "Premium resort area with pristine beaches and world-class hospitality.",
        "Area resort premium dengan pantai bersih dan keramahtamahan kelas dunia."
      ),
      image: lagoiBayImage,
    },
    {
      name: "Treasure Bay",
      location: "Lagoi, Bintan",
      description: t(
        "Home to Southeast Asia's largest man-made Crystal Lagoon. A tropical paradise.",
        "Rumah Crystal Lagoon buatan terbesar di Asia Tenggara. Surga tropis."
      ),
      image: treasureBayImage,
    },
  ];

  return (
    <section id="destinasi" className="py-20 md:py-28 bg-background">
      <div className="container px-6 sm:px-8 md:px-10 lg:px-14">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral-light text-primary mb-4">
            <MapPin className="w-4 h-4" />
            <span className="text-sm font-semibold">{t("Destinations", "Destinasi")}</span>
          </div>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("Top Destinations", "Destinasi Favorit")}
          </h2>
          <p className="text-muted-foreground text-lg">
            {t(
              "The places we take our guests most often — and they almost always say: \"Now I see why Batam & Bintan are perfect for vacation!\"",
              "Tempat-tempat yang paling sering kami ajak tamu, dan hampir selalu bikin bilang: \"Oh… pantesan Batam & Bintan enak buat liburan.\""
            )}
          </p>
        </div>

        {/* Destination Grid - Image with overlay text */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {destinations.map((dest, index) => (
            <div
              key={index}
              className="group relative h-56 md:h-64 rounded-xl overflow-hidden cursor-pointer"
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h4 className="font-heading font-semibold text-warm-white text-sm md:text-base mb-0.5 line-clamp-2">
                  {dest.name}
                </h4>
                <p className="text-warm-white/70 text-xs mb-1">{dest.location}</p>
                <p className="text-warm-white/80 text-xs md:text-sm line-clamp-2">
                  {dest.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Destinations;
