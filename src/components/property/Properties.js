"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Heart, Bed, Bath, Ruler, Calendar, Filter, Grid, List, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { simplifyText } from "@/utils/uriDecode";
export default function PropertiesPage() {
  const searchParams = useSearchParams();
  const location = searchParams.get("location") || "";
  const category = searchParams.get("category") || "";
  
  const [view, setView] = useState("grid");
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [search, setSearch] = useState(location);
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState(new Set());
  const [filters, setFilters] = useState({
    minPrice: "",
    maxPrice: "",
    bedrooms: "",
    bathrooms: "",
    propertyType: ""
  });
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);
  const observer = useRef();

  // Fetch properties from API
  const fetchProperties = useCallback(async (pageNum = 1, isNewSearch = false) => {
    try {
      if (pageNum === 1) {
        setLoading(true);
      } else {
        setLoadingMore(true);
      }
      
      const queryParams = new URLSearchParams({
        location: isNewSearch ? search : location,
        category: category,
        page: pageNum.toString(),
        limit: '12'
      }).toString();

      const res = await fetch(
        `https://propickproperty.in/property-apis/properties-by-location?${queryParams}`
      );
      
      if (!res.ok) {
        throw new Error('Failed to fetch properties');
      }
      
      const data = await res.json();
      
      if (pageNum === 1) {
        setProperties(data.properties || []);
        setTotalCount(data.total || 0);
      } else {
        setProperties(prev => [...prev, ...(data.properties || [])]);
      }
      
      setHasMore(pageNum < (data.totalPages || 1));
      setPage(pageNum);
    } catch (err) {
      console.error("Error fetching properties:", err);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [location, category, search]);

  // Initial load and when location/category changes
  useEffect(() => {
    setPage(1);
    setHasMore(true);
    fetchProperties(1, false);
  }, [location, category, fetchProperties]);

  // Infinite scroll setup
  const lastPropertyElementRef = useCallback(node => {
    if (loading || loadingMore) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        fetchProperties(page + 1, false);
      }
    });
    
    if (node) observer.current.observe(node);
  }, [loading, loadingMore, hasMore, page, fetchProperties]);

  // Apply filters to the properties
  const filteredProperties = properties.filter(property => {
    if (filters.minPrice && property.price) {
      const price = parseFloat(property.price);
      if (price < parseFloat(filters.minPrice)) return false;
    }
    
    if (filters.maxPrice && property.price) {
      const price = parseFloat(property.price);
      if (price > parseFloat(filters.maxPrice)) return false;
    }
    
    if (filters.bedrooms && property.bedrooms !== null) {
      if (property.bedrooms < parseInt(filters.bedrooms)) return false;
    }
    
    if (filters.bathrooms && property.bathrooms !== null) {
      if (property.bathrooms < parseInt(filters.bathrooms)) return false;
    }
    
    if (filters.propertyType && property.property_type) {
      if (property.property_type !== filters.propertyType) return false;
    }
    
    return true;
  });

  const handleSearch = async () => {
    setPage(1);
    setHasMore(true);
    fetchProperties(1, true);
  };

  const toggleFavorite = (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      minPrice: "",
      maxPrice: "",
      bedrooms: "",
      bathrooms: "",
      propertyType: ""
    });
  };

  // Format price in Indian format
  const formatPrice = (price) => {
    if (!price) return "Price on request";
    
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

  // Format date to relative time
  const formatDate = (dateString) => {
    if (!dateString) return "Recently added";
    
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`;
    return `${Math.ceil(diffDays / 30)} months ago`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main container with 70% width on large screens */}
      <div className="container mx-auto px-4 py-8 lg:w-10/12 xl:w-9/12 2xl:w-8/12">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              {category ? `${category} Properties` : 'All Properties'} {location && `in ${location}`}
            </h1>
            <p className="text-gray-600">
              {totalCount > 0 ? `${totalCount} properties found` : 'Searching properties...'}
              {filteredProperties.length !== properties.length && properties.length > 0 &&
                ` (${filteredProperties.length} matching filters)`
              }
            </p>
          </div>
          
          <div className="mt-4 md:mt-0">
            <div className="flex items-center gap-2">
              <span className="text-gray-600 text-sm md:text-base">View:</span>
              <button
                onClick={() => setView("grid")}
                className={`p-2 rounded-lg ${view === "grid" ? "bg-blue-100 text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
              >
                <Grid className="h-4 w-4 md:h-5 md:w-5" />
              </button>
              <button
                onClick={() => setView("list")}
                className={`p-2 rounded-lg ${view === "list" ? "bg-blue-100 text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
              >
                <List className="h-4 w-4 md:h-5 md:w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 md:p-6 mb-6 md:mb-8">
          <div className="flex flex-col md:flex-row gap-3 md:gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 md:h-5 md:w-5" />
              <input
                type="text"
                placeholder="Search by location, area, or city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 pr-4 py-2 md:py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm md:text-base"
              />
            </div>
            <button
              onClick={handleSearch}
              className="px-4 md:px-6 py-2 md:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center justify-center text-sm md:text-base"
            >
              <Search className="h-4 w-4 md:h-5 md:w-5 mr-1 md:mr-2" />
              Search
            </button>
          </div>

          <div className="flex justify-between items-center">
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-gray-700 hover:text-blue-600 px-3 md:px-4 py-1.5 md:py-2 bg-gray-100 rounded-lg transition text-sm md:text-base"
            >
              <Filter className="h-4 w-4 md:h-5 md:w-5" />
              <span>{showFilters ? 'Hide' : 'Show'} Filters</span>
            </button>
            
            {Object.values(filters).some(value => value !== "") && (
              <button 
                onClick={clearFilters}
                className="text-sm text-blue-600 hover:text-blue-800"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Filters Panel */}
          {showFilters && (
            <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3 md:gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Min Price</label>
                  <select
                    value={filters.minPrice}
                    onChange={(e) => updateFilter('minPrice', e.target.value)}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="">Any</option>
                    <option value="1000000">₹10 Lakh</option>
                    <option value="5000000">₹50 Lakh</option>
                    <option value="10000000">₹1 Cr</option>
                    <option value="20000000">₹2 Cr</option>
                    <option value="50000000">₹5 Cr</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max Price</label>
                  <select
                    value={filters.maxPrice}
                    onChange={(e) => updateFilter('maxPrice', e.target.value)}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="">Any</option>
                    <option value="5000000">₹50 Lakh</option>
                    <option value="10000000">₹1 Cr</option>
                    <option value="20000000">₹2 Cr</option>
                    <option value="50000000">₹5 Cr</option>
                    <option value="100000000">₹10 Cr+</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms</label>
                  <select
                    value={filters.bedrooms}
                    onChange={(e) => updateFilter('bedrooms', e.target.value)}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                    <option value="5">5+</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms</label>
                  <select
                    value={filters.bathrooms}
                    onChange={(e) => updateFilter('bathrooms', e.target.value)}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
                  <select
                    value={filters.propertyType}
                    onChange={(e) => updateFilter('propertyType', e.target.value)}
                    className="w-full p-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="">Any</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="plot">Plot/Land</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Property Listings */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <div className="text-5xl mb-4">🏠</div>
            <h3 className="text-xl font-medium text-gray-900 mb-2">
              {properties.length === 0 ? 'No properties found' : 'No properties match your filters'}
            </h3>
            <p className="text-gray-600 mb-6">
              {properties.length === 0 
                ? 'Try adjusting your search criteria' 
                : 'Try adjusting your filters'
              }
            </p>
            <button 
              onClick={properties.length === 0 ? handleSearch : clearFilters}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              {properties.length === 0 ? 'Search Again' : 'Clear Filters'}
            </button>
          </div>
        ) : (
          <>
            <div className={view === "grid" 
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6" 
              : "space-y-4 md:space-y-6"
            }>
              {filteredProperties.map((property, index) => (
                <div
                  key={property.id}
                  ref={index === filteredProperties.length - 1 ? lastPropertyElementRef : null}
                  className={view === "list" ? "flex" : ""}
                >
                  <Link
                     href={`/properties/${property.category || "all"}/${simplifyText(
                                    property.title,
                                    { replaceSpacesWithHyphens: true }
                                  )}?id=${property.id}`}
                    className={`bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-all duration-300 block border border-gray-100 ${
                      view === "list" ? "flex flex-col md:flex-row w-full" : ""
                    }`}
                  >
                    {/* Property Image */}
                    <div className={`relative ${view === "list" ? "md:w-1/3 h-48 md:h-auto" : "h-48"}`}>
                      <Image
                        src={property.images && property.images.length > 0 ? property.images[0] : "/placeholder-property.jpg"}
                        alt={property.title || "Property"}
                        fill
                        className="object-cover"
                        onError={(e) => {
                          e.target.src = "/placeholder-property.jpg";
                        }}
                      />
                      
                      {/* Category Badge */}
                      <div className="absolute top-3 left-3">
                        <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium capitalize">
                          {property.category || 'Property'}
                        </span>
                      </div>
                      
                      {/* Favorite Button */}
                      <button 
                        onClick={(e) => toggleFavorite(property.id, e)}
                        className="absolute top-3 right-3 bg-white p-1.5 rounded-full shadow-md hover:bg-gray-100 transition"
                      >
                        <Heart 
                          className={`h-4 w-4 ${favorites.has(property.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} 
                        />
                      </button>
                      
                      {/* Price Badge - Enhanced visibility */}
                      <div className="absolute bottom-3 left-3 right-3">
                        <span className="bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold text-sm md:text-base px-3 py-2 rounded-lg shadow-lg inline-block">
                          {formatPrice(property.price)}
                        </span>
                      </div>
                    </div>
                    
                    {/* Property Details */}
                    <div className={`p-4 ${view === "list" ? "md:w-2/3" : ""}`}>
                      <h3 className="font-bold text-lg text-gray-900 mb-1 line-clamp-1 hover:text-blue-600 transition-colors">
                        {property.title || "Untitled Property"}
                      </h3>
                      
                      <div className="flex items-center text-gray-600 text-sm mb-2">
                        <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                        <span className="line-clamp-1">
                          {property.address || `${property.sub_area || ''}, ${property.city || ''}`.trim() || 'Location not specified'}
                        </span>
                      </div>
                      
                      {property.description && (
                        <p className="text-gray-700 text-sm mb-3 line-clamp-2">
                          {property.description}
                        </p>
                      )}
                      
                      <div className="flex justify-between text-sm text-gray-600 mb-3">
                        {property.bedrooms && (
                          <div className="flex items-center">
                            <Bed className="h-4 w-4 mr-1 text-blue-600" />
                            <span>{property.bedrooms} Beds</span>
                          </div>
                        )}
                        {property.bathrooms && (
                          <div className="flex items-center">
                            <Bath className="h-4 w-4 mr-1 text-blue-600" />
                            <span>{property.bathrooms} Baths</span>
                          </div>
                        )}
                        {(property.built_area || property.plot_area) && (
                          <div className="flex items-center">
                            <Ruler className="h-4 w-4 mr-1 text-blue-600" />
                            <span>{(property.built_area || property.plot_area)} sq.ft.</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex justify-between items-center text-xs text-gray-500 pt-2 border-t border-gray-100">
                        <span className="capitalize">{property.property_type || 'Not specified'}</span>
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1" />
                          <span>{formatDate(property.created_at)}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            {/* Loading spinner for infinite scroll */}
            {loadingMore && (
              <div className="flex justify-center mt-8">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            )}

            {/* No more results message */}
            {!hasMore && properties.length > 0 && (
              <div className="text-center mt-8 py-4 text-gray-500 bg-blue-50 rounded-lg">
                <p>You&apos;ve reached the end of the results</p>
                <p className="text-sm mt-1">Showing {properties.length} of {totalCount} properties</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}