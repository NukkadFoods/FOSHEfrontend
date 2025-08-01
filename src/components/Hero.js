import React from 'react';
import logo from '../logo/Gemini_Generated_Image_6he6xi6he6xi6he6.png';

const Hero = () => {
  return (
    <section className="hero-bg text-white py-24 md:py-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-blue-600/50"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="md:w-2/3 lg:w-1/2">
          <div className="flex items-center mb-6">
            <img src={logo} alt="FOSHE Logo" className="h-16 mr-4" />
            <span className="text-2xl font-light tracking-wider">PROFESSIONAL SOLUTIONS</span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">Driving Safety Culture Forward</h1>
          <p className="text-xl md:text-2xl mb-8 font-light max-w-lg">Expert-led health, safety and environmental solutions for modern workplaces.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white hover:bg-blue-50 text-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition duration-300 shadow-lg hover:shadow-xl">
              <i className="fas fa-phone-alt mr-2"></i> Get Consultation
            </button>
            <button className="bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-4 rounded-lg text-lg font-semibold transition duration-300">
              <i className="fas fa-calendar-alt mr-2"></i> Join Webinar
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
