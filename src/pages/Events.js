import React, { useState } from 'react';

const Events = () => {
  const [selectedTab, setSelectedTab] = useState('upcoming');

  const upcomingEvents = [
    {
      id: 1,
      title: 'Building a Proactive Safety Culture in Manufacturing',
      date: '2025-08-15',
      time: '2:00 PM - 3:30 PM EST',
      type: 'Webinar',
      description: 'Learn practical strategies to transform your manufacturing safety culture from reactive to proactive.',
      speaker: 'Dr. Sarah Mitchell, CSP',
      price: 'Free',
      capacity: '500 attendees',
      image: 'https://images.unsplash.com/photo-1581093196278-c3a79eacad06?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 2,
      title: 'ESG and Safety: Aligning Sustainability with Workplace Protection',
      date: '2025-08-22',
      time: '1:00 PM - 2:30 PM EST',
      type: 'Webinar',
      description: 'Discover how to integrate environmental, social, and governance principles with safety management.',
      speaker: 'FOSHE Expert Panel',
      price: 'Free',
      capacity: '300 attendees',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 3,
      title: 'Leadership in Crisis: Safety Management During Emergencies',
      date: '2025-09-05',
      time: '11:00 AM - 12:30 PM EST',
      type: 'Workshop',
      description: 'Interactive workshop on leading effective emergency response and crisis management.',
      speaker: 'Michael Chen, Emergency Response Specialist',
      price: '$99',
      capacity: '50 attendees',
      image: 'https://images.unsplash.com/photo-1521791055366-0d553872125f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  const pastEvents = [
    {
      id: 4,
      title: 'Digital Safety: Technology Trends in HSE Management',
      date: '2025-07-18',
      time: '2:00 PM - 3:30 PM EST',
      type: 'Webinar',
      description: 'Exploring how digital tools are revolutionizing health, safety, and environmental management.',
      speaker: 'Tech Safety Panel',
      attendees: '450 participants',
      recording: 'Available',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 5,
      title: 'Behavioral Safety Fundamentals',
      date: '2025-06-20',
      time: '10:00 AM - 4:00 PM EST',
      type: 'Full-Day Workshop',
      description: 'Comprehensive training on implementing behavioral safety programs in your organization.',
      speaker: 'Dr. Jennifer Walsh, Behavioral Safety Expert',
      attendees: '75 participants',
      recording: 'Available',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Events & Webinars</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Join our expert-led sessions to enhance your safety knowledge and connect with industry professionals
            </p>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center">
            <div className="flex space-x-8">
              <button
                onClick={() => setSelectedTab('upcoming')}
                className={`py-2 px-4 border-b-2 font-medium text-sm ${
                  selectedTab === 'upcoming'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Upcoming Events
              </button>
              <button
                onClick={() => setSelectedTab('past')}
                className={`py-2 px-4 border-b-2 font-medium text-sm ${
                  selectedTab === 'past'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Past Events
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      {selectedTab === 'upcoming' && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Upcoming Events</h2>
              <p className="text-xl text-gray-600">
                Don't miss these valuable learning opportunities
              </p>
            </div>

            <div className="space-y-8">
              {upcomingEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img src={event.image} alt={event.title} className="w-full h-48 md:h-full object-cover" />
                    </div>
                    <div className="md:w-2/3 p-8">
                      <div className="flex items-center mb-4">
                        <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded mr-3">
                          {event.type}
                        </span>
                        <span className="text-green-600 font-medium">{event.price}</span>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-gray-900 mb-3">{event.title}</h3>
                      <p className="text-gray-600 mb-4">{event.description}</p>
                      
                      <div className="grid md:grid-cols-2 gap-4 mb-6">
                        <div>
                          <div className="flex items-center text-gray-600 mb-2">
                            <i className="fas fa-calendar mr-2"></i>
                            <span>{new Date(event.date).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}</span>
                          </div>
                          <div className="flex items-center text-gray-600 mb-2">
                            <i className="fas fa-clock mr-2"></i>
                            <span>{event.time}</span>
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center text-gray-600 mb-2">
                            <i className="fas fa-user mr-2"></i>
                            <span>{event.speaker}</span>
                          </div>
                          <div className="flex items-center text-gray-600 mb-2">
                            <i className="fas fa-users mr-2"></i>
                            <span>{event.capacity}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-4">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition duration-300">
                          Register Now
                        </button>
                        <button className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-md font-medium transition duration-300">
                          Learn More
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Past Events */}
      {selectedTab === 'past' && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Past Events</h2>
              <p className="text-xl text-gray-600">
                Catch up on sessions you might have missed
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {pastEvents.map((event) => (
                <div key={event.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <span className="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded mr-3">
                        {event.type}
                      </span>
                      <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                        {event.recording}
                      </span>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
                    <p className="text-gray-600 mb-4">{event.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-gray-600 text-sm">
                        <i className="fas fa-calendar mr-2"></i>
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <i className="fas fa-user mr-2"></i>
                        <span>{event.speaker}</span>
                      </div>
                      <div className="flex items-center text-gray-600 text-sm">
                        <i className="fas fa-users mr-2"></i>
                        <span>{event.attendees}</span>
                      </div>
                    </div>
                    
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-medium transition duration-300">
                      Watch Recording
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Event Benefits */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Attend FOSHE Events?</h2>
            <p className="text-xl text-gray-600">
              Join thousands of safety professionals who trust FOSHE for quality education
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-graduation-cap text-2xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert-Led Content</h3>
              <p className="text-gray-700">Learn from certified safety professionals with real-world experience.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-users text-2xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Networking Opportunities</h3>
              <p className="text-gray-700">Connect with like-minded professionals and build valuable relationships.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-certificate text-2xl text-yellow-600"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">CPD Credits</h3>
              <p className="text-gray-700">Earn continuing professional development credits for many events.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Informed About Future Events</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter to be the first to know about upcoming webinars and workshops.
          </p>
          <form className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-4 py-3 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button
              type="submit"
              className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-md font-medium transition duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Events;
