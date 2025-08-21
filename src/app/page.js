import React from 'react'
import Hero from '@/components/ui/Hero'
import QuickPropertyCategories from '@/components/ui/QuickPropertyCategories'
import FeaturedProperties from '@/components/ui/FeaturedProperties'
import SmartFilters from '@/components/ui/SmartFilters'
import WhyChooseUs from '@/components/ui/WhyChooseUs'
import PropertyCategories from '@/components/ui/PropertyCategories'
import FeaturedListings from '@/components/ui/FeaturedListing'
import dynamic from 'next/dynamic';
import MapWrapper from '@/components/ui/MapWrapper'



function page() {
  return (
   <main>
    <Hero />
    <QuickPropertyCategories />
    <FeaturedListings />
    <SmartFilters />
    <WhyChooseUs />
    <PropertyCategories />
    
    {/* <MapWrapper /> */}
   </main>
  )
}

export default page