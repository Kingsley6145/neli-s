import React from 'react';
import SEO from '../components/SEO/SEO';
import './ServicesPage.css';
import ServicesHero from '../components/ServicesPage/ServicesHero';
import CoreServices from '../components/ServicesPage/CoreServices';
import AdditionalServices from '../components/ServicesPage/AdditionalServices';
import OurProcess from '../components/ServicesPage/OurProcess';
import WorkInAction from '../components/ServicesPage/WorkInAction';
import ServicesCTA from '../components/ServicesPage/ServicesCTA';

const ServicesPage = () => {
  return (
    <div className="services-page">
      <SEO 
        title="Accounting Services - Tax Preparation, Bookkeeping & Financial Consulting"
        description="Comprehensive accounting services in Mobile, AL: Tax preparation & filing (starting at $150), Bookkeeping services ($200/month), Financial consulting ($150/hour), Compliance & auditing. Professional services for individuals and businesses."
        keywords="tax preparation Mobile AL, bookkeeping services Mobile Alabama, financial consulting Mobile, tax filing services Alabama, business accounting services, payroll services Mobile, QuickBooks setup Mobile, tax audit representation Alabama, business formation Mobile AL"
      />
      <ServicesHero />
      <CoreServices />
      <AdditionalServices />
      <OurProcess />
      <WorkInAction />
      <ServicesCTA />
    </div>
  );
};

export default ServicesPage;
