import type { Metadata } from "next";
import { ExperiencesClient } from "./ExperiencesClient";

export const metadata: Metadata = {
  title: "Sri Lanka Travel Experiences & Activities",
  description:
    "Discover authentic Sri Lanka travel experiences from wildlife safaris and scenic train journeys to Ayurveda wellness, Ceylon tea trails, and ocean adventures.",
  alternates: {
    canonical: "https://3cceylontours.com/experiences",
  },
  openGraph: {
    title: "Sri Lanka Travel Experiences & Activities | 3C Ceylon Tours",
    description:
      "Explore curated Sri Lanka travel experiences celebrating heritage, wildlife, adventure, wellness, and scenic coastlines.",
    url: "https://3cceylontours.com/experiences",
    images: [{ url: "/images/experiences-hero.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Travel Experiences & Activities | 3C Ceylon Tours",
    description:
      "Explore curated Sri Lanka travel experiences celebrating heritage, wildlife, adventure, wellness, and scenic coastlines.",
    images: ["/images/experiences-hero.png"],
  },
};

export default function ExperiencesPage() {
  return <ExperiencesClient />;
}
