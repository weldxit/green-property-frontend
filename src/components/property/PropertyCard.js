"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Heart, MapPin, Bed, Bath, Ruler, Star, Share2 } from "lucide-react";

export default function PropertyCard({ property }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Format price in Indian format
  const formatPrice = (price) => {
    const numericPrice = parseFloat(price);
    if (isNaN(numericPrice)) return "Price on request";
    
    if (numericPrice >= 10000000) {
      return `₹${(numericPrice / 10000000).toFixed(2)} Cr`;
    } else if (numericPrice >= 100000) {
      return `₹${(numericPrice / 100000).toFixed(2)} Lakh`;
    } else {
      return `₹${numericPrice.toLocaleString('en-IN')}`;
    }
  };

  // Handle image loading errors
  const handleImageError = () => {
    setImageError(true);
  };

  // Toggle favorite status
  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 w-full max-w-sm border border-gray-100">
      {/* Property Image */}
      <div className="relative w-full h-56">
        {imageError ? (
          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-2xl">🏠</span>
              </div>
              <p className="text-blue-600 font-medium">Property Image</p>
            </div>
          </div>
        ) : (
          <Image
            src={property.images?.[0] || "/placeholder-property.jpg"}
            alt={property.title}
            fill
            className="object-cover"
            onError={handleImageError}
          />
        )}
        
        {/* Overlay badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {property.featured && (
            <span className="bg-amber-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              Featured
            </span>
          )}
          {property.category && (
            <span className="bg-blue-600 text-white text-xs font-semibold px-2 py-1 rounded-full capitalize">
              {property.category}
            </span>
          )}
        </div>
        
        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button 
            onClick={toggleFavorite}
            className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50 transition-colors"
          >
            <Heart 
              className={`h-4 w-4 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
            />
          </button>
          <button className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50 transition-colors">
            <Share2 className="h-4 w-4 text-gray-600" />
          </button>
        </div>
        
        {/* Price badge */}
        <div className="absolute bottom-3 left-3">
          <span className="bg-black bg-opacity-70 text-white font-bold text-sm px-3 py-2 rounded-lg">
            {formatPrice(property.price)}
          </span>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-5">
        {/* Title */}
        <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1 hover:text-blue-600 transition-colors">
          {property.title}
        </h3>
        
        {/* Location */}
        <div className="flex items-center text-gray-600 text-sm mb-3">
          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
          <span className="line-clamp-1">
            {property.address || `${property.sub_area}, ${property.city}`}
          </span>
        </div>
        
        {/* Description */}
        {property.description && (
          <p className="text-gray-700 text-sm mb-4 line-clamp-2">
            {property.description}
          </p>
        )}
        
        {/* Property Features */}
        <div className="flex justify-between border-t border-gray-100 pt-3 mb-3">
          {property.bedrooms && (
            <div className="flex flex-col items-center">
              <Bed className="h-5 w-5 text-blue-600 mb-1" />
              <span className="text-xs font-medium text-gray-700">{property.bedrooms}</span>
              <span className="text-xs text-gray-500">Beds</span>
            </div>
          )}
          
          {property.bathrooms && (
            <div className="flex flex-col items-center">
              <Bath className="h-5 w-5 text-blue-600 mb-1" />
              <span className="text-xs font-medium text-gray-700">{property.bathrooms}</span>
              <span className="text-xs text-gray-500">Baths</span>
            </div>
          )}
          
          {(property.built_area || property.plot_area) && (
            <div className="flex flex-col items-center">
              <Ruler className="h-5 w-5 text-blue-600 mb-1" />
              <span className="text-xs font-medium text-gray-700">
                {property.built_area || property.plot_area}
              </span>
              <span className="text-xs text-gray-500">Sq. Ft.</span>
            </div>
          )}
          
          {property.property_type && (
            <div className="flex flex-col items-center">
              <div className="h-5 w-5 bg-blue-100 rounded-full flex items-center justify-center mb-1">
                <span className="text-xs text-blue-600 font-bold">
                  {property.property_type.charAt(0)}
                </span>
              </div>
              <span className="text-xs font-medium text-gray-700 capitalize">
                {property.property_type.length > 8 
                  ? `${property.property_type.slice(0, 8)}..` 
                  : property.property_type
                }
              </span>
            </div>
          )}
        </div>
        
        {/* Additional Info */}
        <div className="flex justify-between items-center text-xs text-gray-500">
          {property.created_at && (
            <span>{new Date(property.created_at).toLocaleDateString()}</span>
          )}
          
          {property.near_schools && (
            <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full">
              Near Schools
            </span>
          )}
          
          {property.near_transport && (
            <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
              Near Transport
            </span>
          )}
        </div>
        
        {/* Call to Action */}
        <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-lg transition-colors">
          View Details
        </button>
      </div>
    </div>
  );
}