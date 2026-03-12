import React from 'react';
import './AboutTestimonials.css';

const AboutTestimonials = () => {
  const testimonials = [
    {
      name: 'John Smith',
      role: 'CEO, Tech Solutions Inc.',
      quote: 'NELI\'S SOLUTION LLC has been handling our books for over 3 years. Their attention to detail and professional service has been outstanding. Highly recommended!',
      rating: 5
    },
    {
      name: 'Sarah Johnson',
      role: 'Owner, Johnson Consulting',
      quote: 'David and his team made tax season stress-free for our business. They\'re knowledgeable, responsive, and always available when we need them.',
      rating: 5
    },
    {
      name: 'Michael Davis',
      role: 'CFO, Davis Enterprises',
      quote: 'Professional, reliable, and cost-effective. NELI\'S SOLUTION LLC has helped us streamline our financial processes and save money. Excellent service!',
      rating: 5
    },
    {
      name: 'Emily Carter',
      role: 'Owner, Carter Retail Group',
      quote: 'They implemented a clean bookkeeping system and provided clear monthly reports. I finally have visibility into margins and cash flow.',
      rating: 5
    },
    {
      name: 'Daniel Rodriguez',
      role: 'COO, SunCo Logistics',
      quote: 'Their guidance during our IRS correspondence saved us weeks of back-and-forth and significant penalties. Truly professional.',
      rating: 5
    },
    {
      name: 'Priya Nair',
      role: 'Founder, Nair Consulting',
      quote: 'We rely on their monthly close and forecasting. The proactive insights helped us plan hiring and hit our targets.',
      rating: 5
    }
  ];

  return (
    <section className="about-testimonials">
      <div className="about-testimonials-container">
        <div className="about-testimonials-header">
          <h2 className="about-testimonials-title">What Our Clients Say</h2>
          <p className="about-testimonials-subtitle">Don't just take our word for it - hear from our satisfied clients</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-stars">
                {'★'.repeat(testimonial.rating)}
              </div>
              <p className="testimonial-quote">"{testimonial.quote}"</p>
              <div className="testimonial-author">
                <h4 className="testimonial-name">{testimonial.name}</h4>
                <p className="testimonial-role">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutTestimonials;
