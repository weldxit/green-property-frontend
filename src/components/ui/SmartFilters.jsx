"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Home,
  BedDouble,
  IndianRupee,
  SlidersHorizontal,
} from "lucide-react";

const ModernSearchFilters = () => {
  const [budget, setBudget] = useState([10000, 1000000]);
  const [showFilters, setShowFilters] = useState(false);

  const minBudget = 5000;
  const maxBudget = 50000000;

  const handleMinBudgetChange = (e) => {
    const value = Math.min(Number(e.target.value), budget[1]);
    setBudget([value, budget[1]]);
  };

  const handleMaxBudgetChange = (e) => {
    const value = Math.max(Number(e.target.value), budget[0]);
    setBudget([budget[0], value]);
  };

  return (
    <section className="w-full sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b shadow-sm">
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex flex-wrap items-center gap-3 justify-between">
        {/* Quick Filters */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowFilters((p) => !p)}
            className="flex items-center gap-2 px-4 py-2 rounded-full border bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
          </button>

          <button className="px-4 py-2 rounded-full border bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm shadow-sm">
            <MapPin className="inline w-4 h-4 mr-1" />
            Location
          </button>

          <button className="px-4 py-2 rounded-full border bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm shadow-sm">
            <Home className="inline w-4 h-4 mr-1" />
            Property Type
          </button>

          <button className="px-4 py-2 rounded-full border bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm shadow-sm">
            <BedDouble className="inline w-4 h-4 mr-1" />
            Bedrooms
          </button>

          <button className="px-4 py-2 rounded-full border bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm shadow-sm">
            <IndianRupee className="inline w-4 h-4 mr-1" />
            Budget
          </button>
        </div>

        {/* Search Button */}
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full shadow-md transition-all hover:scale-105 focus:outline-none">
          <Search className="w-4 h-4" />
          Search
        </button>
      </div>

      {/* Expandable Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-6xl mx-auto px-4 md:px-8 py-6 grid grid-cols-1 md:grid-cols-4 gap-6 border-t"
          >
            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Location
              </label>
              <select className="w-full p-3 rounded-xl border bg-white shadow-sm">
                <option>Choose Location</option>
                <option>Mumbai</option>
                <option>Delhi</option>
                <option>Bangalore</option>
                <option>Hyderabad</option>
              </select>
            </div>

            {/* Property Type */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Property Type
              </label>
              <select className="w-full p-3 rounded-xl border bg-white shadow-sm">
                <option>Any</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Plot</option>
                <option>Commercial</option>
              </select>
            </div>

            {/* Bedrooms */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Bedrooms
              </label>
              <select className="w-full p-3 rounded-xl border bg-white shadow-sm">
                <option>Any</option>
                <option>1 BHK</option>
                <option>2 BHK</option>
                <option>3 BHK</option>
                <option>4+ BHK</option>
              </select>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Budget Range
              </label>
              <div className="flex gap-3">
                <input
                  type="number"
                  min={minBudget}
                  max={maxBudget}
                  value={budget[0]}
                  onChange={handleMinBudgetChange}
                  placeholder="Min"
                  className="w-full p-2 rounded-lg border"
                />
                <input
                  type="number"
                  min={minBudget}
                  max={maxBudget}
                  value={budget[1]}
                  onChange={handleMaxBudgetChange}
                  placeholder="Max"
                  className="w-full p-2 rounded-lg border"
                />
              </div>
              <p className="text-xs mt-2 text-gray-500">
                ₹{budget[0].toLocaleString()} – ₹
                {budget[1].toLocaleString()}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ModernSearchFilters;
