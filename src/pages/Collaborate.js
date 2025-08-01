import React, { useState } from 'react';

const Collaborate = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    expertise: '',
    experience: '',
    location: '',
    availability: '',
    portfolio: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Collaboration form submitted:', formData);
  };

  const opportunities = [
    {
      title: 'Safety Consultants',
      description: 'Experienced HSE professionals to support client projects',
      requirements: [
        'Certified Safety Professional (CSP) or equivalent',
        '5+ years of HSE consulting experience',
        'Strong communication and training skills',
        'Industry-specific expertise preferred'
      ],
      icon: 'fas fa-user-tie'
    },
    {
      title: 'Training Specialists',
      description: 'Expert trainers for safety workshops and programs',
      requirements: [
        'Adult education or training certification',
        'Subject matter expertise in safety topics',
        'Engaging presentation and facilitation skills',
        'Experience with virtual training platforms'
      ],
      icon: 'fas fa-chalkboard-teacher'
    },
    {
      title: 'Technical Writers',
      description: 'Content creators for safety resources and materials',
      requirements: [
        'Technical writing experience in HSE field',
        'Knowledge of safety regulations and standards',
        'Ability to translate complex concepts clearly',
        'Portfolio of published safety content'
      ],
      icon: 'fas fa-pen'
    },
    {
      title: 'Digital Marketing Partners',
      description: 'Marketing professionals specializing in B2B safety sector',
      requirements: [
        'B2B marketing experience in safety/industrial sectors',
        'Digital marketing and content strategy expertise',
        'Understanding of safety industry terminology',
        'Track record of lead generation success'
      ],
      icon: 'fas fa-bullhorn'
    }
  ];

  const benefits = [
    {
      title: 'Flexible Projects',
      description: 'Choose assignments that match your schedule and expertise',
      icon: 'fas fa-calendar-alt'
    },
    {
      title: 'Competitive Compensation',
      description: 'Fair rates based on experience and project complexity',
      icon: 'fas fa-dollar-sign'
    },
    {
      title: 'Professional Growth',
      description: 'Work with diverse clients and expand your network',
      icon: 'fas fa-chart-line'
    },
    {
      title: 'Quality Support',
      description: 'Comprehensive project support and resource access',
      icon: 'fas fa-hands-helping'
    },
    {
      title: 'Thought Leadership',
      description: 'Opportunities to contribute to industry publications',
      icon: 'fas fa-lightbulb'
    },
    {
      title: 'Community Access',
      description: 'Join our network of safety professionals',
      icon: 'fas fa-users'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Work With Us</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Join our network of safety professionals and help organizations build better safety cultures
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Join the FOSHE Network</h2>
              <p className="text-lg text-gray-700 mb-6">
                FOSHE is always looking to collaborate with talented safety professionals, trainers, 
                consultants, and experts who share our commitment to transforming workplace safety culture.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                Whether you're an independent consultant, a subject matter expert, or a training 
                specialist, we offer opportunities to work on meaningful projects that make a real 
                difference in workplace safety.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">50+</div>
                  <div className="text-gray-600">Active Partners</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600 mb-2">200+</div>
                  <div className="text-gray-600">Projects Completed</div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Collaboration" 
                className="w-full h-64 lg:h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Opportunities */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Collaboration Opportunities</h2>
            <p className="text-xl text-gray-600">
              We're actively seeking partners in these key areas
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {opportunities.map((opportunity, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                <div className="flex items-center mb-6">
                  <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                    <i className={`${opportunity.icon} text-xl text-blue-600`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{opportunity.title}</h3>
                </div>
                
                <p className="text-gray-700 mb-6">{opportunity.description}</p>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-3">Key Requirements:</h4>
                  <ul className="space-y-2">
                    {opportunity.requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start">
                        <i className="fas fa-check text-green-500 mt-1 mr-2 flex-shrink-0"></i>
                        <span className="text-gray-700">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Partner With FOSHE?</h2>
            <p className="text-xl text-gray-600">
              Benefits of joining our professional network
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${benefit.icon} text-2xl text-blue-600`}></i>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-700">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Express Your Interest</h2>
            <p className="text-xl text-gray-600">
              Ready to collaborate? Tell us about yourself and your expertise
            </p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  id="location"
                  value={formData.location}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label htmlFor="expertise" className="block text-sm font-medium text-gray-700 mb-2">
                  Area of Expertise *
                </label>
                <select
                  name="expertise"
                  id="expertise"
                  value={formData.expertise}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select your expertise</option>
                  <option value="safety-consulting">Safety Consulting</option>
                  <option value="training">Training & Education</option>
                  <option value="technical-writing">Technical Writing</option>
                  <option value="digital-marketing">Digital Marketing</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-2">
                  Years of Experience
                </label>
                <select
                  name="experience"
                  id="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select experience level</option>
                  <option value="1-3">1-3 years</option>
                  <option value="4-7">4-7 years</option>
                  <option value="8-15">8-15 years</option>
                  <option value="15+">15+ years</option>
                </select>
              </div>
            </div>

            <div className="mt-6">
              <label htmlFor="availability" className="block text-sm font-medium text-gray-700 mb-2">
                Availability
              </label>
              <input
                type="text"
                name="availability"
                id="availability"
                value={formData.availability}
                onChange={handleChange}
                placeholder="e.g., Part-time, Full-time, Project-based"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="mt-6">
              <label htmlFor="portfolio" className="block text-sm font-medium text-gray-700 mb-2">
                Portfolio/LinkedIn URL
              </label>
              <input
                type="url"
                name="portfolio"
                id="portfolio"
                value={formData.portfolio}
                onChange={handleChange}
                placeholder="https://"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="mt-6">
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                Tell us about yourself *
              </label>
              <textarea
                name="message"
                id="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Please describe your background, relevant experience, certifications, and why you'd like to collaborate with FOSHE..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              ></textarea>
            </div>

            <div className="mt-8">
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition duration-300"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Collaboration Process</h2>
            <p className="text-xl text-gray-600">
              Simple steps to join our network
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Apply</h3>
              <p className="text-gray-600">Submit your application with relevant experience and portfolio</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Review</h3>
              <p className="text-gray-600">We review your application and assess fit with our needs</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Interview</h3>
              <p className="text-gray-600">Qualified candidates participate in a video interview</p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Collaborate</h3>
              <p className="text-gray-600">Welcome to the team! Start working on exciting projects</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Collaborate;
