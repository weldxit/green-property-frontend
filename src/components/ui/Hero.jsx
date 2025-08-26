"use client";
import { useState, useEffect } from "react";
import { Mic, Search, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function HeroSection() {
  const [search, setSearch] = useState("");
  const [listening, setListening] = useState(false);
  const [category, setCategory] = useState("Buy");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const router = useRouter();

  const placeholders = [
    'Type or speak "3BHK in Mumbai"',
    "Find commercial plot near Bhubaneswar under 1lac",
    "Search rental flats in Bangalore",
    "Luxury villas for sale in Goa",
  ];

  // Rotate placeholder text
  useEffect(() => {
    const interval = setInterval(
      () => setPlaceholderIndex((p) => (p + 1) % placeholders.length),
      3000
    );
    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
    if (!search.trim()) return;
    router.push(
      `/properties?location=${encodeURIComponent(search)}&category=${encodeURIComponent(category)}`
    );
  };

  // Voice Search
  const handleVoiceSearch = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Your browser does not support voice recognition");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setSearch(transcript);
      handleSearch();
    };

    recognition.start();
  };

  return (
    <section className="relative h-[70vh] flex items-center justify-center bg-gray-900 text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1568605114967-8130f3a36994"
          alt="Real Estate"
          className="w-full h-full object-cover brightness-50"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl px-4">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold leading-tight"
        >
          Find Your Dream Home
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-3 sm:mt-5 text-sm sm:text-lg md:text-xl text-gray-200"
        >
          Explore the best properties to buy, rent, or invest in.
        </motion.p>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-6 sm:mt-8 bg-white rounded-2xl shadow-xl flex flex-col md:flex-row gap-2 md:gap-0 overflow-hidden p-2"
        >
          {/* Category Dropdown (custom arrow visible on all sizes) */}
          <div className="relative w-full md:w-auto">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full md:w-auto px-4 py-3 pr-10 bg-gray-100 text-gray-800 text-sm sm:text-base font-medium border border-gray-300 rounded-xl md:rounded-l-2xl md:rounded-r-none focus:ring-2 focus:ring-blue-500 outline-none appearance-none"
            >
              <option>Buy</option>
              <option>Rent</option>
              <option>Commercial</option>
            </select>
            {/* Custom chevron (always visible) */}
            <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>

          {/* Search Input with centered Mic inside */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder={placeholders[placeholderIndex]}
              className="w-full px-4 py-3 pr-12 text-sm sm:text-base text-gray-800 border border-gray-300 rounded-xl md:rounded-none md:border-l-0 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button
              type="button"
              onClick={handleVoiceSearch}
              className={`absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg flex items-center justify-center transition ${
                listening ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"
              }`}
              aria-label="Voice search"
            >
              <Mic className="w-4 h-4" />
            </button>
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 py-3 text-sm sm:text-base font-semibold flex items-center justify-center gap-2 rounded-xl md:rounded-r-2xl md:rounded-l-none"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="hidden sm:inline">Search</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
