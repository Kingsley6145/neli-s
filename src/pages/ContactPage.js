import React from 'react';
import SEO from '../components/SEO/SEO';
import './ContactPage.css';
import ContactHero from '../components/ContactPage/ContactHero';
import ContactForm from '../components/ContactPage/ContactForm';
import GetInTouch from '../components/ContactPage/GetInTouch';
import FreeConsultation from '../components/ContactPage/FreeConsultation';
import VisitOffice from '../components/ContactPage/VisitOffice';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <SEO 
        title="Contact Us - Free Consultation | NELI'S SOLUTION LLC Mobile, AL"
        description="Contact NELI'S SOLUTION LLC for a free consultation. Located at 3281 Western Woods Drive, Mobile AL 36618. Call (251) 389-7587 or email info@nelissolutionllc.com. Open Mon-Fri 9AM-5PM, Sat 9AM-1PM."
        keywords="contact accounting firm Mobile AL, free consultation Mobile Alabama, accounting office Mobile, tax preparation consultation, bookkeeping services contact, Mobile AL accounting firm address, call accountant Mobile"
      />
      <ContactHero />
      <div className="contact-main-content">
        <div className="contact-content-wrapper">
          <ContactForm />
          <GetInTouch />
        </div>
      </div>
      <FreeConsultation />
      <VisitOffice />
    </div>
  );
};

export default ContactPage;
