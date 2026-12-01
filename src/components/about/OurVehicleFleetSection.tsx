"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Car } from "lucide-react";

interface FleetVehicle {
  id: string;
  name: string;
  categoryLabel: string;
  description: string;
  image: string;
  alt: string;
}

const VEHICLE_FLEET: FleetVehicle[] = [
  {
    id: "sedan",
    name: "Sedan",
    categoryLabel: "1–3 Travellers",
    description: "Ideal for individual travellers, couples, and small-group journeys.",
    image: "/images/fleet/sedan.webp",
    alt: "Representative modern white Sedan for individual travellers and couples touring Sri Lanka",
  },
  {
    id: "flat-roof-van",
    name: "Flat Roof Passenger Van",
    categoryLabel: "Families & Small Groups",
    description: "Comfortable and practical transportation for families and small groups.",
    image: "/images/fleet/flat-roof-van.webp",
    alt: "Representative silver Flat Roof Passenger Van for families and small groups travelling in Sri Lanka",
  },
  {
    id: "high-roof-van",
    name: "High Roof Passenger Van",
    categoryLabel: "Spacious Group Travel",
    description: "Spacious transportation with additional headroom, suitable for group tours and longer journeys.",
    image: "/images/fleet/high-roof-van.webp",
    alt: "Representative white High Roof Passenger Van with extra headroom for group tours in Sri Lanka",
  },
  {
    id: "mini-bus",
    name: "Mini Bus",
    categoryLabel: "Larger Tour Groups",
    description: "Suitable for larger groups, organised tours, and group transfers.",
    image: "/images/fleet/mini-bus.webp",
    alt: "Representative white Mini Bus for organised group tours and transfers across Sri Lanka",
  },
  {
    id: "suv",
    name: "SUV",
    categoryLabel: "All-Terrain Comfort",
    description: "Versatile and comfortable transportation for exploring diverse destinations across Sri Lanka.",
    image: "/images/fleet/suv.webp",
    alt: "Representative white touring SUV for exploring diverse landscapes across Sri Lanka",
  },
];

export const OurVehicleFleetSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="our-vehicle-fleet"
      className="scroll-mt-24 space-y-10"
      aria-label="Our Vehicle Fleet"
    >
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 rtl:space-x-reverse px-3.5 py-1.5 rounded-full bg-[#329B38]/12 border border-[#329B38]/30 text-[#0E6838] text-xs font-extrabold uppercase tracking-wider shadow-xs">
          <Car className="w-3.5 h-3.5 text-[#0E6838]" />
          <span>Comfortable &amp; Reliable Transportation</span>
        </div>

        <h2 className="font-sans text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#172334] tracking-tight leading-[1.1]">
          Our Vehicle Fleet
        </h2>

        <p className="text-sm sm:text-base text-[#526173] font-normal leading-relaxed">
          Comfortable and reliable transportation options for every journey across Sri Lanka.
        </p>
      </div>

      {/* Responsive Centered Cards Layout (3 on row 1 + 2 centered on row 2 on desktop, 2-col tablet, 1-col mobile) */}
      <div className="flex flex-wrap justify-center gap-6 lg:gap-7">
        {VEHICLE_FLEET.map((vehicle, index) => (
          <article
            key={vehicle.id}
            style={{ transitionDelay: `${index * 80}ms` }}
            className={`group w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-19px)] bg-white rounded-3xl overflow-hidden border border-gray-200/90 hover:border-[#329B38]/50 shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_18px_42px_rgba(0,0,0,0.10)] transition-all duration-500 flex flex-col ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            {/* Clean 4:3 Photorealistic Vehicle Image (No dark overlays or distracting badges on top of photo) */}
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F3F5F2]">
              <Image
                src={vehicle.image}
                alt={vehicle.alt}
                fill
                quality={88}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>

            {/* Card Text Content */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-3 border-t border-gray-100">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-[#F59E0B]/10 text-[#D97706] border border-[#F59E0B]/25">
                    {vehicle.categoryLabel}
                  </span>
                  <span
                    className="w-2 h-2 rounded-full bg-[#329B38] flex-shrink-0"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="font-sans text-xl font-extrabold text-[#172334] tracking-tight group-hover:text-[#0E6838] transition-colors">
                  {vehicle.name}
                </h3>

                <p className="text-xs sm:text-sm text-[#526173] leading-relaxed font-normal">
                  {vehicle.description}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
