import React from "react";
import { Link } from "react-router-dom";

interface PropertyCardProps {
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

const PropertyCard: React.FC<{ property: PropertyCardProps }> = ({
  property,
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden transition-all duration-300 transform border border-neutral-300">
      {/* Property Image */}
      <div
        className="relative h-64 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: property.images?.image_1
            ? `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url("${property.images.image_1}")`
            : `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
        }}
      >
        {/* Tags */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {property.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 text-xs font-semibold rounded-sm text-white bg-blue-950 bg-opacity-80 backdrop-blur-sm"
            >
              {tag.toUpperCase()}
            </span>
          ))}
        </div>

        {/* Price */}
        <div className="absolute bottom-4 left-4">
          <div className="text-white">
            <p className="text-lg font-light mb-1">Starts From</p>
            <p className="text-3xl font-bold">
              {property.startingPrice.currency}
              {property.startingPrice.amount} {property.startingPrice.unit}.
            </p>
          </div>
        </div>
      </div>

      {/* Property Details */}
      <div className="p-6">
        {/* Property Name & Location */}
        <div className="mb-4">
          <div className="flex flex-row justify-between items-center mb-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {property.name}
            </h3>
            <div className="flex gap-3">
              <Link
                to={`/properties/${property.id}`}
                className="flex-1 bg-blue-950 text-white text-center py-2 px-3 rounded-lg font-medium hover:bg-blue-950 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                View Details
              </Link>
              {/* <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-950 transition-all duration-300 font-medium">
            Contact
          </button> */}
            </div>
          </div>
          <p className="text-gray-600 flex items-center">
            <svg
              className="w-4 h-4 mr-2 text-red-500"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                clipRule="evenodd"
              />
            </svg>
            {property.location.area}
          </p>
        </div>

        {/* Property Size */}
        {property.overview?.landArea && (
          <div className="mb-6">
            <p className="text-gray-800">
              <span className="font-semibold">Size: </span>
              <span className="font-bold text-lg">
                {property.overview.landArea}
              </span>
            </p>
            <p className="text-sm text-gray-500">Sq.Ft.</p>
          </div>
        )}

        {/* Additional Info */}
        <div className="space-y-2 mb-1">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Property Type:</span>
            <span className="font-medium text-gray-900">
              {property.overview.propertyType}
            </span>
          </div>

          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Possession:</span>
            <span className="font-medium text-gray-900">
              {property.overview.yearOfPossession}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        {/* <div className="flex gap-3">
          <Link
            to={`/properties/${property.id}`}
            className="flex-1 bg-blue-950 text-white text-center py-3 px-6 rounded-lg font-medium hover:bg-blue-950 transition-all duration-300 shadow-md hover:shadow-lg"
          >
            View Details
          </Link>
          <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-950 transition-all duration-300 font-medium">
            Contact
          </button>
        </div> */}
      </div>
    </div>
  );
};

export default PropertyCard;
