import type { Metadata } from "next";
import { ContactClient } from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us & Plan Your Trip",
  description:
    "Contact 3C Ceylon Tours to plan your tailor-made Sri Lanka holiday. Request a custom itinerary, private chauffeur-guide, or direct WhatsApp consultation.",
  alternates: {
    canonical: "https://3cceylontours.com/contact",
  },
  openGraph: {
    title: "Contact Us & Plan Your Trip | 3C Ceylon Tours",
    description:
      "Connect directly with 3C Ceylon Tours specialists for a custom Sri Lanka itinerary, private chauffeur-guide, and 24/7 travel support.",
    url: "https://3cceylontours.com/contact",
    images: [{ url: "/images/contact-hero.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us & Plan Your Trip | 3C Ceylon Tours",
    description:
      "Connect directly with 3C Ceylon Tours specialists for a custom Sri Lanka itinerary, private chauffeur-guide, and 24/7 travel support.",
    images: ["/images/contact-hero.png"],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
