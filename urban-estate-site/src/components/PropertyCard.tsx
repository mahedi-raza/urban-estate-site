import { motion } from "framer-motion";
import { MapPin, Bed, Bath, Maximize, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Property } from "@/data/properties";
import { Badge } from "@/components/ui/badge";

interface PropertyCardProps {
  property: Property;
  index?: number;
}

const PropertyCard = ({ property, index = 0 }: PropertyCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link to={`/property/${property.id}`}>
        <div className="bg-card rounded-xl overflow-hidden shadow-md hover-lift">
          {/* Image */}
          <div className="relative h-64 overflow-hidden">
            <img
              src={property.image}
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {property.featured && (
              <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                Featured
              </Badge>
            )}
            <div className="absolute top-4 right-4">
              <Badge variant="secondary" className="bg-secondary/90 text-secondary-foreground">
                {property.type}
              </Badge>
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
              {property.title}
            </h3>
            
            <div className="flex items-center text-muted-foreground mb-4">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">{property.location}</span>
            </div>

            <div className="flex items-center justify-between mb-4 text-sm text-muted-foreground">
              {property.bedrooms > 0 && (
                <div className="flex items-center">
                  <Bed className="w-4 h-4 mr-1" />
                  <span>{property.bedrooms} Beds</span>
                </div>
              )}
              <div className="flex items-center">
                <Bath className="w-4 h-4 mr-1" />
                <span>{property.bathrooms} Baths</span>
              </div>
              <div className="flex items-center">
                <Maximize className="w-4 h-4 mr-1" />
                <span>{property.area}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <span className="text-2xl font-bold text-primary">{property.price}</span>
              <ArrowRight className="w-5 h-5 text-primary transition-transform group-hover:translate-x-2" />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PropertyCard;
