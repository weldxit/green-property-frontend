// src/components/ui/MapWrapper.jsx
"use client";

import dynamic from 'next/dynamic';

const DynamicMap = dynamic(
  () => import('./InteractiveMapView'),
  { ssr: false }
);

export default function MapWrapper() {
  return <DynamicMap />;
}