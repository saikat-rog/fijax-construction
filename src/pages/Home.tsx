import React from "react";
import Hero from "../components/Hero";
import PropertyCards from "../components/PropertyCards";
import { Link } from "react-router-dom";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        title="Building Dreams Into Reality"
        description="Creating exceptional spaces with quality craftsmanship, innovative design, and unwavering commitment to excellence. Your trusted partner for all construction needs."
        primaryButtonText="View Our Projects"
        primaryButtonLink="/properties"
        secondaryButtonText="Get Quote"
        secondaryButtonLink="/contact"
      />

      {/* Featured Properties Section */}
      <PropertyCards />

      <div className="flex flex-col items-center m-10">
        <h1 className="text-3xl sm:text-5xl text-center py-2 max-w-3xl">
          We're one of the leading Real Estate brands in Eastern India.
        </h1>
        <p className="text-lg sm:text-xl text-center my-10 max-w-2xl">
          Fijax Construction is one of the leading real estate companies of
          eastern India with its presence in Kolkata, Asansol and Burdwan in
          Eastern India & Chennai in the South. Srijan was initially a real
          estate marketing company (NK Realtors) that evolved into real estate
          development in 2003. The company leveraged its rich insight into
          consumer preferences with customized property development.
        </p>
        {/* View All Button */}
        <div className="text-center">
          <Link
            to="/properties"
            className="inline-block bg-blue-950 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-950 transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            View Our Projects
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
