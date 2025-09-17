import { useState } from 'react';
import Compressor from 'compressorjs';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '@/utils/firebase';

export default function ImageUploader({ onImageUpload, uploading }) {
  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    await onImageUpload(files);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Upload New Images</label>
      <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
        <div className="space-y-1 text-center">
          <div className="flex text-sm text-gray-600 justify-center">
            <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500">
              <span>Upload images</span>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="sr-only"
                disabled={uploading}
              />
            </label>
          </div>
          <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
        </div>
      </div>
      {uploading && (
        <div className="mt-2 flex items-center text-sm text-indigo-600">
          <i className="fas fa-spinner fa-spin mr-2"></i>
          <span>Uploading images...</span>
        </div>
      )}
    </div>
  );
}