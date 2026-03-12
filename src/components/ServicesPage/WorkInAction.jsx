import React from 'react';
import './WorkInAction.css';

const WorkInAction = () => {
  const workItems = [
    {
      image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=400&fit=crop',
      title: 'Tax Preparation',
      description: 'Professional tax filing services'
    },
    {
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop',
      title: 'Financial Analysis',
      description: 'Comprehensive business analysis'
    },
    {
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=400&fit=crop',
      title: 'Client Consultation',
      description: 'Personalized financial advice'
    },
    {
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=400&fit=crop',
      title: 'Bookkeeping',
      description: 'Accurate record keeping'
    }
  ];

  return (
    <section className="work-in-action">
      <div className="work-in-action-container">
        <div className="work-in-action-header">
          <h2 className="work-in-action-title">Our Work in Action</h2>
          <p className="work-in-action-subtitle">
            See how we help businesses succeed with our professional accounting services
          </p>
        </div>
        <div className="work-in-action-grid">
          {workItems.map((item, index) => (
            <div key={index} className="work-item-card">
              <div className="work-item-image-wrapper">
                <img 
                  src={item.image} 
                  alt={`${item.title} - ${item.description} services by NELI'S SOLUTION LLC Mobile Alabama`}
                  className="work-item-image"
                  loading="lazy"
                />
              </div>
              <div className="work-item-content">
                <h3 className="work-item-title">{item.title}</h3>
                <p className="work-item-description">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkInAction;
