import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { LayoutGrid, List } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import SearchBar from "@/components/SearchBar";
import FilterPanel, { Filters } from "@/components/FilterPanel";
import { properties } from "@/data/properties";
import { Button } from "@/components/ui/button";
import propertiesHero from "@/assets/properties-hero.jpg";

const Properties = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filters, setFilters] = useState<Filters>({
    type: "all",
    priceRange: "all",
    bedrooms: "all",
  });

  const handleFilterChange = (key: keyof Filters, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      type: "all",
      priceRange: "all",
      bedrooms: "all",
    });
    setSearchQuery("");
  };

  const filteredProperties = useMemo(() => {
    return properties.filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          property.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filters.type === "all" || property.type === filters.type;
      let matchesPrice = true;
      if (filters.priceRange !== "all") {
        const price = parseInt(property.price.replace(/[$,]/g, ""));
        const [min, max] = filters.priceRange.split("-").map(Number);
        matchesPrice = price >= min && price <= max;
      }
      const matchesBedrooms = filters.bedrooms === "all" || 
                             property.bedrooms >= parseInt(filters.bedrooms);
      return matchesSearch && matchesType && matchesPrice && matchesBedrooms;
    });
  }, [searchQuery, filters]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="relative pt-32 pb-24 overflow-hidden">
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${propertiesHero})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/95 via-primary-dark/90 to-secondary/85 z-0" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background z-0" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-block px-6 py-2 bg-accent/20 backdrop-blur-sm border border-accent/30 rounded-full mb-6"
            >
              <span className="text-accent font-semibold">Premium Real Estate Collection</span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-2xl">
              Explore Our <span className="text-accent">Premium Properties</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/95 max-w-3xl mx-auto drop-shadow-lg">
              Discover exceptional homes and commercial spaces in prime locations worldwide
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <SearchBar
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search properties..."
                />
                <div className="mt-6">
                  <FilterPanel
                    filters={filters}
                    onFilterChange={handleFilterChange}
                    onReset={resetFilters}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="flex items-center justify-between mb-6">
                <p className="text-muted-foreground">
                  Showing <span className="font-semibold text-foreground">{filteredProperties.length}</span> properties
                </p>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "grid" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "outline"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {filteredProperties.length > 0 ? (
                <div className={`grid ${viewMode === "grid" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"} gap-8`}>
                  {filteredProperties.map((property, index) => (
                    <PropertyCard key={property.id} property={property} index={index} />
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-20"
                >
                  <p className="text-2xl text-muted-foreground mb-4">No properties found</p>
                  <p className="text-muted-foreground mb-8">Try adjusting your filters or search query</p>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Properties;
