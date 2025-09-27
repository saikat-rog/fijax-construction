import React from 'react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
            About Fijax Construction
          </h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Our Story
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded with a vision to transform the construction industry, Fijax Construction 
              has been serving communities for over a decade. We started as a small family 
              business and have grown into a trusted name in construction services.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Our commitment to quality, safety, and customer satisfaction has made us the 
              preferred choice for residential and commercial construction projects.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-800 mb-2">Quality</h3>
                <p className="text-gray-600 text-sm">
                  We never compromise on the quality of materials and workmanship
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-800 mb-2">Reliability</h3>
                <p className="text-gray-600 text-sm">
                  We deliver projects on time and within budget
                </p>
              </div>
              <div className="text-center">
                <h3 className="text-lg font-medium text-gray-800 mb-2">Excellence</h3>
                <p className="text-gray-600 text-sm">
                  We strive for excellence in every project we undertake
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default About;