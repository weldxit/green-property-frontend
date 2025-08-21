"use client";
import React from "react";
import { Home, Building2, Building, TreePine, Warehouse } from "lucide-react";

const categories = [
  { name: "Apartments", icon: <Building2 className="w-8 h-8" /> },
  { name: "Villas", icon: <Home className="w-8 h-8" /> },
  { name: "Commercial", icon: <Building className="w-8 h-8" /> },
  { name: "Plots & Land", icon: <TreePine className="w-8 h-8" /> },
  { name: "Warehouses", icon: <Warehouse className="w-8 h-8" /> },
];

const PropertyCategories = () => {
  return (
    <section className="w-full bg-gray-50 py-16 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Discover by Property Type
        </h2>
        <p className="text-gray-600 mb-12 text-lg">
          Find the perfect property — whether you want to buy, rent, or invest.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
          {categories.map((category, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-center bg-white rounded-2xl shadow-md p-6 cursor-pointer hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-indigo-600 mb-3">{category.icon}</div>
              <h3 className="text-base md:text-lg font-semibold text-gray-800">
                {category.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyCategories;
