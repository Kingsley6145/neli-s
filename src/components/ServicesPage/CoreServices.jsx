import React from 'react';
import { FaCalculator, FaBook, FaChartLine, FaShieldAlt, FaCheck } from 'react-icons/fa';
import './CoreServices.css';

const CoreServices = () => {
  const services = [
    {
      icon: <FaCalculator />,
      title: 'Tax Preparation & Filing',
      description: 'Professional tax preparation services for individuals, businesses, and corporations.',
      price: 'Starting at $150',
      features: [
        'Individual tax returns (1040)',
        'Business tax returns (1120, 1120S, 1065)',
        'Partnership returns (1065)',
        'S-Corporation returns (1120S)',
        'Quarterly estimated tax payments',
        'Tax planning and strategy'
      ]
    },
    {
      icon: <FaBook />,
      title: 'Bookkeeping Services',
      description: 'Comprehensive bookkeeping to keep your financial records organized and accurate.',
      price: 'Starting at $200/month',
      features: [
        'Monthly bookkeeping and reconciliation',
        'Accounts payable and receivable management',
        'Bank and credit card reconciliation',
        'Financial statement preparation',
        'Chart of accounts setup',
        'QuickBooks setup and training'
      ]
    },
    {
      icon: <FaChartLine />,
      title: 'Financial Consulting',
      description: 'Strategic financial advice to help your business grow and make informed decisions.',
      price: 'Starting at $150/hour',
      features: [
        'Business financial analysis',
        'Cash flow management',
        'Budget planning and forecasting',
        'Investment analysis',
        'Financial goal setting',
        'Business valuation services'
      ]
    },
    {
      icon: <FaShieldAlt />,
      title: 'Compliance & Auditing',
      description: 'Ensure your business meets all regulatory requirements and maintains compliance.',
      price: 'Starting at $300',
      features: [
        'Internal audit services',
        'Compliance reviews',
        'Financial statement audits',
        'Tax audit representation',
        'Regulatory compliance consulting',
        'Risk assessment and management'
      ]
    }
  ];

  return (
    <section className="core-services">
      <div className="core-services-container">
        <div className="core-services-header">
          <h2 className="core-services-title">Core Services</h2>
          <p className="core-services-subtitle">
            Our main service offerings designed to provide comprehensive financial support
          </p>
        </div>
        <div className="core-services-grid">
          {services.map((service, index) => (
            <div key={index} className="core-service-card">
              <div className="service-icon-wrapper">
                <div className="service-icon">{service.icon}</div>
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-description">{service.description}</p>
              <div className="service-price">{service.price}</div>
              <div className="service-features">
                <h4 className="features-title">What's Included:</h4>
                <ul className="features-list">
                  {service.features.map((feature, idx) => (
                    <li key={idx}>
                      <span className="check-icon"><FaCheck /></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <button className="service-cta-btn">Get Started</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreServices;
