"use client";
import React, { useState } from "react";
import "mapbox-gl/dist/mapbox-gl.css";
// import Map, { Marker, Popup } from "react-map-gl";
import { Home, Building2, Warehouse } from "lucide-react";

const MAPBOX_TOKEN = "pk.eyJ1Ijoic3ViaGEtZ3JlZW4tOSIsImEiOiJjbWVlNXZlNncwNzlkMm5zOXFxamlyamJjIn0.IrDpR_XltT"; // Replace with your Mapbox token

const properties = [
  {
    id: 1,
    title: "Luxury 3BHK Apartment",
    type: "residential",
    lat: 20.2961,
    lng: 85.8245,
    price: "₹75 Lac",
  },
  {
    id: 2,
    title: "Commercial Plot",
    type: "commercial",
    lat: 20.3101,
    lng: 85.8365,
    price: "₹1.2 Cr",
  },
  {
    id: 3,
    title: "Warehouse Space",
    type: "industrial",
    lat: 20.3021,
    lng: 85.8282,
    price: "₹55 Lac",
  },
];

const MapPreview = () => {
  const [selected, setSelected] = useState(null);

  const getIcon = (type) => {
    switch (type) {
      case "residential":
        return <Home className="text-blue-600" size={28} />;
      case "commercial":
        return <Building2 className="text-green-600" size={28} />;
      case "industrial":
        return <Warehouse className="text-orange-600" size={28} />;
      default:
        return <Home size={28} />;
    }
  };

  return (
    <section className="w-full py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
          Explore Properties on the Map
        </h2>
        <p className="text-center text-gray-600 mb-10">
          Interact with the map to discover properties near your desired location.
        </p>

        <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
          <Map
            initialViewState={{
              longitude: 85.8245,
              latitude: 20.2961,
              zoom: 12,
            }}
            style={{ width: "100%", height: "500px" }}
            mapStyle="mapbox://styles/mapbox/streets-v11"
            mapboxAccessToken={MAPBOX_TOKEN}
          >
            {properties.map((property) => (
              <Marker
                key={property.id}
                longitude={property.lng}
                latitude={property.lat}
                anchor="bottom"
                onClick={() => setSelected(property)}
              >
                {getIcon(property.type)}
              </Marker>
            ))}

            {selected && (
              <Popup
                longitude={selected.lng}
                latitude={selected.lat}
                onClose={() => setSelected(null)}
                closeOnClick={false}
                className="rounded-lg shadow-md"
              >
                <div className="p-2">
                  <h3 className="font-bold text-lg">{selected.title}</h3>
                  <p className="text-gray-700">{selected.price}</p>
                </div>
              </Popup>
            )}
          </Map>
        </div>
      </div>
    </section>
  );
};

export default MapPreview;
