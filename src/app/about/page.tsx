import type { Metadata } from "next";
import { AboutClient } from "./AboutClient";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about 3C Ceylon Tours, your trusted Sri Lanka travel specialists. Meet founder Champaka Mataraarachchi and discover our tailor-made tours, ethical wildlife practices, and 24/7 guest care.",
  alternates: {
    canonical: "https://3cceylontours.com/about",
  },
  openGraph: {
    title: "About Us | 3C Ceylon Tours",
    description:
      "Learn about 3C Ceylon Tours, your trusted Sri Lanka travel specialists crafting authentic, comfortable, tailor-made island journeys.",
    url: "https://3cceylontours.com/about",
    images: [{ url: "/images/about-hero.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | 3C Ceylon Tours",
    description:
      "Learn about 3C Ceylon Tours, your trusted Sri Lanka travel specialists crafting authentic, comfortable, tailor-made island journeys.",
    images: ["/images/about-hero.png"],
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
