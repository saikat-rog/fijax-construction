import { useParams, useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import type { Property } from "../types/property";
import propertiesData from "../data/properties.json";

const PropertyDetail = () => {
  const { propertyId } = useParams<{ propertyId: string }>();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeGalleryCategory, setActiveGalleryCategory] = useState("All");
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: `I am interested in ${
      propertyId ? propertyId.replace(/-/g, " ") : "this property"
    }. Please provide more details.`,
  });

  useEffect(() => {
    if (propertyId) {
      const foundProperty = (propertiesData as Property[]).find(
        (p) => p.id === propertyId
      );
      if (foundProperty) {
        setProperty(foundProperty);
        setContactForm((prev) => ({
          ...prev,
          message: `I am interested in ${foundProperty.name}. Please provide more details about this property.`,
        }));
      }
    }
    setLoading(false);
  }, [propertyId]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", contactForm);
    alert("Thank you for your interest! We will contact you soon.");
    setContactForm((prev) => ({
      ...prev,
      name: "",
      phone: "",
      email: "",
      message: `I am interested in ${
        property?.name || "this property"
      }. Please provide more details about this property.`,
    }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value,
    });
  };

  const getFilteredImages = () => {
    if (!property?.photoGallery) return [];
    if (activeGalleryCategory === "All") return property.photoGallery.images;
    return property.photoGallery.images.filter(
      (image) => image.category === activeGalleryCategory
    );
  };

  const getPropertyImages = () => {
    if (!property?.images) return [];
    return Object.entries(property.images)
      .filter(([, url]) => url && url !== "#")
      .map(([key, url], index) => ({
        url,
        alt: `${property.name} - Image ${index + 1}`,
        key
      }));
  };

  const propertyImages = getPropertyImages();

  const nextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === propertyImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? propertyImages.length - 1 : prev - 1
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading property details...</div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Property Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The property you're looking for doesn't exist.
          </p>
          <button
            onClick={() => navigate("/properties")}
            className="bg-blue-950 text-white px-6 py-2 rounded-md hover:bg-blue-950 transition duration-300"
          >
            Back to Properties
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-30">
        {/* Breadcrumb */}
        <nav className="mb-6 sm:mb-8">
          <div className="flex items-center space-x-2 text-sm text-gray-500 overflow-x-auto">
            <Link
              to="/"
              className="hover:text-blue-950 transition-colors duration-200 whitespace-nowrap"
            >
              Home
            </Link>
            <span className="text-gray-300">/</span>
            <Link
              to="/properties"
              className="hover:text-blue-950 transition-colors duration-200 whitespace-nowrap"
            >
              Properties
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-800 font-medium truncate">
              {property.name}
            </span>
          </div>
        </nav>

        {/* Header Section */}
        <div className="bg-white rounded-2xl  shadow-gray-200/50 p-6 sm:p-8 mb-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6">
            <div className="mb-6 lg:mb-0 w-full lg:w-auto">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 leading-tight">
                {property.name}
              </h1>
              <div className="flex items-start sm:items-center text-base sm:text-lg text-gray-600 mb-4">
                <svg
                  className="w-5 h-5 mr-2 mt-0.5 sm:mt-0 text-red-500 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="break-words">
                  {property.location.area}, {property.location.city}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {property.tags.map((tag, index) => (
                  <span
                    key={index}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 hover:scale-105 ${
                      tag === "Featured"
                        ? "bg-gradient-to-r from-yellow-100 to-yellow-200 text-yellow-800 border border-yellow-200"
                        : tag === "Under Construction"
                        ? "bg-gradient-to-r from-blue-100 to-blue-200 text-blue-800 border border-blue-200"
                        : tag === "Residential"
                        ? "bg-gradient-to-r from-green-100 to-green-200 text-green-800 border border-green-200"
                        : "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-800 border border-gray-200"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="w-full lg:w-auto lg:text-right">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 sm:p-6 rounded-xl border border-blue-100">
                <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-950 to-indigo-600 bg-clip-text text-transparent mb-2">
                  {property.startingPrice.currency}
                  {property.startingPrice.amount} {property.startingPrice.unit}
                </div>
                <p className="text-gray-600 font-medium mb-2">*Starting Price</p>
                <p className="text-sm text-gray-500 bg-gray-50 px-3 py-1 rounded-full inline-block">
                  RERA: {property.rera.number}
                </p>
              </div>
            </div>
          </div>

          {property.propertyDetails?.description && (
            <div className="bg-gradient-to-r from-gray-50 to-white p-6 rounded-xl border-l-4 border-blue-500">
              <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                {property.propertyDetails.description}
              </p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6 lg:space-y-8">
            {/* Property Images Slider */}
            {property.images && propertyImages.length > 0 && (
              <div className="bg-white rounded-2xl  shadow-gray-200/50 p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-blue-950"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Property Images
                </h2>

                {/* Main Image Display */}
                <div className="relative mb-4">
                  <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
                    <img
                      src={propertyImages[currentImageIndex]?.url}
                      alt={propertyImages[currentImageIndex]?.alt}
                      className="w-full h-full object-cover transition-opacity duration-300"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://via.placeholder.com/800x450/e5e7eb/9ca3af?text=Property+Image";
                      }}
                    />
                    
                    {/* Navigation Arrows */}
                    {propertyImages.length > 1 && (
                      <>
                        <button
                          onClick={prevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all duration-200  hover:shadow-xl group"
                        >
                          <svg className="w-5 h-5 text-gray-700 group-hover:text-blue-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                          </svg>
                        </button>
                        <button
                          onClick={nextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all duration-200  hover:shadow-xl group"
                        >
                          <svg className="w-5 h-5 text-gray-700 group-hover:text-blue-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </>
                    )}

                    {/* Image Counter */}
                    <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {currentImageIndex + 1} / {propertyImages.length}
                    </div>
                  </div>
                </div>

                {/* Thumbnail Navigation */}
                {propertyImages.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" style={{scrollbarWidth: 'none', msOverflowStyle: 'none'}}>
                    {propertyImages.map((image, index) => (
                      <button
                        key={image.key}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden transition-all duration-200 ${
                          currentImageIndex === index
                            ? 'ring-3 ring-blue-500 ring-offset-2 scale-105'
                            : 'hover:ring-2 hover:ring-gray-300 hover:ring-offset-1 opacity-70 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={image.url}
                          alt={`Thumbnail ${index + 1}`}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              "https://via.placeholder.com/80x80/e5e7eb/9ca3af?text=Img";
                          }}
                        />
                      </button>
                    ))}
                  </div>
                )}

                {/* Image Indicators for Mobile */}
                {propertyImages.length > 1 && (
                  <div className="flex justify-center mt-4 gap-1 sm:hidden">
                    {propertyImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all duration-200 ${
                          currentImageIndex === index
                            ? 'bg-blue-500 w-6'
                            : 'bg-gray-300 hover:bg-gray-400'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Property Highlights */}
            <div className="bg-white rounded-2xl  shadow-gray-200/50 p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <svg
                  className="w-6 h-6 mr-3 text-blue-950"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                  />
                </svg>
                Property Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
                {property.propertyHighlights?.totalSaleableArea && (
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-100 hover:shadow-md transition-shadow duration-300">
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      Total Saleable Area
                    </h3>
                    <p className="text-gray-600 font-medium">
                      {property.propertyHighlights.totalSaleableArea}
                    </p>
                  </div>
                )}
                {property.propertyHighlights?.configuration && (
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-5 rounded-xl border border-green-100 hover:shadow-md transition-shadow duration-300">
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      Configuration
                    </h3>
                    <p className="text-gray-600 font-medium">
                      {property.propertyHighlights.configuration}
                    </p>
                  </div>
                )}
                {property.propertyHighlights?.noOfTowers && (
                  <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-5 rounded-xl border border-purple-100 hover:shadow-md transition-shadow duration-300">
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                      Number of Towers
                    </h3>
                    <p className="text-gray-600 font-medium">
                      {property.propertyHighlights.noOfTowers}
                    </p>
                  </div>
                )}
                {property.propertyHighlights?.powerBackup && (
                  <div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-5 rounded-xl border border-yellow-100 hover:shadow-md transition-shadow duration-300">
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                      Power Backup
                    </h3>
                    <p className="text-gray-600 font-medium">
                      {property.propertyHighlights.powerBackup}
                    </p>
                  </div>
                )}
                {property.propertyHighlights?.operationalHours && (
                  <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-5 rounded-xl border border-pink-100 hover:shadow-md transition-shadow duration-300">
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="w-2 h-2 bg-pink-500 rounded-full mr-2"></span>
                      Operational Hours
                    </h3>
                    <p className="text-gray-600 font-medium">
                      {property.propertyHighlights.operationalHours}
                    </p>
                  </div>
                )}
                {property.propertyHighlights?.connectivity && (
                  <div className="bg-gradient-to-br from-teal-50 to-cyan-50 p-5 rounded-xl border border-teal-100 hover:shadow-md transition-shadow duration-300">
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="w-2 h-2 bg-teal-500 rounded-full mr-2"></span>
                      Connectivity
                    </h3>
                    <p className="text-gray-600 font-medium">
                      {property.propertyHighlights.connectivity}
                    </p>
                  </div>
                )}
                {property.propertyHighlights?.landmark && (
                  <div className="bg-gradient-to-br from-red-50 to-pink-50 p-5 rounded-xl border border-red-100 hover:shadow-md transition-shadow duration-300">
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                      Nearby Landmark
                    </h3>
                    <p className="text-gray-600 font-medium">
                      {property.propertyHighlights.landmark}
                    </p>
                  </div>
                )}
                {property.propertyHighlights?.sustainability && (
                  <div className="bg-gradient-to-br from-green-50 to-lime-50 p-5 rounded-xl border border-green-100 hover:shadow-md transition-shadow duration-300">
                    <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      Sustainability
                    </h3>
                    <p className="text-gray-600 font-medium">
                      {property.propertyHighlights.sustainability}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Why This Property */}
            {property.propertyDetails?.why && (
              <div className="bg-white rounded-2xl  shadow-gray-200/50 p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-blue-950"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Why Choose This Property?
                </h2>
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl border-l-4 border-blue-500">
                  <p className="text-gray-700 leading-relaxed text-base sm:text-lg">
                    {property.propertyDetails.why}
                  </p>
                </div>
              </div>
            )}

            {/* Photo Gallery */}
            {property.photoGallery &&
              property.photoGallery.images &&
              property.photoGallery.images.length > 0 && (
                <div className="bg-white rounded-2xl  shadow-gray-200/50 p-6 sm:p-8">
                  <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                    <svg
                      className="w-6 h-6 mr-3 text-blue-950"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                      />
                    </svg>
                    Photo Gallery
                  </h2>

                  {/* Gallery Categories */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {property.photoGallery.categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setActiveGalleryCategory(category)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:scale-105 ${
                          activeGalleryCategory === category
                            ? "bg-gradient-to-r from-blue-950 to-indigo-600 text-white  shadow-blue-500/30"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200"
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>

                  {/* Gallery Images */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                    {getFilteredImages().map((image, index) => (
                      <div
                        key={index}
                        className="group bg-gradient-to-br from-gray-50 to-white rounded-xl p-4 border border-gray-200 hover: transition-all duration-300 hover:scale-105"
                      >
                        <div className="text-center">
                          <div className="w-full aspect-video rounded-lg overflow-hidden mb-3">
                            <img
                              src={image.imageLink}
                              alt={image.title}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          </div>
                          <p className="text-gray-800 text-sm font-semibold mb-1">
                            {image.title}
                          </p>
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              image.category === "Exterior"
                                ? "bg-green-100 text-green-700"
                                : image.category === "Interior"
                                ? "bg-blue-100 text-blue-950"
                                : image.category === "Amenities"
                                ? "bg-purple-100 text-purple-700"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {image.category}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            {/* Video Gallery */}
            {property.videoGallery?.videoLink && (
              <div className="bg-white rounded-2xl  shadow-gray-200/50 p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                  <svg
                    className="w-6 h-6 mr-3 text-blue-950"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m6-8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12z"
                    />
                  </svg>
                  Video Tour
                </h2>
                <div className="relative aspect-video rounded-xl overflow-hidden ">
                  <iframe
                    src={property.videoGallery.videoLink}
                    title={`${property.name} Video Tour`}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Property Overview */}
            <div className="bg-white rounded-2xl  shadow-gray-200/50 p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <svg
                  className="w-6 h-6 mr-3 text-blue-950"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
                Property Overview
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
                <div className="group text-center p-6 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl border border-blue-200 hover: transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                      />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Land Area
                  </h3>
                  <p className="text-blue-950 font-bold text-lg">
                    {property.overview.landArea}
                  </p>
                </div>
                <div className="group text-center p-6 bg-gradient-to-br from-green-50 to-emerald-100 rounded-xl border border-green-200 hover: transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                      />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Property Type
                  </h3>
                  <p className="text-green-600 font-bold text-lg">
                    {property.overview.propertyType}
                  </p>
                </div>
                <div className="group text-center p-6 bg-gradient-to-br from-purple-50 to-violet-100 rounded-xl border border-purple-200 hover: transition-all duration-300 hover:scale-105">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg
                      className="w-6 h-6 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3a1 1 0 011-1h6a1 1 0 011 1v4m4 0V8a1 1 0 00-1-1h-6m-4 0H3a1 1 0 00-1 1v4m4 0v8a1 1 0 001 1h8a1 1 0 001-1v-8m-4 0V8"
                      />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Possession Year
                  </h3>
                  <p className="text-purple-600 font-bold text-lg">
                    {property.overview.yearOfPossession}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl  shadow-gray-200/50 p-6 sm:p-8 sticky top-8">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2">
                  Get More Information
                </h2>
                <p className="text-gray-600 text-sm">
                  Fill out the form and we'll get back to you shortly
                </p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={contactForm.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 bg-gray-50 focus:bg-white"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={contactForm.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 bg-gray-50 focus:bg-white"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 bg-gray-50 focus:bg-white"
                    placeholder="Enter your email address"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={contactForm.message}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 resize-none bg-gray-50 focus:bg-white"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-950 to-indigo-600 text-white py-4 px-6 rounded-xl hover:from-blue-950 hover:to-indigo-700 transition-all duration-300 font-semibold text-lg  shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transform hover:scale-105 active:scale-95"
                >
                  <span className="flex items-center justify-center">
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      />
                    </svg>
                    Send Inquiry
                  </span>
                </button>
              </form>

              {/* Quick Contact */}
              <div className="mt-8 pt-6 border-t-2 border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                  <svg
                    className="w-5 h-5 mr-2 text-blue-950"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  Quick Contact
                </h3>
                <div className="space-y-3">
                  <a
                    href="tel:+91-9339030300"
                    className="flex items-center p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl text-gray-700 hover:text-green-700 transition-all duration-300 group hover:shadow-md border border-green-100"
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Call Now</p>
                      <p className="text-sm text-gray-600">+91-93390 30300</p>
                    </div>
                  </a>
                  <a
                    href="mailto:asifsk2014@gmail.com"
                    className="flex items-center p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl text-gray-700 hover:text-blue-950 transition-all duration-300 group hover:shadow-md border border-blue-100"
                  >
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mr-3 group-hover:scale-110 transition-transform duration-300">
                      <svg
                        className="w-5 h-5 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-semibold">Email Us</p>
                      <p className="text-sm text-gray-600">
                        asifsk2014@gmail.com
                      </p>
                    </div>
                  </a>
                </div>
              </div>

              {/* Documents */}
              {property.propertyDetails?.documents &&
                property.propertyDetails.documents.length > 0 && (
                  <div className="mt-8 pt-6 border-t-2 border-gray-100">
                    <h3 className="font-semibold text-gray-800 mb-4 flex items-center">
                      <svg
                        className="w-5 h-5 mr-2 text-blue-950"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      Download Documents
                    </h3>
                    <div className="space-y-3">
                      {property.propertyDetails.documents.map((doc, index) => (
                        <button
                          key={index}
                          onClick={() =>
                            doc.downloadLink !== "#"
                              ? window.open(doc.downloadLink)
                              : alert("Document not available yet")
                          }
                          className="w-full text-left px-4 py-4 bg-gradient-to-r from-gray-50 to-white hover:from-blue-50 hover:to-indigo-50 rounded-xl transition-all duration-300 text-sm font-semibold text-gray-700 hover:text-blue-950 flex items-center group border border-gray-200 hover:border-blue-200 hover:shadow-md"
                        >
                          <div className="w-10 h-10 bg-gradient-to-r from-gray-400 to-gray-500 group-hover:from-blue-500 group-hover:to-indigo-500 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-all duration-300">
                            <svg
                              className="w-5 h-5 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <p className="font-semibold">{doc.name}</p>
                            <p className="text-xs text-gray-500 group-hover:text-blue-500">
                              Click to view document
                            </p>
                          </div>
                          <svg
                            className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transform group-hover:translate-x-1 transition-all duration-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PropertyDetail;
