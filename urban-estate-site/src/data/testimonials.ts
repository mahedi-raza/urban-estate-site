export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  content: string;
  rating: number;
  property?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jennifer Martinez",
    role: "CEO, Tech Innovations",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    content: "UrbanEstate helped us find the perfect office space for our expanding team. Their professionalism and deep market knowledge made the entire process seamless. Highly recommended!",
    rating: 5,
    property: "Executive Office Suite, Chicago"
  },
  {
    id: 2,
    name: "James Anderson",
    role: "Real Estate Investor",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400",
    content: "I've worked with many real estate agents, but the team at UrbanEstate stands out. They found me several high-ROI investment properties and their market analysis was spot-on.",
    rating: 5,
    property: "Multiple Investment Properties"
  },
  {
    id: 3,
    name: "Sophia Chen",
    role: "Marketing Director",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    content: "Finding my dream apartment in Manhattan seemed impossible until I met Sarah from UrbanEstate. She understood exactly what I wanted and found the perfect place within my budget.",
    rating: 5,
    property: "Luxury Apartment, Manhattan"
  },
  {
    id: 4,
    name: "Robert Thompson",
    role: "Business Owner",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    content: "The commercial real estate expertise at UrbanEstate is unmatched. They helped negotiate a great deal for our retail space and handled every detail professionally.",
    rating: 5,
    property: "Retail Storefront, Boston"
  }
];
