import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import propertiesData from "../data/properties.json";
import type { Property } from "../types/property";
import SplitText from "../../@/components/SplitText";

interface HeroProps {
  title?: string;
  description?: string;
  primaryButtonText?: string;
  primaryButtonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
}

const Hero: React.FC<HeroProps> = ({
  title = "Building Dreams Into Reality",
  description = "Creating exceptional spaces with quality craftsmanship, innovative design, and unwavering commitment to excellence. Your trusted partner for all construction needs.",
}) => {
  const navigate = useNavigate();
  const [properties] = useState<Property[]>(propertiesData as Property[]);
  const [searchFilters, setSearchFilters] = useState({
    searchTerm: "",
    status: "",
    type: "",
    city: "",
  });

  // Helper functions to get available options from actual data
  const getAvailableStatus = () => {
    const allTags = properties.flatMap((p) => p.tags);
    return [...new Set(allTags)];
  };

  const getAvailableTypes = () => {
    const types = properties.map((p) => p.overview.propertyType);
    return [...new Set(types)];
  };

  const getAvailableCities = () => {
    const cities = properties.map((p) => p.location.city);
    return [...new Set(cities)];
  };

  const handleFilterChange = (key: string, value: string) => {
    setSearchFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleSearch = () => {
    // Navigate to properties page with filters as query parameters
    const params = new URLSearchParams();
    if (searchFilters.searchTerm)
      params.set("search", searchFilters.searchTerm);
    if (searchFilters.status) params.set("status", searchFilters.status);
    if (searchFilters.type) params.set("type", searchFilters.type);
    if (searchFilters.city) params.set("city", searchFilters.city);
    navigate(`/properties${params.toString() ? "?" + params.toString() : ""}`);
  };

  return (
    <section
      className="relative h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url("https://www.airportskycity.com/assets/img/portfolio/portfolio-1.webp")`,
      }}
    >
      {/* Hero Text Container - Centered */}
      <div className="absolute top-3/4 sm:top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center text-white w-full px-4">

        {/* <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          {title}
        </h1> */}

        <SplitText
          text={title}
          className="text-3xl sm:text-6xl font-semibold text-center pb-2"
          delay={20}
          duration={0.6}
          ease="power3.out"
          splitType="chars"
          from={{ opacity: 0, y: 40 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.1}
          rootMargin="-100px"
          textAlign="center"
        />

        {description && (
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto">
            {description}
          </p>
        )}

        {/* Search Filter Box */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            {/* Labels Row */}
            <div className="flex flex-col lg:flex-row gap-3 lg:gap-4 mb-3">
              <div className="flex-1">
                <label htmlFor="search-input" className="block text-xs font-semibold text-gray-700 tracking-wider uppercase text-left">
                  LOOKING FOR
                </label>
              </div>
              <div className="lg:w-44">
                <label htmlFor="status-filter" className="block text-xs font-semibold text-gray-700 tracking-wider uppercase text-left">
                  STATUS
                </label>
              </div>
              <div className="lg:w-44">
                <label htmlFor="type-filter" className="block text-xs font-semibold text-gray-700 tracking-wider uppercase text-left">
                  PROPERTY TYPE
                </label>
              </div>
              <div className="lg:w-44">
                <label htmlFor="city-filter" className="block text-xs font-semibold text-gray-700 tracking-wider uppercase text-left">
                  LOCATION
                </label>
              </div>
              <div className="lg:w-40">
                {/* Empty space for search button alignment */}
              </div>
            </div>
            
            <div className="flex flex-col lg:flex-row gap-3 lg:gap-4">
              {/* Search Input */}
              <div className="flex-1 border-2 border-neutral-300 rounded-md">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <svg
                      className="h-5 w-5 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <input
                    id="search-input"
                    type="text"
                    placeholder="Search by name, location, or keyword"
                    value={searchFilters.searchTerm}
                    onChange={(e) =>
                      handleFilterChange("searchTerm", e.target.value)
                    }
                    className="w-full pl-11 pr-4 py-3.5 bg-white text-gray-900 placeholder-gray-500 rounded-sm border-0 focus:outline-none focus:ring-1 focus:ring-blue-950 text-base"
                  />
                </div>
              </div>

              {/* Status Filter */}
              <div className="lg:w-44 border-2 border-neutral-300 rounded-md">
                <select
                  id="status-filter"
                  value={searchFilters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                  className="w-full px-4 py-3.5 bg-white text-gray-900 rounded-sm border-0 focus:outline-none focus:ring-1 focus:ring-blue-950 text-base appearance-none cursor-pointer"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: "right 12px center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "16px",
                  }}
                >
                  <option value="">Status</option>
                  {getAvailableStatus().map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {/* Property Type Filter */}
              <div className="lg:w-44 border-2 border-neutral-300 rounded-md">
                <select
                  id="type-filter"
                  value={searchFilters.type}
                  onChange={(e) => handleFilterChange("type", e.target.value)}
                  className="w-full px-4 py-3.5 bg-white text-gray-900 rounded-sm border-0 focus:outline-none focus:ring-1 focus:ring-blue-950 text-base appearance-none cursor-pointer"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: "right 12px center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "16px",
                  }}
                >
                  <option value="">Type</option>
                  {getAvailableTypes().map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* City Filter */}
              <div className="lg:w-44 border-2 border-neutral-300 rounded-md">
                <select
                  id="city-filter"
                  value={searchFilters.city}
                  onChange={(e) => handleFilterChange("city", e.target.value)}
                  className="w-full px-4 py-3.5 bg-white text-gray-900 rounded-sm border-0 focus:outline-none focus:ring-1 focus:ring-blue-950 text-base appearance-none cursor-pointer"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                    backgroundPosition: "right 12px center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "16px",
                  }}
                >
                  <option value="">City</option>
                  {getAvailableCities().map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search Button */}
              <button
                onClick={handleSearch}
                className="lg:w-40 px-8 py-3.5 bg-blue-950 hover:bg-blue-800 text-white rounded-sm transition-colors duration-200 font-semibold text-base"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
