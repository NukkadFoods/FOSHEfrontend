import React from 'react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 'hse-consultancy',
      icon: 'fas fa-clipboard-check',
      title: 'HSE Consultancy',
      description: 'Comprehensive health, safety, and environmental consulting services to ensure compliance and excellence.',
      features: ['Safety Audits', 'Gap Assessments', 'Legal Compliance', 'Risk Management'],
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600',
      borderColor: 'border-blue-200'
    },
    {
      id: 'training-workshops',
      icon: 'fas fa-chalkboard-teacher',
      title: 'Training & Workshops',
      description: 'Interactive programs designed to build safety awareness and skills across your organization.',
      features: ['Behavioral Safety', 'Fire Safety', 'Emergency Response', 'Safety Leadership'],
      bgColor: 'bg-green-100',
      textColor: 'text-green-600',
      borderColor: 'border-green-200'
    },
    {
      id: 'webinars-speaking',
      icon: 'fas fa-video',
      title: 'Webinars & Speaking',
      description: 'Engaging sessions on safety leadership, culture change, and emerging industry trends.',
      features: ['Safety Leadership', 'Culture Transformation', 'Industry Insights', 'Best Practices'],
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600',
      borderColor: 'border-purple-200'
    },
    {
      id: 'sustainability-esg',
      icon: 'fas fa-seedling',
      title: 'Sustainability & ESG',
      description: 'Strategic guidance to integrate environmental, social, and governance principles.',
      features: ['ESG Strategy', 'Sustainability Reporting', 'Carbon Footprint', 'Green Initiatives'],
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-600',
      borderColor: 'border-yellow-200'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Comprehensive solutions designed to transform your workplace safety culture
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div key={service.id} className={`border-2 ${service.borderColor} rounded-lg p-8 hover:shadow-lg transition-shadow duration-300`}>
                <div className={`flex items-center justify-center h-16 w-16 rounded-md ${service.bgColor} ${service.textColor} mb-6`}>
                  <i className={`${service.icon} text-2xl`}></i>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-700 mb-6">{service.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Services Include:</h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center">
                        <i className="fas fa-check text-green-500 mr-2"></i>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex space-x-4">
                  <Link 
                    to={`/services/${service.id}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition duration-300"
                  >
                    Learn More
                  </Link>
                  <Link 
                    to="/contact"
                    className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-md font-medium transition duration-300"
                  >
                    Get Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose FOSHE */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose FOSHE?</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We deliver measurable results that transform workplace safety culture
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-chart-line text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Proven Results</h3>
              <p className="text-gray-700">Average 60% reduction in workplace incidents across client organizations.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-2xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Team</h3>
              <p className="text-gray-700">Certified safety professionals with diverse industry experience.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-cog text-2xl text-yellow-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Customized Solutions</h3>
              <p className="text-gray-700">Tailored approaches that fit your organization's unique needs and culture.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Safety Culture?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss how FOSHE can help your organization achieve safety excellence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/contact"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition duration-300"
            >
              Get Free Consultation
            </Link>
            <Link 
              to="/case-studies"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold transition duration-300"
            >
              View Case Studies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
