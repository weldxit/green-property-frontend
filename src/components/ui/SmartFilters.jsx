"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Home, BedDouble, IndianRupee } from "lucide-react";

const SmartFilters = () => {
  const [budget, setBudget] = useState([10000, 1000000]);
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
    <section className="w-full bg-gradient-to-r from-gray-50 to-white py-12 px-6 md:px-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto bg-white/70 backdrop-blur-xl shadow-lg rounded-2xl p-6 md:p-10"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center mb-8 flex items-center justify-center gap-2">
          <Search className="w-6 h-6" />
          Refine Your Search
        </h2>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              Location
            </label>
            <select className="w-full p-3 rounded-xl border border-gray-300 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option>Choose Location</option>
              <option>Mumbai</option>
              <option>Delhi</option>
              <option>Bangalore</option>
              <option>Hyderabad</option>
            </select>
          </div>

          {/* Property Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
              <Home className="w-4 h-4" />
              Property Type
            </label>
            <select className="w-full p-3 rounded-xl border border-gray-300 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option>Any</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Plot</option>
              <option>Commercial</option>
            </select>
          </div>

          {/* Bedrooms */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
              <BedDouble className="w-4 h-4" />
              Bedrooms
            </label>
            <select className="w-full p-3 rounded-xl border border-gray-300 bg-white shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none">
              <option>Any</option>
              <option>1 BHK</option>
              <option>2 BHK</option>
              <option>3 BHK</option>
              <option>4+ BHK</option>
            </select>
          </div>

          {/* Budget */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
              <IndianRupee className="w-4 h-4" />
              Budget
            </label>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="text-xs text-gray-500">Min</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      ₹
                    </span>
                    <input
                      type="number"
                      min={minBudget}
                      max={maxBudget}
                      value={budget[0]}
                      onChange={handleMinBudgetChange}
                      className="w-full p-2 pl-8 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-500">Max</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      ₹
                    </span>
                    <input
                      type="number"
                      min={minBudget}
                      max={maxBudget}
                      value={budget[1]}
                      onChange={handleMaxBudgetChange}
                      className="w-full p-2 pl-8 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
              <div className="relative pt-4">
                <div className="flex items-center">
                  <input
                    type="range"
                    min={minBudget}
                    max={maxBudget}
                    value={budget[0]}
                    onChange={handleMinBudgetChange}
                    className="absolute w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    style={{
                      zIndex: 3,
                      background: `linear-gradient(to right, #2563eb ${(budget[0] / maxBudget) * 100}%, #e5e7eb ${(budget[0] / maxBudget) * 100}%)`
                    }}
                  />
                  <input
                    type="range"
                    min={minBudget}
                    max={maxBudget}
                    value={budget[1]}
                    onChange={handleMaxBudgetChange}
                    className="absolute w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    style={{
                      zIndex: 4,
                      background: `linear-gradient(to right, #e5e7eb ${(budget[1] / maxBudget) * 100}%, #2563eb ${(budget[1] / maxBudget) * 100}%)`
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>₹{minBudget.toLocaleString()}</span>
                  <span>₹{maxBudget.toLocaleString()}</span>
                </div>
              </div>
              <p className="text-sm text-center text-gray-700 font-medium">
                ₹{budget[0].toLocaleString()} - ₹{budget[1].toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        {/* Search Button */}
        <div className="flex justify-center mt-8">
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full shadow-lg transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            <Search className="w-5 h-5" />
            Search Properties
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default SmartFilters;