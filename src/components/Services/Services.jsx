import React from 'react';
import { FaCalculator, FaChartLine, FaShieldAlt, FaBook } from 'react-icons/fa';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: <FaCalculator />,
      title: 'Tax Preparation',
      description: 'Professional tax preparation services for individuals and businesses.'
    },
    {
      icon: <FaChartLine />,
      title: 'Financial Consulting',
      description: 'Strategic financial advice to help your business grow and prosper.'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Compliance & Auditing',
      description: 'Ensure your business meets all regulatory requirements and standards.'
    },
    {
      icon: <FaBook />,
      title: 'Bookkeeping Services',
      description: 'Comprehensive bookkeeping to keep your financial records organized.'
    }
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-title">Our Services</h2>
          <p className="services-subtitle">
            We offer a comprehensive range of accounting and financial services tailored to meet your specific business needs.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
