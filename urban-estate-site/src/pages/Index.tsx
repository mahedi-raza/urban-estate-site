import { motion } from "framer-motion";
import { ArrowRight, Building2, Home, Briefcase, Store, Search, FileCheck, Key, CheckCircle, Award, Users, TrendingUp, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import TestimonialCard from "@/components/TestimonialCard";
import { properties } from "@/data/properties";
import { testimonials } from "@/data/testimonials";
import heroCity from "@/assets/hero-city.jpg";
import teamOffice from "@/assets/team-office.jpg";

const Index = () => {
  const featuredProperties = properties.filter(p => p.featured);
  const latestProperties = properties.slice(0, 6);

  const categories = [
    { icon: Building2, title: "Apartments", count: "250+", color: "from-cyan-500 to-blue-600", description: "Modern city living" },
    { icon: Home, title: "Villas", count: "120+", color: "from-purple-500 to-pink-600", description: "Luxurious estates" },
    { icon: Briefcase, title: "Offices", count: "80+", color: "from-green-500 to-teal-600", description: "Professional spaces" },
    { icon: Store, title: "Commercial", count: "60+", color: "from-orange-500 to-red-600", description: "Retail & business" },
  ];

  const statistics = [
    { icon: Award, value: "15+", label: "Years Experience" },
    { icon: Building2, value: "500+", label: "Properties Sold" },
    { icon: Users, value: "1000+", label: "Happy Clients" },
    { icon: TrendingUp, value: "$2B+", label: "Total Sales Volume" },
  ];

  const howItWorks = [
    { icon: Search, title: "Browse Properties", description: "Explore our curated selection of premium properties" },
    { icon: FileCheck, title: "Schedule Viewing", description: "Book a tour with our expert agents at your convenience" },
    { icon: Key, title: "Get Your Keys", description: "Complete the process and move into your dream property" },
  ];

  const whyChooseUs = [
    { icon: Award, title: "Expert Guidance", description: "Work with experienced professionals who understand the market" },
    { icon: Shield, title: "Secure Transactions", description: "Every deal is handled with utmost security and transparency" },
    { icon: Users, title: "Personalized Service", description: "Tailored solutions that match your unique requirements" },
    { icon: TrendingUp, title: "Best Market Value", description: "Get the best deals backed by thorough market analysis" },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroCity}
            alt="City skyline"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/80 via-dark-bg/60 to-dark-bg/90" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-block mb-8"
            >
              <span className="px-8 py-3 bg-accent/20 backdrop-blur-md text-accent border border-accent/40 rounded-full text-sm font-bold tracking-wide shadow-lg">
                ✦ PREMIUM REAL ESTATE SINCE 2010 ✦
              </span>
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-dark-foreground mb-6">
              Discover Your
              <br />
              <span className="gradient-text">Perfect Property</span>
            </h1>
            <p className="text-xl md:text-2xl text-dark-foreground/90 mb-10 max-w-3xl mx-auto">
              Explore luxury homes, modern apartments, and prime commercial spaces in the world's most desirable locations.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/properties">
                <Button size="lg" className="bg-primary hover:bg-primary-light text-white text-lg px-10 py-7 h-auto shadow-2xl hover:shadow-glow transition-all duration-300 hover:scale-105">
                  Explore Properties
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/agents">
                <Button size="lg" className="bg-accent hover:bg-accent-light text-accent-foreground text-lg px-10 py-7 h-auto shadow-2xl transition-all duration-300 hover:scale-105">
                  Meet Our Agents
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-dark-foreground/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-dark-foreground/50 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-r from-primary via-primary-light to-accent-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {statistics.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center text-white"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4" />
                <h3 className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</h3>
                <p className="text-white/90 text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Browse by Category</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Find the perfect property type that matches your lifestyle and needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <Link to="/properties">
                  <div className="bg-card rounded-2xl p-8 text-center hover-lift relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${category.color} flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                      <category.icon className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground mb-2">{category.description}</p>
                    <p className="text-primary font-semibold text-lg">{category.count} Properties</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Properties</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Handpicked exclusive properties that define luxury living
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {featuredProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>

          <div className="text-center">
            <Link to="/properties">
              <Button size="lg" variant="outline" className="group">
                View All Properties
                <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Simple steps to find your perfect property
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {howItWorks.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="relative text-center"
              >
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-primary to-accent-light flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                  {index + 1}
                </div>
                <step.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
                
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Properties */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Latest Listings</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Newest additions to our premium property collection
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {latestProperties.map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose UrbanEstate</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Excellence in real estate services backed by years of expertise
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-8 rounded-2xl shadow-md hover-lift text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r from-primary to-accent-light flex items-center justify-center">
                  <reason.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{reason.title}</h3>
                <p className="text-muted-foreground">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Real stories from satisfied clients who found their dream properties
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Your Trusted Partner in
                <span className="text-primary"> Real Estate Excellence</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                With over 15 years of experience in the real estate industry, UrbanEstate has helped thousands of clients find their dream properties. Our expert team is dedicated to providing exceptional service and making your property search seamless and enjoyable.
              </p>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Whether you're looking for a luxury penthouse, a family home, or a commercial space, we have the expertise and resources to help you find exactly what you need.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-gradient-to-r from-primary to-accent-light p-6 rounded-xl text-white">
                  <h3 className="text-4xl font-bold mb-2">$2B+</h3>
                  <p className="text-white/90">Sales Volume</p>
                </div>
                <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-6 rounded-xl text-white">
                  <h3 className="text-4xl font-bold mb-2">98%</h3>
                  <p className="text-white/90">Client Satisfaction</p>
                </div>
              </div>
              <Link to="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary-light">
                  Get in Touch
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src={teamOffice}
                alt="Our Team"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-8 rounded-xl shadow-2xl">
                <div className="flex items-center space-x-4">
                  <CheckCircle className="w-12 h-12 text-primary" />
                  <div>
                    <h4 className="text-3xl font-bold text-primary mb-1">15+</h4>
                    <p className="text-sm text-muted-foreground">Years of Excellence</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-dark to-secondary z-0" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC40Ij48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00em0wLTEwYzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCAxLjc5IDQgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] bg-repeat" />
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
              Ready to Find Your Dream Property?
            </h2>
            <p className="text-xl md:text-2xl text-white/95 mb-10 max-w-3xl mx-auto drop-shadow">
              Let our expert team help you discover the perfect property that matches your vision and lifestyle.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link to="/properties">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 px-10 py-7 h-auto text-lg shadow-2xl hover:scale-105 transition-all">
                  Browse Properties
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/agents">
                <Button size="lg" className="bg-accent hover:bg-accent-light text-accent-foreground px-10 py-7 h-auto text-lg shadow-2xl hover:scale-105 transition-all">
                  Meet Our Agents
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
