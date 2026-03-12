import React from 'react';
import './OurValues.css';

const OurValues = () => {
  const values = [
    {
      title: 'Accuracy',
      description: 'We maintain the highest standards of accuracy in all our work, ensuring your financial records are precise and reliable.'
    },
    {
      title: 'Integrity',
      description: 'We conduct business with complete honesty and transparency, building trust through ethical practices.'
    },
    {
      title: 'Client Focus',
      description: 'Your success is our priority. We tailor our services to meet your specific needs and goals.'
    }
  ];

  return (
    <section className="our-values">
      <div className="our-values-container">
        <div className="our-values-header">
          <h2 className="our-values-title">Our Values</h2>
          <p className="our-values-subtitle">The principles that guide everything we do</p>
        </div>
        <div className="our-values-grid">
          {values.map((value, index) => (
            <div key={index} className="value-card">
              <h3 className="value-title">{value.title}</h3>
              <p className="value-description">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurValues;
