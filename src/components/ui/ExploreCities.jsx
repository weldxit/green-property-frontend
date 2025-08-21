// components/ExploreCities.jsx
"use client";
import Image from "next/image";

export default function ExploreCities() {
  const cities = [
    {
      name: "Bhubaneswar",
      image: "/images/cities/bhubaneswar.jpg",
      listings: "120+ Listings",
    },
    {
      name: "Cuttack",
      image: "/images/cities/cuttack.jpg",
      listings: "95+ Listings",
    },
    {
      name: "Puri",
      image: "/images/cities/puri.jpg",
      listings: "60+ Listings",
    },
    {
      name: "Rourkela",
      image: "/images/cities/rourkela.jpg",
      listings: "80+ Listings",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Explore Properties by <span className="text-indigo-600">City</span>
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {cities.map((city, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
            >
              <Image
                src={city.image}
                alt={city.name}
                width={400}
                height={250}
                className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition duration-300 flex flex-col justify-end p-4">
                <h3 className="text-lg md:text-xl font-semibold text-white">
                  {city.name}
                </h3>
                <p className="text-sm text-gray-200">{city.listings}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
