import React from 'react';
import SEO from '../components/SEO/SEO';
import Hero from '../components/Hero/Hero';
import Services from '../components/Services/Services';
import About from '../components/About/About';
import Team from '../components/Team/Team';
import Testimonials from '../components/Testimonials/Testimonials';

const Home = () => {
  return (
    <>
      <SEO 
        title="Professional Accounting & Tax Services in Mobile, AL"
        description="NELI'S SOLUTION LLC provides comprehensive accounting, tax preparation, bookkeeping, and financial consulting services in Mobile, Alabama. Trusted by businesses and individuals since 2019. Call (251) 389-7587 for a free consultation."
        keywords="accounting services Mobile AL, tax preparation Mobile Alabama, bookkeeping services Mobile, financial consulting Alabama, tax filing services, business accounting Mobile, CPA Mobile AL, accounting firm Alabama, tax services Mobile, QuickBooks setup Mobile AL"
      />
      <Hero />
      <Services />
      <About />
      <Team />
      <Testimonials />
    </>
  );
};

export default Home;
