import React from 'react';
import './VisitOffice.css';

const VisitOffice = () => {
  const officeImages = [
    {
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
      title: 'Reception Area',
      description: 'Welcoming and professional'
    },
    {
      image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=600&h=400&fit=crop',
      title: 'Conference Room',
      description: 'Client meetings and consultations'
    },
    {
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop',
      title: 'Work Area',
      description: 'Modern workspace for our team'
    }
  ];

  return (
    <section className="visit-office">
      <div className="visit-office-container">
        <div className="visit-office-header">
          <div className="visit-office-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=400&fit=crop"
              alt="NELI'S SOLUTION LLC office location at 3281 Western Woods Drive, Mobile Alabama 36618"
              className="visit-office-hero-image"
              loading="lazy"
            />
          </div>
          <div className="visit-office-header-content">
            <h2 className="visit-office-title">Visit Our Office</h2>
            <p className="visit-office-subtitle">
              Located in the heart of Mobile, Alabama
            </p>
          </div>
        </div>

        <div className="visit-office-content">
          <div className="office-info-section">
            <h3 className="office-info-title">Our Office Location</h3>
            
            <div className="office-info-item">
              <h4 className="office-info-label">Address</h4>
              <p className="office-info-value">
                3281 WESTERN WOODS DRIVE<br />
                MOBILE AL 36618
              </p>
            </div>

            <div className="office-info-item">
              <h4 className="office-info-label">Business Hours</h4>
              <p className="office-info-value">
                Monday - Friday: 9:00 AM - 5:00 PM<br />
                Saturday: 9:00 AM - 1:00 PM<br />
                Sunday: Closed
              </p>
            </div>

            <div className="office-info-item">
              <h4 className="office-info-label">Contact</h4>
              <p className="office-info-value">
                Phone: (251) 609-0487<br />
                Email: info@nelissolutionllc.com
              </p>
            </div>

            <div className="office-info-item">
              <h4 className="office-info-label">Parking Information</h4>
              <p className="office-info-value">
                Free parking available in front of our office building. Additional street parking is available on Western Woods Drive.
              </p>
            </div>
          </div>

          <div className="office-gallery-section">
            <h3 className="office-gallery-title">Our Professional Office</h3>
            <p className="office-gallery-subtitle">Take a virtual tour of our modern, professional office space</p>
            
            <div className="office-gallery">
              {officeImages.map((item, index) => (
                <div key={index} className="office-gallery-item">
                  <div className="office-gallery-image-wrapper">
                    <img 
                      src={item.image} 
                      alt={`${item.title} - ${item.description} at NELI'S SOLUTION LLC accounting office Mobile AL`}
                      className="office-gallery-image"
                      loading="lazy"
                    />
                  </div>
                  <h4 className="office-gallery-item-title">{item.title}</h4>
                  <p className="office-gallery-item-description">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisitOffice;
