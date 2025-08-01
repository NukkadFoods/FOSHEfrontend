import React, { useState } from 'react';

const FreeResource = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Email submitted:', email);
    setEmail('');
  };

  return (
    <section className="py-16 bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex items-center justify-between">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h2 className="text-3xl font-extrabold mb-4">Free HSE Audit Checklist</h2>
            <p className="text-xl mb-6">Download our comprehensive checklist to assess your organization's health, safety, and environmental compliance.</p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
              <input 
                type="email" 
                placeholder="Your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-4 py-3 rounded-md text-gray-900 flex-grow"
                required
              />
              <button type="submit" className="bg-white hover:bg-gray-100 text-blue-600 px-6 py-3 rounded-md text-lg font-medium transition duration-300">
                Download Now
              </button>
            </form>
          </div>
          <div className="md:w-2/5 flex justify-center">
            <div className="bg-white text-blue-600 p-6 rounded-lg shadow-xl w-full max-w-xs">
              <div className="text-center mb-4">
                <i className="fas fa-file-alt text-5xl mb-4"></i>
                <h3 className="text-xl font-bold">HSE Audit Checklist</h3>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                  <span>Comprehensive evaluation</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                  <span>Regulatory compliance</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                  <span>Risk assessment</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-green-500 mt-1 mr-2"></i>
                  <span>Actionable insights</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FreeResource;
