import type { Metadata } from "next";
import { BlogClient } from "../blog/BlogClient";

export const metadata: Metadata = {
  title: "Sri Lanka Travel Guide & Insider Tips",
  description:
    "Plan your island journey with the 3C Ceylon Tours Sri Lanka travel guide featuring local insights, best travel seasons, itineraries, and visitor tips.",
  alternates: {
    canonical: "https://3cceylontours.com/guide",
  },
  openGraph: {
    title: "Sri Lanka Travel Guide & Insider Tips | 3C Ceylon Tours",
    description:
      "Plan your island journey with the 3C Ceylon Tours Sri Lanka travel guide featuring local insights, best travel seasons, and visitor tips.",
    url: "https://3cceylontours.com/guide",
    images: [{ url: "/images/blog-hero.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Travel Guide & Insider Tips | 3C Ceylon Tours",
    description:
      "Plan your island journey with the 3C Ceylon Tours Sri Lanka travel guide featuring local insights, best travel seasons, and visitor tips.",
    images: ["/images/blog-hero.png"],
  },
};

export default function GuidePage() {
  return <BlogClient />;
}
