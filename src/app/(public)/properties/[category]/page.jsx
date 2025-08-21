"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { simplifyText } from "@/utils/uriDecode";
import NoPropertiesFound from "@/components/property/NoProperty";
export default function Page({ params }) {
  const { category } = React.use(params); // ✅ no need for React.use
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [view, setView] = useState("grid");

  // Pagination state
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [fetchingMore, setFetchingMore] = useState(false);
  const [totalCount, setTotalCount] = useState(0);
  const observerRef = useRef(null);

  const fetchData = useCallback(async (pageNum = 1, append = false) => {
    try {
      if (pageNum === 1) setLoading(true);
      else setFetchingMore(true);

      const res = await fetch(
        `https://propickproperty.in/property-apis/properties-by-category?category=${category}&page=${pageNum}&limit=6`
      );
      const data = await res.json();
      setTotalCount(data.total || 0);
      if (append) {
        setProperties((prev) => [...prev, ...data.properties]);
        
      } else {
        setProperties(data.properties || []);
      }

      setHasMore(pageNum < data.totalPages);
    } catch (err) {
      console.error("Error fetching properties:", err);
    } finally {
      setLoading(false);
      setFetchingMore(false);
    }
  }, [category]);

  // Initial fetch
  useEffect(() => {
    setPage(1);
    fetchData(1, false);
  }, [category, fetchData]);

  // Infinite scroll
  useEffect(() => {
    if (!hasMore) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !fetchingMore) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1 }
    );
    if (observerRef.current) observer.observe(observerRef.current);
    return () => {
      if (observerRef.current) observer.unobserve(observerRef.current);
    };
  }, [hasMore, fetchingMore]);

  // Fetch more when page changes
  useEffect(() => {
    if (page > 1) fetchData(page, true);
  }, [page, fetchData]);

  // --- Search Parser ---
  const filterProperties = (properties) => {
    if (!query.trim()) return properties;
    let filtered = [...properties];
    const q = query.toLowerCase();

    const bhkMatch = q.match(/(\d+)\s*bhk/);
    if (bhkMatch) {
      const bhk = parseInt(bhkMatch[1]);
      filtered = filtered.filter((p) => p.bhk === bhk);
    }

    const locationWords = ["patia", "bhubaneswar", "cuttack"];
    const loc = locationWords.find((w) => q.includes(w));
    if (loc) {
      filtered = filtered.filter((p) =>
        (p.sub_area_name + " " + p.city_name + " " + p.state_name)
          .toLowerCase()
          .includes(loc.toLowerCase())
      );
    }

    const priceMatch = q.match(/under\s*(\d+)/);
    if (priceMatch) {
      const priceLimit = parseInt(priceMatch[1]);
      filtered = filtered.filter((p) => p.price <= priceLimit);
    }

    return filtered;
  };

  const results = filterProperties(properties);

  if (loading)
    return (
      <div className="p-6 flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-black"></div>
      </div>
    );

  return (
    <div className="p-6 md:max-w-[70%] mx-auto">
      {/* Title */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold capitalize">
          {simplifyText(category, { replaceSpacesWithHyphens: true })} Properties
        </h1>
        <div className="hidden md:flex bg-gray-200 w-72 h-20 items-center justify-center rounded-lg">
          <span className="text-gray-600">Ad Banner</span>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search e.g. '2bhk in patia under 7000'"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      {/* Toggle View */}
      <div className="flex justify-end mb-4 gap-2">
        <button
          className={`px-3 py-1 rounded ${
            view === "grid" ? "bg-black text-white" : "bg-gray-100"
          }`}
          onClick={() => setView("grid")}
        >
          Grid
        </button>
        <button
          className={`px-3 py-1 rounded ${
            view === "list" ? "bg-black text-white" : "bg-gray-100"
          }`}
          onClick={() => setView("list")}
        >
          List
        </button>
      </div>

      {/* Property Cards */}
     <div>
  {/* Properties Grid */}
  {results.length > 0 && (
    <div
      className={`${
        view === "grid"
          ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          : "space-y-6"
      }`}
    >
      {results.map((property) => (
        <Link
          key={property.id}
          href={`/properties/${property.category?.toLowerCase() || "all"}/${simplifyText(
            property.title,
            { replaceSpacesWithHyphens: true }
          )}?id=${property.id}`}
          className="border rounded-lg overflow-hidden shadow hover:shadow-lg transition"
        >
          <Image
            src={property.images?.[0] || "/placeholder.png"}
            alt={property.title}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h2 className="font-bold text-lg">{property.title}</h2>
            <p className="text-gray-600">₹{property.price}</p>
            <p className="flex items-center gap-1 text-gray-500 text-sm mt-1">
              <MapPin size={16} />
              {property.sub_area_name}, {property.city_name}
            </p>
          </div>
        </Link>
      ))}
    </div>
  )}

  {/* No Properties Found */}
  {results.length === 0 && (
    <div className="mt-10">
      <NoPropertiesFound
        message={`No properties found for "${query || category}"`}
      />
    </div>
  )}
</div>


      {/* Infinite Scroll Loader */}
      {hasMore && (
        <div ref={observerRef} className="flex justify-center p-6">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-black"></div>
        </div>
      )}
        {!hasMore && properties.length > 0 && (
              <div className="text-center mt-8 py-4 text-gray-500 bg-blue-50 rounded-lg">
                <p>You've reached the end of the results</p>
                <p className="text-sm mt-1">Showing {properties.length} of {totalCount} properties</p>
              </div>
            )}
    </div>
  );
}
