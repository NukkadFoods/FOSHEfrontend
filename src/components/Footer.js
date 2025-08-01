import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../logo/Gemini_Generated_Image_6he6xi6he6xi6he6.png';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <img src={logo} alt="FOSHE Logo" className="h-10 mr-3" />
              <span className="text-xl font-bold">FOSHE</span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">
              Leading the way in workplace safety, health, and environmental solutions. 
              Creating safer, healthier, and more sustainable workplaces for everyone.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition duration-300">
                <i className="fab fa-instagram text-xl"></i>
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link to="/services/hse-consultancy" className="text-gray-400 hover:text-white transition duration-300">HSE Consultancy</Link></li>
              <li><Link to="/services/training-workshops" className="text-gray-400 hover:text-white transition duration-300">Training & Workshops</Link></li>
              <li><Link to="/services/webinars-speaking" className="text-gray-400 hover:text-white transition duration-300">Webinars & Speaking</Link></li>
              <li><Link to="/services/sustainability-esg" className="text-gray-400 hover:text-white transition duration-300">Sustainability Services</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-400 hover:text-white transition duration-300">About Us</Link></li>
              <li><Link to="/resources" className="text-gray-400 hover:text-white transition duration-300">Resources</Link></li>
              <li><Link to="/events" className="text-gray-400 hover:text-white transition duration-300">Events</Link></li>
              <li><Link to="/case-studies" className="text-gray-400 hover:text-white transition duration-300">Case Studies</Link></li>
              <li><Link to="/collaborate" className="text-gray-400 hover:text-white transition duration-300">Collaborate</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition duration-300">Contact</Link></li>
              <li><Link to="/privacy-policy" className="text-gray-400 hover:text-white transition duration-300">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2023 FOSHE - Factor of Safety, Health & Environment. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
