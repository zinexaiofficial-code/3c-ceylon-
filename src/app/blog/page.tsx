import type { Metadata } from "next";
import { BlogClient } from "./BlogClient";

export const metadata: Metadata = {
  title: "Sri Lanka Travel Blog & Destination Guides",
  description:
    "Read expert Sri Lanka travel articles, seasonal weather advice, wildlife safari insights, and curated route itineraries from 3C Ceylon Tours.",
  alternates: {
    canonical: "https://3cceylontours.com/blog",
  },
  openGraph: {
    title: "Sri Lanka Travel Blog & Destination Guides | 3C Ceylon Tours",
    description:
      "Expert travel guides, seasonal tips, and curated Sri Lanka route advice written by our local specialists.",
    url: "https://3cceylontours.com/blog",
    images: [{ url: "/images/blog-hero.png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Travel Blog & Destination Guides | 3C Ceylon Tours",
    description:
      "Expert travel guides, seasonal tips, and curated Sri Lanka route advice written by our local specialists.",
    images: ["/images/blog-hero.png"],
  },
};

export default function BlogListingPage() {
  return <BlogClient />;
}
