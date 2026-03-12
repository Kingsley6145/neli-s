import React from 'react';
import { FaFileAlt, FaDollarSign, FaClock } from 'react-icons/fa';
import './AdditionalServices.css';

const AdditionalServices = () => {
  const services = [
    {
      icon: <FaFileAlt />,
      title: 'Business Formation',
      description: 'Help with starting your business, including entity selection and registration.'
    },
    {
      icon: <FaDollarSign />,
      title: 'Payroll Services',
      description: 'Complete payroll processing including tax calculations and reporting.'
    },
    {
      icon: <FaClock />,
      title: 'Tax Planning',
      description: 'Year-round tax planning to minimize your tax liability and maximize savings.'
    }
  ];

  return (
    <section className="additional-services">
      <div className="additional-services-container">
        <div className="additional-services-header">
          <h2 className="additional-services-title">Additional Services</h2>
          <p className="additional-services-subtitle">
            Additional services to support your business growth and financial success
          </p>
        </div>
        <div className="additional-services-grid">
          {services.map((service, index) => (
            <div key={index} className="additional-service-card">
              <div className="additional-service-icon-wrapper">
                <div className="additional-service-icon">{service.icon}</div>
              </div>
              <h3 className="additional-service-title">{service.title}</h3>
              <p className="additional-service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdditionalServices;
