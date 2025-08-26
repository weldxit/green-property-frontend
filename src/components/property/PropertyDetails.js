"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { MapPin, Bed, Bath, Ruler, LandPlot, Heart, Share2, Phone, Mail, User, ChevronLeft, ChevronRight, Calendar, Car, Layers, Building2, Home, AlertCircle, CheckCircle } from "lucide-react";

export default function PropertyDetailPage() {
  const searchParams = useSearchParams();
  const propertyId = searchParams.get("id");
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch property data
  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://propickproperty.in/property-apis/property-data-by-id/?id=${propertyId}`);
        if (!res.ok) {
          throw new Error('Failed to fetch property');
        }
        const data = await res.json();
        console.log("Fetched property data:", data);
        if (data.length === 0) {
          throw new Error('Property not found');
        }
        setProperty(data[0]);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching property:", err);
      } finally {
        setLoading(false);
      }
    };

    if (propertyId) {
      fetchProperty();
    }
  }, [propertyId]);

  // Validate form function
  const validateForm = () => {
    const errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s./0-9]*$/;

    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone)) {
      errors.phone = "Please enter a valid phone number";
    }
    if (!formData.message.trim()) errors.message = "Message is required";

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    try {
      const response = await fetch('https://propickproperty.in/property-apis/form-data-user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          propertyId: propertyId,
          propertyTitle: property?.title
        }),
      });

      if (response.ok) {
        setFormSubmitted(true);
        setFormData({ name: "", email: "", phone: "", message: "" });
        setFormErrors({});
      } else {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to submit form');
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setFormErrors({ submit: err.message || "There was an error submitting your form. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Navigate images
  const nextImage = () => {
    if (property && property.images) {
      setCurrentImageIndex(prev => 
        prev === property.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (property && property.images) {
      setCurrentImageIndex(prev => 
        prev === 0 ? property.images.length - 1 : prev - 1
      );
    }
  };

  // Helper function to check if a value exists and should be displayed
  const shouldDisplay = (value) => {
    return value !== null && value !== undefined && value !== '';
  };

  // Function to render property features based on available data
  const renderPropertyFeatures = () => {
    if (!property) return null;
    
    const features = [];
    
    // Bedrooms
    if (shouldDisplay(property.bedrooms) && property.type !== 'plot') {
      features.push(
        <div key="bedrooms" className="flex flex-col items-center text-center">
          <div className="bg-white p-2 rounded-full shadow-sm mb-2">
            <Bed className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">Bedrooms</span>
          <span className="text-lg font-bold text-gray-900">{property.bedrooms}</span>
        </div>
      );
    }
    
    // Bathrooms
    if (shouldDisplay(property.bathrooms) && property.type !== 'plot') {
      features.push(
        <div key="bathrooms" className="flex flex-col items-center text-center">
          <div className="bg-white p-2 rounded-full shadow-sm mb-2">
            <Bath className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">Bathrooms</span>
          <span className="text-lg font-bold text-gray-900">{property.bathrooms}</span>
        </div>
      );
    }
    
    // Built Area
    if (shouldDisplay(property.built_area)) {
      features.push(
        <div key="built-area" className="flex flex-col items-center text-center">
          <div className="bg-white p-2 rounded-full shadow-sm mb-2">
            <Ruler className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">Built Area</span>
          <span className="text-lg font-bold text-gray-900">{property.built_area} sq.ft.</span>
        </div>
      );
    }
    
    // Plot Area
    if (shouldDisplay(property.plot_area)) {
      features.push(
        <div key="plot-area" className="flex flex-col items-center text-center">
          <div className="bg-white p-2 rounded-full shadow-sm mb-2">
            <LandPlot className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">Plot Area</span>
          <span className="text-lg font-bold text-gray-900">{property.plot_area} sq.ft.</span>
        </div>
      );
    }
    
    // Parking
    if (shouldDisplay(property.parking) && property.type !== 'plot') {
      features.push(
        <div key="parking" className="flex flex-col items-center text-center">
          <div className="bg-white p-2 rounded-full shadow-sm mb-2">
            <Car className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">Parking</span>
          <span className="text-lg font-bold text-gray-900">{property.parking}</span>
        </div>
      );
    }
    
    // Property Type
    if (shouldDisplay(property.property_type)) {
      features.push(
        <div key="property-type" className="flex flex-col items-center text-center">
          <div className="bg-white p-2 rounded-full shadow-sm mb-2">
            <Home className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">Type</span>
          <span className="text-lg font-bold text-gray-900 capitalize">{property.property_type}</span>
        </div>
      );
    }
    
    // Furnishing
    if (shouldDisplay(property.furnishing) && property.type !== 'plot') {
      features.push(
        <div key="furnishing" className="flex flex-col items-center text-center">
          <div className="bg-white p-2 rounded-full shadow-sm mb-2">
            <Layers className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">Furnishing</span>
          <span className="text-lg font-bold text-gray-900 capitalize">{property.furnishing}</span>
        </div>
      );
    }
    
    // Age
    if (shouldDisplay(property.age)) {
      features.push(
        <div key="age" className="flex flex-col items-center text-center">
          <div className="bg-white p-2 rounded-full shadow-sm mb-2">
            <Calendar className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">Age</span>
          <span className="text-lg font-bold text-gray-900">{property.age} {property.age === 1 ? 'Year' : 'Years'}</span>
        </div>
      );
    }
    
    // Facing
    if (shouldDisplay(property.facing)) {
      features.push(
        <div key="facing" className="flex flex-col items-center text-center">
          <div className="bg-white p-2 rounded-full shadow-sm mb-2">
            <Building2 className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-700">Facing</span>
          <span className="text-lg font-bold text-gray-900 capitalize">{property.facing}</span>
        </div>
      );
    }
    
    return features.length > 0 ? (
      <div className={`grid grid-cols-2 ${features.length > 4 ? 'md:grid-cols-4' : 'md:grid-cols-3'} gap-4 p-4 bg-blue-50 rounded-lg mb-6`}>
        {features}
      </div>
    ) : null;
  };

  // Function to render property details dynamically
  const renderPropertyDetails = () => {
    if (!property) return null;
    
    const details = [];
    
    // Property Type
    if (shouldDisplay(property.property_type)) {
      details.push(
        <li key="property-type" className="flex justify-between py-2 border-b border-gray-100">
          <span className="font-medium">Property Type</span>
          <span className="capitalize font-semibold text-gray-800">{property.property_type}</span>
        </li>
      );
    }
    
    // Built Area
    if (shouldDisplay(property.built_area)) {
      details.push(
        <li key="built-area" className="flex justify-between py-2 border-b border-gray-100">
          <span className="font-medium">Built Area</span>
          <span className="font-semibold text-gray-800">{property.built_area} sq.ft.</span>
        </li>
      );
    }
    
    // Plot Area
    if (shouldDisplay(property.plot_area)) {
      details.push(
        <li key="plot-area" className="flex justify-between py-2 border-b border-gray-100">
          <span className="font-medium">Plot Area</span>
          <span className="font-semibold text-gray-800">{property.plot_area} sq.ft.</span>
        </li>
      );
    }
    
    // Category
    if (shouldDisplay(property.category)) {
      details.push(
        <li key="category" className="flex justify-between py-2 border-b border-gray-100">
          <span className="font-medium">Category</span>
          <span className="capitalize font-semibold text-gray-800">{property.category}</span>
        </li>
      );
    }
    
    // Furnishing
    if (shouldDisplay(property.furnishing) && property.type !== 'plot') {
      details.push(
        <li key="furnishing" className="flex justify-between py-2 border-b border-gray-100">
          <span className="font-medium">Furnishing</span>
          <span className="capitalize font-semibold text-gray-800">{property.furnishing}</span>
        </li>
      );
    }
    
    // Age
    if (shouldDisplay(property.age)) {
      details.push(
        <li key="age" className="flex justify-between py-2">
          <span className="font-medium">Age</span>
          <span className="capitalize font-semibold text-gray-800">{property.age} {property.age === 1 ? 'Year' : 'Years'}</span>
        </li>
      );
    }
    
    return details.length > 0 ? (
      <div className="bg-gray-50 p-5 rounded-lg">
        <h3 className="font-semibold mb-4 text-lg text-gray-800 flex items-center">
          <span className="bg-blue-100 p-2 rounded-md mr-2">
            <Layers className="h-5 w-5 text-blue-600" />
          </span>
          Property Details
        </h3>
        <ul className="space-y-3 text-gray-600">
          {details}
        </ul>
      </div>
    ) : null;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600 mb-4"></div>
          <p className="text-gray-600">Loading property details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md p-6 bg-white rounded-xl shadow-sm">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Error Loading Property</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link href="/" className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md p-6 bg-white rounded-xl shadow-sm">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Property Not Found</h2>
          <p className="text-gray-600 mb-4">The property you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/" className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Browse Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with breadcrumb */}
      {/* <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex text-sm text-gray-500">
            <Link href="/" className="hover:text-blue-600 transition">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/properties" className="hover:text-blue-600 transition">Properties</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800 font-medium truncate">{property.title}</span>
          </nav>
        </div>
      </div> */}

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Property Images and Details */}
          <div className="lg:col-span-2">
            {/* Image Gallery */}
            <div className="relative h-80 md:h-96 rounded-xl overflow-hidden mb-6 shadow-lg">
              {property.images && property.images.length > 0 ? (
                <>
                  <Image
                    src={property.images[currentImageIndex] || "/placeholder-property.jpg"}
                    alt={property.title}
                    fill
                    className="object-cover"
                    priority
                  />
                  
                  {/* Navigation Arrows */}
                  {property.images.length > 1 && (
                    <>
                      <button 
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-md hover:bg-white transition-all duration-200"
                      >
                        <ChevronLeft className="h-6 w-6 text-gray-700" />
                      </button>
                      <button 
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 p-2 rounded-full shadow-md hover:bg-white transition-all duration-200"
                      >
                        <ChevronRight className="h-6 w-6 text-gray-700" />
                      </button>
                    </>
                  )}
                  
                  {/* Image Counter */}
                  {property.images.length > 1 && (
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {currentImageIndex + 1} / {property.images.length}
                    </div>
                  )}
                  
                  {/* Action Buttons */}
                  <div className="absolute top-4 right-4 flex flex-col gap-3">
                    <button className="bg-white/90 p-2.5 rounded-full shadow-md hover:bg-white transition-all duration-200 group">
                      <Heart className="h-5 w-5 text-gray-600 group-hover:text-red-500" />
                    </button>
                    <button className="bg-white/90 p-2.5 rounded-full shadow-md hover:bg-white transition-all duration-200 group">
                      <Share2 className="h-5 w-5 text-gray-600 group-hover:text-blue-500" />
                    </button>
                  </div>

                  {/* Property badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white text-xs font-semibold px-3 py-1.5 rounded-full capitalize">
                      {property.category}
                    </span>
                  </div>
                </>
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                  <div className="text-center">
                    <Building2 className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <span className="text-gray-500 font-medium">No image available</span>
                  </div>
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {property.images && property.images.length > 1 && (
              <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
                {property.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-20 h-16 rounded-md overflow-hidden flex-shrink-0 transition-all duration-200 ${
                      currentImageIndex === index ? 'ring-3 ring-blue-500 scale-105' : 'opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img || "/placeholder-property.jpg"}
                      alt={`Thumbnail ${index + 1}`}
                      width={80}
                      height={64}
                      className="object-cover w-full h-full"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Property Details */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
                <p className="text-2xl text-blue-600 font-bold">
                  ₹{parseFloat(property.price).toLocaleString('en-IN')}
                  {property.category === 'rent' && <span className="text-base font-normal text-gray-500">/month</span>}
                </p>
              </div>
              
              <div className="flex items-center text-gray-600 mb-6">
                <MapPin className="h-5 w-5 mr-2 text-blue-500" />
                <span>{property.address}, {property.locality}, {property.city}</span>
              </div>
              
              {/* Property Features */}
              {renderPropertyFeatures()}
              
              {/* Description */}
              {shouldDisplay(property.description) && (
                <div className="mb-8">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">Description</h2>
                  <p className="text-gray-700 leading-relaxed">{property.description}</p>
                </div>
              )}
              
              {/* Additional Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {renderPropertyDetails()}
                
                {/* Location Details */}
                <div className="bg-gray-50 p-5 rounded-lg">
                  <h3 className="font-semibold mb-4 text-lg text-gray-800 flex items-center">
                    <span className="bg-blue-100 p-2 rounded-md mr-2">
                      <MapPin className="h-5 w-5 text-blue-600" />
                    </span>
                    Location Details
                  </h3>
                  <ul className="space-y-3 text-gray-600">
                    {shouldDisplay(property.locality) && (
                      <li className="flex justify-between py-2 border-b border-gray-100">
                        <span className="font-medium">Locality</span>
                        <span className="font-semibold text-gray-800">{property.locality}</span>
                      </li>
                    )}
                    {shouldDisplay(property.city) && (
                      <li className="flex justify-between py-2 border-b border-gray-100">
                        <span className="font-medium">City</span>
                        <span className="font-semibold text-gray-800">{property.city}</span>
                      </li>
                    )}
                    {shouldDisplay(property.exact_location) && (
                      <li className="flex justify-between py-2">
                        <span className="font-medium">Exact Location</span>
                        <span className="font-semibold text-gray-800 text-right">{property.exact_location}</span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
              
              {/* Map */}
              {shouldDisplay(property.latitude) && shouldDisplay(property.longitude) && (
                <div className="mb-6">
                  <h2 className="text-xl font-semibold mb-4 text-gray-800 border-b pb-2">Location</h2>
                  <div className="h-80 w-full rounded-xl overflow-hidden shadow-md">
                    <iframe
                      src={`https://maps.google.com/maps?q=${property.latitude},${property.longitude}&z=15&output=embed`}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen=""
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          {/* Right Column - Contact Form and Agent Info */}
          <div className="lg:col-span-1">
            {/* Contact Form */}
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
              {formSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h2 className="text-xl font-semibold mb-2 text-gray-800">Thank You!</h2>
                  <p className="text-gray-600 mb-4">Your inquiry has been submitted successfully. We&apos;ll contact you shortly.</p>
                  <button 
                    onClick={() => setFormSubmitted(false)}
                    className="text-blue-600 font-medium hover:text-blue-800 transition"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-semibold mb-4 text-gray-800">Contact Agent</h2>
                  <p className="text-gray-600 mb-4">Guarenteed response within 24 hours.</p>
                  {formErrors.submit && (
                    <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg flex items-start">
                      <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{formErrors.submit}</span>
                    </div>
                  )}
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-4">
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Your Name *
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className={`w-full pl-10 pr-4 py-3 border ${formErrors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition`}
                          placeholder="Enter your name"
                        />
                      </div>
                      {formErrors.name && <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>}
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className={`w-full pl-10 pr-4 py-3 border ${formErrors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition`}
                          placeholder="Enter your email"
                        />
                      </div>
                      {formErrors.email && <p className="mt-1 text-sm text-red-600">{formErrors.email}</p>}
                    </div>
                    
                    <div className="mb-4">
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          required
                          className={`w-full pl-10 pr-4 py-3 border ${formErrors.phone ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition`}
                          placeholder="Enter your phone number"
                        />
                      </div>
                      {formErrors.phone && <p className="mt-1 text-sm text-red-600">{formErrors.phone}</p>}
                    </div>
                    
                    <div className="mb-5">
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className={`w-full px-3 py-3 border ${formErrors.message ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition`}
                        placeholder="Tell us about your requirements or questions"
                      ></textarea>
                      {formErrors.message && <p className="mt-1 text-sm text-red-600">{formErrors.message}</p>}
                    </div>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-blue-400 transition shadow-md shadow-blue-500/30 flex items-center justify-center"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white mr-2"></div>
                          Processing...
                        </>
                      ) : (
                        "Send Inquiry"
                      )}
                    </button>
                  </form>
                  
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <h3 className="font-semibold mb-3 text-gray-800">Direct Contact</h3>
                    <div className="flex items-center mb-3 p-3 bg-gray-50 rounded-lg">
                      <div className="bg-blue-100 p-2 rounded-full mr-3">
                        <Phone className="h-5 w-5 text-blue-600" />
                      </div>
                      <span className="text-gray-700 font-medium">+91 98765 43210</span>
                    </div>
                    <div className="flex items-center p-3 bg-gray-50 rounded-lg">
                      <div className="bg-blue-100 p-2 rounded-full mr-3">
                        <Mail className="h-5 w-5 text-blue-600" />
                      </div>
                      <span className="text-gray-700 font-medium">agent@realestate.com</span>
                    </div>
                  </div>
                </>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}