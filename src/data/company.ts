export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  slogan: string;
  phone: string;
  phoneSecondary: string;
  whatsapp: string;
  whatsappFormatted: string;
  whatsappSecondary: string;
  whatsappSecondaryFormatted: string;
  whatsappDefaultMessage: string;
  email: string;
  inquiryEmail: string;
  address: {
    street: string;
    city: string;
    province: string;
    country: string;
    postalCode: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  officeHours: string;
  socials: {
    facebook: string;
    instagram: string;
    tripadvisor: string;
    youtube: string;
    linkedin: string;
  };
  reviews: {
    googleWriteReviewUrl: string;
    tripadvisorWriteReviewUrl: string;
  };
  certifications: string[];
  features: {
    title: string;
    desc: string;
    icon: string;
  }[];
  founder: {
    name: string;
    title: string;
    message: string;
  };
  vision: string;
  mission: string;
}

export const COMPANY_INFO: CompanyInfo = {
  name: "3C CEYLON TOURS",
  legalName: "3C Ceylon Tours (Pvt) Ltd",
  tagline: "Your Journey, Our Passion",
  slogan: "Extraordinary journeys. Timeless memories. Beautifully crafted by 3C Ceylon Tours.",
  description: "Premier destination management company and bespoke tour operator in Sri Lanka. We craft private, authentic, and unforgettable island journeys with 24/7 dedicated concierge service.",
  founder: {
    name: "Champaka Mataraarachchi",
    title: "Founder & Senior Tour Operator | 3C Ceylon Tours",
    message: "Ayubowan! 🙏 I’m Champaka, a proud Sri Lankan travel professional and the founder of 3C Ceylon Tours. My passion is helping travellers discover the authentic beauty of Sri Lanka—from its golden beaches and misty mountains to its rich cultural heritage, breathtaking landscapes, and unforgettable local experiences. With a personal approach to every journey, I strive to make your holiday comfortable, memorable, and stress-free."
  },
  vision: "To become a trusted and recognised Sri Lankan tour operator, connecting travellers from around the world with the authentic beauty, rich culture, and unforgettable experiences of our island, while creating lasting memories through exceptional hospitality and personalised travel experiences.",
  mission: "Our mission is to deliver safe, comfortable, and personalised travel experiences that showcase the true spirit of Sri Lanka. Through reliable service, local expertise, genuine Sri Lankan hospitality, and tailor-made itineraries, we strive to make every journey seamless, memorable, and meaningful while building lasting relationships with our guests.",
  phone: "+94 77 954 1203",
  phoneSecondary: "+94 76 914 1852",
  whatsapp: "94779541203",
  whatsappFormatted: "+94 77 954 1203",
  whatsappSecondary: "94769141852",
  whatsappSecondaryFormatted: "+94 76 914 1852",
  whatsappDefaultMessage: "Hello 3C Ceylon Tours! I am interested in planning a customized Sri Lanka holiday. Please share more details.",
  email: "3cceylon.tours@gmail.com",
  inquiryEmail: "3cceylon.tours@gmail.com",
  address: {
    street: "Level 12, West Tower, World Trade Center",
    city: "Colombo 01",
    province: "Western Province",
    country: "Sri Lanka",
    postalCode: "00100",
    coordinates: {
      lat: 6.9338,
      lng: 79.8433
    }
  },
  officeHours: "24/7 Dedicated Traveler Concierge (Colombo Standard Time GMT+5:30)",
  socials: {
    facebook: "https://web.facebook.com/3cceylontours",
    instagram: "https://instagram.com/3cceylontours",
    tripadvisor: "https://www.tripadvisor.com/Attraction_Review-g297896-d34753844-Reviews-3C_Ceylon_Tours-Galle_Galle_District_Southern_Province.html",
    youtube: "https://youtube.com/@3cceylontours",
    linkedin: "https://linkedin.com/company/3cceylontours"
  },
  reviews: {
    googleWriteReviewUrl: "https://search.google.com/local/writereview?placeid=ChIJoa5oS6UjrQUROdQGh5OHv4M",
    tripadvisorWriteReviewUrl: "https://www.tripadvisor.com/UserReviewEdit-g297896-d34753844-3C_Ceylon_Tours-Galle_Galle_District_Southern_Province.html"
  },
  certifications: [
    "Sri Lanka Tourism Development Authority (SLTDA) Approved Operator",
    "Sri Lanka Association of Inbound Tour Operators (SLAITO) Member",
    "Certified Safe & Secure Tourism Protocols",
    "Ethical Wildlife & Environmental Protection Pledge"
  ],
  features: [
    {
      title: "100% Tailor-Made Journeys",
      desc: "Every itinerary is individually curated to match your travel pace, interests, comfort standards, and desires.",
      icon: "Compass"
    },
    {
      title: "Chauffeur-Guides of Distinction",
      desc: "English-speaking, government-licensed tourist chauffeurs with deep cultural, botanical, and wildlife expertise.",
      icon: "ShieldCheck"
    },
    /*
    {
      title: "Luxury & Eco-Friendly Fleet",
      desc: "Premium air-conditioned Mercedes, Toyota Prado SUVs, luxury vans, and hybrid vehicles with on-board Wi-Fi and chilled amenities.",
      icon: "Car"
    },
    */
    {
      title: "24/7 Island-Wide Concierge",
      desc: "Direct round-the-clock WhatsApp support from your personal journey specialist throughout your entire stay in Sri Lanka.",
      icon: "Clock"
    }
  ]
};

export const getWhatsAppLink = (message?: string, packageName?: string, useSecondary = false): string => {
  let text = message || COMPANY_INFO.whatsappDefaultMessage;
  if (packageName) {
    text = `Hello 3C Ceylon Tours! I am interested in the "${packageName}" tour package. Could you please send me a customized itinerary, pricing, and availability?`;
  }
  const number = useSecondary ? COMPANY_INFO.whatsappSecondary : COMPANY_INFO.whatsapp;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
};

export const getSecondaryWhatsAppLink = (message?: string, packageName?: string): string => {
  return getWhatsAppLink(message, packageName, true);
};
