import VehicleCard from "./VehicleCard";
import { Car, Bus } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

// Import vehicle images
import avanzaImg from "@/assets/vehicles/avanza.jpg";
// Import background image
import batamCityImage from "@/assets/batam-city-scenery.jpg";
import teriosImg from "@/assets/vehicles/terios.jpg";
import xeniaImg from "@/assets/vehicles/xenia.jpg";
import innovaImg from "@/assets/vehicles/innova.jpg";
import zenixImg from "@/assets/vehicles/zenix.jpg";
import hiaceImg from "@/assets/vehicles/hiace.jpg";
import elfImg from "@/assets/vehicles/elf.jpg";
import mediumBusImg from "@/assets/vehicles/medium-bus.jpg";
import bigBusImg from "@/assets/vehicles/big-bus.jpg";

const familyCars = [
  {
    name: "Toyota Avanza All New",
    capacity: "6 Seater",
    price: "IDR 700.000 | RM 175 | SGD 55 / day",
    image: avanzaImg,
  },
  {
    name: "Daihatsu Terios",
    capacity: "6 Seater",
    price: "IDR 700.000 | RM 175 | SGD 55 / day",
    image: teriosImg,
  },
  {
    name: "Daihatsu Xenia",
    capacity: "6 Seater",
    price: "IDR 700.000 | RM 175 | SGD 55 / day",
    image: xeniaImg,
  },
  {
    name: "Toyota Innova",
    capacity: "6 Seater",
    price: "IDR 1.000.000 | RM 230 | SGD 75 / day",
    image: innovaImg,
  },
  {
    name: "Toyota Zenix",
    capacity: "6 Seater",
    price: "IDR 1.100.000 | RM 310 | SGD 95 / day",
    image: zenixImg,
  },
];

const bigVehicles = [
  {
    name: "Hiace Mini Van",
    capacity: "16 Seater",
    price: "IDR 1.200.000 | RM 300 | SGD 90 / day",
    image: hiaceImg,
  },
  {
    name: "Elf Long",
    capacity: "18 Seater",
    price: "IDR 1.400.000 | RM 350 | SGD 110 / day",
    image: elfImg,
  },
  {
    name: "Medium Bus",
    capacity: "30 Seater",
    price: "IDR 2.000.000 | RM 460 | SGD 150 / day",
    image: mediumBusImg,
  },
  {
    name: "Big Bus",
    capacity: "48 Seater",
    price: "IDR 2.500.000 | RM 580 | SGD 185 / day",
    image: bigBusImg,
  },
];

const Fleet = () => {
  const { t } = useLanguage();

  return (
    <section id="armada" className="py-16 md:py-24 relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url(${batamCityImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary/90 to-ocean-dark/95" />

      <div className="container px-6 sm:px-8 md:px-10 lg:px-14 max-w-6xl relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white mb-4">
            <Car className="w-4 h-4" />
            <span className="text-sm font-semibold">{t("Our Fleet", "Armada")}</span>
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-white mb-3">
            {t("Complete & Comfortable Fleet", "Armada Lengkap & Nyaman")}
          </h2>
          <p className="text-white/80 mb-6">
            {t(
              "Need just a vehicle and driver? Rent by the day and explore at your own pace. Pick the right size for your group — all vehicles are well-maintained with experienced, friendly drivers.",
              "Butuh kendaraan dan driver saja? Sewa harian dan jelajahi sesuai keinginan Anda. Pilih ukuran yang tepat untuk grup Anda — semua kendaraan terawat dengan driver berpengalaman dan ramah."
            )}
          </p>
        </div>

        <div className="space-y-12">
          {/* Family Cars */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Car className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-white">
                  {t("Family Cars & SUVs", "Mobil Keluarga & SUV")}
                </h3>
                <p className="text-sm text-white/70">
                  {t("6 passengers capacity", "Kapasitas 6 penumpang")}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {familyCars.map((car, index) => (
                <VehicleCard key={index} {...car} />
              ))}
            </div>
          </div>

          {/* Big Vehicles */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-secondary/20 flex items-center justify-center">
                <Bus className="w-5 h-5 text-secondary" />
              </div>
              <div>
                <h3 className="font-heading font-semibold text-lg text-white">
                  {t("Minivans & Buses", "Minivan & Bus")}
                </h3>
                <p className="text-sm text-white/70">
                  {t("16-48 passengers capacity", "Kapasitas 16-48 penumpang")}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {bigVehicles.map((vehicle, index) => (
                <VehicleCard key={index} {...vehicle} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Fleet;
