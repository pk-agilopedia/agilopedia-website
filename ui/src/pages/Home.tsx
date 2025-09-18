import React from 'react';
import Hero from '../components/sections/Hero';
import Features from '../components/sections/Features';
// import Testimonials from '../components/sections/Testimonials';
import Blog from '../components/sections/Blog';
import CTA from '../components/sections/CTA';
import AutomationTools from '../components/sections/AutomationTools';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <AutomationTools /> 
      <Features />
      <Blog />
      <CTA />
      {/* <Services /> */}           
      {/* <Testimonials /> */}
    </>
  );
};

export default Home;