import React from "react";
import type { Metadata } from "next";
import { InteractiveSriLankaMap } from "@/components/home/InteractiveSriLankaMap";

export const metadata: Metadata = {
  title: "Interactive Sri Lanka Tourism Map",
  description:
    "Explore Sri Lanka's popular beaches, wildlife sanctuaries, historical citadels, adventure hubs, and culinary hotspots on our interactive island map.",
  alternates: {
    canonical: "https://3cceylontours.com/interactive-map",
  },
  openGraph: {
    title: "Interactive Sri Lanka Tourism Map | 3C Ceylon Tours",
    description:
      "Explore Sri Lanka's popular beaches, wildlife sanctuaries, historical citadels, adventure hubs, and culinary hotspots on our interactive island map.",
    url: "https://3cceylontours.com/interactive-map",
  },
  twitter: {
    card: "summary_large_image",
    title: "Interactive Sri Lanka Tourism Map | 3C Ceylon Tours",
    description:
      "Explore Sri Lanka's popular beaches, wildlife sanctuaries, historical citadels, adventure hubs, and culinary hotspots on our interactive island map.",
  },
};

export default function InteractiveMapPage() {
  return (
    <main className="min-h-screen bg-[#020407] pt-20 pb-20 text-white">
      <InteractiveSriLankaMap />
    </main>
  );
}
