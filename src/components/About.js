import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-16 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5 mb-8 lg:mb-0">
            <img 
              className="rounded-lg shadow-xl" 
              src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
              alt="About FOSHE" 
            />
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-extrabold mb-6">About FOSHE</h2>
            <p className="text-xl text-gray-300 mb-6">
              Factor of Safety, Health & Environment (FOSHE) is a leading consultancy dedicated to transforming workplace safety culture and environmental sustainability practices.
            </p>
            <p className="text-lg text-gray-400 mb-8">
              With years of experience across various industries, we help organizations build robust safety frameworks, 
              develop comprehensive health programs, and implement sustainable environmental practices that protect both 
              people and the planet.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
                <p className="text-gray-400">
                  To create safer, healthier, and more sustainable workplaces through expert guidance, 
                  innovative solutions, and comprehensive training programs.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3">Our Vision</h3>
                <p className="text-gray-400">
                  A world where every workplace prioritizes the safety, health, and environmental 
                  well-being of all stakeholders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
