// Import agent images
import agent1 from "@/assets/agent-1.jpg";
import agent2 from "@/assets/agent-2.jpg";

export interface Agent {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  image: string;
  phone: string;
  email: string;
  whatsapp: string;
  bio: string;
  deals: number;
  languages?: string[];
  experience: number;
}

export const agents: Agent[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    specialty: "Luxury Apartments & Penthouses",
    rating: 4.9,
    image: agent1,
    phone: "+1 (555) 123-4567",
    email: "sarah@urbanestate.com",
    whatsapp: "+15551234567",
    bio: "With over 10 years of experience in luxury real estate, Sarah specializes in high-end apartments and penthouses in Manhattan and surrounding areas. She has closed over $200M in transactions and is known for her exceptional client service and market expertise.",
    deals: 127,
    languages: ["English", "French", "Spanish"],
    experience: 10
  },
  {
    id: 2,
    name: "Michael Chen",
    specialty: "Beachfront & Waterfront Properties",
    rating: 4.8,
    image: agent2,
    phone: "+1 (555) 234-5678",
    email: "michael@urbanestate.com",
    whatsapp: "+15552345678",
    bio: "Michael is your go-to expert for coastal properties. His deep knowledge of the California coastline, from Malibu to San Diego, and exceptional negotiation skills have earned him a stellar reputation among luxury home buyers and investors.",
    deals: 98,
    languages: ["English", "Mandarin", "Cantonese"],
    experience: 8
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    specialty: "Commercial Real Estate",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400",
    phone: "+1 (555) 345-6789",
    email: "emily@urbanestate.com",
    whatsapp: "+15553456789",
    bio: "Emily specializes in commercial properties and has helped numerous businesses find their perfect office space. Her portfolio includes some of Chicago's most prestigious buildings, and she's known for understanding business needs and finding optimal solutions.",
    deals: 156,
    languages: ["English", "Spanish", "Portuguese"],
    experience: 12
  },
  {
    id: 4,
    name: "David Thompson",
    specialty: "Urban Living & Condos",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    phone: "+1 (555) 456-7890",
    email: "david@urbanestate.com",
    whatsapp: "+15554567890",
    bio: "David focuses on modern urban apartments, lofts, and condos in major metropolitan areas. His innovative marketing approach and deep market knowledge make him a top choice for city dwellers seeking their perfect home.",
    deals: 89,
    languages: ["English"],
    experience: 6
  },
  {
    id: 5,
    name: "Jessica Parker",
    specialty: "Residential Homes & Estates",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    phone: "+1 (555) 567-8901",
    email: "jessica@urbanestate.com",
    whatsapp: "+15555678901",
    bio: "Jessica has a passion for helping families find their dream homes. Her warm personality, attention to detail, and extensive knowledge of suburban communities have made her one of the most sought-after residential agents in the region.",
    deals: 143,
    languages: ["English", "Italian"],
    experience: 9
  },
  {
    id: 6,
    name: "Robert Williams",
    specialty: "Investment Properties",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    phone: "+1 (555) 678-9012",
    email: "robert@urbanestate.com",
    whatsapp: "+15556789012",
    bio: "Robert specializes in investment properties and has helped countless clients build their real estate portfolios. His analytical approach, market insights, and focus on ROI ensure maximum returns for investors.",
    deals: 201,
    languages: ["English", "German"],
    experience: 15
  },
  {
    id: 7,
    name: "Amanda Foster",
    specialty: "First-Time Home Buyers",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400",
    phone: "+1 (555) 789-0123",
    email: "amanda@urbanestate.com",
    whatsapp: "+15557890123",
    bio: "Amanda specializes in working with first-time home buyers, guiding them through every step of the purchasing process. Her patient approach and educational focus help clients make informed decisions with confidence.",
    deals: 76,
    languages: ["English", "Korean"],
    experience: 5
  },
  {
    id: 8,
    name: "Marcus Johnson",
    specialty: "Luxury Villas & Estates",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    phone: "+1 (555) 890-1234",
    email: "marcus@urbanestate.com",
    whatsapp: "+15558901234",
    bio: "Marcus represents the finest luxury estates and villas across the country. With a discerning eye for quality and exclusivity, he caters to high-net-worth individuals seeking exceptional properties that reflect their lifestyle and status.",
    deals: 112,
    languages: ["English", "Arabic", "French"],
    experience: 11
  }
];
