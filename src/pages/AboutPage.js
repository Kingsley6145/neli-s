import React from 'react';
import SEO from '../components/SEO/SEO';
import './AboutPage.css';
import AboutHero from '../components/AboutPage/AboutHero';
import OurStory from '../components/AboutPage/OurStory';
import OurValues from '../components/AboutPage/OurValues';
import AboutTeam from '../components/AboutPage/AboutTeam';
import ByTheNumbers from '../components/AboutPage/ByTheNumbers';
import AboutTestimonials from '../components/AboutPage/AboutTestimonials';
import GetInTouch from '../components/AboutPage/GetInTouch';

const AboutPage = () => {
  return (
    <div className="about-page">
      <SEO 
        title="About Us - Trusted Accounting Firm in Mobile, Alabama Since 2019"
        description="Learn about NELI'S SOLUTION LLC - a trusted accounting firm in Mobile, Alabama serving businesses and individuals since 2019. Our experienced team provides personalized accounting, tax, and financial consulting services."
        keywords="accounting firm Mobile AL, about Neli's Solution, Mobile Alabama accountants, experienced accounting team, professional accountants Mobile, accounting company Alabama, trusted accounting services Mobile"
      />
      <AboutHero />
      <OurStory />
      <OurValues />
      <AboutTeam />
      <ByTheNumbers />
      <AboutTestimonials />
      <GetInTouch />
    </div>
  );
};

export default AboutPage;
