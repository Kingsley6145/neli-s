import React from 'react';
import './OurProcess.css';

const OurProcess = () => {
  const steps = [
    {
      number: '01',
      title: 'Initial Consultation',
      description: 'We start with a free consultation to understand your needs and goals.'
    },
    {
      number: '02',
      title: 'Custom Proposal',
      description: 'We create a tailored proposal with services and pricing that fit your budget.'
    },
    {
      number: '03',
      title: 'Service Delivery',
      description: 'Our team works diligently to deliver high-quality services on time.'
    },
    {
      number: '04',
      title: 'Ongoing Support',
      description: 'We provide continuous support and regular check-ins to ensure your success.'
    }
  ];

  return (
    <section className="our-process">
      <div className="our-process-container">
        <div className="our-process-header">
          <h2 className="our-process-title">Our Process</h2>
          <p className="our-process-subtitle">
            How we work with you to deliver exceptional results
          </p>
        </div>
        <div className="our-process-steps">
          {steps.map((step, index) => (
            <div key={index} className="process-step">
              <div className="step-number">{step.number}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurProcess;
