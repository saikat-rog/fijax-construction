import React from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from './PropertyCard';
import propertyData from '../data/properties.json';

interface PropertyCardData {
  id: string;
  name: string;
  images: {
    image_1: string;
    image_2?: string;
    image_3?: string;
    image_4?: string;
    image_5?: string;
    image_6?: string;
    image_7?: string;
  };
  startingPrice: {
    amount: number;
    unit: string;
    currency: string;
  };
  location: {
    area: string;
    city: string;
  };
  tags: string[];
  overview: {
    landArea: string;
    yearOfPossession: number;
    propertyType: string;
  };
  propertyHighlights?: {
    totalSaleableArea?: string;
    configuration?: string;
    noOfTowers?: number;
    powerBackup?: string;
    operationalHours?: string;
    sustainability?: string;
    ecoSystem?: string;
    connectivity?: string;
    landmark?: string;
  };
}

const PropertyCards: React.FC = () => {
  // Get first 6 properties for home page display
  const featuredProperties = propertyData.slice(0, 6);

  return (
    <section className="mt-30 sm:mt-0 py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Featured Properties
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our premium collection of residential and commercial properties 
            designed with modern amenities and exceptional craftsmanship.
          </p>
        </div>

        {/* Property Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property as PropertyCardData} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            to="/properties"
            className="inline-block bg-blue-950 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-950 transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PropertyCards;