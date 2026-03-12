import React from 'react';
import { FaCheck } from 'react-icons/fa';
import './Testimonials.css';

const Testimonials = () => {
  const clientTestimonials = [
    {
      name: 'Robert Williams',
      company: 'Williams Construction LLC',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face',
      quote: 'NELI\'S SOLUTION LLC has been handling our accounting needs for over 3 years. Their expertise in tax preparation and bookkeeping has saved us thousands of dollars. Highly professional and always responsive!'
    },
    {
      name: 'Jennifer Anderson',
      company: 'Anderson Marketing Group',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
      quote: 'The team at NELI\'S SOLUTION LLC made our tax season stress-free. They\'re knowledgeable, detail-oriented, and truly care about our business success. I couldn\'t recommend them more highly.'
    },
    {
      name: 'Michael Brown',
      company: 'Brown & Associates',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&crop=face',
      quote: 'Outstanding service! They helped us navigate complex tax situations and provided excellent financial consulting. Their personalized approach sets them apart from other accounting firms.'
    }
  ];

  return (
    <section className="testimonials">
      <div className="testimonials-container">
        <div className="testimonials-features">
          <h2 className="features-title">Why Choose NELI'S SOLUTION LLC?</h2>
          <ul className="features-list">
            <li>
              <span className="feature-checkmark"><FaCheck /></span>
              <div className="feature-content">
                <strong>Expert Team</strong>
                <p>Our certified accountants bring years of experience to every project.</p>
              </div>
            </li>
            <li>
              <span className="feature-checkmark"><FaCheck /></span>
              <div className="feature-content">
                <strong>Personalized Service</strong>
                <p>We tailor our services to meet your specific business needs.</p>
              </div>
            </li>
            <li>
              <span className="feature-checkmark"><FaCheck /></span>
              <div className="feature-content">
                <strong>Proven Results</strong>
                <p>Over 100+ satisfied clients and 500+ successful tax returns.</p>
              </div>
            </li>
          </ul>
        </div>
        <div className="testimonials-header">
          <h2 className="testimonials-title">See What Our Clients Say</h2>
          <p className="testimonials-subtitle">
            Testimonials from satisfied clients who trust us with their accounting needs
          </p>
        </div>
        <div className="testimonials-cards">
          {clientTestimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-quote-icon">"</div>
              <p className="testimonial-quote">{testimonial.quote}</p>
              <div className="testimonial-author">
                <img 
                  src={testimonial.image} 
                  alt={`${testimonial.name} - ${testimonial.company} client testimonial for NELI'S SOLUTION LLC`}
                  className="testimonial-image"
                  loading="lazy"
                />
                <div className="testimonial-author-info">
                  <h4 className="testimonial-name">{testimonial.name}</h4>
                  <p className="testimonial-company">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
