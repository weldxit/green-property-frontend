'use client';
import { useState, useEffect } from 'react';
import { createProperty, updateProperty } from '@/utils/api';
import ImageUploader from './ImageUploader';
import Compressor from 'compressorjs';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import {storage} from '@/utils/firebase';

export default function PropertyForm({ property, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    title: property?.title || '',
    description: property?.description || '',
    price: property?.price || '',
    property_type: property?.property_type || '',
    bedrooms: property?.bedrooms || '',
    bathrooms: property?.bathrooms || '',
    built_area: property?.built_area || '',
    plot_area: property?.plot_area || '',
    address: property?.address || '',
    zip_code: property?.zip_code || '',
    zoning_type: property?.zoning_type || '',
    near_schools: property?.near_schools || false,
    near_transport: property?.near_transport || false,
    latitude: property?.latitude || '',
    longitude: property?.longitude || '',
    cities_id: property?.cities_id || '',
    category: property?.category || '',
    type: property?.type || '',
    featured: property?.featured || false,
  });
  
  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState(property?.images || []);
  const [uploading, setUploading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (property) {
      setExistingImages(property.images || []);
    }
  }, [property]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleImageUpload = async (files) => {
    if (files.length === 0) return;
    setUploading(true);

    const compressedImagePromises = files.map((file) => {
      console.log('this is file', file);
      return new Promise((resolve, reject) => {
        new Compressor(file, {
          quality: 0.9,
          maxWidth: 1024,
          maxHeight: 1024,
          success(compressedFile) {
            const storageRef = ref(storage, `properties/${compressedFile.name}`);
            const uploadTask = uploadBytesResumable(storageRef, compressedFile);

            uploadTask.on(
              'state_changed',
              (snapshot) => {
                // You can add a progress bar here if needed
                console.log((snapshot.bytesTransferred / snapshot.totalBytes) * 100 + '% uploaded');
              },
              (error) => {
                console.error('Image upload error:', error);
                reject(error);
              },
              async () => {
                const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
                resolve(downloadURL);
              }
            );
          },
          error(err) {
            console.error('Image compression error:', err);
            reject(err);
          },
        });
      });
    });

    try {
      const urls = await Promise.all(compressedImagePromises);
      setImages(prevImages => [...prevImages, ...urls]);
    } catch (error) {
      console.error('Error uploading compressed images:', error);
    } finally {
      setUploading(false);
    }
  };

  const removeExistingImage = (index) => {
    setExistingImages(prev => prev.filter((_, i) => i !== index));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.title) newErrors.title = 'Title is required';
    if (!formData.description) newErrors.description = 'Description is required';
    if (!formData.price || formData.price <= 0) newErrors.price = 'Valid price is required';
    if (!formData.property_type) newErrors.property_type = 'Property type is required';
    if (!formData.bedrooms || formData.bedrooms < 0) newErrors.bedrooms = 'Valid bedroom count is required';
    if (!formData.bathrooms || formData.bathrooms < 0) newErrors.bathrooms = 'Valid bathroom count is required';
    if (!formData.address) newErrors.address = 'Address is required';
    if (!formData.zip_code) newErrors.zip_code = 'ZIP code is required';
    if (!formData.cities_id) newErrors.cities_id = 'City ID is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    
    try {
      const allImageUrls = [...existingImages, ...images];
      
      const payload = {
        ...formData,
        images: allImageUrls,
        price: parseFloat(formData.price),
        bedrooms: parseInt(formData.bedrooms),
        bathrooms: parseInt(formData.bathrooms),
        built_area: parseFloat(formData.built_area) || 0,
        plot_area: parseFloat(formData.plot_area) || 0,
        cities_id: parseInt(formData.cities_id),
        near_schools: Boolean(formData.near_schools),
        near_transport: Boolean(formData.near_transport),
        featured: Boolean(formData.featured),
      };
      
      if (property) {
        await updateProperty(property.id, payload);
      } else {
        await createProperty(payload);
      }
      
      onSuccess();
    } catch (error) {
      console.error('Error saving property:', error);
      alert('Error saving property. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-screen overflow-y-auto">
        <div className="flex justify-between items-center border-b p-6">
          <h2 className="text-xl font-semibold text-gray-800">
            <i className={property ? 'fas fa-edit mr-2' : 'fas fa-plus mr-2'}></i>
            {property ? 'Edit Property' : 'Add New Property'}
          </h2>
          <button 
            className="text-gray-500 hover:text-gray-700"
            onClick={onClose}
          >
            <i className="fas fa-times text-xl"></i>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Basic Information</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-md ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-md ${errors.description ? 'border-red-500' : 'border-gray-300'}`}
                  rows="3"
                />
                {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Price ($) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-md ${errors.price ? 'border-red-500' : 'border-gray-300'}`}
                  step="0.01"
                  min="0"
                />
                {errors.price && <p className="mt-1 text-sm text-red-600">{errors.price}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Property Type *</label>
                <select
                  name="property_type"
                  value={formData.property_type}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-md ${errors.property_type ? 'border-red-500' : 'border-gray-300'}`}
                >
                  <option value="">Select Type</option>
                  <option value="house">House</option>
                  <option value="apartment">Apartment</option>
                  <option value="commercial">Commercial</option>
                  <option value="land">Land</option>
                </select>
                {errors.property_type && <p className="mt-1 text-sm text-red-600">{errors.property_type}</p>}
              </div>
            </div>
            
            {/* Property Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Property Details</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bedrooms *</label>
                  <input
                    type="number"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-md ${errors.bedrooms ? 'border-red-500' : 'border-gray-300'}`}
                    min="0"
                  />
                  {errors.bedrooms && <p className="mt-1 text-sm text-red-600">{errors.bedrooms}</p>}
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Bathrooms *</label>
                  <input
                    type="number"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleChange}
                    className={`w-full px-3 py-2 border rounded-md ${errors.bathrooms ? 'border-red-500' : 'border-gray-300'}`}
                    min="0"
                    step="0.5"
                  />
                  {errors.bathrooms && <p className="mt-1 text-sm text-red-600">{errors.bathrooms}</p>}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Built Area (m²)</label>
                  <input
                    type="number"
                    name="built_area"
                    value={formData.built_area}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    step="0.01"
                    min="0"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Plot Area (m²)</label>
                  <input
                    type="number"
                    name="plot_area"
                    value={formData.plot_area}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    step="0.01"
                    min="0"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Zoning Type</label>
                <select
                  name="zoning_type"
                  value={formData.zoning_type}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">Select Zoning</option>
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="mixed">Mixed Use</option>
                  <option value="industrial">Industrial</option>
                </select>
              </div>
            </div>
            
            {/* Location Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Location Details</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-md ${errors.address ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.address && <p className="mt-1 text-sm text-red-600">{errors.address}</p>}
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ZIP Code *</label>
                <input
                  type="text"
                  name="zip_code"
                  value={formData.zip_code}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-md ${errors.zip_code ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.zip_code && <p className="mt-1 text-sm text-red-600">{errors.zip_code}</p>}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Latitude</label>
                  <input
                    type="text"
                    name="latitude"
                    value={formData.latitude}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Longitude</label>
                  <input
                    type="text"
                    name="longitude"
                    value={formData.longitude}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">City ID *</label>
                <input
                  type="number"
                  name="cities_id"
                  value={formData.cities_id}
                  onChange={handleChange}
                  className={`w-full px-3 py-2 border rounded-md ${errors.cities_id ? 'border-red-500' : 'border-gray-300'}`}
                />
                {errors.cities_id && <p className="mt-1 text-sm text-red-600">{errors.cities_id}</p>}
              </div>
            </div>
            
            {/* Additional Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Additional Information</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                >
                  <option value="">Select Category</option>
                  <option value="sale">For Sale</option>
                  <option value="rent">For Rent</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                <input
                  type="text"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  placeholder="e.g., Luxury, Affordable, etc."
                />
              </div>
              
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Features</label>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="near_schools"
                    checked={formData.near_schools}
                    onChange={handleChange}
                    className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                  />
                  <label className="ml-2 text-sm text-gray-700">Near Schools</label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="near_transport"
                    checked={formData.near_transport}
                    onChange={handleChange}
                    className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                  />
                  <label className="ml-2 text-sm text-gray-700">Near Transport</label>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                  />
                  <label className="ml-2 text-sm text-gray-700">Featured Property</label>
                </div>
              </div>
            </div>
            
            {/* Property Images */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900 border-b pb-2">Property Images</h3>
              
              <ImageUploader 
                onImageUpload={handleImageUpload} 
                uploading={uploading} 
              />
              
              {images.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">New Images Preview</label>
                  <div className="grid grid-cols-3 gap-2">
                    {images.map((url, index) => (
                      <div key={index} className="relative group">
                        <img src={url} alt={`Preview ${index}`} className="h-20 w-full object-cover rounded" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
              
              {existingImages.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Existing Images</label>
                  <div className="grid grid-cols-3 gap-2">
                    {existingImages.map((url, index) => (
                      <div key={index} className="relative group">
                        <img src={url} alt={`Existing ${index}`} className="h-20 w-full object-cover rounded" />
                        <button 
                          type="button" 
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => removeExistingImage(index)}
                        >
                          <i className="fas fa-times text-xs"></i>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="flex justify-end space-x-3 border-t pt-6">
            <button 
              type="button" 
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-indigo-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
              disabled={loading || uploading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin mr-2"></i>
                  {property ? 'Updating...' : 'Creating...'}
                </>
              ) : (
                <>
                  <i className={property ? 'fas fa-save mr-2' : 'fas fa-plus mr-2'}></i>
                  {property ? 'Update Property' : 'Create Property'}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}