"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { MapPin, DollarSign, Bed, Bath, MoveRight } from "lucide-react";
import Link from "next/link";
import { simplifyText } from "@/utils/uriDecode";
import PropertyCard from "../property/PropertyCard";

const FeaturedListings = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await fetch("https://propickproperty.in/property-apis/featured-properties?page=1&limit=6");
        if (!res.ok) throw new Error("Failed to fetch featured properties");
        const data = await res.json();
        setProperties(data.properties || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return (
    <section className="py-16 px-6 md:px-12 lg:px-20 bg-gray-50">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Featured <span className="text-blue-600">Listings</span>
        </h2>
        <p className="text-gray-600 mb-12">
          Discover trending properties picked just for you
        </p>

        {loading && <p className="text-gray-500">Loading featured properties...</p>}
        {error && <p className="text-red-500">{error}</p>}

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {!loading && !error && properties.length === 0 && (
            <p className="col-span-full text-gray-500">No featured properties available.</p>
          )}

          {properties.map((property) => (
            <Link
              href={`/properties/${property.category || "buy"}/${simplifyText(
                property.title,
                { replaceSpacesWithHyphens: true }
              )}?id=${property.id}`}
              key={property.id}
            >
              <PropertyCard property={property} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;
