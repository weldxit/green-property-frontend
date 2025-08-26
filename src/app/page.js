import React from "react";
import Hero from "@/components/ui/Hero";
import QuickPropertyCategories from "@/components/ui/QuickPropertyCategories";
import FeaturedProperties from "@/components/ui/FeaturedProperties";
import SmartFilters from "@/components/ui/SmartFilters";
import WhyChooseUs from "@/components/ui/WhyChooseUs";
import PropertyCategories from "@/components/ui/PropertyCategories";
import FeaturedListings from "@/components/ui/FeaturedListing";
import dynamic from "next/dynamic";
import MapWrapper from "@/components/ui/MapWrapper";

function page() {
  return (
    <main>
      <div className="flex flex-col">
       <div className="order-2 md:order-1">
         <Hero />
       </div>
       <div className="order-1 md:order-2">
        <FeaturedListings />
       </div>
      </div>

      <QuickPropertyCategories />
      {/* <SmartFilters /> */}
      <WhyChooseUs />
      <PropertyCategories />
    </main>
  );
}

export default page;
