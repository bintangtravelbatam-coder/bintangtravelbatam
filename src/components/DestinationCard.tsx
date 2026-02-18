interface DestinationCardProps {
  name: string;
  description: string;
  image: string;
}

const DestinationCard = ({ name, description, image }: DestinationCardProps) => {
  return (
    <div className="group relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-500 cursor-pointer">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Hover Content */}
        <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-warm-white text-sm line-clamp-3">{description}</p>
        </div>
      </div>

      {/* Title */}
      <div className="p-4">
        <h4 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
          {name}
        </h4>
      </div>
    </div>
  );
};

export default DestinationCard;
