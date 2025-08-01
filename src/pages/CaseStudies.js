import React from 'react';

const CaseStudies = () => {
  const caseStudies = [
    {
      id: 1,
      title: 'Manufacturing Giant Reduces Incidents by 65%',
      industry: 'Manufacturing',
      client: 'Fortune 500 Automotive Manufacturer',
      challenge: 'High incident rates and poor safety culture across multiple facilities',
      solution: 'Comprehensive behavioral safety program with leadership engagement',
      results: [
        '65% reduction in recordable incidents',
        '40% increase in near-miss reporting',
        '85% employee engagement in safety initiatives',
        'ROI of 4:1 within 18 months'
      ],
      testimonial: {
        quote: "FOSHE transformed our safety culture from compliance-driven to engagement-driven. The results speak for themselves.",
        author: "Sarah Johnson",
        position: "Safety Director"
      },
      image: 'https://images.unsplash.com/photo-1581093196278-c3a79eacad06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      duration: '12 months',
      size: '5,000+ employees'
    },
    {
      id: 2,
      title: 'Construction Company Achieves Zero Lost-Time Incidents',
      industry: 'Construction',
      client: 'Regional Construction Firm',
      challenge: 'Frequent lost-time incidents and high insurance premiums',
      solution: 'Integrated HSE management system with real-time monitoring',
      results: [
        'Zero lost-time incidents for 18 months',
        '30% reduction in insurance premiums',
        '50% improvement in safety training completion',
        'Enhanced client confidence and new contracts'
      ],
      testimonial: {
        quote: "The practical approach FOSHE brought to our sites made safety a competitive advantage for us.",
        author: "Michael Chen",
        position: "Operations Manager"
      },
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      duration: '8 months',
      size: '500+ employees'
    },
    {
      id: 3,
      title: 'Healthcare Network Enhances Pandemic Safety',
      industry: 'Healthcare',
      client: 'Multi-Site Healthcare Network',
      challenge: 'Adapting safety protocols for pandemic challenges',
      solution: 'Custom safety protocols and comprehensive staff training',
      results: [
        '90% reduction in workplace COVID transmission',
        'Improved staff confidence and retention',
        'Enhanced patient trust and satisfaction',
        'Streamlined emergency response procedures'
      ],
      testimonial: {
        quote: "FOSHE's expertise was invaluable during the most challenging period in healthcare history.",
        author: "Dr. Emma Rodriguez",
        position: "Chief Medical Officer"
      },
      image: 'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      duration: '6 months',
      size: '2,000+ employees'
    },
    {
      id: 4,
      title: 'Tech Company Integrates ESG with Safety Excellence',
      industry: 'Technology',
      client: 'Growing Tech Startup',
      challenge: 'Building safety culture while scaling rapidly and meeting ESG goals',
      solution: 'Integrated safety and sustainability program with digital tools',
      results: [
        'Achieved ISO 45001 certification',
        '45% reduction in carbon footprint',
        'Improved employee wellbeing scores',
        'Enhanced investor confidence'
      ],
      testimonial: {
        quote: "FOSHE helped us prove that safety and sustainability go hand in hand with business growth.",
        author: "Alex Thompson",
        position: "Chief Operations Officer"
      },
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      duration: '10 months',
      size: '300+ employees'
    }
  ];

  const industries = [
    { name: 'Manufacturing', count: 12, icon: 'fas fa-industry' },
    { name: 'Construction', count: 8, icon: 'fas fa-hard-hat' },
    { name: 'Healthcare', count: 6, icon: 'fas fa-hospital' },
    { name: 'Technology', count: 4, icon: 'fas fa-laptop-code' },
    { name: 'Energy', count: 5, icon: 'fas fa-bolt' },
    { name: 'Transportation', count: 3, icon: 'fas fa-truck' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Client Success Stories</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Real results from organizations that partnered with FOSHE to transform their safety culture
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-700">Successful Projects</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">60%</div>
              <div className="text-gray-700">Average Incident Reduction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">25K+</div>
              <div className="text-gray-700">Employees Trained</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">4:1</div>
              <div className="text-gray-700">Average ROI</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Case Studies</h2>
            <p className="text-xl text-gray-600">
              Discover how we've helped organizations achieve measurable safety improvements
            </p>
          </div>

          <div className="space-y-16">
            {caseStudies.map((study, index) => (
              <div key={study.id} className={`lg:grid lg:grid-cols-2 lg:gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-row-dense' : ''}`}>
                <div className={`mb-8 lg:mb-0 ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                  <img 
                    src={study.image} 
                    alt={study.title} 
                    className="w-full h-64 lg:h-80 object-cover rounded-lg shadow-lg"
                  />
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="flex items-center mb-4">
                    <span className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full mr-3">
                      {study.industry}
                    </span>
                    <span className="text-gray-600">{study.duration} • {study.size}</span>
                  </div>
                  
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">{study.title}</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">The Challenge</h4>
                      <p className="text-gray-700">{study.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Our Solution</h4>
                      <p className="text-gray-700">{study.solution}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Results Achieved</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {study.results.map((result, idx) => (
                          <li key={idx} className="flex items-start">
                            <i className="fas fa-check text-green-500 mt-1 mr-2 flex-shrink-0"></i>
                            <span className="text-gray-700">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-lg">
                    <blockquote className="text-gray-700 italic mb-3">
                      "{study.testimonial.quote}"
                    </blockquote>
                    <div className="flex items-center">
                      <div>
                        <div className="font-semibold text-gray-900">{study.testimonial.author}</div>
                        <div className="text-gray-600 text-sm">{study.testimonial.position}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
            <p className="text-xl text-gray-600">
              Proven success across diverse sectors
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="bg-white p-6 rounded-lg text-center shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className={`${industry.icon} text-xl text-blue-600`}></i>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{industry.name}</h3>
                <p className="text-sm text-gray-600">{industry.count} projects</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Write Your Success Story?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join the organizations that have transformed their safety culture with FOSHE's expert guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition duration-300"
            >
              Start Your Transformation
            </a>
            <a 
              href="/services"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-lg font-semibold transition duration-300"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudies;
