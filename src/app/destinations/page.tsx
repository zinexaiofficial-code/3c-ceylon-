import type { Metadata } from "next";
import { DestinationsClient } from "./DestinationsClient";

export const metadata: Metadata = {
  title: "Sri Lanka Destinations & Travel Highlights",
  description:
    "Explore iconic destinations across Sri Lanka including Sigiriya, Kandy, Nuwara Eliya, Ella, Yala, Mirissa, and Galle Fort with dedicated chauffeur-guides.",
  alternates: {
    canonical: "https://3cceylontours.com/destinations",
  },
  openGraph: {
    title: "Sri Lanka Destinations & Travel Highlights | 3C Ceylon Tours",
    description:
      "Discover Sri Lanka's cultural citadels, misty highlands, national parks, and sunlit beaches curated by 3C Ceylon Tours.",
    url: "https://3cceylontours.com/destinations",
    images: [{ url: "/images/destinations-hero.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Destinations & Travel Highlights | 3C Ceylon Tours",
    description:
      "Discover Sri Lanka's cultural citadels, misty highlands, national parks, and sunlit beaches curated by 3C Ceylon Tours.",
    images: ["/images/destinations-hero.png"],
  },
};

export default function DestinationsPage() {
  return <DestinationsClient />;
}
