import type { Metadata } from "next";
import { PackagesClient } from "./PackagesClient";

export const metadata: Metadata = {
  title: "Tailor-Made Sri Lanka Tour Packages",
  description:
    "Browse tailor-made tour packages in Sri Lanka with 3C Ceylon Tours. Explore cultural heritage circuits, scenic mountain railways, wildlife safaris, and relaxing beach holidays.",
  alternates: {
    canonical: "https://3cceylontours.com/packages",
  },
  openGraph: {
    title: "Tailor-Made Sri Lanka Tour Packages | 3C Ceylon Tours",
    description:
      "Explore handcrafted, tailor-made tour packages across Sri Lanka's ancient kingdoms, tea hills, wildlife sanctuaries, and tropical beaches.",
    url: "https://3cceylontours.com/packages",
    images: [{ url: "/images/packages-hero.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tailor-Made Sri Lanka Tour Packages | 3C Ceylon Tours",
    description:
      "Explore handcrafted, tailor-made tour packages across Sri Lanka's ancient kingdoms, tea hills, wildlife sanctuaries, and tropical beaches.",
    images: ["/images/packages-hero.png"],
  },
};

export default function PackagesPage() {
  return <PackagesClient />;
}
