// pages/index.js
'use client';
import { useState, useEffect } from 'react';
import Head from 'next/head';
import PropertyList from '@/components/admin/PropertyList';
import PropertyForm from '@/components/admin/PropertyForm';
import { getProperties, deleteProperty } from '@/utils/api';



export default function AdminPanel() {
  const [properties, setProperties] = useState([]);
  const [editingProperty, setEditingProperty] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const data = await getProperties();
      setProperties(data);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (property) => {
    setEditingProperty(property);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Are you sure you want to delete this property?')) {
      try {
        await deleteProperty(id);
        fetchProperties();
      } catch (error) {
        console.error('Error deleting property:', error);
        alert('Failed to delete property. Please try again.');
      }
    }
  };

  const handleFormClose = () => {
    setEditingProperty(null);
    setShowForm(false);
  };

  const handleFormSuccess = () => {
    fetchProperties();
    handleFormClose();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>Urban Properties Admin</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </Head>
      
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-indigo-600">
            <i className="fas fa-building mr-2"></i>
            Urban Properties Admin
          </h1>
          <button 
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md flex items-center transition-colors"
            onClick={() => setShowForm(true)}
          >
            <i className="fas fa-plus mr-2"></i> Add New Property
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {showForm && (
          <PropertyForm 
            property={editingProperty}
            onClose={handleFormClose}
            onSuccess={handleFormSuccess}
          />
        )}

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <i className="fas fa-spinner fa-spin text-4xl text-indigo-600"></i>
            <span className="ml-3 text-lg">Loading properties...</span>
          </div>
        ) : (
          <PropertyList 
            properties={properties}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
      </main>
    </div>
  );
}