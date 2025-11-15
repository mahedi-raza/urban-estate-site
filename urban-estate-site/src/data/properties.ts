// Import all property images
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";
import property4 from "@/assets/property-4.jpg";
import property5 from "@/assets/property-5.jpg";
import property6 from "@/assets/property-6.jpg";
import property7 from "@/assets/property-7.jpg";
import property8 from "@/assets/property-8.jpg";
import property9 from "@/assets/property-9.jpg";
import property10 from "@/assets/property-10.jpg";
import property11 from "@/assets/property-11.jpg";
import property12 from "@/assets/property-12.jpg";

export interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  type: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  image: string;
  images: string[];
  description: string;
  amenities: string[];
  featured: boolean;
  agent: {
    name: string;
    phone: string;
    email: string;
    whatsapp: string;
  };
  coordinates: [number, number];
}

export const properties: Property[] = [
  {
    id: 1,
    title: "Luxury Skyline Penthouse",
    location: "Manhattan, New York",
    price: "$4,500,000",
    type: "Apartment",
    bedrooms: 3,
    bathrooms: 3,
    area: "3,200 sq ft",
    image: property4,
    images: [property4, property1, property5],
    description: "Experience unparalleled luxury in this stunning penthouse featuring floor-to-ceiling windows with breathtaking 360-degree city views. This masterpiece of modern architecture offers the finest finishes, premium amenities, and sophisticated living spaces designed for the most discerning residents.",
    amenities: ["Pool", "Gym", "Parking", "24/7 Security", "Panoramic Balcony", "City View", "Concierge Service", "Wine Cellar"],
    featured: true,
    agent: {
      name: "Sarah Mitchell",
      phone: "+1 (555) 123-4567",
      email: "sarah@urbanestate.com",
      whatsapp: "+15551234567"
    },
    coordinates: [40.7589, -73.9851]
  },
  {
    id: 2,
    title: "Modern Beachfront Villa",
    location: "Malibu, California",
    price: "$8,200,000",
    type: "Villa",
    bedrooms: 5,
    bathrooms: 6,
    area: "5,800 sq ft",
    image: property2,
    images: [property2, property11, property7],
    description: "An architectural masterpiece on the pristine shores of Malibu. This contemporary villa features an infinity pool, private beach access, and panoramic ocean views from every room. Designer interiors blend seamlessly with the natural landscape.",
    amenities: ["Infinity Pool", "Private Beach Access", "Landscaped Garden", "Smart Home", "Security System", "Ocean View", "Home Theater", "Spa"],
    featured: true,
    agent: {
      name: "Michael Chen",
      phone: "+1 (555) 234-5678",
      email: "michael@urbanestate.com",
      whatsapp: "+15552345678"
    },
    coordinates: [34.0259, -118.7798]
  },
  {
    id: 3,
    title: "Executive Office Suite",
    location: "Chicago, Illinois",
    price: "$2,800,000",
    type: "Commercial",
    bedrooms: 0,
    bathrooms: 4,
    area: "4,500 sq ft",
    image: property3,
    images: [property3, property10],
    description: "Prime commercial space in the heart of Chicago's business district. This fully furnished executive suite offers stunning skyline views and state-of-the-art facilities perfect for corporate headquarters or professional services.",
    amenities: ["Parking", "24/7 Security", "Conference Rooms", "Reception Area", "Skyline View", "High-Speed Internet", "Kitchen", "Meeting Spaces"],
    featured: true,
    agent: {
      name: "Emily Rodriguez",
      phone: "+1 (555) 345-6789",
      email: "emily@urbanestate.com",
      whatsapp: "+15553456789"
    },
    coordinates: [41.8781, -87.6298]
  },
  {
    id: 4,
    title: "Sky-High Luxury Apartment",
    location: "Downtown Los Angeles",
    price: "$3,200,000",
    type: "Apartment",
    bedrooms: 2,
    bathrooms: 2,
    area: "2,400 sq ft",
    image: property1,
    images: [property1, property4, property8],
    description: "Elegant apartment with expansive floor-to-ceiling windows offering unobstructed views of the city skyline. Features high-end finishes, an open floor plan, premium appliances, and access to world-class building amenities.",
    amenities: ["Fitness Center", "Rooftop Pool", "Valet Parking", "Concierge", "Private Balcony", "Smart Home", "Pet Spa", "Business Center"],
    featured: false,
    agent: {
      name: "David Thompson",
      phone: "+1 (555) 456-7890",
      email: "david@urbanestate.com",
      whatsapp: "+15554567890"
    },
    coordinates: [34.0522, -118.2437]
  },
  {
    id: 5,
    title: "Marble Kitchen Luxury Condo",
    location: "Upper East Side, NY",
    price: "$3,750,000",
    type: "Apartment",
    bedrooms: 3,
    bathrooms: 2,
    area: "2,800 sq ft",
    image: property5,
    images: [property5, property1],
    description: "Stunning luxury condo featuring a gourmet marble kitchen with premium stainless steel appliances and breathtaking city views. This residence combines elegance with modern convenience in one of Manhattan's most prestigious neighborhoods.",
    amenities: ["Doorman", "Gym", "Storage", "Laundry", "City View", "Marble Finishes", "Central AC", "High Ceilings"],
    featured: false,
    agent: {
      name: "Sarah Mitchell",
      phone: "+1 (555) 123-4567",
      email: "sarah@urbanestate.com",
      whatsapp: "+15551234567"
    },
    coordinates: [40.7736, -73.9566]
  },
  {
    id: 6,
    title: "Contemporary Urban Townhouse",
    location: "Seattle, Washington",
    price: "$2,350,000",
    type: "House",
    bedrooms: 4,
    bathrooms: 3,
    area: "3,400 sq ft",
    image: property6,
    images: [property6, property2],
    description: "Modern townhouse with sleek architecture and sophisticated interior design. Features a landscaped garden, smart home technology, and evening accent lighting that creates a warm, inviting ambiance.",
    amenities: ["Garden", "Smart Home", "Parking", "Security", "Modern Kitchen", "Outdoor Lighting", "Patio", "Guest Suite"],
    featured: false,
    agent: {
      name: "Jessica Parker",
      phone: "+1 (555) 567-8901",
      email: "jessica@urbanestate.com",
      whatsapp: "+15555678901"
    },
    coordinates: [47.6062, -122.3321]
  },
  {
    id: 7,
    title: "Penthouse Rooftop Paradise",
    location: "Miami, Florida",
    price: "$5,900,000",
    type: "Apartment",
    bedrooms: 4,
    bathrooms: 4,
    area: "4,200 sq ft",
    image: property7,
    images: [property7, property11],
    description: "Extraordinary penthouse with an expansive rooftop terrace featuring an outdoor lounge area, fire pit, and stunning panoramic city views. Perfect for entertaining and enjoying Miami's beautiful climate year-round.",
    amenities: ["Rooftop Terrace", "Fire Pit", "Outdoor Kitchen", "Jacuzzi", "City View", "Smart Home", "Wine Cellar", "Private Elevator"],
    featured: true,
    agent: {
      name: "Robert Williams",
      phone: "+1 (555) 678-9012",
      email: "robert@urbanestate.com",
      whatsapp: "+15556789012"
    },
    coordinates: [25.7617, -80.1918]
  },
  {
    id: 8,
    title: "Minimalist Designer Studio",
    location: "San Francisco, CA",
    price: "$1,450,000",
    type: "Apartment",
    bedrooms: 1,
    bathrooms: 1,
    area: "950 sq ft",
    image: property8,
    images: [property8, property1],
    description: "Beautifully designed minimalist studio with floor-to-ceiling windows, modern furniture, and abundant natural light. Located in a prime San Francisco neighborhood with easy access to tech hubs and cultural attractions.",
    amenities: ["Natural Light", "Designer Furniture", "Storage", "City View", "Modern Kitchen", "Hardwood Floors", "Gym Access", "Pet Friendly"],
    featured: false,
    agent: {
      name: "Amanda Foster",
      phone: "+1 (555) 789-0123",
      email: "amanda@urbanestate.com",
      whatsapp: "+15557890123"
    },
    coordinates: [37.7749, -122.4194]
  },
  {
    id: 9,
    title: "Grand Estate Mansion",
    location: "Beverly Hills, CA",
    price: "$12,500,000",
    type: "Villa",
    bedrooms: 7,
    bathrooms: 9,
    area: "12,000 sq ft",
    image: property9,
    images: [property9, property2],
    description: "Palatial mansion featuring a grand entrance with sweeping staircase, crystal chandelier, and marble floors throughout. This estate represents the pinnacle of luxury living with impeccable craftsmanship and timeless elegance.",
    amenities: ["Grand Staircase", "Chandelier", "Marble Floors", "Wine Cellar", "Home Theater", "Pool", "Tennis Court", "Staff Quarters", "Guest House"],
    featured: true,
    agent: {
      name: "Michael Chen",
      phone: "+1 (555) 234-5678",
      email: "michael@urbanestate.com",
      whatsapp: "+15552345678"
    },
    coordinates: [34.0736, -118.4004]
  },
  {
    id: 10,
    title: "Modern Coworking Office",
    location: "Austin, Texas",
    price: "$1,950,000",
    type: "Commercial",
    bedrooms: 0,
    bathrooms: 3,
    area: "3,200 sq ft",
    image: property10,
    images: [property10, property3],
    description: "Innovative coworking space with glass partitions, collaborative workstations, and abundant natural lighting. Perfect for tech startups, creative agencies, or companies seeking a modern, flexible workspace environment.",
    amenities: ["Conference Rooms", "Kitchen", "Natural Light", "Flexible Workspace", "High-Speed Internet", "Parking", "Security", "Break Room"],
    featured: false,
    agent: {
      name: "Emily Rodriguez",
      phone: "+1 (555) 345-6789",
      email: "emily@urbanestate.com",
      whatsapp: "+15553456789"
    },
    coordinates: [30.2672, -97.7431]
  },
  {
    id: 11,
    title: "Waterfront Sunset Apartment",
    location: "San Diego, California",
    price: "$4,100,000",
    type: "Apartment",
    bedrooms: 3,
    bathrooms: 3,
    area: "2,900 sq ft",
    image: property11,
    images: [property11, property7],
    description: "Spectacular waterfront apartment with a private balcony offering breathtaking ocean views and stunning sunsets. Modern outdoor furniture and elegant interior design create the perfect coastal living experience.",
    amenities: ["Ocean View", "Private Balcony", "Beach Access", "Outdoor Furniture", "Smart Home", "Gym", "Pool", "Concierge"],
    featured: true,
    agent: {
      name: "David Thompson",
      phone: "+1 (555) 456-7890",
      email: "david@urbanestate.com",
      whatsapp: "+15554567890"
    },
    coordinates: [32.7157, -117.1611]
  },
  {
    id: 12,
    title: "Upscale Retail Storefront",
    location: "Boston, Massachusetts",
    price: "$3,200,000",
    type: "Commercial",
    bedrooms: 0,
    bathrooms: 2,
    area: "2,500 sq ft",
    image: property12,
    images: [property12, property10],
    description: "Prime retail space in an upscale shopping district featuring a stunning glass facade and modern architecture. Perfect for luxury brands, boutique stores, or high-end restaurants seeking maximum visibility and foot traffic.",
    amenities: ["Glass Facade", "High Traffic", "Modern Design", "Storage", "Loading Dock", "Display Windows", "Security", "Signage"],
    featured: false,
    agent: {
      name: "Robert Williams",
      phone: "+1 (555) 678-9012",
      email: "robert@urbanestate.com",
      whatsapp: "+15556789012"
    },
    coordinates: [42.3601, -71.0589]
  }
];
