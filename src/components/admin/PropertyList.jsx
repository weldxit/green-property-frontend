// components/PropertyList.js - UPDATED VERSION
export default function PropertyList({ properties, onEdit, onDelete }) {
  if (properties.length === 0) {
    return (
      <div className="text-center py-12">
        <i className="fas fa-home text-4xl text-gray-300 mb-4"></i>
        <h3 className="text-lg font-medium text-gray-900 mb-1">No properties found</h3>
        <p className="text-gray-500">Get started by adding a new property</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-lg font-medium text-gray-900">
          <i className="fas fa-list mr-2"></i>
          Properties ({properties.length})
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map(property => (
          <div key={property.id} className="bg-white rounded-lg shadow overflow-hidden border border-gray-200 hover:shadow-md transition-shadow">
            {/* Property Image */}
            <div className="relative h-48 bg-gray-200">
              {property.images && property.images.length > 0 ? (
                <img 
                  src={property.images[0]} 
                  alt={property.title} 
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <i className="fas fa-image text-3xl mb-2"></i>
                  <span>No image</span>
                </div>
              )}
              {property.featured && (
                <div className="absolute top-2 right-2 bg-yellow-500 text-white text-xs font-semibold px-2 py-1 rounded flex items-center">
                  <i className="fas fa-star mr-1"></i> Featured
                </div>
              )}
            </div>
            
            {/* Property Details */}
            <div className="p-4">
              <h3 className="text-lg font-medium text-gray-900 truncate">{property.title}</h3>
              <p className="text-sm text-gray-500 truncate">{property.address}</p>
              
              <div className="flex mt-3 space-x-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <i className="fas fa-bed mr-1"></i>
                  <span>{property.bedrooms || 0} beds</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-bath mr-1"></i>
                  <span>{property.bathrooms || 0} baths</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-ruler-combined mr-1"></i>
                  <span>{property.built_area || 0}m²</span>
                </div>
              </div>
              
              <div className="mt-3 text-lg font-semibold text-indigo-600">
                ${property.price ? property.price.toLocaleString() : '0'}
              </div>
              
              <div className="mt-3 flex space-x-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPropertyTypeClass(property.property_type)}`}>
                  {property.property_type}
                </span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getCategoryClass(property.category)}`}>
                  {property.category}
                </span>
              </div>
            </div>
            
            {/* EDIT AND DELETE BUTTONS - FIXED STYLING */}
            <div className="px-4 py-3 bg-gray-50 flex justify-end space-x-2 border-t border-gray-200">
              {/* Edit Button - Larger and more visible */}
              <button 
                className="bg-indigo-600 text-white p-2 rounded-md hover:bg-indigo-700 transition-colors flex items-center"
                onClick={() => onEdit(property)}
                title="Edit property"
              >
                <i className="fas fa-edit mr-1"></i>
                <span className="text-sm">Edit</span>
              </button>
              
              {/* Delete Button - Larger and more visible */}
              <button 
                className="bg-red-600 text-white p-2 rounded-md hover:bg-red-700 transition-colors flex items-center"
                onClick={() => onDelete(property.id)}
                title="Delete property"
              >
                <i className="fas fa-trash mr-1"></i>
                <span className="text-sm">Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Helper functions for styling
function getPropertyTypeClass(type) {
  switch(type) {
    case 'house': return 'bg-green-100 text-green-800';
    case 'apartment': return 'bg-blue-100 text-blue-800';
    case 'commercial': return 'bg-purple-100 text-purple-800';
    case 'land': return 'bg-yellow-100 text-yellow-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}

function getCategoryClass(category) {
  switch(category) {
    case 'sale': return 'bg-red-100 text-red-800';
    case 'rent': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
}