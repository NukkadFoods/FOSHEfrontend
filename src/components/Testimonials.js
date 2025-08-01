import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      position: 'Safety Director, Manufacturing Co.',
      image: 'https://randomuser.me/api/portraits/women/32.jpg',
      quote: "FOSHE's gap assessment identified critical areas for improvement we had overlooked. Their recommendations helped us reduce workplace incidents by 40% in just six months.",
      rating: 5
    },
    {
      name: 'Michael Chen',
      position: 'Operations Manager, Construction Firm',
      image: 'https://randomuser.me/api/portraits/men/45.jpg',
      quote: "The behavioral safety training transformed our culture. Employees are now actively identifying hazards and suggesting improvements, making our sites significantly safer.",
      rating: 5
    },
    {
      name: 'Emma Rodriguez',
      position: 'HR Director, Healthcare Network',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      quote: "FOSHE's webinar on pandemic safety protocols was exactly what our organization needed. The practical strategies helped us protect both staff and patients during challenging times.",
      rating: 4.5
    }
  ];

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<i key={i} className="fas fa-star"></i>);
    }

    if (hasHalfStar) {
      stars.push(<i key="half" className="fas fa-star-half-alt"></i>);
    }

    return stars;
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">What Our Clients Say</h2>
          <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
            Trusted by organizations committed to workplace safety and sustainability.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card bg-gray-50 p-8 rounded-lg">
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0">
                  <img className="h-10 w-10 rounded-full" src={testimonial.image} alt="Client" />
                </div>
                <div className="ml-4">
                  <h4 className="text-lg font-medium text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600">{testimonial.position}</p>
                </div>
              </div>
              <p className="text-gray-700 italic mb-4">"{testimonial.quote}"</p>
              <div className="flex text-yellow-400">
                {renderStars(testimonial.rating)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
