import { Users, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

interface VehicleCardProps {
  name: string;
  capacity: string;
  price: string;
  image: string;
}

const VehicleCard = ({ name, capacity, price, image }: VehicleCardProps) => {
  const { t } = useLanguage();

  return (
    <div className="group bg-card rounded-xl border border-border/50 overflow-hidden hover:shadow-soft transition-all duration-300 hover:border-primary/30">
      {/* Vehicle Image */}
      <div className="aspect-[4/3] bg-muted/30 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Vehicle Info */}
      <div className="p-4">
        <h4 className="font-heading font-semibold text-foreground text-sm md:text-base truncate group-hover:text-primary transition-colors">
          {name}
        </h4>
        <div className="flex items-center gap-1.5 text-muted-foreground mt-1">
          <Users className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="text-xs md:text-sm">{capacity}</span>
        </div>

        {/* Price */}
        <div className="mt-3 pt-3 border-t border-border/50">
          <p className="text-xs text-muted-foreground leading-relaxed mb-3">
            {price}
          </p>
          <Button variant="default" size="sm" className="w-full" asChild>
            <a href="https://wa.me/6282311142626" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2">
              <MessageCircle className="w-3.5 h-3.5" />
              {t("Book Now", "Pesan Sekarang")}
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
