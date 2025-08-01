import React from 'react';
import Hero from '../components/Hero';
import Introduction from '../components/Introduction';
import Services from '../components/Services';
import FreeResource from '../components/FreeResource';
import Blog from '../components/Blog';
import Testimonials from '../components/Testimonials';

const Home = () => {
  return (
    <>
      <Hero />
      <Introduction />
      <Services />
      <FreeResource />
      <Blog />
      <Testimonials />
    </>
  );
};

export default Home;
