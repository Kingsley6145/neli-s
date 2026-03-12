import React from 'react';
import './ByTheNumbers.css';

const ByTheNumbers = () => {
  const stats = [
    {
      number: '5+',
      label: 'Years in Business'
    },
    {
      number: '100+',
      label: 'Happy Clients'
    },
    {
      number: '500+',
      label: 'Tax Returns Filed'
    },
    {
      number: '100%',
      label: 'Client Satisfaction'
    }
  ];

  return (
    <section className="by-the-numbers">
      <div className="by-the-numbers-container">
        <h2 className="by-the-numbers-title">By the Numbers</h2>
        <p className="by-the-numbers-subtitle">Our track record speaks for itself</p>
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ByTheNumbers;
