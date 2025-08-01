import React from 'react';

const Services = () => {
  const services = [
    {
      icon: 'fas fa-clipboard-check',
      title: 'HSE Consultancy',
      description: 'Expert guidance to ensure compliance and best practices in health, safety, and environment.',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    {
      icon: 'fas fa-chalkboard-teacher',
      title: 'Training & Workshops',
      description: 'Interactive programs to build safety awareness and skills across your organization.',
      bgColor: 'bg-green-100',
      textColor: 'text-green-600'
    },
    {
      icon: 'fas fa-video',
      title: 'Webinars & Speaking',
      description: 'Engaging sessions on safety leadership, culture change, and emerging trends.',
      bgColor: 'bg-purple-100',
      textColor: 'text-purple-600'
    },
    {
      icon: 'fas fa-seedling',
      title: 'Sustainability Services',
      description: 'Strategies to integrate ESG principles and sustainable practices into your operations.',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-600'
    }
  ];

  return (
    <section id="services" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Our Services</h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            Comprehensive solutions tailored to your organization's needs.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="service-card bg-white rounded-lg shadow-md overflow-hidden transition duration-300">
              <div className="p-6">
                <div className={`flex items-center justify-center h-12 w-12 rounded-md ${service.bgColor} ${service.textColor} mb-4`}>
                  <i className={`${service.icon} text-xl`}></i>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <a href="#" className="text-blue-600 font-medium inline-flex items-center">
                  Learn more <i className="fas fa-arrow-right ml-2"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
