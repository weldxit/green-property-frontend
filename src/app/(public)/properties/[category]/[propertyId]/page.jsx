// app/properties/page.js

import { Suspense } from 'react';
import PropertyDetailPage from '@/components/property/PropertyDetails';

// A simple loading component to show as a fallback
function LoadingSpinner() {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <PropertyDetailPage />
    </Suspense>
  );
}