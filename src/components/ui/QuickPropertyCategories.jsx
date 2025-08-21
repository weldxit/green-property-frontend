"use client";
import { motion } from "framer-motion";
import { Home, Building2, Store, Trees, Landmark, Warehouse } from "lucide-react";
import Link from "next/link";
import { simplifyText } from "@/utils/uriDecode";
const categories = [
  { name: "Buy Homes", slug: "house", icon: <Home className="w-8 h-8 sm:w-10 sm:h-10" />, color: "from-blue-500 to-cyan-400" },
  { name: "Rent Apartments", slug: "apartment", icon: <Building2 className="w-8 h-8 sm:w-10 sm:h-10" />, color: "from-purple-500 to-pink-400" },
  { name: "Commercial Spaces", slug: "commercial", icon: <Store className="w-8 h-8 sm:w-10 sm:h-10" />, color: "from-green-500 to-emerald-400" },
  { name: "Luxury Villas", slug: "villa", icon: <Trees className="w-8 h-8 sm:w-10 sm:h-10" />, color: "from-yellow-500 to-orange-400" },
  { name: "Plots & Land", slug: "plot", icon: <Landmark className="w-8 h-8 sm:w-10 sm:h-10" />, color: "from-red-500 to-rose-400" },
  { name: "Warehouses", slug: "warehouse", icon: <Warehouse className="w-8 h-8 sm:w-10 sm:h-10" />, color: "from-indigo-500 to-violet-400" },
];


export default function CategoriesSection() {

  
  return (
    <section className="relative py-12 sm:py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 dark:text-white"
        >
          Explore by Categories
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-2 sm:mt-3 text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-300"
        >
          Find properties faster by browsing through popular categories
        </motion.p>

        {/* Responsive Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-6">
          {categories.map((cat, idx) => (
            <Link key={idx} href={`/properties/${cat.slug}`} className="w-full">
            <motion.div
              // key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -6, scale: 1.05 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className={`p-5 sm:p-6 rounded-2xl bg-gradient-to-br ${cat.color} text-white shadow-lg cursor-pointer relative overflow-hidden group`}
            >
              <div className="flex flex-col items-center gap-2 sm:gap-3">
                {cat.icon}
                <span className="font-semibold text-xs sm:text-sm md:text-base text-center">
                  {cat.name}
                </span>
              </div>
              {/* Futuristic Glow on Hover */}
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition rounded-2xl"></div>
            </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
