import React from 'react';

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About FOSHE</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Driving workplace safety culture forward through expert guidance and innovative solutions
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-700 mb-6">
                A world where every workplace prioritizes the safety, health, and environmental 
                well-being of all stakeholders, creating sustainable and thriving communities.
              </p>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-900 mb-3">What We Believe</h3>
                <p className="text-blue-800">
                  Safety is not just compliance—it's a culture that protects lives, 
                  preserves the environment, and drives organizational excellence.
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 mb-6">
                To transform workplace safety culture through expert consultancy, comprehensive training, 
                and innovative solutions that create safer, healthier, and more sustainable work environments.
              </p>
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-green-900 mb-3">Our Commitment</h3>
                <p className="text-green-800">
                  We are committed to delivering practical, results-driven solutions that 
                  make a measurable difference in workplace safety performance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Story Behind FOSHE */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">The Story Behind FOSHE</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Founded on the principle that every worker deserves to return home safely every day
            </p>
          </div>
          <div className="prose prose-lg max-w-4xl mx-auto">
            <p className="text-gray-700">
              FOSHE was born from a deep understanding that workplace safety extends far beyond 
              compliance and regulations. Our founder recognized that true safety excellence 
              comes from building a culture where safety is embedded in every decision, 
              every process, and every interaction.
            </p>
            <p className="text-gray-700">
              Through years of experience across diverse industries, we've witnessed firsthand 
              how the right approach to health, safety, and environmental management can 
              transform organizations—reducing incidents, improving productivity, and creating 
              workplaces where people thrive.
            </p>
          </div>
        </div>
      </section>

      {/* Founder Bio */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-3 lg:gap-12">
            <div className="lg:col-span-1 mb-8 lg:mb-0">
              <img 
                className="rounded-lg shadow-xl w-full" 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Founder" 
              />
            </div>
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Meet Our Founder</h2>
              <h3 className="text-xl font-semibold text-blue-600 mb-4">
                [Your Name], Certified Safety Professional
              </h3>
              <p className="text-lg text-gray-700 mb-6">
                With over [X] years of experience in health, safety, and environmental management, 
                our founder brings a wealth of knowledge from diverse industries including 
                manufacturing, construction, healthcare, and technology.
              </p>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-900">Qualifications & Certifications</h4>
                  <ul className="list-disc list-inside text-gray-700 mt-2">
                    <li>Certified Safety Professional (CSP)</li>
                    <li>Master's in Occupational Health & Safety</li>
                    <li>ISO 45001 Lead Auditor</li>
                    <li>NEBOSH International General Certificate</li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900">Industry Experience</h4>
                  <ul className="list-disc list-inside text-gray-700 mt-2">
                    <li>Led safety transformations for Fortune 500 companies</li>
                    <li>Reduced workplace incidents by an average of 60% across client organizations</li>
                    <li>Trained over 10,000 professionals in safety best practices</li>
                    <li>Published thought leadership articles on safety culture</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-300">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-heart text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">People First</h3>
              <p className="text-gray-300">Every decision we make prioritizes human wellbeing and safety above all else.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-leaf text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Sustainability</h3>
              <p className="text-gray-300">We integrate environmental consciousness into all safety and health initiatives.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-lightbulb text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Innovation</h3>
              <p className="text-gray-300">We continuously seek new ways to improve safety outcomes and workplace culture.</p>
            </div>
            
            <div className="text-center">
              <div className="bg-purple-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-handshake text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-3">Partnership</h3>
              <p className="text-gray-300">We work collaboratively with clients to build lasting safety cultures.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Methodology */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Methodology</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven approach to transforming workplace safety culture
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Assess & Understand</h3>
              <p className="text-gray-700">
                We start by thoroughly understanding your current safety culture, 
                identifying gaps, and recognizing strengths to build upon.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Design & Plan</h3>
              <p className="text-gray-700">
                We develop customized solutions that align with your organization's 
                values, goals, and operational requirements.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-yellow-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-yellow-600">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Implement & Sustain</h3>
              <p className="text-gray-700">
                We work alongside your team to implement changes and ensure 
                long-term sustainability of improved safety practices.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
