import { Button } from "@/components/ui/button";
import { MessageCircle, Users, Clock, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface PriceRow {
  pax: string;
  price: string;
}

interface PackageCardProps {
  title: string;
  subtitle: string;
  duration: string;
  location: string;
  image: string;
  prices: PriceRow[];
  featured?: boolean;
}

const PackageCard = ({
  title,
  subtitle,
  duration,
  location,
  image,
  prices,
  featured = false,
}: PackageCardProps) => {
  const { t } = useLanguage();
  return (
    <div
      className={`group relative bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 ${featured ? "ring-2 ring-primary" : ""
        }`}
    >
      {featured && (
        <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded-full bg-gradient-sunset text-primary-foreground text-sm font-semibold">
          Popular ✨
        </div>
      )}

      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />

        {/* Overlay Info */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4 text-warm-white">
          <div className="flex items-center gap-1.5 text-sm">
            <Clock className="w-4 h-4" />
            {duration}
          </div>
          <div className="flex items-center gap-1.5 text-sm">
            <MapPin className="w-4 h-4" />
            {location}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-heading font-bold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-muted-foreground mb-4">{subtitle}</p>

        {/* Price Table */}
        <div className="bg-sand rounded-lg p-4 mb-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground mb-3">
            <Users className="w-4 h-4 text-secondary" />
            {t("Price per Person", "Harga per Orang")}
          </div>
          <div className="space-y-2">
            {prices.map((row, index) => (
              <div
                key={index}
                className="flex justify-between items-center text-sm py-2 border-b border-sand-dark/30 last:border-0"
              >
                <span className="text-muted-foreground">{row.pax}</span>
                <span className="font-semibold text-primary">{row.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Button variant="default" className="w-full" asChild>
          <a href="https://wa.me/6282311142626" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 justify-center">
            <MessageCircle className="w-4 h-4" />
            {t("Inquire Today", "Tanya Paket Ini")}
          </a>
        </Button>
      </div>
    </div>
  );
};

export default PackageCard;
