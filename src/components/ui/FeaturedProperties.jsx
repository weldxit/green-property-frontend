// components/FeaturedProperties.jsx
"use client";
import React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

const featuredProperties = [
  {
    id: 1,
    title: "Luxury 3BHK Apartment",
    location: "Bhubaneswar, Odisha",
    price: "₹75 Lakhs",
    image: "/images/property1.jpg",
  },
  {
    id: 2,
    title: "Commercial Plot",
    location: "Cuttack, Odisha",
    price: "₹95 Lakhs",
    image: "/images/property2.jpg",
  },
  {
    id: 3,
    title: "2BHK Smart Home",
    location: "Pune, Maharashtra",
    price: "₹55 Lakhs",
    image: "/images/property3.jpg",
  },
  {
    id: 4,
    title: "Luxury Villa",
    location: "Goa, India",
    price: "₹2.5 Crores",
    image: "/images/property4.jpg",
  },
];

export default function FeaturedProperties() {
  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full py-16 px-6 md:px-12 bg-gradient-to-b from-white to-gray-100">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 text-center">
        Featured <span className="text-blue-600">Properties</span>
      </h2>

      <div className="relative">
        {/* Scroll Buttons */}
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-lg p-3 rounded-full z-10"
        >
          <ChevronLeft className="w-6 h-6 text-gray-700" />
        </button>
        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white shadow-lg p-3 rounded-full z-10"
        >
          <ChevronRight className="w-6 h-6 text-gray-700" />
        </button>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth"
        >
          {featuredProperties.map((property) => (
            <div
              key={property.id}
              className="min-w-[280px] md:min-w-[320px] bg-white rounded-2xl shadow-lg hover:shadow-xl transition transform hover:-translate-y-2 flex-shrink-0"
            >
              <div className="relative w-full h-48 rounded-t-2xl overflow-hidden">
                <Image
                  src={property.image}
                  alt={property.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold">{property.title}</h3>
                <p className="text-sm text-gray-600">{property.location}</p>
                <p className="text-blue-600 font-bold mt-2">{property.price}</p>
                <button className="mt-4 w-full py-2 px-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
