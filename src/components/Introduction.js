import React from 'react';

const Introduction = () => {
  return (
    <section className="py-16 bg-white">
      <div className="absolute left-0 right-0 h-16 -mt-16 bg-gradient-to-b from-blue-900/5 to-transparent"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Who We Are</h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            FOSHE is dedicated to creating safer, healthier, and more sustainable workplaces through innovative solutions and expert guidance.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600 mb-4">
              <i className="fas fa-shield-alt text-xl"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Safety First</h3>
            <p className="text-gray-600">Proactive approaches to minimize workplace hazards and risks.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 text-green-600 mb-4">
              <i className="fas fa-heartbeat text-xl"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Health Focused</h3>
            <p className="text-gray-600">Promoting employee wellbeing and occupational health.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-100 text-yellow-600 mb-4">
              <i className="fas fa-leaf text-xl"></i>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Environmentally Conscious</h3>
            <p className="text-gray-600">Sustainable practices that protect our planet.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
