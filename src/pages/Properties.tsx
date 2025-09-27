import { Link, useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';
import type { Property } from '../types/property';
import propertiesData from '../data/properties.json';

const Properties = () => {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedCity, setSelectedCity] = useState<string>('All');
  const [selectedBHK, setSelectedBHK] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Apply URL parameters when component loads
  useEffect(() => {
    const props = propertiesData as Property[];
    setProperties(props);
    setFilteredProperties(props);

    // Apply filters from URL parameters
    const urlSearch = searchParams.get('search');
    const urlStatus = searchParams.get('status');
    const urlType = searchParams.get('type');
    const urlCity = searchParams.get('city');

    if (urlSearch) setSearchTerm(urlSearch);
    if (urlStatus) setSelectedStatus(urlStatus);
    if (urlType) setSelectedType(urlType);
    if (urlCity) setSelectedCity(urlCity);
  }, [searchParams]);

  useEffect(() => {
    let filtered = properties;
    
    // Filter by status/tags
    if (selectedStatus !== 'All') {
      filtered = filtered.filter(property => 
        property.tags.includes(selectedStatus)
      );
    }
    
    // Filter by property type
    if (selectedType !== 'All') {
      filtered = filtered.filter(property => 
        property.overview.propertyType === selectedType
      );
    }
    
    // Filter by city
    if (selectedCity !== 'All') {
      filtered = filtered.filter(property => 
        property.location.city === selectedCity
      );
    }
    
    // Filter by BHK
    if (selectedBHK !== 'All') {
      filtered = filtered.filter(property => 
        property.propertyHighlights?.configuration?.includes(selectedBHK)
      );
    }
    
    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(property =>
        property.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.city.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    setFilteredProperties(filtered);
  }, [selectedStatus, selectedType, selectedCity, selectedBHK, searchTerm, properties, searchParams]);

  const getAvailableStatus = () => {
    const allTags = properties.flatMap(p => p.tags);
    return [...new Set(allTags)];
  };

  const getAvailableCities = () => {
    const cities = properties.map(p => p.location.city);
    return [...new Set(cities)];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto pt-15">

        {/* Search and Filters */}
        <div className="bg-blue-950 p-4 my-8 text-white hidden sm:block z-90">
          <div className="flex flex-col lg:flex-row gap-3 lg:gap-4 px-10 sm:px-50">
            {/* Search Input */}
            <div className="flex-1">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Enter Keyword..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-white text-gray-900 placeholder-gray-500 rounded-sm border-0 focus:outline-none focus:ring-1 focus:ring-blue-950 text-base"
                />
              </div>
            </div>

            {/* Status Filter */}
            <div className="lg:w-44">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-4 py-3.5 bg-white text-gray-900 rounded-sm border-0 focus:outline-none focus:ring-1 focus:ring-blue-950 text-base appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: 'right 12px center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '16px'
                }}
              >
                <option value="All">Status</option>
                {getAvailableStatus().map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            {/* Property Type Filter */}
            <div className="lg:w-44">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-4 py-3.5 bg-white text-gray-900 rounded-sm border-0 focus:outline-none focus:ring-1 focus:ring-blue-950 text-base appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: 'right 12px center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '16px'
                }}
              >
                <option value="All">Type</option>
                {[...new Set(properties.map(p => p.overview.propertyType))].map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {/* City Filter */}
            <div className="lg:w-44">
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full px-4 py-3.5 bg-white text-gray-900 rounded-sm border-0 focus:outline-none focus:ring-1 focus:ring-blue-950 text-base appearance-none cursor-pointer"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: 'right 12px center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '16px'
                }}
              >
                <option value="All">City</option>
                {getAvailableCities().map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Button */}
            {/* <button className="lg:w-auto px-8 py-3.5 bg-cyan-500 hover:bg-cyan-500 text-white rounded-lg transition-colors duration-200 font-semibold text-base">
              Search
            </button> */}
          </div>
          
          {/* Results Count */}
          {/* <div className="mt-6 pt-4 border-t border-white/20">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <p className="text-white text-sm">
                <span className="font-medium">{filteredProperties.length}</span> of <span className="font-medium">{properties.length}</span> properties
                {searchTerm && (
                  <span className="ml-1">
                    matching "<span className="font-medium text-cyan-300">{searchTerm}</span>"
                  </span>
                )}
                {selectedFilter !== 'All' && (
                  <span className="ml-1">
                    with status "<span className="font-medium text-cyan-300">{selectedFilter}</span>"
                  </span>
                )}
                {selectedCity !== 'All' && (
                  <span className="ml-1">
                    in "<span className="font-medium text-cyan-300">{selectedCity}</span>"
                  </span>
                )}
              </p>
              
              {(searchTerm || selectedFilter !== 'All' || selectedCity !== 'All') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedFilter('All');
                    setSelectedCity('All');
                  }}
                  className="text-sm text-white hover:text-cyan-300 font-medium transition-colors duration-200 underline underline-offset-2"
                >
                  Clear all filters
                </button>
              )}
            </div>
          </div> */}
        </div>

        {/* Quick Stats */}
        {selectedStatus === 'All' && selectedType === 'All' && selectedCity === 'All' && selectedBHK === 'All' && !searchTerm && properties.length > 0 && (
          <div className="mt-5 bg-white rounded-lg p-4 sm:p-8 mx-4 sm:mx-0">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6 text-center">Property Overview</h2>
            <div className="grid grid-cols-4 gap-2 sm:gap-6">
              <div className="text-center">
                <div className="text-lg sm:text-3xl font-bold text-blue-950 mb-1 sm:mb-2">
                  {properties.length}
                </div>
                <div className="text-xs sm:text-base text-gray-600 font-medium">Total</div>
              </div>
              
              <div className="text-center">
                <div className="text-lg sm:text-3xl font-bold text-green-600 mb-1 sm:mb-2">
                  {properties.filter(p => p.tags.includes('Featured')).length}
                </div>
                <div className="text-xs sm:text-base text-gray-600 font-medium">Featured</div>
              </div>
              
              <div className="text-center">
                <div className="text-lg sm:text-3xl font-bold text-orange-600 mb-1 sm:mb-2">
                  {properties.filter(p => p.tags.includes('Under Construction')).length}
                </div>
                <div className="text-xs sm:text-base text-gray-600 font-medium">Building</div>
              </div>
              
              <div className="text-center">
                <div className="text-lg sm:text-3xl font-bold text-purple-600 mb-1 sm:mb-2">
                  {[...new Set(properties.map(p => p.location.area))].length}
                </div>
                <div className="text-xs sm:text-base text-gray-600 font-medium">Areas</div>
              </div>
            </div>
          </div>
        )}

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-10 sm:pb-20 mx-5 sm:mx-20">
            {filteredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-3">No Properties Found</h3>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              We couldn't find any properties matching your search criteria. 
              Try adjusting your search terms or filters.
            </p>
            <div className="space-x-4">
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedStatus('All');
                  setSelectedType('All');
                  setSelectedCity('All');
                  setSelectedBHK('All');
                }}
                className="bg-blue-950 text-white px-6 py-3 rounded-lg hover:bg-blue-950 transition duration-300 font-medium"
              >
                Show All Properties
              </button>
              <Link
                to="/"
                className="inline-block bg-gray-100 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-200 transition duration-300 font-medium"
              >
                Back to Home
              </Link>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Properties;